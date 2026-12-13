/* 14.9 Approach to Altered Level of Consciousness · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w14-consciousness";
  // SKIPPED (pairing/unkeyed/free): new-neuro-Q194, new-neuro-Q42, new-neuro-Q43, new-neuro-Q44
  // flag: The source printed this question with its options missing, so all four choices were blank. The options are written for the bank around the source's key (B). 01 - Approach to Head Injuries: no eye opening is E1, no verbal response is V1, and flexion to pain is M3, a GCS of 5. Reader reports #391, #360.
  Q2.sba({ id: "n14-consciousness-01", lec: L, ref: "#components", src: ["hippo-neuro-Q70"],
    q: "A patient was involved in a MVA and fell into unconsciousness at the scene. Upon examination, you find that they are not able to open their eyes, have no verbal communication, but are able to flex their arm towards a painful stimulus. What is the GCS score for this patient?",
    options: ["3", "5", "6", "8"],
    a: 1, why: "No eye opening or verbalization is a 1 for each category. Flexion towards painful stimuli is an abnormal flexion response, which is a 3 for the motor response category. The total is 1 + 1 + 3 = 5." });

  // note: LETTER REF; FLAG: The key stands. 07 - Approach to Altered Level of Consciousness: decorticate (flexor) posturing means a lesion above the red nucleus, in the midbrain or above, so option A (the cerebral cortex) was also right. The options now name levels relative to the red nucleus, so only B fits. Reader report #393.
  Q2.sba({ id: "n14-consciousness-02", lec: L, ref: "#components", src: ["hippo-neuro-Q71"],
    q: "You are evaluating a patient during your morning rounds. They are unconscious, and because you haven’t yet reviewed their chart, you are unaware of the cause. However, you observe that they are lying with straight legs but bent elbows and wrists. You can thus surmise that the lesion is likely:",
    options: ["Within the cerebellum", "Above the red nucleus (the midbrain or higher)", "Below the red nucleus (the lower brainstem)", "Within the spinal cord"],
    a: 1, why: "Straight legs with bent elbows and wrists is a decorticate response (flexor posturing), which points to a lesion above the red nucleus, within the midbrain or above. That includes the cortex, which is why the answer names a level rather than one structure. Extensor (decerebrate) posturing points below the red nucleus (“Below the red nucleus (the lower brainstem)”: . A cerebellar or spinal cord lesion (“Within the cerebellum”, “Within the spinal cord”: does not cause this posturing." });

  Q2.sba({ id: "n14-consciousness-03", lec: L, ref: "#components", src: ["hippo-neuro-Q80"],
    q: "What is the primary method used to diagnose cerebral palsy?",
    options: ["MRI", "CT scan", "Physical examination", "Genetic testing"],
    a: 2, why: "Cerebral palsy is primarily diagnosed through a physical examination, during which a doctor will observe the individual's movements and muscle tone, and may also conduct tests of their reflexes and sensory abilities. CP can only be diagnosed after the patient is 2 years old. The physical examination may be supplemented with imaging tests, such as an MRI or CT scan, to assess the brain and spinal cord for any structural abnormalities. However, the physical examination is the primary method used to diagnose cerebral palsy." });

  // flag: Built from the Schulich Reviews high-yield slide on posturing; checked against the upper-year note for Week 14 07 - Approach to Altered Level of Consciousness and Week 14 01 - Approach to Head Injuries.
  Q2.sba({ id: "n14-consciousness-04", lec: L, ref: "#components", src: ["reviews-neuro-Q15"],
    q: "A comatose patient responds to a sternal rub by stiffly extending both arms and both legs, with the arms straight and parallel to the body. What is this response called?",
    options: ["Decorticate response", "Flexion withdrawal to pain", "Localizing to pain", "Decerebrate response"],
    a: 3, why: "Decerebrate = extension of the upper and lower limbs (\"deCEErebrate\"; the review localizes it to the midbrain or pons). Decorticate = flexion of the arms toward the chest (the review localizes it above, to the cerebral hemisphere or cervical tract)." });

  Q2.sba({ id: "n14-consciousness-05", lec: L, ref: "#components", src: ["workbook-neuro-Q120"],
    q: "Which of the following is NOT a clinical feature of tonsillar herniation?",
    options: ["Respiratory irregularities", "Decreased level of consciousness", "Neck stiffness", "Upward gaze impairment"],
    a: 3, why: "Tonsillar herniation results from raised intracranial pressure driving the cerebellar tonsils through the foramen magnum, affecting the lower brainstem and upper cervical cord. Its features map onto the structures compressed: decreased level of consciousness ← midbrain compression flaccid paralysis ← corticospinal tract compression neck stiffness ← tonsillar impaction respiratory irregularities ← medullary respiratory centres blood pressure instability ← medullary cardiovascular centres Upward gaze impairment belongs to central tentorial herniation, where the diencephalon is displaced through the tentorial notch and the superior colliculi are compressed." });

  // flag: This question has no answer options in the PDF — it is open-ended. The key nonetheless reads "Answer: A". Taking the scale at face value, the score is 4, so presumably A was intended to be "4" in an earlier edition that had options.; FLAG: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.sba({ id: "n14-consciousness-06", lec: L, ref: "#components", src: ["workbook-neuro-Q122"],
    q: "A patient fell while rock climbing. When you apply a deep sternal rub, he extends his arms and legs and shows no other response. What is his Glasgow Coma score?",
    options: ["3", "4", "5", "6", "8"],
    a: 1, why: "GCS 4 — Eyes 1, Verbal 1, Motor 2 (extension / decerebrate posturing, and \"no other response\"). The Glasgow Coma Scale , used in patients with a decreased level of consciousness to assess severity of injury and neurological prognosis: Eyes open Verbal response Motor response 4 — spontaneously 5 — answers questions appropriately 6 — obeys command 3 — by voice 4 — confused/disoriented 5 — localizes to pain 2 — to pain 3 — inappropriate words 4 — withdraws from pain 1 — no response 2 — incomprehensible sounds 3 — flexion (decorticate) 1 — no verbal response 2 — extension (decerebrate) 1 — no response Severity: Mild 13-15, Moderate 9-12, Severe 8 and below — the key's mnemonic: \"GCS of 8… intubate!\"" });

  Q2.sba({ id: "n14-consciousness-07", lec: L, ref: "#components", src: ["workbook-neuro-Q59"],
    q: "Full consciousness requires:",
    options: ["Cerebral cortical activity", "Functional ascending reticular activating system (RAS)", "Cognitive awareness", "Both a) and b)", "All of the above"],
    a: 4, why: "The three are nested, not parallel, which is why \"all of the above\" rather than \"both a and b\": full consciousness involves cognitive awareness, which requires cerebral cortical activity; and a functional ascending RAS determines wakefulness/arousability, which is a component of alertness, which is a prerequisite for awareness." });

  Q2.sba({ id: "n14-consciousness-08", lec: L, ref: "#components", src: ["workbook-neuro-Q60"],
    q: "You are assessing a comatose patient. His eyes open spontaneously, you cannot elicit a verbal response and he exhibits abnormal flexion (decorticate response) to pain. What is his GCS score?",
    options: ["5", "6", "7", "8", "9"],
    a: 3, why: "8. Eyes 4 (spontaneous) + Verbal 1 (no response) + Motor 3 (abnormal flexion / decorticate) = 8. See the full scale at Q122, and note the mnemonic there: \"GCS of 8… intubate!\" See Glasgow Coma Scale ." });

})();
