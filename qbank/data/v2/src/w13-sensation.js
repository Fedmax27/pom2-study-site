/* 13.3 Neurophysiology: Sensation · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-sensation";
  Q2.sba({ id: "n13-sensation-01", lec: L, ref: "#touch", src: ["hippo-neuro-Q55"],
    q: "What is the large touch receptor responsible for deep touch and arranged in layered concentric capsules",
    options: ["Pacinian corpuscle", "Ruffini cylinder", "Meissner’s corpuscle", "Merkel's receptors"],
    a: 0, why: "Pacinian corpuscle and Ruffini cylinder are deep touch receptors, but Ruffini cylinder receptors consists of many branched fibres in a cylindrical arrangement. Meissner’s corpuscle and Merkel’s receptors are shallow touch receptors." });

  Q2.sba({ id: "n13-sensation-02", lec: L, ref: "#touch", src: ["workbook-neuro-Q39"],
    q: "Why is your 2-point discrimination worse on your back than it is on your finger?",
    options: ["The skin on your back has a higher density of receptors", "Afferents are more closely spaced on your back than on your finger", "The skin on your back has a very high tactile acuity", "Each dorsal column neuron from your back has a small receptive field", "In the back, many afferents converge onto a single dorsal column neuron"],
    a: 4, why: "The back has lower tactile acuity and its dorsal column neurons have larger receptive fields, because it has a lower density of receptors and a greater number of afferents converge onto a single dorsal column neuron. Every other option states one half of that picture backwards." });

  // note: LETTER REF
  Q2.sba({ id: "n13-sensation-03", lec: L, ref: "#touch", src: ["workbook-neuro-Q40"],
    q: "Which of the following pain management techniques would specifically target the spinothalamic pathway?",
    options: ["Transection of anterior commissure in the spinal cord", "Stimulation of the ventral posterior lateral nucleus of the thalamus", "Administration of NSAID medication, such as advil", "Stimulation of the motor cortex", "Administration of a tricyclic antidepressant such as amitriptyline"],
    a: 0, why: "Spinothalamic fibres cross the midline at the level they enter the spinal cord, via the anterior commissure, before ascending contralaterally — so transecting the anterior commissure hits that pathway and nothing else. Note the word specifically in the stem — every other option works, just not selectively: VPL (“Stimulation of the ventral posterior lateral nucleus…”: also carries dorsal column information NSAIDs (“Administration of NSAID medication, such as advil”: act peripherally, blocking prostaglandin production Motor cortex stimulation (“Stimulation of the motor cortex”: has an unclear mechanism and is not specific TCAs (“Administration of a tricyclic antidepressant such as…”: block reuptake of norepinephrine and serotonin in the dorsal horn — key components of the descending inhibitory pathway (see Q51) — but act in many places throughout the body" });

  // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.sba({ id: "n13-sensation-04", lec: L, ref: "#touch", src: ["workbook-neuro-Q51"],
    q: "Which choice correctly completes the blanks, in order?\nThe ______ horn of the spinal cord serves as an interface in pain processing. ______ and ______ are key neurotransmitters in descending inhibitory pain pathways. ______ availability may promote pain inhibition centrally.",
    options: ["dorsal; serotonin and NE; increased", "ventral; serotonin and NE; increased", "dorsal; dopamine and GABA; increased", "dorsal; serotonin and NE; decreased", "ventral; dopamine and GABA; decreased"],
    a: 0, why: "Dorsal; serotonin , NE ; increased. The dorsal horn is the interface for pain processing; serotonin and norepinephrine are the key descending-inhibitory neurotransmitters; and increased availability promotes central pain inhibition. This is exactly why TCAs work for neuropathic pain — see Q40E, where amitriptyline blocks reuptake of both." });

})();
