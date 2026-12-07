import { abbreviationSearchTopics } from '@/lib/abbreviation-topics'
import { definitionSearchTopics } from '@/lib/definition-topics'
import { searchTopics, type SearchTopic } from '@/lib/search-topics'

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const RAILWAY_QUERY =
  /\b(indian railways?|railways?|irctc|g\s*and\s*sr|gsr|aom|assistant operations|block working|operating manual|accident manual|station working|railway act|pcom|s\s*and\s*t)\b/i

const RAILWAY_CATEGORIES = new Set(['Study Topics', 'Manuals', 'Acts & Rules', 'Quizzes', 'PDFs'])

function scoreTopic(topic: SearchTopic, query: string, tokens: string[], railwayQuery: boolean) {
  const title = normalize(topic.title)
  const parent = normalize(topic.parent)
  const category = normalize(topic.category)
  const keywords = normalize(topic.keywords)
  const haystack = `${title} ${parent} ${category} ${keywords}`

  if (!haystack.includes(query) && !tokens.every((token) => haystack.includes(token))) {
    return -1
  }

  let score = 0
  if (title === query) score += 120
  if (title.startsWith(query)) score += 80
  if (title.includes(query)) score += 50
  if (category.includes(query)) score += 20
  if (parent.includes(query)) score += 15
  if (keywords.includes(query)) score += 10

  for (const token of tokens) {
    if (title.startsWith(token)) score += 25
    else if (title.includes(token)) score += 15
    else if (haystack.includes(token)) score += 8
  }

  score += Math.max(0, 30 - topic.href.split('/').length)

  if (railwayQuery && RAILWAY_CATEGORIES.has(topic.category)) {
    score += 18
  }
  if (railwayQuery && title.includes('indian railway')) {
    score += 40
  }

  if (topic.category === 'Abbreviations') {
    if (title === query) score += 220
    if (parent === query) score += 180
    else if (parent.includes(query)) score += 40
  }

  if (topic.category === 'Definitions' && title === query) {
    score += 220
  }

  return score
}

export type SearchHighlightPart = {
  text: string
  match: boolean
}

function searchNeedles(rawQuery: string) {
  const tokens = rawQuery.trim().split(/\s+/).filter(Boolean)
  const unique = new Set<string>()

  for (const token of tokens) {
    unique.add(token)
    const compact = token.replace(/[^a-z0-9]/gi, '')
    if (compact && compact.toLowerCase() !== token.toLowerCase()) {
      unique.add(compact)
    }
  }

  return [...unique].sort((left, right) => right.length - left.length)
}

export function highlightSearchText(text: string, rawQuery: string): SearchHighlightPart[] {
  const needles = searchNeedles(rawQuery)
  if (!needles.length || !text) return [{ text, match: false }]

  const lower = text.toLowerCase()
  const ranges: Array<[number, number]> = []

  for (const needle of needles) {
    const target = needle.toLowerCase()
    if (!target) continue
    let from = 0
    while (from < lower.length) {
      const index = lower.indexOf(target, from)
      if (index === -1) break
      ranges.push([index, index + target.length])
      from = index + target.length
    }
  }

  if (!ranges.length) return [{ text, match: false }]

  ranges.sort((left, right) => left[0] - right[0] || right[1] - left[1])
  const merged: Array<[number, number]> = []
  for (const range of ranges) {
    const last = merged[merged.length - 1]
    if (!last || range[0] > last[1]) {
      merged.push([range[0], range[1]])
    } else if (range[1] > last[1]) {
      last[1] = range[1]
    }
  }

  const parts: SearchHighlightPart[] = []
  let cursor = 0
  for (const [start, end] of merged) {
    if (cursor < start) parts.push({ text: text.slice(cursor, start), match: false })
    parts.push({ text: text.slice(start, end), match: true })
    cursor = end
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor), match: false })
  return parts
}

export function filterTopics(rawQuery: string, limit = 40): SearchTopic[] {
  const query = normalize(rawQuery)
  if (!query) return []

  const tokens = query.split(' ').filter(Boolean)
  const railwayQuery = RAILWAY_QUERY.test(rawQuery) || tokens.some((token) => token === 'railway' || token === 'railways' || token === 'aom')

  return [...searchTopics, ...abbreviationSearchTopics, ...definitionSearchTopics]
    .map((topic) => ({ topic, score: scoreTopic(topic, query, tokens, railwayQuery) }))
    .filter((item) => item.score >= 0)
    .sort((a, b) => b.score - a.score || a.topic.title.localeCompare(b.topic.title))
    .slice(0, limit)
    .map((item) => item.topic)
}

export function findTopicByPath(pathname: string): SearchTopic | undefined {
  const exact = searchTopics.find((topic) => topic.href === pathname)
  if (exact) return exact

  return searchTopics
    .filter((topic) => topic.href !== '/' && pathname.startsWith(`${topic.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]
}
