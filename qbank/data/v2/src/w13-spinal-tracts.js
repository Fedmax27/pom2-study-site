/* 13.2 Spinal Tracts · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-spinal-tracts";
  // SKIPPED (pairing/unkeyed/free): hippo-neuro-Q37
  Q2.sba({ id: "n13-spinal-tracts-01", lec: L, ref: "#principles", src: ["hippo-neuro-Q33"],
    q: "Axon tracts responsible for finger movements in playing the piano decussate at the:",
    options: ["Cerebellum", "Brainstem", "C4 vertebral level"],
    a: 1, why: "Lateral corticospinal tracts responsible for fine finger movements decussate between the medulla and spinal cord." });

  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 02 - Neuroanatomy of the Spinal Tracts and Cerebellum , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n13-spinal-tracts-02", lec: L, ref: "#principles", src: ["hippo-neuro-Q54"],
    q: "Which pathway is responsible for pain and temperature sensation and where does this path decussate",
    options: ["Spinothalamic pathway, which decussates at the level of the nerve root entering the spinal cord", "Dorsal column pathway, which decussates at the level of the nerve root entering the spinal cord", "Spinothalamic pathway, which decussates at the medulla", "Dorsal column pathway, which decussates at the medulla"],
    a: 0, why: "From 02 - Neuroanatomy of the Spinal Tracts and Cerebellum. Pain, temperature and crude touch travel in the spinothalamic tract. Its first-order neuron synapses in the dorsal horn right away. The second-order axon crosses in the anterior white commissure at the level of entry, then ascends on the opposite side to the thalamus. “Dorsal column pathway, which decussates at the level…”: wrong tract. The dorsal columns carry fine touch, vibration and proprioception. “Spinothalamic pathway, which decussates at the medulla”: right tract, wrong crossing point. The medulla is where the dorsal column pathway crosses, as the medial lemniscus. “Dorsal column pathway, which decussates at the medulla”: accurate for the dorsal columns, but they do not carry pain or temperature. Learn each tract together with where it crosses, because the crossing point is what localizes a cord lesion." });

  Q2.sba({ id: "n13-spinal-tracts-03", lec: L, ref: "#principles", src: ["workbook-neuro-Q33"],
    q: "When you put a prism in front of your eye before throwing darts, the dartboard appears displaced to one side and you miss. After repetition, you eventually adjust for the prism and start throwing more accurately. Which region of the brain is most important in helping you learn how to hit your target?",
    options: ["Amygdala", "Cerebellum", "Motor cortex", "Basal ganglia"],
    a: 1, why: "The cerebellum and hippocampus are both involved in learning, but they learn different things: the cerebellum learns motor movements , the hippocampus learns facts (declarative memory). Prism adaptation is motor recalibration, so it is cerebellar." });

  Q2.sba({ id: "n13-spinal-tracts-04", lec: L, ref: "#principles", src: ["workbook-neuro-Q73"],
    q: "What structures comprise the striatum?",
    options: ["Caudate nucleus, nucleus accumbens and substantia nigra", "Caudate nucleus and putamen", "Caudate nucleus, nucleus accumbens and subthalamic nucleus", "Putamen, nucleus accumbens and substantia nigra", "Nucleus accumbens, substantia nigra and subthalamic nucleus."],
    a: 1, why: "The striatum = caudate nucleus + putamen. This is a portion of the basal ganglia as a whole, which also includes the globus pallidus and sometimes the nucleus accumbens (in the ventral striatum)." });

})();
