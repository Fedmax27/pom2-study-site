/* 12.10 Cranial Cavity · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-cranial-cavity";
  Q2.sba({ id: "n12-cranial-cavity-01", lec: L, ref: "#skull", src: ["hippo-neuro-Q25"],
    q: "What would you be concerned about if the interventricular foramen become blocked?",
    options: ["Microcephaly", "Meningitis", "Hydrocephalus", "Craniosynostosis"],
    a: 2, why: "If an interventricular foramen became blocked, cerebrospinal fluid could not flow from the lateral ventricles into the third ventricle. Cerebrospinal fluid would continue to form within that ventricle, so the blocked ventricle would swell with fluid - a condition known as hydrocephalus." });

  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 08 - Anatomy of the Cranial Cavity , not transcribed from an answer key. Check it against the lecture before relying on it.; FLAG: The source keyed A, B, E, F; the bank now scores B, E, F.
  // 08 - Anatomy of the Cranial Cavity: CN III, IV, V1 and V2 run in the lateral wall of the cavernous sinus, with the internal carotid and CN VI inside. The optic chiasm is not a content of the sinus, so A is wrong, and the explanation already said so. Reader report #317.
  Q2.sata({ id: "n12-cranial-cavity-02", lec: L, ref: "#skull", src: ["hippo-neuro-Q43"],
    q: "Which of the following structures will be affected by a cavernous sinus thrombus (multiple correct answers)?",
    options: ["Optic chiasm", "CN IV", "CN VIII", "CN V3", "CN V2", "Internal carotid artery"],
    a: [1, 4, 5], why: "Nd “Internal carotid artery”. From 08 - Anatomy of the Cranial Cavity, and the cavernous sinus note. The contents of the cavernous sinus are the internal carotid artery (with its sympathetic plexus) and CN III, IV, V1, V2 and VI. That is why compression, whether by thrombus, pituitary mass or carotid aneurysm, causes ophthalmoplegia, orbital and facial pain, chemosis and trigeminal sensory loss. “CN IV” (CN IV), “CN V2” (CN V2), “Internal carotid artery” (ICA): all run through the sinus, so all are affected. “Optic chiasm”, optic chiasm: not a content of the sinus. “CN VIII”, CN VIII: runs in the internal acoustic meatus of the posterior fossa. “CN V3”, CN V3: leaves through the foramen ovale and does not pass through the sinus." });

  Q2.sba({ id: "n12-cranial-cavity-03", lec: L, ref: "#skull", src: ["reviews-neuro-Q11"],
    q: "Which meningeal space is implicated in post-meningitis hydrocephalus?",
    options: ["Subdural", "Subarachnoid", "Epidural"],
    a: 1, why: "The deck gives no explanation. Reasoning ours, checked against Anatomy of the Cranial Cavity: CSF lies in the subarachnoid space (between arachnoid and pia) and returns to the venous sinuses through the arachnoid granulations. Meningitis inflames these same layers, so impaired CSF drainage after meningitis is a subarachnoid-space problem. The subdural and epidural spaces are potential spaces that hold no CSF." });

  Q2.sba({ id: "n12-cranial-cavity-04", lec: L, ref: "#skull", src: ["workbook-neuro-Q19"],
    q: "A large blood clot in the cavernous sinus compressed one of the nerves running through the lateral wall of the sinus resulting in numbness of the left upper eyelid, eyebrow, and forehead. Which nerve did it compress?",
    options: ["Optic nerve (CN II)", "Oculomotor nerve (CN III)", "Ophthalmic nerve (CN V1)", "Maxillary nerve (CN V2)", "Abducens nerve (CN VI)"],
    a: 2, why: "Two filters: What runs where — CN III, IV, V1 and V2 run in the lateral wall of the cavernous sinus ; CN VI runs through the sinus; the optic nerve runs above it, carrying visual input from the retina to the LGN of the thalamus. That eliminates “Optic nerve (CN II)” and “Abducens nerve (CN VI)”. What is numb — CN III, IV and VI are motor to the eye, so they cannot cause numbness. V1 (ophthalmic) supplies the upper eyelid, eyebrow and forehead; V2 (maxillary) supplies the cheeks and maxillary teeth." });

  Q2.sba({ id: "n12-cranial-cavity-05", lec: L, ref: "#skull", src: ["workbook-neuro-Q20"],
    q: "A 32-year-old man crashes his car into a pole. His head hits the steering wheel, fracturing his cribriform plate and severing the nerves that pass through it. Which of the following deficits will he have from this specific injury?",
    options: ["Reduced vision", "Impaired sense of smell", "Loss of taste sensation", "Difficulty hearing", "Vertigo"],
    a: 1, why: "Cranial nerve I (olfactory) passes through the cribriform plate of the ethmoid bone and is responsible for smell." });

  // note: LETTER REF
  Q2.sba({ id: "n12-cranial-cavity-06", lec: L, ref: "#skull", src: ["workbook-neuro-Q61"],
    q: "Which of the following separates the two cerebral hemispheres?",
    options: ["Central sulcus", "Longitudinal fissure", "Corpus callosum", "Calcarine sulcus", "Lateral sulcus"],
    a: 1, why: "The longitudinal fissure. “Corpus callosum” is the trap: the corpus callosum connects the hemispheres, it does not separate them (compare Q4 and Q141)." });

})();
