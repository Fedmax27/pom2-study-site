/* 14.3 Approach to Head Injuries · Neuro · engine v2 (2026-12-12). Spec: qbank/WRITING.md */
(function () {
  const L = "w14-head-injuries";

  Q2.order({ id: "n14-head-injuries-01", lec: L, ref: "#initial",
    q: "<p>Ravi Menon, 25, was the driver in a high-speed crash. Paramedics bring him in on a spine board in a cervical collar. He groans to pain, his breathing is snoring and his BP is 94/58.</p><p>Put the first steps of his ED care in order.</p>",
    options: [
      "Intubate with manual in-line stabilization of the neck",
      "Listen to both lungs to confirm the tube is ventilating them",
      "Place two large-bore IVs and send bloods, including clotting tests",
      "Score the GCS and examine the pupils",
      "Undress him fully and log-roll him to look for other injuries",
      "STAT non-contrast CT head"
    ],
    why: "Trauma care starts with the <b>primary survey</b> (ATLS), in order. <b>A</b>irway with C-spine precautions: snoring and a falling level of consciousness mean he needs a tube, placed with manual in-line traction so the neck doesn't move. <b>B</b>reathing: check both lungs after intubation. <b>C</b>irculation: he is hypotensive, so large-bore IVs and bloods, including tests for coagulopathy. <b>D</b>isability: the GCS and pupils. <b>E</b>xposure: find his other injuries. Only once he is stabilized does he go for the <b>STAT CT head</b>. A head-injured patient who dies of an obstructed airway or hidden bleeding never benefits from the scan." });

  Q2.sba({ id: "n14-head-injuries-02", lec: L, ref: "#initial", src: ["workbook-neuro-Q17", "workbook-neuro-Q83"],
    q: "<p>Agnes Kowalczyk, 63, is found confused at the bottom of her basement stairs with a cut on the back of her scalp. In the ED she says this is the worst headache of her life, and she vomits twice. GCS 13 (E3 V4 M6), pupils equal and reactive, BP 168/92, pulse 64. She takes no blood thinners. The resident wonders whether a ruptured aneurysm made her fall, and suggests a lumbar puncture to look for blood in the CSF.</p><p>What is the most appropriate next step?</p>",
    options: ["STAT non-contrast CT head", "Lumbar puncture now, before any imaging", "MRI of the brain and cervical spine", "Admit for neurological observations and scan only if her GCS falls", "EEG to look for an unwitnessed seizure"],
    a: 0,
    why: "She has a head injury with a <b>GCS below 15</b>, vomiting and a severe headache, so she needs a <b>STAT non-contrast CT head</b>: it is fast and shows any blood or mass that needs surgery. A <b>lumbar puncture</b> is never the first test after head trauma: with a possible mass lesion, removing CSF from below can set off herniation. If the CT is normal and a spontaneous aneurysmal bleed is still suspected, a lumbar puncture can follow, but only after the CT. MRI is too slow for the acute setting, and waiting for her GCS to fall before scanning wastes the time an expanding clot gives you. Trauma or not, the first test for blood in the head is the CT." });

  Q2.case({ id: "n14-head-injuries-03", lec: L, ref: "#severity", src: ["module-neuro-Q80", "module-neuro-Q81", "module-neuro-Q82", "hippo-neuro-Q61"],
    stem: "<p>Walter Ostrowski, 74, fell about 5 metres from a ladder and landed on the back of his head on a concrete driveway. He was comatose at the scene, and paramedics intubated him and put on a cervical collar. In the ED his eyes don't open to your voice or to a firm nail-bed press. With pain, both arms bend stiffly at the elbows and wrists onto his chest; he doesn't reach toward the stimulus or pull away from it.</p>",
    parts: [
      { type: "sba", ref: "#severity",
        q: "How should his GCS be recorded?",
        options: ["E1 V1 M3, a total of 5 (intubated)", "E1 V1 M4, a total of 6 (intubated)", "E2 V1 M3, a total of 6 (intubated)", "E1 V0 M3, a total of 4 (intubated)", "E1 V1 M2, a total of 4 (intubated)"],
        a: 0,
        why: "No eye opening, even to pain, is <b>E1</b>. An intubated patient can't speak, so verbal scores <b>1</b> (often written VT); the GCS has no zero, which rules out V0. Stiff flexion of the arms onto the chest is <b>abnormal (decorticate) flexion, M3</b>. Withdrawal (M4) is a normal-looking pull away from the pain, and extension (M2) is decerebrate posturing. His total of 5 is a <b>severe</b> head injury (3–8). Score the best response and always record the parts, because a total alone hides the intubation." },
      { type: "sata", ref: "#herniation",
        add: "<p>His pupils are 6 mm and fixed on both sides, and his corneal reflexes are absent. BP 212/114, pulse 46.</p>",
        q: "Which processes explain his coma, pupils, BP and pulse? Select all that apply.",
        options: ["Compression of both oculomotor nerves", "Compression of the medulla by herniating cerebellar tonsils", "Dysfunction of the reticular activating system", "Injury to the cervical spinal cord", "Compression of both facial nerves", "Compression of both abducens nerves"],
        a: [0, 1, 2],
        why: "His intracranial pressure is high and his brain is herniating. Fixed dilated pupils come from <b>oculomotor nerve compression</b> as the temporal lobes are pushed through the tentorial notch, and the coma from failure of the <b>reticular activating system</b>. High BP with a slow pulse is <b>Cushing's triad</b> (with irregular breathing), from <b>tonsillar herniation</b> compressing the medulla, which is soon fatal. A cervical cord injury causes neurogenic shock, with low BP, not high. Absent corneal reflexes reflect brainstem failure, not facial nerve compression. Stretched abducens nerves weaken eye abduction but explain none of these findings." },
      { type: "sata", ref: "#initial",
        q: "Which belong in his immediate management? Select all that apply.",
        options: ["Raise the head of the bed to about 30°", "IV mannitol or 3% saline", "STAT CT head", "Lumbar puncture to lower the pressure", "IV dexamethasone to reduce the brain swelling", "MRI of the cervical spine before the CT head"],
        a: [0, 1, 2],
        why: "These are the measures for <b>raised intracranial pressure</b>: keep the airway and the collar, raise the <b>head of the bed</b> about 30° to lower venous pressure, give an <b>osmotic agent</b> (mannitol or 3% saline) to draw water out of the brain, and get a <b>STAT CT head</b> to find a clot that needs surgery. A <b>lumbar puncture</b> is dangerous with a possible mass lesion, because lowering the pressure below the foramen magnum can pull the tonsils down. <b>Corticosteroids</b> treat vasogenic edema around tumours and have no role in traumatic brain injury. An MRI of the spine can wait: the collar protects the neck while the brain is the emergency." }
    ],
    wrap: "An intubated, comatose fall victim scores E1 V1 M3; fixed pupils and Cushing's triad mean herniation; treat raised pressure with head-up positioning, osmotherapy and a STAT CT, never a lumbar puncture or steroids." });

  Q2.sba({ id: "n14-head-injuries-04", lec: L, ref: "#severity",
    q: "<p>Mira Haddad, 34, came off her mountain bike onto a rock. In the ED she opens her eyes when you speak to her. She talks in full sentences but thinks it is 2019 and that she is at home. When you squeeze her trapezius, she reaches up and pushes your hand away.</p><p>Which best describes her GCS and the severity of her head injury?</p>",
    options: ["GCS 12, a moderate head injury", "GCS 13, a mild head injury", "GCS 11, a moderate head injury", "GCS 14, a mild head injury", "GCS 8, a severe head injury"],
    a: 0,
    why: "Eyes opening to voice is <b>E3</b>. Speaking in sentences while disoriented is <b>confused speech, V4</b>; inappropriate words (V3) would be random words that don't make a conversation. Reaching to push the painful stimulus away is <b>localizing, M5</b>; simply pulling the limb away would be withdrawal (M4). That makes <b>GCS 12</b>, a <b>moderate</b> head injury (9–12). Mild is 13–14, severe 3–8, and only 15 is minor. The trap is to call her mild because she is talking: the GCS, not the impression, grades the injury and predicts the outcome." });

  Q2.sba({ id: "n14-head-injuries-05", lec: L, ref: "#types",
    q: "<p>Tomas Novak, 23, was kicked in the head during an assault last night. In the ED he is alert with GCS 15 and a normal neurological exam. He has bruising around both eyes and behind his left ear, blood behind his left eardrum, and clear, salty fluid drips from his nose when he leans forward. His CT head, including bone windows, shows no fracture and no bleeding. The resident plans to discharge him because the CT is normal.</p><p>Which concern should most change this plan?</p>",
    options: ["A basilar skull fracture with a CSF leak, which risks meningitis", "Raised intracranial pressure, shown by the bruising around both eyes", "An evolving epidural hematoma from a torn middle meningeal artery", "Diffuse axonal injury, shown by the clear fluid from his nose", "An orbital floor fracture that needs urgent surgical repair"],
    a: 0,
    why: "<b>Raccoon eyes</b>, a <b>Battle sign</b> behind the ear, <b>hemotympanum</b> and clear fluid from the nose (<b>CSF rhinorrhea</b>) are the signs of a <b>basilar skull fracture</b>, and these fractures often don't show on CT. The leak is an open path from the nose or ear to the subarachnoid space, so the risk is <b>meningitis</b>: he needs observation, not discharge on the strength of a normal scan. The bruising around his eyes is blood tracking from the skull base, not a sign of raised pressure. An epidural would show on the CT, and diffuse axonal injury causes coma, not rhinorrhea. Trust the clinical signs over a normal CT." });

  Q2.match({ id: "n14-head-injuries-06", lec: L, ref: "#types", src: ["new-neuro-Q9", "new-neuro-Q10", "new-neuro-Q11", "workbook-neuro-Q16", "workbook-neuro-Q82"],
    q: "<p><b>Traumatic brain injuries.</b> For each patient, choose the injury that best explains the findings.</p>",
    options: ["Acute epidural hematoma", "Acute subdural hematoma", "Cerebral contusions", "Concussion", "Diffuse axonal injury", "Traumatic intracerebral hemorrhage", "Traumatic subarachnoid hemorrhage"],
    items: [
      { ref: "#diffuse", q: "Derek, 41, was the driver in a high-speed rollover. His GCS was 4 at the scene and he is still in a coma 3 weeks later. His CT showed scalp swelling and only a few tiny bright dots at the junction of grey and white matter and in the corpus callosum, with no collection.", a: 4,
        why: "Coma from the scene that persists, with a <b>nearly normal CT</b> showing tiny <b>petechial hemorrhages</b> at the grey–white junction and corpus callosum, is <b>diffuse axonal injury</b>: rotational acceleration shears axons throughout the brain." },
      { ref: "#diffuse", q: "Leila, 45, was thrown from her motorcycle at highway speed and had a GCS of 5 at the scene. Her CT shows thin bright blood filling the sulci over both hemispheres and outlining the basal cisterns, with no collection against the skull.", a: 6,
        why: "Blood in the <b>sulci and cisterns</b> lies in the subarachnoid space: a <b>traumatic subarachnoid hemorrhage</b> from pial vessels torn by acceleration, often alongside diffuse axonal injury. A ruptured berry aneurysm puts blood in the same space, but here the cause is the crash." },
      { ref: "#ich-contusion", q: "Colin, 36, was trapped in his car for 3 hours after a crash, had a GCS of 3 at the scene and died on arrival. At autopsy a single large, well-defined bleed fills the left frontal lobe, and the brain around it looks normal.", a: 5,
        why: "One large, <b>confluent</b>, well-defined bleed within the brain, with normal tissue around it, is a <b>traumatic intracerebral hemorrhage</b>, usually frontal or temporal, from deceleration or contact. Contusions are patchy, mixed with edema and usually multiple." }
    ],
    why: "Ask where the blood is: outside the brain (epidural, subdural), on its surface (subarachnoid), inside it as one clot (intracerebral) or as patchy bruises (contusions), or as tiny shearing bleeds (diffuse axonal injury)." });

  Q2.sba({ id: "n14-head-injuries-07", lec: L, ref: "#epidural", src: ["new-neuro-Q7", "hippo-neuro-Q66"],
    q: "<p>Dylan Price, 18, drove into a pole after a party. Witnesses say he was knocked out for about a minute, then walked around, talked and argued with police for the next 3 hours. In the ED he is now hard to rouse: he opens his eyes only to pain, mumbles words that don't fit the question and localizes to pain. His right pupil is 6 mm and sluggish, his left is 3 mm and brisk, and his left arm drifts down. He smells of alcohol, and his serum ethanol is 41 mmol/L (normal 0). The nurse thinks he is sleeping it off.</p><p>What best explains his decline?</p>",
    options: ["Epidural hematoma", "Alcohol intoxication", "Diffuse axonal injury", "Acute subdural hematoma", "Concussion"],
    a: 0,
    why: "A brief loss of consciousness, a <b>lucid interval</b> of hours, then a falling level of consciousness with an <b>ipsilateral dilated pupil</b> and <b>contralateral weakness</b> is the story of an <b>epidural hematoma</b>: a contact injury tears a dural vessel and the blood builds up until the temporal lobe herniates. Alcohol can explain drowsiness but never an unequal pupil or a one-sided drift, so it must not delay the CT. Diffuse axonal injury causes coma from the scene, not a lucid interval. An acute subdural classically leaves the patient comatose from the start, and concussion has no focal signs. Never blame alcohol for a falling level of consciousness after a head injury." });

  Q2.case({ id: "n14-head-injuries-08", lec: L, ref: "#epidural", src: ["new-neuro-Q5", "new-neuro-Q6", "reviews-neuro-Q14"],
    stem: "<p>Ethan Morrison, 19, was thrown from a car in a high-speed head-on crash. He was found unresponsive beside the road, but in the ambulance he woke up, answered questions, obeyed commands and moved all four limbs. Two hours after the crash he becomes hard to rouse in the ED. His right pupil is 7 mm and non-reactive and his left is 3 mm and reactive. He has a dense left hemiplegia, and his left arm flexes stiffly to pain. BP 166/94, pulse 54, with pauses in his breathing.</p>",
    parts: [
      { type: "sba", ref: "#herniation",
        q: "Which herniation best explains his right pupil and left-sided weakness?",
        options: ["Right uncal herniation", "Left uncal herniation", "Right subfalcine herniation", "Left subfalcine herniation", "Tonsillar herniation"],
        a: 0,
        why: "<b>Uncal (transtentorial) herniation</b> pushes the medial temporal lobe over the edge of the tentorium onto the <b>same-side oculomotor nerve</b>, so the pupil on the side of the mass dilates first (later the eye rests down and out), and onto the cerebral peduncle, whose corticospinal fibres cross lower down, so the weakness is <b>contralateral</b>. A right pupil with a left hemiplegia means a right-sided mass. Subfalcine herniation compresses the anterior cerebral artery and weakens a leg; it doesn't blow a pupil. His BP, pulse and breathing warn that <b>tonsillar herniation</b> may follow, but the tonsils compress the medulla, not the third nerve." },
      { type: "sba", ref: "#epidural",
        add: "<p>He is intubated with in-line stabilization of his neck, the head of the bed is raised and mannitol is running. The STAT CT shows a 3-cm lens-shaped bright collection over the right temporal lobe, beneath a temporal bone fracture, with midline shift.</p>",
        q: "What is the most appropriate next step?",
        options: ["Emergency craniotomy to evacuate the hematoma", "ICU admission and a repeat CT in 24 to 48 hours", "Lumbar puncture to lower the intracranial pressure", "IV dexamethasone to shrink the swelling around the clot", "More mannitol, operating only if the left pupil also dilates"],
        a: 0,
        why: "This is a <b>herniating epidural hematoma</b>, and the treatment is an <b>emergency craniotomy</b> to remove the clot. Any symptomatic epidural goes to surgery (as does an asymptomatic one over 1 cm); only a very small one is watched. Mannitol and head elevation only buy time, and waiting for the second pupil means waiting for brainstem damage. A repeat CT at 24–48 hours is how evolving contusions are followed. A lumbar puncture with a mass lesion can precipitate herniation, and steroids have no role in traumatic brain injury." },
      { type: "sba", ref: "#epidural",
        add: "<p>The clot is removed within the hour, and he is extubated the next day.</p>",
        q: "His mother asks how he is likely to do. Which reply best fits his injury?",
        options: ["A full recovery is likely, because the clot pressed on the brain from outside", "He is likely to stay disabled, because his coma at the scene points to diffuse axonal injury", "He is likely to stay disabled, because a fixed pupil means permanent midbrain damage", "His outlook is the same as an older man's with an acute subdural of the same size", "A full recovery is likely, because the bleed was venous and under low pressure"],
        a: 0,
        why: "An <b>epidural hematoma</b> comes from a contact injury: a fracture tears a dural vessel, and the clot compresses the brain from outside. The brain itself is often little injured, which is why he was <b>lucid</b> at first, and prompt evacuation often brings an <b>excellent recovery</b>. Brief unresponsiveness followed by lucidity argues against diffuse axonal injury, which causes persistent coma. A pupil that dilated from compression can recover once the pressure is relieved. The good outlook is not because the bleed was venous: an epidural is usually <b>arterial</b>, which is why it expands over hours. An <b>acute subdural</b> does worse because the acceleration that tears bridging veins also injures the brain beneath, and age over 65 adds to that." }
    ],
    wrap: "A lucid interval, then a blown pupil and contralateral hemiplegia, is an epidural hematoma herniating the uncus: craniotomy now, and the outlook is often excellent." });

  Q2.sba({ id: "n14-head-injuries-09", lec: L, ref: "#epidural", src: ["workbook-neuro-Q15"],
    q: "<p>Kwame Mensah, 26, was hit with a bottle just above his right ear in a bar fight and fell to the floor. His friends say he was 'out of it' for a few minutes. In the ED he is alert with GCS 15 and a headache. His CT shows a lens-shaped bright collection over the right temporal lobe beneath a fracture of the temporal bone; the collection stops at the suture lines.</p><p>Which vessel is most likely bleeding?</p>",
    options: ["Middle meningeal artery", "Bridging veins between the cortex and a dural sinus", "Pial vessels on the surface of the brain", "A berry aneurysm in the circle of Willis", "Small penetrating arteries deep in the brain"],
    a: 0,
    why: "A <b>lens-shaped (biconvex)</b> collection that stops at the sutures lies between the skull and the dura: an <b>epidural hematoma</b>. The dura is fixed tightly at the sutures, so the blood bulges inward instead of spreading. A fracture across the thin temporal bone near the pterion tears the <b>middle meningeal artery</b>, the commonest source (meningeal veins, diploic veins or a dural sinus can also bleed). Torn <b>bridging veins</b> make a crescent-shaped subdural that crosses sutures. Pial vessels bleed into the sulci, and an aneurysm causes a spontaneous subarachnoid bleed. His spell of confusion, then alertness, may be the start of a lucid interval, so he must be watched closely." });

  Q2.sba({ id: "n14-head-injuries-10", lec: L, ref: "#subdural", src: ["workbook-neuro-Q18"],
    q: "<p>Mateo Rivera, 26, was hit with a bottle just above his right ear in a bar fight and fell to the floor. His friends say he was 'out of it' for a few minutes. In the ED he is alert with GCS 15 and a headache. His CT shows a thin crescent-shaped bright collection spreading over the whole right hemisphere and crossing the suture lines; there is no fracture.</p><p>Which vessel is most likely bleeding?</p>",
    options: ["Middle meningeal artery", "Bridging veins between the cortex and a dural sinus", "Pial vessels on the surface of the brain", "A berry aneurysm in the circle of Willis", "Small penetrating arteries deep in the brain"],
    a: 1,
    why: "A <b>crescent-shaped</b> collection that hugs the whole hemisphere and <b>crosses suture lines</b> lies at the dura–arachnoid interface: an <b>acute subdural hematoma</b>. It comes from <b>bridging veins</b> torn as the brain moves inside the skull in acceleration–deceleration, here the fall to the floor. The middle meningeal artery bleeds between skull and dura, where the sutures hold the dura down and the clot becomes lens-shaped, and it usually needs a fracture, which he doesn't have. Pial vessels cause subarachnoid blood in the sulci. The same blow can cause either bleed: the shape on CT, not the story, tells you which." });

  Q2.pick({ id: "n14-head-injuries-11", lec: L, ref: "#epidural",
    q: "<p>You are the neurosurgery resident on call, reviewing six head-injured adults in the ED tonight.</p><p>Choose the 3 who need an operation to evacuate their clot.</p>",
    options: [
      "Alicia, 34: epidural hematoma 18 mm thick; GCS 15, no deficits",
      "Ben, 29: epidural hematoma 9 mm thick; GCS falling from 15 to 12, left pupil dilating",
      "Gus, 58: large temporal intracerebral hemorrhage with midline shift; GCS falling from 13 to 9",
      "Carl, 41: epidural hematoma 4 mm thick; GCS 15, no deficits",
      "Dana, 38: three small frontal contusions without shift; GCS 14, no deficits",
      "Eli, 47: small deep traumatic intracerebral hemorrhage without shift; GCS 15, no deficits"
    ],
    a: [0, 1, 2],
    why: "Surgery depends on symptoms and size. An <b>epidural hematoma</b> needs evacuation if it is <b>symptomatic</b>, whatever its thickness (Ben: falling GCS and a dilating pupil), or if it is <b>over 1 cm</b> thick even without symptoms (Alicia). Only a very small, asymptomatic one like Carl's is managed conservatively, with close watching and repeat imaging. A traumatic <b>intracerebral hemorrhage</b> needs surgery when it is large with shift, falling consciousness or deficits (Gus), but a small deep one without shift (Eli) is managed without surgery. Small contusions without mass effect (Dana) are watched with a repeat CT, because they evolve." });

  Q2.sba({ id: "n14-head-injuries-12", lec: L, ref: "#subdural", src: ["new-neuro-Q8"],
    img: "assets/images/week-14/head-injuries/asdh-ct.jpg", alt: "Lecture slide with a case summary and an axial non-contrast CT of the head.",
    q: "<p>Gerald Lapointe, 75, slipped on an icy sidewalk and struck his head 90 minutes ago. He was comatose at the scene. In the ED his right pupil is fixed and dilated, and his arms and legs extend stiffly to pain. His family wants full treatment. His CT head is shown.</p><p>What is the most appropriate next step?</p>",
    options: ["Emergency craniotomy to remove the clot", "A repeat CT in 24 to 48 hours to see if it grows", "Burr-hole drainage once the clot liquefies in a few weeks", "IV dexamethasone to reduce the brain swelling", "Observation with hourly neurological checks"],
    a: 0,
    why: "The CT shows a <b>crescent-shaped</b> bright collection along the whole right hemisphere with <b>midline shift</b>: an <b>acute subdural hematoma</b> from bridging veins torn as his head struck the ground. His blown right pupil and extensor posturing mean it is already herniating. Mortality from an acute subdural falls sharply if the clot is removed by <b>craniotomy within 4 hours</b> of the injury, so time is the one factor still in the team's hands (his age and low GCS are not). Burr holes suit a liquefied chronic subdural, not fresh clot. A repeat CT at 24–48 hours is for contusions, and steroids have no role in head injury." });

  Q2.sba({ id: "n14-head-injuries-13", lec: L, ref: "#diffuse", src: ["module-neuro-Q83"],
    q: "<p>Dorothy Bauer, 80, fell backward down her basement stairs and was comatose at the scene. Her CT showed a thin left acute subdural hematoma with slight midline shift, which was evacuated within 3 hours. A week later her GCS is still 6. A repeat CT shows no new blood, no contusions, no swelling and no shift, and an EEG shows diffuse slowing without seizure activity. Her oxygen level and BP never fell.</p><p>What best explains her persistent coma?</p>",
    options: ["Diffuse axonal injury", "Recurrent subdural bleeding", "Non-convulsive seizures", "Contrecoup frontal contusions", "Hypoxic brain injury"],
    a: 0,
    why: "Coma that persists after the clot is gone, with a <b>CT that looks nearly normal</b>, points to <b>diffuse axonal injury</b>. Acceleration–deceleration, the force that tore her bridging veins, also shears axons at the grey–white junction, corpus callosum and dorsolateral pons, and those small lesions are hard to see on CT. That is why an acute subdural so often comes <b>with</b> diffuse axonal injury, and why its mortality comes mostly from the underlying brain injury. The repeat CT excludes recurrent bleeding and contusions, the EEG excludes non-convulsive seizures, and she was never hypoxic. One mechanism often causes several injuries at once, so look for the others." });

  Q2.sba({ id: "n14-head-injuries-14", lec: L, ref: "#ich-contusion", src: ["new-neuro-Q12"],
    q: "<p>Martin Leduc, 43, fell backward off his bike and struck the back of his head on the road; he wasn't wearing a helmet. He was confused at the scene but never lost consciousness. Over the next week his wife says he has become rude and disinhibited, and he complains that his coffee has no smell.</p><p>Which injury best explains this picture?</p>",
    options: ["Contrecoup contusions of the frontal lobes", "Coup contusion of the occipital lobe", "Diffuse axonal injury of the corpus callosum", "Epidural hematoma over the temporal lobe", "Traumatic subarachnoid blood in the basal cisterns"],
    a: 0,
    why: "A blow to the back of the head stops the skull suddenly while the brain keeps moving and strikes the front of the skull: a <b>contrecoup</b> injury, <b>opposite</b> the impact. The frontal poles and orbitofrontal cortex rest on the rough floor of the anterior cranial fossa, so <b>frontal contusions</b> are common, causing <b>personality change and disinhibition</b>, and the olfactory nerves can tear at the cribriform plate, causing <b>loss of smell</b>. A coup contusion lies under the impact (occipital) and would affect vision, not behaviour. Diffuse axonal injury causes coma, and an epidural causes a lucid interval and then decline." });

  Q2.sata({ id: "n14-head-injuries-15", lec: L, ref: "#ich-contusion", src: ["hippo-neuro-Q62"],
    q: "<p>Priya Raman, 52, fell from a step stool and struck her right temple. In the ED she is drowsy but oriented, GCS 14, with no focal deficits. Her CT shows several patchy areas in the right frontal and temporal poles that mix bright and dark densities, with no midline shift and no collection against the skull.</p><p>Which are appropriate now? Select all that apply.</p>",
    options: ["Admit her for frequent neurological observations", "Repeat the CT head in 24 to 48 hours", "Craniotomy to remove the bruised tissue", "IV dexamethasone to reduce the swelling around them", "Discharge home, since the dark areas mean old injury", "Lumbar puncture to look for subarachnoid blood"],
    a: [0, 1],
    why: "Patchy areas that <b>mix bright blood with dark edema and necrosis</b>, usually several and frontal or temporal, are <b>cerebral contusions</b>; a traumatic intracerebral hemorrhage would be a single, well-defined, uniformly bright clot. Contusions <b>evolve</b>: they can swell or bleed later, so she is admitted for <b>neurological observations</b> and gets a <b>repeat CT at 24–48 hours</b>. Small contusions without mass effect don't need surgery; large ones with shift do. The dark areas are fresh edema, not old injury. Steroids have no role in head injury, and a lumbar puncture adds nothing and is risky with a mass lesion." });

  Q2.match({ id: "n14-head-injuries-16", lec: L, ref: "#herniation",
    q: "<p><b>Herniation after head injury.</b> For each patient, choose the structure whose compression best explains the new finding.</p>",
    options: ["Oculomotor nerve", "Abducens nerve", "Cerebral peduncle", "Medulla oblongata", "Anterior cerebral artery", "Posterior cerebral artery"],
    items: [
      { q: "Hamid, 50, has a large right frontal contusion that pushes the midline to the left. Today his left leg is weak, while his left arm and face are normal.", a: 4,
        why: "<b>Subfalcine herniation</b> pushes the cingulate gyrus under the falx, where it can kink the <b>anterior cerebral artery</b>. That artery supplies the medial motor strip for the leg, so the leg is weak and the arm spared; compressing the cerebral peduncle would weaken the arm and leg together." },
      { q: "Joanne, 61, survived a right uncal herniation from an acute subdural hematoma. As she wakes, she bumps into things on her left, and testing shows a left homonymous hemianopia.", a: 5,
        why: "The herniating uncus can trap the <b>posterior cerebral artery</b> against the tentorium, causing an occipital infarct and a contralateral <b>homonymous hemianopia</b>." },
      { q: "Kevin, 24, has a large traumatic hematoma in the posterior fossa. His BP climbs to 224/118, his pulse falls to 42, and his breathing becomes irregular, then stops.", a: 3,
        why: "<b>Tonsillar herniation</b> pushes the cerebellar tonsils through the foramen magnum onto the <b>medulla</b>, giving <b>Cushing's triad</b> (hypertension, bradycardia, irregular breathing or apnea) and then cardiorespiratory arrest." },
      { q: "Sanjay, 48, has diffuse brain swelling after a crash. He is drowsy but complains of double vision when he looks to either side, and neither eye moves fully outward.", a: 1,
        why: "As the brainstem is pushed down, the long, thin <b>abducens nerves</b> are stretched, weakening the lateral rectus on one or both sides: a false localizing sign. An oculomotor palsy would give a dilated pupil and a down-and-out eye." }
    ],
    why: "Descending herniation damages what it pushes against: cranial nerves III, IV and VI, the anterior and posterior cerebral arteries, the brainstem (Duret hemorrhages) and finally the medulla." });

  Q2.case({ id: "n14-head-injuries-17", lec: L, ref: "#concussion", src: ["new-neuro-Q13", "new-neuro-Q14", "new-neuro-Q15"],
    stem: "<p>Amira Saleh, 17, is in Grade 12 and plays competitive soccer. On a hot, humid July afternoon, after feeling well all game, she is struck on the back of the head by a hard-kicked ball. She doesn't lose consciousness, but at once she has a severe headache and nausea and feels 'foggy'. On the sideline 20 minutes later her GCS is 15 and her neurological exam is normal. She has no neck pain or tenderness, her temperature is 37.4 °C and she is drinking well.</p>",
    parts: [
      { type: "sba", ref: "#concussion",
        q: "What is the most likely diagnosis?",
        options: ["Concussion", "Heat exhaustion", "Acute epidural hematoma", "Traumatic subarachnoid hemorrhage", "Diffuse axonal injury"],
        a: 0,
        why: "Symptoms that start <b>the moment she was hit</b>, after feeling well all game, with a normal GCS and no focal signs, are a <b>concussion</b>: a diffuse, mild traumatic brain injury and a <b>clinical diagnosis</b>. Most concussed people never lose consciousness. Heat exhaustion is tempting on a hot day, but it builds over time and doesn't start with a blow. An epidural brings a lucid interval and then decline with focal signs. Traumatic subarachnoid hemorrhage and diffuse axonal injury come with loss of consciousness and coma, not a GCS of 15." },
      { type: "sba", ref: "#management",
        add: "<p>After 48 hours of rest at home her headache is gone. She wants to be back in class on Monday and to play in a tournament on Saturday.</p>",
        q: "What is the most appropriate plan?",
        options: ["A gradual return to school, then a stepwise return to soccer", "Play on Saturday, since she has been symptom-free for 48 hours", "No school or sport until she is 2 weeks symptom-free", "Full-time school and full-contact practice this week", "A stepwise return to soccer first, since exercise speeds recovery"],
        a: 0,
        why: "After <b>24–48 hours of rest</b>, the rule is <b>return to learn before return to play</b>. She goes back to school gradually (part time, easiest classes first, with breaks), and only when she manages school without symptoms does she start the <b>stepwise return to soccer</b>, with medical clearance before full contact. Being symptom-free for 48 hours doesn't let her skip stages, and weeks of rest are no longer advised. Sport never comes before school. If symptoms return at any stage, she drops back a stage." },
      { type: "sba", ref: "#consequences",
        add: "<p>Two months later her headaches come back whenever she studies or tries to run, her concentration is poor and she still can't play. She has had no further hits, and her neurological exam is normal.</p>",
        q: "What is the most likely diagnosis?",
        options: ["Post-concussion syndrome", "Second-impact syndrome", "Chronic traumatic encephalopathy", "Post-traumatic epilepsy", "A missed diffuse axonal injury"],
        a: 0,
        why: "Symptoms lasting beyond <b>4 weeks in a youth</b> (2 weeks in an adult) are <b>post-concussion syndrome</b>; hers have lasted 2 months, with headaches brought on by mental and physical effort. It is commoner after repeated concussions, and permanent removal from play is recommended for a player like her. <b>Second-impact syndrome</b> is brain swelling after a second hit before recovery, and she had no second hit. <b>Chronic traumatic encephalopathy</b> is a degeneration years after many concussions. Post-traumatic epilepsy means seizures, and diffuse axonal injury causes coma from the start." }
    ],
    wrap: "Concussion is a clinical diagnosis: rest 24–48 hours, return to learn before return to play, and symptoms beyond 4 weeks in a teenager are post-concussion syndrome." });

  Q2.sba({ id: "n14-head-injuries-18", lec: L, ref: "#concussion",
    q: "<p>Liam Doucette, 14, a running back, was hit hard in the chest by a tackle. His head snapped back but struck nothing. He wore a helmet and never lost consciousness. Ten minutes later he has a headache, feels dizzy and 'in a fog', and his neurological exam is normal. His father says it can't be a concussion: Liam didn't hit his head, had a helmet on and wasn't knocked out.</p><p>Which reply is most accurate?</p>",
    options: ["He may have one: whiplash alone can shake the brain inside the skull", "He may have one, but only an MRI of the brain can confirm it", "Without loss of consciousness, this is a 'bell-ringer' rather than a concussion", "The helmet protected his brain, so his symptoms come from the neck muscles", "It can't be one without a blow to the head; this is more likely a neck strain"],
    a: 0,
    why: "Concussion comes from <b>rotational acceleration</b> of the brain inside the skull, so <b>no head impact is needed</b>: a hit to the chest can whip the head and brain. <b>Helmets</b> prevent skull fractures and bleeds but <b>don't prevent concussion</b>, and most concussed athletes <b>never lose consciousness</b>. A 'bell-ringer' is a concussion by another name. No imaging test confirms it, MRI included: imaging is normal, and the diagnosis is clinical, from his symptoms after the hit. He should be removed from play and assessed." });

  Q2.pick({ id: "n14-head-injuries-19", lec: L, ref: "#concussion",
    q: "<p>Owen Lavoie, 13, has his second concussion in 6 months after a body check in hockey. He wore a helmet and didn't lose consciousness, and a CT head at another ED was normal. His coach, who is 25, took a similar hit last month and was back on the ice in 10 days. Owen's parents ask why the doctor expects Owen's recovery to take longer.</p><p>Choose the 2 features that best explain a slower recovery.</p>",
    options: ["His age", "His concussion 6 months ago", "Not losing consciousness", "Wearing a helmet", "His normal CT head", "Being body-checked rather than struck on the head"],
    a: [0, 1],
    why: "<b>Young brains recover more slowly</b> than adult ones, and <b>after one concussion</b> the next takes less force to cause and longer to recover from. Owen has both, so a slower recovery than his coach's is expected. Loss of consciousness isn't needed for a concussion, and its absence doesn't promise a quick recovery. A helmet prevents fractures, not concussion. A normal CT is expected, since concussion doesn't show on imaging. A check that whips the head causes concussion as surely as a direct blow." });

  Q2.sata({ id: "n14-head-injuries-20", lec: L, ref: "#diagnosis", src: ["module-neuro-Q85"],
    q: "<p>Dominic Tremblay, 17, a junior hockey player, is checked into the boards and his helmeted head strikes the glass. He doesn't lose consciousness. He skates to the bench with a headache, dizziness and 'seeing stars'. As team physician you find GCS 15, a normal neurological exam and no neck pain. It is the third period and his team is down by a goal.</p><p>Which are appropriate at the rink? Select all that apply.</p>",
    options: ["Remove him from the game and keep him on the bench, checking on him often", "Send him to the ED at once if he becomes drowsy, develops severe neck pain or feels tingling in a limb", "Let him rest alone in the quiet dressing room", "Give ibuprofen for his headache", "Arrange a CT head tonight because the hit was hard", "Let him back on the ice if he is symptom-free after 15 minutes"],
    a: [0, 1],
    why: "<b>Recognize and remove</b>: a suspected concussion is out of play for the day, whatever the score. He stays where staff can <b>watch and recheck him often</b>, not alone in a dressing room where a decline would be missed. The <b>ED triggers</b> are a GCS below 15 or a deteriorating mental state (drowsiness), a possible spinal injury (severe neck pain, limb tingling), and worsening symptoms or new neurological signs. Without them no CT is needed: concussion is a clinical diagnosis and the scan would be normal. Avoid ibuprofen, which can mask a worsening headache. Feeling better after 15 minutes doesn't clear him to return." });

  Q2.sba({ id: "n14-head-injuries-21", lec: L, ref: "#diagnosis", src: ["hippo-neuro-Q63"],
    q: "<p>Aiden Clarke, 15, is tackled in a rugby match and his head hits the ground. He doesn't lose consciousness. On the sideline 10 minutes later he is alert and obeys commands, with a headache and nausea. He knows the score, which half it is and who they are playing. His neurological exam is otherwise normal, and he has no neck pain or tenderness. Over the next 30 minutes his symptoms stay the same.</p><p>What is the most appropriate plan?</p>",
    options: ["Keep him out, watch him and arrange a medical assessment", "Send him to the emergency department now", "Let him return to play once he is symptom-free for 15 minutes", "Order an urgent CT head to look for a bleed", "Two weeks of complete rest in a dark room"],
    a: 0,
    why: "He has a <b>suspected concussion</b>, so he is out of play for the day and needs a <b>medical assessment</b> by a physician or nurse practitioner, even if his symptoms settle. Nothing sends him to the ED: he is fully oriented, so his <b>GCS is 15</b>; his mental state isn't deteriorating, his symptoms aren't worsening, there are no new neurological signs, and nothing suggests a spinal injury. Without those, a CT isn't needed, since concussion is a clinical diagnosis with normal imaging. Returning after 15 minutes symptom-free is never allowed, and weeks of dark-room rest are no longer advised: 24–48 hours of rest, then a gradual return." });

  Q2.sba({ id: "n14-head-injuries-22", lec: L, ref: "#diagnosis", src: ["hippo-neuro-Q63"],
    q: "<p>Aiden Clarke, 15, is tackled in a rugby match and his head hits the ground. He doesn't lose consciousness. On the sideline 10 minutes later he is alert and obeys commands, with a headache and nausea. He can't tell you the score or which half it is, and he asks you the same question three times. His neurological exam is otherwise normal, and he has no neck pain or tenderness. Over the next 30 minutes his symptoms stay the same.</p><p>What is the most appropriate plan?</p>",
    options: ["Keep him out, watch him and arrange a medical assessment", "Send him to the emergency department now", "Let him return to play once he is symptom-free for 15 minutes", "Order an urgent CT head to look for a bleed", "Two weeks of complete rest in a dark room"],
    a: 1,
    why: "Not knowing the score or the half and repeating questions is <b>confused speech, V4</b>, so his <b>GCS is 14</b>. A <b>GCS below 15</b> is one of the reasons to send a concussed athlete to the <b>emergency department</b>, along with a deteriorating mental state, a possible spinal injury, worsening symptoms or new neurological signs. Watching him on the sideline is right only when none of these is present. He must not return to play today, and the ED team decides about a CT. His findings, not the force of the hit, make the difference." });

  Q2.sata({ id: "n14-head-injuries-23", lec: L, ref: "#management",
    q: "<p>Hannah Kim, 15, had a concussion playing volleyball 4 days ago. After 2 days of rest she is symptom-free, and she goes back to school on Monday. Her mother asks what the school should arrange for her first days back.</p><p>Which are appropriate? Select all that apply.</p>",
    options: ["Part-time attendance, starting with her easiest classes", "Permission to leave class and rest if symptoms return", "A lighter homework load", "Full participation in gym class to rebuild her fitness", "Writing all her missed tests in the first week", "Staying home until she has been symptom-free for 2 weeks"],
    a: [0, 1, 2],
    why: "<b>Return to learn</b> comes before return to play, and it is gradual: <b>part-time</b> attendance with the <b>easiest classes first</b>, <b>permission to leave and rest</b> when symptoms flare, <b>limited homework</b> and other accommodations, such as spacing out missed tests. <b>Gym class waits</b> for the return-to-sport steps, and a burst of tests in the first week would overload her. Staying home for two weeks is outdated: 24–48 hours of rest is enough, then a gradual return. If symptoms come back, she steps back a stage." });

  Q2.order({ id: "n14-head-injuries-24", lec: L, ref: "#management",
    q: "<p>Mason Roy, 14, is back at full-time school without symptoms 2 weeks after a hockey concussion. Put the stages of his return to hockey in order.</p>",
    options: [
      "Daily activities that don't bring on symptoms",
      "Light aerobic exercise, such as a stationary bike",
      "Skating drills on his own",
      "Non-contact team practice drills",
      "Full-contact practice after medical clearance",
      "Game play"
    ],
    why: "The <b>return-to-sport</b> strategy has six stages, moving on only while he stays symptom-free (about a week in all): <b>symptom-limited daily activity</b>, <b>light aerobic</b> exercise, <b>sport-specific</b> exercise (skating), <b>non-contact drills</b>, <b>full-contact practice</b> only after <b>medical clearance</b>, then <b>game play</b>. If symptoms return, he drops back a stage. It starts only after return to learn is complete, and it exists to prevent <b>second-impact syndrome</b> from a hit before the brain has recovered." });

  Q2.sba({ id: "n14-head-injuries-25", lec: L, ref: "#consequences", src: ["reviews-neuro-Q16"],
    q: "<p>Jacob Wilson, 15, had his first concussion in a hockey game 3 weeks ago. He still gets headaches by the end of the school day and finds it hard to concentrate, though both are slowly improving. His neurological exam is normal. His mother read that symptoms beyond 2 weeks mean post-concussion syndrome, and asks if he has it.</p><p>Which answer is most accurate?</p>",
    options: ["No: at his age the cut-off is 4 weeks", "Yes: his symptoms have lasted more than 2 weeks", "Yes, and he should give up contact hockey permanently", "No: it only follows a second concussion", "No: it needs an abnormal MRI of the brain"],
    a: 0,
    why: "<b>Post-concussion syndrome</b> means symptoms lasting more than <b>2 weeks in adults</b> but more than <b>4 weeks in youth</b>, because young brains recover more slowly. At 3 weeks and improving, Jacob is still within the expected recovery from a first concussion, which usually takes 1–4 weeks, so he continues his graded return to learn and then to play. If his symptoms persist past 4 weeks, he meets the definition. It is commoner after repeated concussions but doesn't require them, and imaging is normal. Permanent removal from play is considered for persistent symptoms or repeated concussions, not at this point." });

  Q2.sba({ id: "n14-head-injuries-26", lec: L, ref: "#consequences",
    q: "<p>Zach Fortin, 16, had a concussion in a football game on Friday. On Tuesday he still has a headache, but he joins a full-contact practice without telling anyone. After a minor collision he walks off, then collapses within minutes with a rapidly falling GCS and dilated pupils. His CT shows diffuse brain swelling with no large clot.</p><p>Which measure would most likely have prevented this?</p>",
    options: ["Holding contact until he was symptom-free and cleared", "A newer helmet with thicker padding around the temples", "A CT head to confirm healing before he went back to practice", "A neck-strengthening program to steady the head against hits", "Two weeks of strict rest in a dark room after the injury"],
    a: 0,
    why: "Sudden collapse with <b>diffuse cerebral swelling</b> after a minor second hit, while he was still symptomatic from Friday's concussion, is <b>second-impact syndrome</b>. The brain stays vulnerable until it has recovered, which is what the <b>return-to-play protocol</b> protects: no contact until he is symptom-free through return to learn and the graded steps, with medical clearance. Helmets don't prevent concussion, and a CT can't show recovery because it is normal in concussion anyway. Neck strengthening is a primary prevention measure against concussion, but it wouldn't protect an unhealed brain. Long dark-room rest is no longer advised." });

  Q2.sba({ id: "n14-head-injuries-27", lec: L, ref: "#consequences",
    q: "<p>Victor Hale, 58, played professional football for 12 years and had many concussions. Over the past 3 years he has developed memory loss, mood swings, depression and a slow, shuffling gait. His family asks which test could confirm the condition you suspect.</p><p>Which answer is most accurate?</p>",
    options: ["Examination of his brain tissue after death", "An MRI showing frontal and temporal atrophy", "A test showing he carries the APOE risk gene", "Raised tau protein in his spinal fluid", "An EEG showing diffuse slowing"],
    a: 0,
    why: "Dementia, mood change and a movement disorder years after <b>repeated concussions</b> suggest <b>chronic traumatic encephalopathy</b>, a progressive degeneration. It is a <b>neuropathological diagnosis</b>: the <b>tau-positive neurofibrillary tangles</b> that define it are seen only in brain tissue, so it can be confirmed only after death. Atrophy on MRI is non-specific. <b>APOE</b> may raise susceptibility but can't make the diagnosis, and neither spinal fluid nor an EEG confirms it. Tertiary prevention, retiring players after repeated concussions, is how it is prevented." });

  Q2.sba({ id: "n14-head-injuries-28", lec: L, ref: "#consequences",
    q: "<p>Lucas Fournier, 16, has had his third concussion in 18 months while playing hockey; the last one took 3 months to settle. He has now been symptom-free for 6 weeks, is back at full-time school, and asks when he can play again.</p><p>What is the most appropriate advice?</p>",
    options: ["Give up contact hockey for good", "Give up all sport for at least a year", "Return through the usual stepwise protocol once cleared", "Return with a newer helmet with thicker padding", "Return once an MRI of his brain is normal"],
    a: 0,
    why: "After <b>repeated concussions</b>, especially with slow recovery, the advice is <b>permanent removal from contact play</b>. This is <b>tertiary prevention</b>, aimed at long-term problems such as persistent symptoms and chronic traumatic encephalopathy. Each concussion takes less force to cause and longer to recover from, so the stepwise protocol that suits a first concussion isn't enough. A helmet doesn't prevent concussion, and a normal MRI is expected and says nothing about his vulnerability. Stopping all sport goes too far: concussion care is not anti-sport, and teenagers who play sport are far more likely to stay active as adults, so steer him to a non-contact sport." });

  /* Review practice questions added by the classmates after 2026-12-13 (reviews-neuro-Q53 to Q66). */
  Q2.sba({ id: "n14-head-injuries-29", lec: L, ref: "#subdural", src: ["reviews-neuro-Q53"],
    q: "<p>A 5-month-old has 2 days of irritability and vomiting. The anterior fontanelle is bulging and there are retinal haemorrhages, but no external bruising. CT shows a crescent-shaped collection over the convexity and a thin layer of blood in the sulci.</p><p>Which mechanism explains the bleed, and what else should you expect?</p>",
    options: ["Torn bridging veins from shaking; diffuse axonal injury that CT can miss", "A torn middle meningeal artery from a blow; a lens-shaped clot over a fracture", "A ruptured berry aneurysm; blood pooled in the basal cisterns, not the convexity", "Hydrocephalus after an infection; large ventricles and no blood"],
    a: 0, why: "A crescent-shaped collection in an infant with a bulging fontanelle and retinal haemorrhages is a <b>subdural haematoma</b> from torn <b>bridging veins</b>, the acceleration-deceleration injury of shaking. The same shearing causes <b>diffuse axonal injury</b>: small haemorrhagic foci at the grey-white junction and corpus callosum that CT often misses and MRI shows better. A torn middle meningeal artery gives the lens-shaped epidural clot, usually with a skull fracture. Aneurysmal subarachnoid blood fills the basal cisterns rather than forming a crescent over the convexity. Hydrocephalus does not explain the blood already on the scan." });
})();
