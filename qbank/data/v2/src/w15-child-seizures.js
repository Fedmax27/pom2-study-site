/* 15.6 Approach to the Child with Seizures · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w15-child-seizures";
  Q2.sba({ id: "n15-child-seizures-01", lec: L, ref: "#what", src: ["hippo-neuro-Q93"],
    q: "When neuronal regeneration goes awry and the axon haphazardly sprouts synkinesis can happen. What is an example of synkinesis?",
    options: ["Innervation to a new target", "Innervation to the same target", "Fusion of two nerves", "New growth with faster conduction"],
    a: 0, why: "Synkinesis is when the axon regenerates and attaches to a new target for example, the obicularis oris from a nerve that originally supplied the obicularis oculi." });

  Q2.sba({ id: "n15-child-seizures-03", lec: L, ref: "#what", src: ["module-neuro-Q152"],
    q: "A 3-year-old boy is brought to the ED by EMS after having a generalized tonic-clonic seizure at home. His parents report the seizure began 10 minutes ago and has not stopped. He has no prior seizure history. On arrival, he is actively convulsing with ongoing tonic-clonic activity. Based on the CPS Position Statement, which of the following is the most accurate classification of this child’s current condition?",
    options: ["Febrile seizure", "Epilepsy", "Convulsive status epilepticus", "Refractory epilepsy", "Post-ictal confusion"],
    a: 2, why: "Any generalized convulsive seizure lasting more than 5 minutes without return to baseline is considered status epilepticus and requires immediate treatment." });

  Q2.sba({ id: "n15-child-seizures-04", lec: L, ref: "#what", src: ["module-neuro-Q153"],
    q: "A 6-year-old girl presents to the ED following a witnessed seizure at school. Teachers report she suddenly lost consciousness and had rhythmic jerking of all limbs for approximately 3 minutes. She was drowsy afterward. On exam, she is now alert and oriented, with no obvious focal deficits. Which of the following should be assessed first in your clinical approach?",
    options: ["Neurologic exam for focal deficits", "Blood work including antiepileptic drug levels", "Pupillary response", "Vital signs and ABCs", "Electroencephalogram (EEG)"],
    a: 3, why: "Initial seizure assessment always begins with airway, breathing, and circulation (ABCs). Although she is stable now, the primary survey comes before any focused neurologic or investigative work-up." });

  // note: LETTER REF
  Q2.sba({ id: "n15-child-seizures-05", lec: L, ref: "#what", src: ["module-neuro-Q154"],
    q: "A 14-month-old previously healthy boy is brought to the emergency department by his parents after experiencing two seizures earlier today. The first seizure occurred in the morning, lasted approximately 4 minutes, and involved jerking of the right arm and leg. He had a second similar seizure later in the afternoon. He has been febrile (38.8°C) since last night, and has a mild cough and rhinorrhea. He is fully vaccinated, and there is no history of trauma or previous seizures. On examination, he is now alert, with no focal neurological deficits. Which of the following best classifies today’s seizure activity?",
    options: ["Simple febrile seizure", "Afebrile seizure", "Complex febrile seizure", "Febrile status epilepticus", "Focal epilepsy"],
    a: 2, why: "This child meets multiple criteria for a complex febrile seizure: Focal features (right-sided involvement) Multiple seizures in a 24-hour period Occurred in the setting of fever Duration <15 minutes (so not status epilepticus) No known epilepsy or CNS abnormality A simple febrile seizure must be: generalized, single, <15 minutes. This case fails on at least two of those criteria." });

  Q2.sba({ id: "n15-child-seizures-06", lec: L, ref: "#what", src: ["module-neuro-Q155"],
    q: "A 15-month-old previously healthy girl presents to the ED after a generalized tonic-clonic seizure that lasted about 3 minutes. Her parents report she had a fever earlier that day but no other symptoms. She is now alert and playful. No prior seizures are reported. Which of the following is the most likely diagnosis?",
    options: ["Complex febrile seizure", "Afebrile seizure of unknown etiology", "Simple febrile seizure", "Early-onset epilepsy", "Convulsive status epilepticus"],
    a: 2, why: "A simple febrile seizure is defined as a generalized seizure lasting less than 15 minutes in a child aged 6 months to 5 years, with no neurologic abnormality and occurring in the setting of fever. This case fits those criteria." });

  Q2.order({ id: "n15-child-seizures-07", lec: L, ref: "#management",
    q: "Eli, 4, has been convulsing for 6 minutes when he arrives by ambulance. He has no IV access yet. Put the steps of his management in order.",
    options: ["ABCDE with oxygen and a bedside glucose", "Intranasal midazolam (no IV yet)", "Repeat a benzodiazepine dose after 3–5 minutes if still seizing", "Second-line IV levetiracetam", "Transfer to intensive care for refractory status epilepticus"],
    why: "Status epilepticus is a convulsion lasting over 5 minutes, or seizures without recovery between them; time matters because neurons start to die. ABCDE with a bedside glucose first. Then a benzodiazepine — intranasal midazolam or sublingual lorazepam when there's no IV — repeated every 3–5 minutes for 2–3 doses. If seizures continue, second-line levetiracetam (or phenytoin/fosphenytoin; phenobarbital in neonates). Refractory status goes to the ICU. Fix any cause found along the way." });

  Q2.sba({ id: "n15-child-seizures-08", lec: L, ref: "#febrile",
    q: "Ava, 2, had a 2-minute generalized seizure at the start of a fever from an ear infection. She is now back to her normal playful self with a normal neurological exam. Her mother asks whether Ava now has epilepsy. What is accurate?",
    options: ["A simple febrile seizure: a third recur with later fevers, but epilepsy risk is under 2%", "She now has epilepsy and needs a daily anti-seizure drug to protect her developing brain", "She needs an urgent MRI and EEG", "Every febrile seizure needs a lumbar puncture", "Fever medicine prevents future febrile seizures"],
    a: 0, why: "A simple febrile seizure is generalized, under 15 minutes, only once in 24 hours, at age 6 months to 5 years, in a neurologically normal child. Reassure: recurrence with later fevers is 30–40%, but epilepsy risk stays under 2%. No routine imaging or EEG is needed. A complex febrile seizure — focal, over 15 minutes, recurrent within 24 hours, or with a post-ictal deficit — gets a closer look." });

  Q2.sba({ id: "n15-child-seizures-09", lec: L, ref: "#what",
    q: "A 3-day-old in the NICU has repeated episodes of lip smacking, eyes deviating to one side, and pedalling movements of the legs, with brief apnea and heart-rate changes. What are these?",
    options: ["Neonatal seizures, which are often subtle", "Normal newborn behaviour", "Benign neonatal sleep myoclonus, which stops on waking", "Gastroesophageal reflux", "Jitteriness from caffeine"],
    a: 0, why: "Neonatal seizures are subtle because the immature brain rarely generalizes: lip smacking, sucking, eye deviation, bicycling limbs, apnea and vital-sign changes. Some show only on EEG. Every child needs ABCs, a bedside glucose, and a blood gas with electrolytes, since hypoglycemia and hyponatremia are fixable causes." });

  Q2.sba({ id: "n15-child-seizures-10", lec: L, ref: "#evaluate",
    q: "Jayden, 8, had a single generalized seizure and is now back to baseline. He had no head injury, fever or focal findings. Which tests does every child with a seizure need?",
    options: ["A bedside glucose and a blood gas with electrolytes", "A CT head", "A lumbar puncture", "An MRI of the brain under sedation the same day, before he goes home", "A full metabolic and genetic panel to find a rare cause"],
    a: 0, why: "Everyone gets ABCs, a bedside glucose and a blood gas with electrolytes — hypoglycemia and hyponatremia are causes you can fix immediately. Everything else is targeted: CT for head injury, focal signs or raised pressure; a septic work-up for infection; EEG for subtle seizures." });
  // NOTE (classmate): This question was asked over a picture that is not available here, so it cannot be answered from what is shown.
  Q2.sba({ id: "n15-child-seizures-11", lec: L, ref: "#what", src: ["module-neuro-Q151"],
    q: "You are called to assess a 2-day-old term neonate in the NICU who is noted to have several episodes of lip smacking, eye deviation, and intermittent apnea without cyanosis. These episodes last about 30 seconds and resolve spontaneously. The infant is otherwise hemodynamically stable. The seizures continue after 2 IV doses of lorazepam. Airway, breathing and circulation are maintained and glucose is normal. Which of the following is the next best step?",
    options: ["Load with phenobarbital", "Provide reassurance as this is not likely seizure activity", "Provide dextrose IV", "Load with valproic acid"],
    a: 0, why: "Neonatal seizures are often subtle and may include lip smacking, eye deviation, and apnea. Many are only confirmed by EEG (electrographic seizures). In this case IV benzodiazepines are the first line therapy but have failed to suppress the seizure activity. ABC’s are maintained and there is no hypoglycemia . Moving to second line agents would be appropriate. In this case Phenobarbital is the preferred agent for neonates." });

  /* Review practice questions added by the classmates after 2026-12-13 (reviews-neuro-Q53 to Q66). */
  Q2.sba({ id: "n15-child-seizures-12", lec: L, ref: "#febrile", src: ["reviews-neuro-Q63"],
    q: "<p>A 4-month-old has a temperature of 38.9 °C and a 3-minute generalized tonic-clonic seizure, and is now back to baseline.</p><p>Which statement is most accurate?</p>",
    options: ["Too young for a simple febrile seizure; exclude CNS infection", "A simple febrile seizure: reassure the parents and send her home", "Epilepsy: start a long-term anticonvulsant before she goes home", "Status epilepticus: give a second-line IV anticonvulsant now"],
    a: 0, why: "A <b>simple febrile seizure</b> needs an age of <b>6 months to 5 years</b>. Under 6 months, a seizure with fever means a <b>CNS infection must be actively excluded</b>. A single fever-provoked seizure is not epilepsy. The seizure lasted 3 minutes and she has recovered, and status is a seizure lasting more than 5 minutes." });
})();
