import Link from 'next/link'
import type { ReactNode } from 'react'

export const metadata = {
  title: 'First Aid | AOM Adda',
}

const colors = [
  'bg-rose-600',
  'bg-sky-600',
  'bg-emerald-600',
  'bg-amber-600',
  'bg-violet-600',
  'bg-cyan-700',
  'bg-indigo-600',
  'bg-orange-600',
  'bg-teal-700',
  'bg-fuchsia-700',
]

type Item = { mark: string; text: string; title?: string; points?: Item[]; lines?: string[] }

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

function Items({ items, color }: { items: Item[]; color: string }) {
  return (
    <ol className="mt-3 space-y-3">
      {items.map((item) => (
        <li key={`${item.mark}-${item.title ?? ''}-${item.text}`} className="flex items-start gap-2">
          <Badge mark={item.mark} color={color} />
          <div className="min-w-0">
            {item.title ? <p className="text-[15px] font-semibold leading-7 text-slate-900">{item.title}</p> : null}
            {item.text ? <p className="text-[15px] leading-7">{item.text}</p> : null}
            {item.lines?.map((line) => (
              <p key={line} className="mt-2 text-[15px] leading-7">
                {line}
              </p>
            ))}
            {item.points ? <Items items={item.points} color={color} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

function Dots({ lines, dot }: { lines: string[]; dot: string }) {
  return (
    <ul className="mt-3 space-y-2">
      {lines.map((line) => (
        <li key={line} className="flex items-start gap-2">
          <span className={`mt-2.5 h-2 w-2 shrink-0 rounded-full ${dot}`} />
          <p className="text-[15px] leading-7">{line}</p>
        </li>
      ))}
    </ul>
  )
}

function Card({ children }: { children: ReactNode }) {
  return <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">{children}</section>
}

function Head({ mark, title, color }: { mark?: string; title: string; color: string }) {
  return (
    <div className="flex items-start gap-3">
      {mark ? <Badge mark={mark} color={color} /> : null}
      <h2 className="text-[15px] font-semibold leading-7 text-slate-900">{title}</h2>
    </div>
  )
}

function Note({ lines }: { lines: string[] }) {
  return (
    <div className="mt-4 rounded-xl bg-amber-50 px-4 py-3">
      <p className="text-[15px] font-semibold leading-7 text-amber-950">Note:</p>
      <Dots lines={lines} dot="bg-amber-600" />
    </div>
  )
}

const aims: Item[] = [
  { mark: 'a', text: 'Save life.' },
  { mark: 'b', text: 'Promote recovery.' },
  { mark: 'c', text: 'Prevent worsening of the condition.' },
  { mark: 'd', text: 'Arrange transport to shift the injured person to hospital' },
]

const boxItems: [string, string, string][] = [
  ['1', 'Set of splints', '1'],
  ['2', 'Roller Bandage', '10'],
  ['3', 'Triangular bandages', '4'],
  ['4', 'Tourniquet/Rubber bandages', '2'],
  ['5', 'Cotton Wool', '4'],
  ['6', 'Safety Pins', '10'],
  ['7', 'Adhesive Dressing', '20'],
  ['8', 'Paracetamol Tab', '20'],
  ['9', 'Diazepam Tab', '10'],
  ['10', 'Antiseptic Cream', '1'],
  ['11', 'Injury Card', '1'],
]

const equipment: Item[] = [
  {
    mark: '1',
    text: 'Scale- I medical equipments (MRV) are available at nominated stations mentioned in working time table.',
  },
  {
    mark: '2',
    text: 'POMKA (Portable Medical Kit for Accidents) available in all health units, poly clinics, sub-divisional, divisional and zonal hospitals.',
  },
  {
    mark: '3',
    text: 'Scale-II medical equipments (ARME) are available at specified stations in boxes mentioned in working time table.',
  },
  {
    mark: '4',
    text: 'First Aid boxes are provided with Station Masters, Guards of passenger carrying train Guards, workshops, marshalling yards, loco sheds and C&W depots.',
  },
  {
    mark: '5',
    text: 'Special First Aid boxes are provided in all long distance Super fast, Shatabdi, Rajdhani expresses, Dy.SS (Commercial), AC coaches of some of nominated trains.',
  },
  { mark: '6', text: 'First Aid boxes for Gangmen.' },
  {
    mark: '7',
    text: 'First aid boxes available with Station Masters and Guards of passenger carrying trains are to be inspected by DMO once in a month.',
  },
  {
    mark: '8',
    text: 'Keys of the first aid boxes for locations such as stations, marshalling yards, workshops, loco sheds, carriage and wagon depots etc, are kept with the supervisors on duty.',
  },
  { mark: '9', text: 'The first aid boxes with guards of train carrying passengers will have no keys.' },
]

const boxUse: Item[] = [
  { mark: 'a', title: 'Splints', text: 'These are used to immobilize and support the fractured limbs.' },
  { mark: 'b', title: 'Roller Bandages', text: 'These are used to retain dressings and splints in position' },
  {
    mark: 'c',
    title: 'Triangular Bandage',
    text: 'To retain dressings and splints in position and to immobilize the fractures. To support an injured part or in the form of slings. To control bleeding. To reduce or prevent swelling. Mainly used as bandages like head bandage, chest bandage, shoulder bandage, elbow bandage, hand bandage, hip bandage, foot bandage etc. It is also used as slings like arm sling, triangular sling and cuff and collar sling.',
  },
  {
    mark: 'd',
    title: 'Tourniquet / Rubber Bandage',
    text: 'It is used to stop bleeding and to stop spreading of poison in case of snake bites. It is used only for hands and legs. It is to be released at regular interval.',
  },
  {
    mark: 'e',
    title: 'Cotton Wool',
    text: 'It is used to clean/pad the wounds. It is also used to absorb discharges when there is a wound.',
  },
  { mark: 'f', title: 'Safety Pins', text: 'It is used when Triangular bandages are used for the injured.' },
  { mark: 'g', title: 'Adhesive Dressing', text: 'It is used for minor and superficial wounds only.' },
  { mark: 'h', title: 'Paracetamol Tab', text: 'These are used to relieve minor pains.' },
  {
    mark: 'i',
    title: 'Diazepam Tab',
    text: 'It is a anti-anxiety medication which is used to make the injured person calm to prevent panic',
  },
  { mark: 'j', title: 'Antiseptic Cream', text: 'It is used to minimize or prevent infection to wounds.' },
  { mark: 'k', title: 'Injury Card', text: 'It is for maintaining the account of the first aid box items.' },
]

const drabc = [
  ['D', 'Danger'],
  ['R', 'Response'],
  ['A', 'Airway'],
  ['B', 'Breathing'],
  ['C', 'Circulation'],
]

const drabcSteps: Item[] = [
  { mark: 'D', title: 'Danger', text: 'Remove the person from the danger; shift him / her to a safe place.' },
  {
    mark: 'R',
    title: 'Response',
    text: 'Find out whether the person is responding or not. If he / she responds is Conscious, otherwise unconscious.',
  },
  {
    mark: 'A',
    title: 'Airway',
    text: 'If unconscious check ABC; if any failure restore artificially immediately.',
  },
  { mark: 'B', title: 'Breathing', text: 'Check breathing status and provide artificial respiration if needed.' },
  { mark: 'C', title: 'Circulation', text: 'Check pulse and circulation, provide cardiac massage if needed.' },
]

const airwaySteps = [
  'Lay the casualty on his back',
  'Open the mouth and see inside',
  'If the tongue has fallen back, tilt the head slightly back to bring the tongue to its normal position and open the mouth.',
  'If any foreign body is visible inside the mouth it should be removed by inserting two fingers into the mouth carefully.',
  'After clearing the airway, the casualty should be put in recovery position.',
  'Once air way is clear, breathing starts automatically.',
]

const breathingSteps = [
  "Look for the person's chest to rise and fall.",
  'Listen for the sounds of inhaled or exhaled air.',
  "Feel for exhaled air by putting your finger near the casualty's nose.",
  'If no breathing give two inflations of artificial respiration.',
]

const circulationSteps = [
  "Feel for a pulse, by gently pressing two fingers (do not use the thumb) on the person's neck between the Adam's apple, or voice box, and the muscle on the side of the neck.",
  'If you are not feeling the pulse it indicates that heart not functioning',
  'Restore the heart through cardiac massage',
  'Pulse rate is 72 times per minute on an average. While noticing the pulse, observe its rate, strength and rhythm.',
]

const asphyxiaCauses = [
  'Drowning',
  'Breathing polluted air',
  'Pressing of wind pipe (Hanging, Throttling and Strangulation)',
  'Choking',
  'Pressure/weight on chest',
  'Electric shock',
  'Some poisons',
]

const asphyxiaSigns = [
  'Low / No Breathing',
  'Blue colour of cheeks and lips with congestion of face',
  'Swelling of veins at neck',
  'Unconsciousness',
]

const asphyxiaTreat = [
  'Remove cause from casualty or casualty from cause.',
  'Ensure more fresh air; loosen tight clothing at chest and neck regions.',
  'Start artificial respiration without wasting time.',
  'Arrange medical aid.',
]

const mouthSteps: Item[] = [
  { mark: '1', text: 'Place the casualty on his back on a plain and hard surface.' },
  {
    mark: '2',
    text: 'Sit by the side of the face and place the hand by the side of chin and tilt the head slightly back so that clear ventilation at throat.',
  },
  { mark: '3', text: "Cover the casualty's mouth with clean cloth and pinch the nostrils." },
  {
    mark: '4',
    text: 'Open your mouth, take fresh air, and cover the lips of the casualty with your lips and blow the air into the mouth of casualty @ 10-12 times per minute.',
  },
  {
    mark: '5',
    text: 'While blowing ensure that nostrils are pinched and chest is rising. If chest is not raising it indicates some obstruction in air passage clear the air passage and restart mouth to mouth artificial respiration.',
  },
  {
    mark: '6',
    text: 'This process to be continued till the normal breathing resumed or Doctor arrives which ever is earlier.',
  },
]

const heartSymptoms = [
  'The face is blue or pale.',
  'Heart beat and pulse at the root of Neck (carotid pulse) are not felt.',
]

const compression: Item[] = [
  { mark: 'a', text: 'Place the casualty flat on his back on a hard surface and remove the cloths over the chest.' },
  { mark: 'b', text: 'Sit on the right side of the casualty' },
  { mark: 'c', text: 'Feel and mark the lower part of the sternum.' },
  {
    mark: 'd',
    text: 'Place the heel of your left hand on the marked point make sure that the palm and fingers are not in contact with chest.',
  },
  { mark: 'e', text: 'Place the heel of the right hand over the left hand.' },
  { mark: 'f', text: 'Push the sternum towards the spine. It can be pressed upto 1 to 1.5 inches.' },
  {
    mark: 'g',
    text: 'Adults should be given about 100 compressions per minute. For children from 2 to 10 years compressions with one hand heel will be enough, but compressions should be @ 100 times per minute. For infants below 2 years compressions with two fingers is good enough and applied at a rate of 100 times per minute.',
  },
  { mark: 'h', text: 'Press firmly but carefully, carelessness may cause injury to ribs.' },
]

const effective: Item[] = [
  { mark: '1', text: 'colour will become normal.' },
  { mark: '2', text: 'Pupil will contract.' },
  { mark: '3', text: 'Carotid pulse begins.' },
]

const shockCauses = [
  'Wounds',
  'Fractures',
  'Burns & Scalds',
  'Snake bite',
  'Sunstroke',
  'Heart attack',
  'Dog bite',
  'Electrical shock etc.',
]

const shockSigns: Item[] = [
  { mark: '1', text: 'Giddiness' },
  { mark: '2', text: 'Pale colour of face' },
  { mark: '3', text: 'Coldness' },
  { mark: '4', text: 'Cold clammy skin' },
  { mark: '5', text: 'Rapid and weak pulse' },
  { mark: '6', text: 'Nausea' },
  { mark: '7', text: 'Vomiting' },
  { mark: '8', text: 'Unconsciousness' },
]

const shockTreat: Item[] = [
  { mark: 'a', text: 'Reassure (encourage) the casualty if he is conscious.' },
  {
    mark: 'b',
    text: 'Keep the casualty in supine position (face upward) with head lower than the body to supply more blood to brain. The head must be turned to one side to avoid tongue falling back and blocking the wind pipe.',
  },
  {
    mark: 'c',
    text: 'Cover with a blanket to keep victim warm. Do not use hot water bottles, massage or give alcoholic drinks.',
  },
  { mark: 'd', text: 'Give pain relievers and arrest bleeding, if necessary.' },
  { mark: 'e', text: 'Arrange medical aid.' },
]

const woundTypes: Item[] = [
  {
    mark: 'a',
    title: 'Contused wounds',
    text: 'are caused by blunt instruments where there is no opening. It is treated by putting ice over the wound.',
  },
  {
    mark: 'b',
    title: 'Lacerated wounds',
    text: 'are caused by irregular edges of instruments like glass pieces, metal pieces, machine injuries, animal bites and are said to occur where the edges of the wound is irregular. Clean the wound with water and pick any floating foreign body. Cover the wound with a clean cloth or apply antiseptic cream.',
  },
  {
    mark: 'c',
    title: 'Incised wounds',
    text: 'are caused by sharp edged instruments like razor / knife where the edge of wound is in a straight line. Arrest the bleeding immediately if loss of blood is profuse.',
  },
  {
    mark: 'd',
    title: 'Punctured wounds',
    text: 'are caused by sharp edged instruments like needles, nails and gun-shot wounds where the wound is more deep than wide. The wound should be covered and packed with a pad.',
  },
]

const bleedings = [
  'Artery Bleeding – Bright red in colour and flow in jets.',
  'Vein Bleedings – Dark red in colour and flow continuously.',
  'Capillary Bleedings – Red in colour and oozing from all parts of wound.',
]

const woundDangers = [
  'It allows precious blood to escape from body.',
  'It permits harmful bacteria/virus or other injurious agents to enter into body.',
]

const pressurePoints: Item[] = [
  { mark: '1', text: 'Carotid pressure point on the neck on either side of voice box.' },
  { mark: '2', text: 'Sub-clavian pressure point on the inner end of collar bone.' },
  { mark: '3', text: 'Bronchial pressure point on the inner side of upper arm.' },
  { mark: '4', text: 'Femoral pressure point on the thigh bone.' },
]

const woundTreat: Item[] = [
  { mark: 'a', text: 'Place the victim in sitting/lying position and elevate the injured part if possible.' },
  {
    mark: 'b',
    text: 'Expose the wound and clean the wound and surrounding area but do not disturb blood clot if already there.',
  },
  { mark: 'c', text: 'Remove any foreign bodies which are floating.' },
  {
    mark: 'd',
    text: 'Arrest bleeding by applying pressure directly on the wound by putting a pad or by the indirect method as the situation demands.',
  },
  { mark: 'e', text: 'Apply antiseptic cream, dressing and bandage.' },
  { mark: 'f', text: 'Immobilize the part where possible.' },
  { mark: 'g', text: 'Give pain relievers and treat for shock.' },
  { mark: 'h', text: 'Arrange medical aid.' },
]

const noseTreat: Item[] = [
  { mark: 'a', text: 'Advise the victim to breath through the mouth.' },
  {
    mark: 'b',
    text: 'Place the victim near a window or against a current of air in the sitting position with the head slightly bent forward.',
  },
  { mark: 'c', text: 'Pinch the junction of the nose just below the hard part.' },
  { mark: 'd', text: 'If available put ice piece over the nose or a wet cloth.' },
  { mark: 'e', text: 'Warn him not to blow the nose.' },
  { mark: 'f', text: 'Do not block the nostrils.' },
  { mark: 'g', text: 'Arrange medical aid.' },
]

const earTreat: Item[] = [
  { mark: 'a', text: 'Place the victim on his back.' },
  { mark: 'b', text: 'Do not block the ear passages' },
  {
    mark: 'c',
    text: 'If one ear is bleeding turn the head to the same side from which blood is coming out, and see that the affected ear is down.',
  },
  {
    mark: 'd',
    text: 'If both ears are bleeding, keep face upward and head little bit low for free drainage of blood and raise the legs.',
  },
  { mark: 'e', text: 'Do not block the ear.' },
  { mark: 'f', text: 'Arrange medical aid.' },
]

const internalSymptoms = [
  'Giddiness.',
  'Skin becomes pale, cold and clammy.',
  'Pulse gets rapid but very weak.',
  'Sweating, thirsty, feels vomiting sensation.',
  'Becomes unconscious.',
]

const internalTreat: Item[] = [
  {
    mark: '1',
    text: 'If the person is unconscious, check air-way, breathing and circulation of blood. If any failure is noticed, restore them.',
  },
  {
    mark: '2',
    text: 'Lay him on his back and raise the legs by using pillow to enable the blood supply to reach the brain.',
  },
  {
    mark: '3',
    text: 'If he is conscious lay him on his back and raise the legs by using pillow to enable the blood supply to the brain.',
  },
  { mark: '4', text: 'Shift him to hospital as early as possible.' },
]

const headSymptoms = [
  'Giddiness.',
  'Skin becomes pale, cold and clammy.',
  'Pulse gets rapid but very weak.',
  'Sweating, thirsty, feels vomiting sensation.',
  'Become unconscious.',
]

const headTreat: Item[] = [
  { mark: '1', text: 'Ask the person not to blow his nose. Do not pack ear or nose.' },
  { mark: '2', text: 'Lay the person on the affected side. Ensure tongue does not fall back.' },
  { mark: '3', text: 'If any ear bleeding noticed, do not block the ear passage.' },
]

const burnCauses = [
  'Dry heat – such as fire / flame',
  'Friction – touching speedy moving objects',
  'Corrosive (burning nature) chemicals like acids / alkalis',
  'Touching an object which was charged with high tension electric current.',
]

const degrees: Item[] = [
  { mark: '1st', title: 'degree', text: 'Redness of skin, blister formation' },
  { mark: '2nd', title: 'degree', text: 'Internal tissue damage' },
  { mark: '3rd', title: 'degree', text: 'Complete charring of part.' },
]

const burnTreat: Item[] = [
  {
    mark: 'a',
    text: "If a person's cloth catches fire do not allow him to run. Pour plenty of water or gently place him on ground and roll him slowly to put on the flames.",
  },
  {
    mark: 'b',
    text: 'Cool and clean the affected area with wet cloth / cotton or flood with water or dip the affected area into water, if it is possible.',
  },
  {
    mark: 'c',
    text: 'Remove bangles, rings, watches immediately, as otherwise it may not be possible to remove them later.',
  },
  { mark: 'd', text: 'Remove the burnt cloths by cutting those not sticking to the skin.' },
  { mark: 'e', text: 'Cover the area preferably with clean cloth but do not disturb blisters.' },
  { mark: 'f', text: 'Do not apply antiseptic cream for major burns' },
  {
    mark: 'g',
    text: 'If he is conscious give water with pinch of salt to make good lost salt and water. Weak tea with more sugar also may be given if he is not a diabetic patient.',
  },
]

const injuryDefs: Item[] = [
  { mark: 'a', title: 'Fracture', text: 'is breakage, crack / bend of a bone.' },
  { mark: 'b', title: 'Dislocation', text: 'is displacement of one or more bones from joint.' },
  { mark: 'c', title: 'Sprain', text: 'is wrenching tearing of cartilage near a movable joint.' },
  { mark: 'd', title: 'Strain', text: 'is over lapping of muscles at a particular place.' },
  { mark: 'e', title: 'Cramp', text: 'is sudden painful involuntary contraction of voluntary muscles.' },
]

const fractureTypes: Item[] = [
  {
    mark: 'a',
    title: 'Simple Fracture',
    text: 'means the broken ends of the bone do not come out by opening the skin and thus remain inside only.',
  },
  {
    mark: 'b',
    title: 'Compound Fracture',
    text: 'means the broken ends of the bone come out by opening the skin and the fractured bone is in contact with outside air as a result of an injury.',
  },
  {
    mark: 'c',
    title: 'Complicated Fracture',
    text: 'means the fractured bone damages an important internal organ like the brain, a major blood vessel, the spinal cord, lungs, lever, spleen etc.',
  },
]

const fractureTreat: Item[] = [
  {
    mark: 'a',
    text: 'Immobalise and support the affected part/limb by means of Splints, Bandages/Slings etc.',
  },
  { mark: 'b', text: 'It is important to immobilize the area both above and below the injured bone.' },
  { mark: 'c', text: 'Give pain relievers and treat for shock, if necessary.' },
  {
    mark: 'd',
    text: 'Ice packs can be applied to reduce pain and swelling (not to be placed directly over the wound.',
  },
  { mark: 'e', text: 'Arrange medical aid as early as possible.' },
]

const gasTreat = [
  'Take the person to a safe place and start artificial respiration, if necessary.',
  'Before entering into room, assure proper ventilation and the First Aider should take the precaution of covering his face with wet cloth.',
  'Shift the victim to the hospital as early as possible.',
]

const swallowTreat: Item[] = [
  {
    mark: 'a',
    text: 'Act quickly and collect poison or container and send messenger for Doctor. Before Doctor arrives, check whether he is conscious or not. If unconscious, check air way, breathing and circulation. If there is no breathing, start artificial respiration and if there is no pulse start CPR.',
  },
  {
    mark: 'b',
    text: 'If conscious, dilute the poison by making him to drink more water, milk, tender coconut, white portion of the raw egg.',
  },
  { mark: 'c', text: 'If the poison is corrosive in nature, do not induce vomiting.' },
  {
    mark: 'd',
    text: 'Neutralize the poison by giving antidotes. For acids – chalk powder mixed in water and for alkalis – lemon juice.',
  },
  {
    mark: 'e',
    text: 'If the poison is non corrosive such as pesticides, excess dose of sleeping pills, mosquito killers, rat killers etc. induce the person to vomit by tickling or by giving large quantity of concentrated salt water.',
  },
]

const snakeBite = [
  'Tie rubber (Constriction) bandage (if the bite took place on legs / hands) above the wound towards the heart side. This must be released at regular intervals.',
  'Wash the area immediately with flow of water.',
  'Reassure the victim and try to allay his fear.',
  "Don't allow him to run or walk.",
  'Treat the wound.',
  'Treat for shock.',
  'Give artificial respiration if there are any signs of failure of breathing.',
  'Arrange medical aid or carry the person to the doctor.',
]

const dogBite = [
  'Wash the bitten area with soap water and with antiseptic solution.',
  'Encourage bleeding and do not cover the wound.',
  'Collect information about dog and dog bite whether as it is pet / stray dog; and whether it is a provoking / non provoking bite.',
  'Arrange medical aid.',
]

const scorpionBite = [
  'Wash the bitten area.',
  'Apply sodium bi-carbonate or potassium permanganate and sodium bi-carbonate mixture on the bitten area.',
  'Arrange medical aid.',
]

const drowning = [
  'Remove the person from the water.',
  'Lay him on the ground on his stomach and turn the head to one side.',
  'Apply pressure on the back (waist portion) or raise the belly so that the water in the lungs comes out.',
  'Once lungs are vacated, breathing will start. If it has not started, give artificial respiration to restart the breathing.',
  'Arrange medical aid.',
]

const unconsciousTreat = [
  'Ensure abundant supply of fresh air.',
  'If breathing stops or appears to be failing, start artificial respiration.',
  'If breathing is not noisy, keep face upward and head and shoulders to be raised slightly.',
  'If breathing is noisy keep in recovery position.',
  'Undo all tight clothing, especially around neck and chest.',
  'Apply the specific treatment for the cause.',
  'Wrap the victim in a blanket.',
  'Do not leave the casualty alone.',
  'Do not attempt to give food / fluids while in unconscious through mouth.',
  'Shift him to hospital.',
]

const fitSigns = [
  'Suddenly loses consciousness.',
  'Sometimes remain rigid with flush face.',
  'Convulsions start with froth at mouth.',
  'Pulse will be in bouncing condition.',
  'Body becomes stiff.',
]

const fitTreat = [
  'Do not stop convulsions by force.',
  'Try to remove hard articles away from the victim.',
  'Wipe away the froth from his mouth.',
  'Keep careful watch for a possible failure of breathing and heart.',
  'Wait till he comes to a normal condition.',
  'Protect the tongue by placing soft material between the teeth.',
  'Once he becomes normal, advice the casualty to see the doctor.',
  'Do not keep any metal in to the hands and do not pour water.',
]

export default function FirstAidPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/accident-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Accident Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-rose-600 via-red-600 to-orange-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">First Aid</h1>
          <p className="mt-2 text-sm font-semibold text-rose-50">Appendix - II</p>
        </header>

        <Card>
          <Head mark="1" title="DEFINITION" color={colors[0]} />
          <p className="mt-3 text-[15px] leading-7">
            The immediate treatment given to the injured in an accident or sudden illness before the arrival of the
            doctor is called first aid.
          </p>
          <h2 className="mt-4 text-[15px] font-semibold leading-7 text-rose-800">Aim / Objectives</h2>
          <Items items={aims} color={colors[0]} />
        </Card>

        <Card>
          <h2 className="text-[15px] font-semibold leading-7 text-sky-800">CONTENTS OF THE FIRST AID BOX</h2>
          <ul className="mt-3 space-y-3">
            {boxItems.map(([mark, name, qty]) => (
              <li key={name} className="flex items-start gap-3 rounded-xl bg-slate-50 px-3 py-3">
                <Badge mark={mark} color={colors[1]} />
                <div>
                  <p className="text-[15px] font-semibold leading-7">{name}</p>
                  <p className="text-[15px] leading-7">
                    Quantity: <span className="font-semibold text-sky-800">{qty}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <h2 className="text-[15px] font-semibold leading-7 text-emerald-800">
            TYPES OF ACCIDENT RELIEF MEDICAL EQUIPMENT
          </h2>
          <p className="mt-3 text-[15px] leading-7">
            With a view to provide prompt medical aid, the following types of accident relief medical equipments are
            provided on the railways:
          </p>
          <Items items={equipment} color={colors[2]} />
          <div className="mt-4 rounded-xl bg-amber-50 px-4 py-3">
            <p className="text-[15px] font-semibold leading-7 text-amber-950">Special Note</p>
            <p className="mt-1 text-[15px] leading-7 text-amber-950">
              This box contains 49 items and this is to be utilized for giving medical aid to the passengers by a doctor
              only.
            </p>
          </div>
        </Card>

        <Card>
          <Head mark="3.1" title="Utilization of contents of First Aid Box" color={colors[4]} />
          <Items items={boxUse} color={colors[4]} />
        </Card>

        <Card>
          <h2 className="text-[15px] font-semibold leading-7 text-orange-800">STEPS TO RENDER EFFECTIVE HELP</h2>
          <h3 className="mt-3 text-[15px] font-semibold leading-7 text-slate-900">D-R-A-B-C METHODOLOGY</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {drabc.map(([mark, word]) => (
              <li key={mark} className="flex items-center gap-2 rounded-xl bg-orange-50 px-3 py-2">
                <Badge mark={mark} color={colors[7]} />
                <p className="text-[15px] leading-7">{word}</p>
              </li>
            ))}
          </ul>
          <Items items={drabcSteps} color={colors[7]} />
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <Badge mark="A" color={colors[5]} />
            <div className="min-w-0">
              <Head mark="4.4" title="AIRWAY" color={colors[5]} />
              <p className="mt-3 text-[15px] font-semibold leading-7">Airway Management</p>
              <p className="mt-2 text-[15px] leading-7">
                Airway may get blocked due to: Tongue falling back or Foreign body in the airway To check airway
              </p>
              <Dots lines={airwaySteps} dot="bg-cyan-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <Badge mark="B" color={colors[6]} />
            <div className="min-w-0">
              <Head mark="4.5" title="Breathing" color={colors[6]} />
              <p className="mt-3 text-[15px] font-semibold leading-7">Respiratory Assessment</p>
              <Dots lines={breathingSteps} dot="bg-indigo-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <Badge mark="C" color={colors[8]} />
            <div className="min-w-0">
              <Head mark="4.6" title="Circulation" color={colors[8]} />
              <p className="mt-3 text-[15px] font-semibold leading-7">Cardiac Assessment</p>
              <Dots lines={circulationSteps} dot="bg-teal-600" />
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-[15px] font-semibold leading-7 text-rose-800">ASPHYXIA (SUFFOCATION)</h2>
          <p className="mt-3 text-[15px] font-semibold leading-7">Definition</p>
          <p className="mt-2 text-[15px] leading-7">
            When lungs are not getting sufficient fresh air, important organs of the body, mainly the brain is deprived
            of oxygen. This is a dangerous condition called asphyxia.
          </p>
          <div className="mt-4">
            <Head mark="5.1" title="Causes" color={colors[0]} />
            <Dots lines={asphyxiaCauses} dot="bg-rose-500" />
          </div>
          <div className="mt-4">
            <Head mark="5.2" title="Signs and Symptoms of Asphyxia/Suffocation" color={colors[3]} />
            <Dots lines={asphyxiaSigns} dot="bg-amber-600" />
          </div>
          <div className="mt-4">
            <Head mark="5.3" title="General Treatment for Asphyxia" color={colors[2]} />
            <Dots lines={asphyxiaTreat} dot="bg-emerald-600" />
            <Note
              lines={[
                'Normal Breathing (Respiration) Rate 15 – 18 times per minute.',
                'Normal Heart Beat/pulse rate 72 times per minute.',
              ]}
            />
          </div>
          <div className="mt-4">
            <Head mark="5.4" title="Methods of Artificial Respiration" color={colors[1]} />
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-sky-50 px-4 py-3">
                <p className="text-[15px] font-semibold leading-7">Mouth to Mouth Method</p>
                <p className="text-[15px] leading-7">of Artificial Respiration</p>
              </div>
              <div className="rounded-xl bg-cyan-50 px-4 py-3">
                <p className="text-[15px] font-semibold leading-7">Mouth to Nose Method</p>
                <p className="text-[15px] leading-7">of Artificial Respiration</p>
              </div>
            </div>
          </div>
          <div className="mt-4">
            <Head mark="5.5" title="Mouth to Mouth Method of Artificial Respiration" color={colors[6]} />
            <Items items={mouthSteps} color={colors[6]} />
          </div>
          <div className="mt-4">
            <Head mark="5.6" title="Mouth to Nose Method of Artificial Respiration" color={colors[5]} />
            <p className="mt-3 text-[15px] leading-7">
              This method will be adopted only when mouth cannot be opened due to injury inside the mouth or jaw
              fracture or the person suffering with fits convulsions. In this method blow the air into the nose of the
              victim by closing the mouth of the victim with fingers.
            </p>
          </div>
          <div className="mt-4">
            <Head mark="5.7" title="WHEN THE HEART STOPS FUNCTIONING" color={colors[9]} />
            <p className="mt-3 text-[15px] leading-7">
              If the Heart is not working the following symptoms are noticed:
            </p>
            <Dots lines={heartSymptoms} dot="bg-fuchsia-600" />
            <Note
              lines={[
                'Even if the casualty is breathing but the breathing is not normal, it is wise to start artificial respiration.',
                'Do not begin heart compression until you are sure that the heart has stopped beating.',
              ]}
            />
          </div>
          <div className="mt-4">
            <Head mark="5.8" title="External Heart Compression or External Cardiac Massage" color={colors[7]} />
            <Items items={compression} color={colors[7]} />
            <p className="mt-4 text-[15px] font-semibold leading-7">If the treatment is effective:</p>
            <Items items={effective} color={colors[2]} />
          </div>
          <div className="mt-4">
            <Head mark="5.9" title="CPR (Cardio Pulmonary Resuscitation)" color={colors[0]} />
            <p className="mt-3 text-[15px] leading-7">
              If heart and breathing both have failed give CPR - Cardio Pulmonary Resuscitation: Give 30 heart
              compressions of cardiac massage, then two inflations of artificial respirations and repeat the process.
            </p>
          </div>
        </Card>

        <Card>
          <h2 className="text-[15px] font-semibold leading-7 text-violet-800">SHOCK</h2>
          <p className="mt-3 text-[15px] font-semibold leading-7">Definition</p>
          <p className="mt-2 text-[15px] leading-7">
            Shock is severe depression to vital functions of organs like brain, heart, lungs etc. due to less blood
            supply to the brain.
          </p>
          <div className="mt-4">
            <Head mark="1.1" title="Causes" color={colors[4]} />
            <Dots lines={shockCauses} dot="bg-violet-600" />
          </div>
          <div className="mt-4">
            <Head mark="1.2" title="Signs and Symptoms of Shock" color={colors[3]} />
            <Items items={shockSigns} color={colors[3]} />
          </div>
          <div className="mt-4">
            <Head mark="1.3" title="General Treatment for Shock" color={colors[2]} />
            <Items items={shockTreat} color={colors[2]} />
          </div>
        </Card>

        <Card>
          <h2 className="text-[15px] font-semibold leading-7 text-red-800">WOUNDS AND HEMORRHAGES (BLEEDINGS)</h2>
          <p className="mt-3 text-[15px] font-semibold leading-7">Definition</p>
          <p className="mt-2 text-[15px] leading-7">Wound is caused due to breakage of skin / tissue.</p>
          <div className="mt-4">
            <Head mark="2.1" title="Types of Wounds" color={colors[0]} />
            <Items items={woundTypes} color={colors[0]} />
          </div>
          <div className="mt-4">
            <Head mark="2.2" title="Types of Bleedings (Hemorrhages)" color={colors[9]} />
            <Dots lines={bleedings} dot="bg-rose-600" />
          </div>
          <div className="mt-4">
            <Head mark="2.3" title="According to the place of wound bleeding are two types" color={colors[1]} />
            <Dots lines={['External bleeding', 'Internal bleeding']} dot="bg-sky-600" />
          </div>
          <div className="mt-4">
            <Head mark="2.4" title="Danger of Wounds" color={colors[7]} />
            <Dots lines={woundDangers} dot="bg-orange-600" />
          </div>
          <div className="mt-4">
            <Head mark="2.5" title="Methods to arrest Bleeding" color={colors[6]} />
            <Items
              items={[
                {
                  mark: 'a',
                  title: 'Direct Pressure Method',
                  text: 'Whenever a person, has a bleeding wound which is free from any foreign body, direct pressure method is to be used for arresting the bleeding. Clean the surroundings of the wound. Put a dressing/pad and press the wound. Bleeding will cause.',
                },
                {
                  mark: 'b',
                  title: 'Indirect Pressure Method',
                  text: 'It is applied by two ways: By using Tourniquet bandage, By pressing Pressure Points. A Tourniquet bandage is used to stop bleeding for hands and legs only. It should be tied above the wound towards the heart in single bone area, and should be relaxed once in 15 minutes.',
                },
                {
                  mark: 'c',
                  title: 'Important Pressure Points',
                  text: 'For other parts pressure points to be pressed.',
                  points: pressurePoints,
                },
              ]}
              color={colors[6]}
            />
          </div>
          <div className="mt-4">
            <Head mark="2.6" title="General Treatment (First Aid) to Wounds" color={colors[2]} />
            <Items items={woundTreat} color={colors[2]} />
          </div>
          <div className="mt-4">
            <Head mark="2.7" title="Nose bleeding Treatment (Hemorrhage)" color={colors[5]} />
            <Items items={noseTreat} color={colors[5]} />
          </div>
          <div className="mt-4">
            <Head mark="2.8" title="Ear bleeding Treatment" color={colors[8]} />
            <Items items={earTreat} color={colors[8]} />
          </div>
          <div className="mt-4">
            <Head mark="2.9" title="Internal Bleeding" color={colors[3]} />
            <Items
              items={[
                { mark: 'a', title: 'Symptoms of internal bleeding', text: '', lines: [] },
              ]}
              color={colors[3]}
            />
            <Dots lines={internalSymptoms} dot="bg-amber-600" />
            <div className="mt-3">
              <Items items={[{ mark: 'b', title: 'Treatment for internal bleeding', text: '' }]} color={colors[7]} />
              <Items items={internalTreat} color={colors[7]} />
            </div>
          </div>
          <div className="mt-4">
            <Head mark="2.10" title="Head Injury" color={colors[4]} />
            <p className="mt-3 text-[15px] leading-7">
              As a result of head injury, blood and brain fluid may flow out of the nose, ear or mouth.
            </p>
            <Items items={[{ mark: 'a', title: 'Symptoms', text: '' }]} color={colors[4]} />
            <Dots lines={headSymptoms} dot="bg-violet-600" />
            <div className="mt-3">
              <Items items={[{ mark: 'b', title: 'Treatment', text: '' }]} color={colors[1]} />
              <Items items={headTreat} color={colors[1]} />
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-[15px] font-semibold leading-7 text-orange-800">BURNS AND SCALDS</h2>
          <p className="mt-3 text-[15px] font-semibold leading-7">Definition</p>
          <p className="mt-3 text-[15px] font-semibold leading-7">Burn:</p>
          <p className="text-[15px] leading-7">is an injury caused by</p>
          <Dots lines={burnCauses} dot="bg-orange-600" />
          <p className="mt-4 text-[15px] font-semibold leading-7">Scald:</p>
          <p className="text-[15px] leading-7">is an injury caused by moist heat such as</p>
          <Dots lines={['hot water, milk, oil, tar, steam etc.']} dot="bg-amber-600" />
          <div className="mt-4">
            <Head mark="3.1" title="Degrees of burns" color={colors[7]} />
            <Items items={degrees} color={colors[7]} />
          </div>
          <div className="mt-4">
            <Head mark="3.2" title="General treatment for burns and scalds" color={colors[0]} />
            <Items items={burnTreat} color={colors[0]} />
          </div>
        </Card>

        <Card>
          <h2 className="text-[15px] font-semibold leading-7 text-indigo-800">
            FRACTURE, DISLOCATION, SPRAIN AND CRAMP
          </h2>
          <p className="mt-3 text-[15px] font-semibold leading-7">Definitions</p>
          <Items items={injuryDefs} color={colors[6]} />
          <div className="mt-4">
            <Head mark="4.1" title="Causes of Fractures" color={colors[1]} />
            <Dots lines={['Direct force', 'indirect force', 'muscular contraction']} dot="bg-sky-600" />
          </div>
          <div className="mt-4">
            <Head mark="4.2" title="Signs and Symptoms for Identification of Fracture" color={colors[3]} />
            <Dots
              lines={[
                'Pain',
                'Swelling',
                'Loss of power',
                'Deformity (change in shape or size)',
                'Tenderness (sever pain by gentle touch)',
              ]}
              dot="bg-amber-600"
            />
          </div>
          <div className="mt-4">
            <Head mark="4.3" title="Types of Fractures" color={colors[4]} />
            <Items items={fractureTypes} color={colors[4]} />
          </div>
          <div className="mt-4">
            <Head mark="4.4" title="General Treatment for Fractures" color={colors[2]} />
            <Items items={fractureTreat} color={colors[2]} />
          </div>
          <div className="mt-4">
            <Head mark="4.5" title="Sprain and Strain Treatment" color={colors[8]} />
            <Dots
              lines={[
                'Place in suitable position and put firm bandage and in case of strain wet it with water frequently.',
                'Arrange medical aid.',
              ]}
              dot="bg-teal-600"
            />
          </div>
        </Card>

        <Card>
          <h2 className="text-[15px] font-semibold leading-7 text-fuchsia-800">POISONS</h2>
          <p className="mt-3 text-[15px] font-semibold leading-7">Definition</p>
          <p className="mt-2 text-[15px] leading-7">
            Any substance (liquid, solid or gas) which enters into the body in sufficient quantity and which is harmful
            to the body and has power to injure health or destroy life is called poison.
          </p>
          <Items
            items={[
              {
                mark: 'a',
                title: 'Gaseous Poisons',
                text: 'These into the body through breathing.',
              },
            ]}
            color={colors[9]}
          />
          <p className="mt-3 text-[15px] font-semibold leading-7">Treatment:</p>
          <Dots lines={gasTreat} dot="bg-fuchsia-600" />
          <div className="mt-4">
            <Items
              items={[
                {
                  mark: 'b',
                  title: 'Swallowed Poisons',
                  text: 'These into the body through mouth.',
                },
              ]}
              color={colors[4]}
            />
            <p className="mt-3 text-[15px] font-semibold leading-7">Treatment:</p>
            <Items items={swallowTreat} color={colors[4]} />
          </div>
        </Card>

        <Card>
          <h2 className="text-[15px] font-semibold leading-7 text-emerald-800">SNAKE / DOG / SCORPION BITE TREATMENT</h2>
          <Items items={[{ mark: 'a', title: 'Snake bite', text: '' }]} color={colors[2]} />
          <Dots lines={snakeBite} dot="bg-emerald-600" />
          <div className="mt-4">
            <Items items={[{ mark: 'b', title: 'Dog bite', text: '' }]} color={colors[3]} />
            <Dots lines={dogBite} dot="bg-amber-600" />
          </div>
          <div className="mt-4">
            <Items items={[{ mark: 'c', title: 'Scorpion bite', text: '' }]} color={colors[7]} />
            <Dots lines={scorpionBite} dot="bg-orange-600" />
          </div>
          <div className="mt-4">
            <Items items={[{ mark: 'd', title: 'Drowning', text: '' }]} color={colors[1]} />
            <Dots lines={drowning} dot="bg-sky-600" />
          </div>
        </Card>

        <Card>
          <h2 className="text-[15px] font-semibold leading-7 text-cyan-800">UNCONSCIOUSNESS (INSENSIBILITY)</h2>
          <p className="mt-3 text-[15px] font-semibold leading-7">Definition</p>
          <p className="mt-2 text-[15px] leading-7">
            When sensory organs are not in working condition except in sleep, the condition is called unconsciousness.
            Unconsciousness is due to interruption of the brain action through some interference the functioning of the
            nervous system.
          </p>
          <div className="mt-4">
            <Head mark="1" title="Types of Unconsciousness" color={colors[5]} />
            <Dots lines={['Stupor (partial)', 'Coma (complete)']} dot="bg-cyan-600" />
          </div>
          <div className="mt-4">
            <Head mark="2" title="Treatment" color={colors[6]} />
            <Dots lines={unconsciousTreat} dot="bg-indigo-600" />
          </div>
        </Card>

        <Card>
          <h2 className="text-[15px] font-semibold leading-7 text-violet-800">EPILEPSY (FITS)</h2>
          <div className="mt-4">
            <Head mark="1" title="Signs and Symptoms" color={colors[4]} />
            <Dots lines={fitSigns} dot="bg-violet-600" />
          </div>
          <div className="mt-4">
            <Head mark="2" title="Treatment" color={colors[0]} />
            <Dots lines={fitTreat} dot="bg-rose-600" />
          </div>
        </Card>
      </div>
    </div>
  )
}
