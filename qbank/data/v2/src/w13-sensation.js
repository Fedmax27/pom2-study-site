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
    a: 0, why: "Spinothalamic fibres cross the midline at the level they enter the spinal cord, via the anterior commissure, before ascending contralaterally — so transecting the anterior commissure hits that pathway and nothing else. Note the word specifically in the stem — every other option works, just not selectively: VPL (“Stimulation of the ventral posterior lateral nucleus…”) also carries dorsal column information NSAIDs (“Administration of NSAID medication, such as advil”) act peripherally, blocking prostaglandin production Motor cortex stimulation (“Stimulation of the motor cortex”) has an unclear mechanism and is not specific TCAs (“Administration of a tricyclic antidepressant such as…”) block reuptake of norepinephrine and serotonin in the dorsal horn — key components of the descending inhibitory pathway — but act in many places throughout the body" });

  // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.sba({ id: "n13-sensation-04", lec: L, ref: "#touch", src: ["workbook-neuro-Q51"],
    q: "<p>Which choice correctly completes the blanks, in order?</p><p>The ______ horn of the spinal cord serves as an interface in pain processing. ______ and ______ are key neurotransmitters in descending inhibitory pain pathways. ______ availability may promote pain inhibition centrally.</p>",
    options: ["dorsal; serotonin and NE; increased", "ventral; serotonin and NE; increased", "dorsal; dopamine and GABA; increased", "dorsal; serotonin and NE; decreased", "ventral; dopamine and GABA; decreased"],
    a: 0, why: "Dorsal; serotonin , NE ; increased. The dorsal horn is the interface for pain processing; serotonin and norepinephrine are the key descending-inhibitory neurotransmitters; and increased availability promotes central pain inhibition. This is exactly why TCAs work for neuropathic pain — see Q40E, where amitriptyline blocks reuptake of both." });

  Q2.match({ id: "n13-sensation-05", lec: L, ref: "#touch",
    q: "Touch receptors. For each task, choose the receptor doing most of the work.",
    options: ["Meissner corpuscle", "Merkel disc", "Pacinian corpuscle", "Ruffini ending", "Free nerve ending"],
    items: [
      { q: "Feeling the buzz of a power saw through the handle.", a: 2 },
      { q: "Reading the edges of Braille dots.", a: 1 },
      { q: "Sensing the fine texture of silk as fingers glide across it.", a: 0 },
      { q: "Knowing your fingers are spread apart from the stretch of the skin over the knuckles.", a: 3 },
      { q: "Feeling a burning stovetop.", a: 4 }
    ],
    why: "The 2×2: shallow small fields — Meissner (rapidly adapting: flutter, texture) and Merkel (slowly adapting: edges, fine detail, Braille); deep large fields — Pacinian (rapid: vibration) and Ruffini (slow: skin stretch, finger position). Burning heat fires nociceptors, which are free nerve endings." });

  Q2.sba({ id: "n13-sensation-06", lec: L, ref: "#pain-temp",
    q: "Pedro stubs his toe and feels a sharp, well-localized jab instantly, followed a second later by a dull, throbbing ache that lingers. What explains the two phases?",
    options: ["Fast myelinated fibres carry the first pain; slow unmyelinated fibres carry the second", "The dorsal horn holds back the second signal until the withdrawal reflex has fully finished", "Two different spinal tracts on opposite sides", "The first is touch, the second is pain", "Central sensitization in the cortex"],
    a: 0, why: "First pain travels in thinly myelinated fibres — fast, sharp, well localized, triggering withdrawal. Second pain travels in unmyelinated fibres — slow, dull, diffuse and lasting." });

  Q2.sba({ id: "n13-sensation-07", lec: L, ref: "#dermatomes",
    q: "Why are dermatomes mapped with pinprick rather than light touch when localizing a root lesion?",
    options: ["Touch dermatomes overlap more, so a single root lesion barely shows with touch", "Touch fibres don't enter through dorsal roots", "Pinprick is processed only in the spinal cord, so it reflects the root level more directly", "Light touch is carried by the spinothalamic tract, which has no segmental organization at all", "Touch receptors are absent from the trunk"],
    a: 0, why: "Neighbouring dermatomes overlap, and the overlap is greater for touch than for pain and temperature. Losing one root therefore leaves touch nearly intact while a pinprick or temperature deficit shows. Map dermatomes with pain or temperature." });
})();
