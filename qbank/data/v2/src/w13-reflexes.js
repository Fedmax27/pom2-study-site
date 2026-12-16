/* 13.5 Neurophysiology: Reflexes and Motor Cortex · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-reflexes";
  // SKIPPED (pairing/unkeyed/free): workbook-neuro-Q85
  Q2.sba({ id: "n13-reflexes-01", lec: L, ref: "#motor-unit", src: ["hippo-neuro-Q32"],
    q: "You are performing a test for visual fields. Your patient correctly counts a total of one when you hold up you hold up one finger on the left side. However, when you simultaneously hold up one finger on both sides, she counts a total of one as well. Where is she most likely to have a lesion?",
    options: ["Supplementary motor area", "Prefrontal cortex", "Posterior parietal cortex"],
    a: 2, why: "The posterior parietal cortex is responsible for spatial attention. Lesions lead to neglect." });

  Q2.sba({ id: "n13-reflexes-02", lec: L, ref: "#motor-unit", src: ["workbook-neuro-Q35"],
    q: "All of the following are consistent with an upper motor neuron pattern of weakness except:",
    options: ["Hyperreflexia", "Upgoing toes", "Pronounced muscle atrophy", "Hypertonia", "Clonus"],
    a: 2, why: "Damage to an upper motor neuron (a corticospinal neuron) initially causes loss of muscle tone, but with time the patient develops spasticity, because of increased motor neuron sensitivity to the remaining inputs — hence spastic hypertonia, hyperreflexia, and clonus on rapid dorsiflexion. The Babinski sign (upgoing toe) is also seen in infants, because the corticospinal tract is not yet fully developed — a useful sanity check on what the sign means. On “Pronounced muscle atrophy”: UMN weakness can produce some atrophy from disuse, but it is not as significant as the atrophy of lower motor neuron weakness — which is the discriminator being tested." });

  Q2.sba({ id: "n13-reflexes-03", lec: L, ref: "#motor-unit", src: ["workbook-neuro-Q38"],
    q: "You suspect a patient has experienced nerve root damage and you want to quickly determine the extent of the injury (ie find out which nerve roots are affected), which of the following tests would be most helpful for localizing the lesion?",
    options: ["Use a cotton swab on different parts of their body to test light touch", "Test the sensation in various dermatomes using pinprick", "See if they can tell when a tuning fork is vibrating and when it is not", "Ask the patient to tell you whether you're moving their fingers up or down", "Perform a detailed cranial nerve exam"],
    a: 1, why: "Each spinal nerve's territory overlaps slightly with that of the adjacent nerve, blurring the edges of the dermatome — and crucially the overlap is greater for touch than for pain . That makes pinprick (pain) a more precise test for segmental nerve injury than light touch." });

  Q2.sba({ id: "n13-reflexes-04", lec: L, ref: "#motor-unit", src: ["workbook-neuro-Q48"],
    q: "A 53-year-old man has a several month history of weakness affecting his limbs, eye lids, and speech. He notices that his ptosis worsens throughout the day, his speech gets slurred if he talks for extended periods of time and it becomes more difficult for him to use his arms — for example to wash his hair — later in the day. Where would you localize his problem to?",
    options: ["Brain", "Brain stem", "Spinal cord", "Peripheral nerve", "Neuromuscular junction"],
    a: 4, why: "The fluctuating course of the weakness makes neuromuscular junction pathology most likely — myasthenia gravis or Lambert-Eaton myasthenic syndrome . These conditions cause weakness with continuing activity that improves with rest, and commonly affect both limb and cranial-nerve-innervated muscles, which is why his eyelids, speech and arms are all involved." });

  Q2.sba({ id: "n13-reflexes-05", lec: L, ref: "#motor-unit", src: ["workbook-neuro-Q49"],
    q: "A 64-year-old woman complains of difficulty standing up from a chair or walking up stairs. She says she has to push off of the armrests or pull herself up using the banister while performing these tasks. She has no difficulty doing up buttons or tying her shoes. She has no sensory deficits. What is the most likely site of localization?",
    options: ["Muscle", "Neuromuscular junction", "Peripheral nerve", "Spinal cord", "Brain"],
    a: 0, why: "Proximal muscle weakness plus no sensory deficits points to a myopathy. The proximal/distal split is the localizing tool: Proximal weakness — difficulty standing from a chair, or getting arms above the head (changing a lightbulb, washing hair) → myopathy, e.g. polymyositis, dermatomyositis, muscular dystrophy Distal weakness — difficulty tying shoes, doing up buttons, writing → peripheral neuropathy" });

  Q2.sba({ id: "n13-reflexes-06", lec: L, ref: "#motor-unit", src: ["workbook-neuro-Q54"],
    q: "A 27-year-old man presents with a tingling sensation in his toes and progressive weakness in both legs. He has bloody diarrhea, nausea and vomiting and cramps 3 weeks ago that lasted for a few days. He has not traveled recently and had not eaten anything unusual. Physical examination reveals markedly decreased patellar and Achilles tendon reflexes bilaterally. What is the most likely diagnosis?",
    options: ["Acquired chronic polyneuropathy – Diabetic neuropathy", "Acute inflammatory demyelinating polyradiculoneuropathy – Guillain Barré Syndrome (GBS)", "Hereditary chronic polyneuropathy – Charcot-Marie-Tooth disease (CMT)", "Mononeuritis multiplex – Vasculitis", "Acute mononeuropathy – Peroneal neuropathy"],
    a: 1, why: "GBS findings: rapidly progressive, symmetric, ascending flaccid paralysis involving legs, arms and often the face; cranial nerve deficits giving dysphagia, dysarthria and facial weakness; papilledema; autonomic dysfunction; and respiratory muscle paralysis in extreme cases. The preceding illness is the diagnostic clue: 2/3 of patients have an antecedent event such as URTI or GI illness. Most commonly implicated: viral (CMV, EBV, HIV, hepatitis) or bacterial ( Campylobacter jejuni , mycoplasma) — and bloody diarrhea 3 weeks ago is textbook Campylobacter . Investigations: NCS showing demyelination; CSF showing elevated protein with normal cell count. Treatment: supportive care plus either plasma exchange or IVIg. Monitor pulmonary function with peak flow studies to assess for respiratory failure." });

  Q2.sba({ id: "n13-reflexes-07", lec: L, ref: "#motor-unit", src: ["workbook-neuro-Q65"],
    q: "A patient presents complaining of new onset motor weakness in the legs. On exam you find normal light touch and vibration sensation in the legs but a loss of pain and temperature sensation. What is this condition called?",
    options: ["Brown-Sequard Syndrome", "Posterior Cord Syndrome", "Anterior Cord Syndrome", "Neurosyphilis", "Complete Cord Syndrome"],
    a: 2, why: "Anterior cord syndrome usually arises from a clot in the anterior spinal artery — the only blood supply to the anterior cord. The posterior cord is still supplied by the 2 posterior spinal arteries, so the DCML running up the posterior cord is spared — which is why touch and vibration are normal. The anatomy predicts the deficits exactly: the anterior cord contains the ventral horns (motor) and, more laterally, the lateral spinothalamic tract (pain and temperature)." });

  Q2.match({ id: "n13-reflexes-08", lec: L, ref: "#motor-unit", src: ["workbook-neuro-Q85"],
    q: "Muscle tone. Match each term to its definition.",
    options: ["Low resistance to passive stretch around a joint", "Response to a rapid stretch, as in a tendon reflex", "Sustained response to low-intensity forces such as gravity", "Increased resistance to passive stretch", "Rhythmic beating after a sustained stretch"],
    items: [
      { q: "Hypotonia", a: 0 },
      { q: "Phasic tone", a: 1 },
      { q: "Postural tone", a: 2 }
    ],
    why: "Tone is the resistance of a relaxed muscle to stretch. Phasic tone is the brisk response to a rapid stretch, mediated by the tendon (stretch) reflex; postural tone is the sustained response to gravity's low-intensity pull that keeps us upright. Hypotonia is reduced resistance, as in lower motor neuron and cerebellar lesions; hypertonia and clonus are upper motor neuron signs." });
})();
