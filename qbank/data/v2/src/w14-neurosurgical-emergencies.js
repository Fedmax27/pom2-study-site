/* 14.10 Neurosurgical Emergencies · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w14-neurosurgical-emergencies";
  // SKIPPED (pairing/unkeyed/free): new-neuro-Q51, new-neuro-Q52, new-neuro-Q53, new-neuro-Q54, new-neuro-Q56, new-neuro-Q58
  Q2.sba({ id: "n14-neurosurgical-emergencies-01", lec: L, ref: "#exam", src: ["hippo-neuro-Q67"],
    q: "What is the appropriate management for an acute hydrocephalus?",
    options: ["External ventricular drainage", "Ventriculoperitoneal shunt", "Mannitol", "Decadron"],
    a: 0, why: "Ventriculoperiotoneal shunt is for chronic hydrocephalus, the other two are medical modalities for decompression only (vs. drainage)." });

  Q2.sba({ id: "n14-neurosurgical-emergencies-02", lec: L, ref: "#exam", src: ["new-neuro-Q55"],
    q: "43 yo female with migraines, a sudden explosive headache unlike any other, vomiting, photophobia, BP 160/90, GCS 15, a possible retinal hemorrhage and a stiff neck. Imaging shows a subarachnoid hemorrhage from a ruptured aneurysm.\nIs this an emergency?",
    options: ["Yes; re-rupture is 6% on day 1, 50% by 6 months", "No; with GCS 15 she can be repaired electively", "No; once the headache settles the risk has passed", "Yes; but only because her blood pressure is raised"],
    a: 0, why: "The lecture answers its own question with the natural history of ruptured cerebral aneurysms: 50% death and 75% disability with a single hemorrhage, and a re-rupture rate of 6% on the first day, 20% at 2 weeks and 50% at six months. If treatment is decided, early repair is imperative. “No; with GCS 15 she can be repaired electively” and “No; once the headache settles the risk has passed”: a good GCS predicts a good outcome if she is treated (outcome depends on presenting neurological status), but treatment protects only against the next hemorrhage, and that risk is highest in the first days. “Yes; but only because her blood pressure is raised”: the emergency is the re-rupture risk, not the blood pressure." });

  Q2.sba({ id: "n14-neurosurgical-emergencies-03", lec: L, ref: "#exam", src: ["new-neuro-Q57"],
    q: "69 yo right-handed woman with 4 weeks of progressive word-finding difficulty, slurred speech and a clumsy right hand, then a 12 hr rapid decline in level of consciousness. She is somnolent, E1V2M4, flexes right, withdraws left, pupils equal and reactive.\nNext step",
    options: ["Imaging first, then intubation if her GCS falls further", "Mannitol and dexamethasone before anything else", "Intubation to protect the airway, as her GCS is under 9", "Urgent resection of the lesion before any medical treatment"],
    a: 2, why: "The lecture: \"Intubate for GCS < 9 for airway protection\". Her GCS is 1 + 2 + 4 = 7. Imaging follows, then medical decompression (Decadron 10 mg IV, mannitol 300 cc 20% IV push), which brought her back to GCS 15, and resection 72 hours later. “Imaging first, then intubation if her GCS falls further”: she is already below the threshold. “Mannitol and dexamethasone before anything else”: those come after the airway and the scan. “Urgent resection of the lesion before any medical tr…”: she was operated on 72 hours later, once medical treatment had stabilised her." });

  Q2.sba({ id: "n14-neurosurgical-emergencies-04", lec: L, ref: "#exam", src: ["reviews-neuro-Q10"],
    q: "7M complains of severe headache and his parents noticed that he had been walking “funny”. His parents were worried because 2 months earlier the boy had been treated for meningitis but had seemed to fully recover. He and his parents deny any recent fever or chills. Diagnostic tests reveal he has increased ICP. What is his most likely diagnosis?",
    options: ["Encephalitis", "Intracranial hypertension", "Cerebellar tumour", "Hydrocephalus"],
    a: 3, why: "The deck's notes: a random curveball; the buildup of CSF raises pressure on the cerebellum (gait). Meningitis is a generalized cause of raised ICP, and hydrocephalus (abnormal CSF buildup in the ventricles) compresses the brain from inside. No fever argues against a new infection." });

  // flag: Built from the Schulich Reviews high-yield slide on epidural hematoma; checked against the upper-year note for Week 14 10 - Neurosurgical Emergencies and Week 12 08 - Anatomy of the Cranial Cavity.
  Q2.sba({ id: "n14-neurosurgical-emergencies-05", lec: L, ref: "#exam", src: ["reviews-neuro-Q12"],
    q: "A 22-year-old is hit on the side of the head near the temple by a baseball. He is knocked out briefly, talks normally for an hour, then becomes drowsy. CT shows a convex, lens-shaped hyperdense collection. What is the most likely source of the bleeding?",
    options: ["Middle meningeal artery", "Bridging veins", "Pial vessels", "Middle cerebral artery branch", "Dural venous sinus"],
    a: 0, why: "An epidural hematoma: a contact injury over the pterion tears the middle meningeal artery (about 50% of epidurals). The review's classic story is a brief loss of consciousness, a lucid interval, then decline as blood accumulates. The dura is tightly attached to the skull, so the clot is convex. Bridging veins give a subdural; pial vessels give a traumatic SAH." });

  // flag: Built from the Schulich Reviews high-yield slide on subdural hematoma; checked against the upper-year note for Week 14 10 - Neurosurgical Emergencies and Week 12 08 - Anatomy of the Cranial Cavity.
  Q2.sba({ id: "n14-neurosurgical-emergencies-06", lec: L, ref: "#exam", src: ["reviews-neuro-Q13"],
    q: "An 80-year-old man with alcohol use disorder falls at home. Over the next several days he becomes gradually more confused. CT shows a crescent-shaped, concave collection over the left hemisphere. What is the mechanism of the bleed?",
    options: ["Ruptured berry aneurysm", "Torn bridging veins", "Torn middle meningeal artery", "Hypertensive arteriopathy", "Shearing of axons"],
    a: 1, why: "A subdural hematoma: acceleration/deceleration shears the bridging veins that drain into the dural sinuses. Venous, low-pressure bleeding builds slowly, so symptoms come on gradually, and the blood spreads out into a concave crescent. The review adds elderly and alcoholic patients as the classic group." });

  // flag: Built from the Schulich Reviews high-yield slide on mannitol vs dexamethasone; checked against the upper-year note for Week 14 10 - Neurosurgical Emergencies.
  Q2.sba({ id: "n14-neurosurgical-emergencies-07", lec: L, ref: "#exam", src: ["reviews-neuro-Q17"],
    q: "A patient with a large metastatic brain tumour has headache and drowsiness. MRI shows extensive vasogenic edema around the lesion. Which drug reduces this edema by restoring the blood-brain barrier in the tumour vessels?",
    options: ["Dexamethasone", "Mannitol", "Acetazolamide", "Hypertonic saline", "Levetiracetam"],
    a: 0, why: "Dexamethasone restores the BBB in leaky tumour vessels, shrinking the surrounding vasogenic edema and the effective tumour size. Mannitol and hypertonic saline work osmotically and need an intact BBB." });

  // flag: Built from the Schulich Reviews high-yield slide on hydrocephalus; checked against the upper-year note for Week 14 10 - Neurosurgical Emergencies.
  Q2.sba({ id: "n14-neurosurgical-emergencies-08", lec: L, ref: "#exam", src: ["reviews-neuro-Q18"],
    q: "A child with acute hydrocephalus has rising intracranial pressure, and CSF must be diverted today. What is the usual short-term option?",
    options: ["Ventriculoperitoneal (VP) shunt", "External ventricular drain", "Serial lumbar punctures", "Oral acetazolamide", "Decompressive craniectomy"],
    a: 1, why: "Short term: an external ventricular drain. Long term: a VP (cerebral) shunt. Untreated, hydrocephalus can herniate the brain, which is fatal." });

})();
