/* 12.6 Introduction to Neurophysiology · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-intro-neurophysiology";
  Q2.sba({ id: "n12-intro-neurophysiology-01", lec: L, ref: "#brain-facts",
    q: "Claire, 31, has multiple sclerosis. During a relapse, signals in her optic nerve slow down or fail entirely. Why does stripping myelin have this effect?",
    options: ["Conduction can no longer jump from node to node, so it slows or fails", "Myelin generates the action potential itself, so no impulse can form once it is stripped away", "The axon dies as soon as its myelin is lost", "Unmyelinated axons fire more often, jamming the pathway", "The resting potential drifts above threshold once the insulation is gone"],
    a: 0, why: "Myelin is an insulator that makes the action potential jump from node of Ranvier to node of Ranvier — saltatory conduction, the fast mode. Strip the insulation and the current leaks: conduction slows, and when the depolarization can no longer reach the next node it fails altogether. The axon itself is still alive, which is why function can return." });

  Q2.sba({ id: "n12-intro-neurophysiology-02", lec: L, ref: "#brain-facts",
    q: "After a knock on the back of the head, Dev briefly 'sees stars'. Which principle of neural coding explains this?",
    options: ["The labelled line: any activity in the visual pathway is perceived as light", "Frequency coding: harder pressure on the eye produces bigger action potentials", "Metabotropic receptors amplify weak stimuli into conscious ones", "The all-or-none law: every action potential reaches consciousness", "Convergence: many modalities share one thalamic relay"],
    a: 0, why: "What a signal means is set by which axon carries it — the labelled line. Mechanical energy from the knock fires neurons of the visual pathway, and anything travelling that line is read as light, hence stars. The same principle is why pressing on the closed eye produces phosphenes." });

  Q2.sba({ id: "n12-intro-neurophysiology-03", lec: L, ref: "#brain-facts",
    q: "Every action potential in a sensory axon is the same size. How, then, does the nervous system signal that a pinch has become a crush?",
    options: ["Firing frequency rises and more axons are recruited", "Each action potential grows taller with stimulus strength", "The action potentials travel faster along the same axon", "The axon switches from ionotropic to metabotropic signalling", "The resting potential becomes progressively more negative"],
    a: 0, why: "Action potentials are all-or-none, so intensity cannot live in their size. 'How hard' is coded by how often each axon fires and by how many axons fire; 'how long' by the duration of firing; and 'what and where' by which labelled line is active. A crush recruits higher frequencies and more fibres than a pinch." });

  Q2.sba({ id: "n12-intro-neurophysiology-04", lec: L, ref: "#brain-facts",
    q: "Ruth, 74, takes lorazepam for sleep. At a retirement party she has three glasses of wine and becomes dangerously oversedated. What is the mechanism?",
    options: ["Alcohol and benzodiazepines both enhance the GABA-A channel, so their effects multiply", "Alcohol blocks the liver enzyme that clears lorazepam", "Both drugs block NMDA receptors, together silencing excitatory transmission in the cortex", "Alcohol displaces lorazepam from plasma proteins, so more free drug reaches the brain at once", "The two drugs depolarize inhibitory neurons until they fail"],
    a: 0, why: "The GABA-A receptor is a chloride channel with separate sites for benzodiazepines, barbiturates, ethanol and neurosteroids. Alcohol and a benzodiazepine each enhance the same inhibitory channel at different sites, so together their sedation is more than additive — the classic dangerous combination in older patients." });

  Q2.sba({ id: "n12-intro-neurophysiology-05", lec: L, ref: "#brain-facts",
    q: "Edward, 68, suddenly speaks in fluent, effortless streams that make no sense, cannot follow commands, and seems unaware anything is wrong. Where is the lesion?",
    options: ["Left posterior temporal cortex", "Left inferior frontal cortex", "Right posterior temporal cortex", "Left primary motor cortex, face area", "The arcuate fasciculus alone"],
    a: 0, why: "Fluent nonsense with poor comprehension and no awareness of the deficit is Wernicke's aphasia, from the left posterior temporal language area, where incoming speech is decoded. Because comprehension fails, the patient cannot monitor his own output — hence the unawareness. Broca's area lesions give the opposite picture." });

  Q2.sba({ id: "n12-intro-neurophysiology-06", lec: L, ref: "#brain-facts",
    q: "Henri, 61, speaks in slow, effortful fragments but follows commands correctly and is visibly frustrated by his speech. Where is the lesion?",
    options: ["Left inferior frontal cortex", "Left posterior temporal cortex", "Right inferior frontal cortex", "The corpus callosum", "Left occipital cortex"],
    a: 0, why: "Effortful, broken speech with preserved comprehension — and full, frustrated awareness — is Broca's aphasia, from the left frontal speech-production area. Comprehension lives more posteriorly, which is why he understands commands and knows exactly what he cannot say. Compare Wernicke's: fluent, meaningless and unaware." });
})();
