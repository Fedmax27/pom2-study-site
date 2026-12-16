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

  Q2.sba({ id: "n13-spinal-tracts-05", lec: L, ref: "#ascending",
    q: "A stab wound cuts the right half of Kai's spinal cord at T10. Below the lesion, what sensory loss will he have?",
    options: ["Right-sided loss of vibration and position sense; left-sided loss of pain and temperature", "Left-sided loss of vibration and position sense; right-sided loss of pain and temperature", "Loss of all sensation on both sides", "Right-sided loss of everything; left side normal", "Bilateral loss of pain only"],
    a: 0, why: "The dorsal columns climb on the same side and cross in the medulla, so their loss is ipsilateral. The spinothalamic tract crosses at the level of entry (anterior white commissure), so pain and temperature are lost on the opposite side, beginning a level or two below. Add ipsilateral weakness from the lateral corticospinal tract — the Brown-Séquard pattern." });

  Q2.sba({ id: "n13-spinal-tracts-06", lec: L, ref: "#ascending",
    q: "Bruno, 58, has a syrinx expanding from the central canal of his cervical cord. He has lost pain and temperature across both shoulders and arms in a cape, but fine touch is preserved. Why this pattern?",
    options: ["The syrinx cuts the spinothalamic fibres crossing in the anterior white commissure", "The dorsal columns are destroyed first", "The lateral corticospinal tracts carry pain from the arms and are the first fibres the syrinx reaches", "The spinocerebellar tracts on the surface of the cord are compressed by the swelling", "The dorsal root ganglia are destroyed"],
    a: 0, why: "Pain and temperature fibres synapse in the dorsal horn and cross immediately in the anterior white commissure, right next to the central canal. A central syrinx cuts these crossing fibres at the levels it spans, giving bilateral cape-like loss of pain and temperature with the dorsal columns — touch, vibration, proprioception — spared." });

  Q2.sba({ id: "n13-spinal-tracts-07", lec: L, ref: "#descending",
    q: "A small stroke in the left internal capsule weakens Joan's right arm and leg and the lower part of her right face, but her forehead moves normally on both sides. Why is the forehead spared?",
    options: ["Corticobulbar fibres to the upper face come from both hemispheres", "The facial nerve itself is intact", "The forehead is supplied by the trigeminal nerve", "Forehead muscles receive no upper motor neuron input from either hemisphere", "The lesion spares the lower face fibres"],
    a: 0, why: "Corticobulbar fibres reach the cranial nerve motor nuclei on both sides. The part of the facial nucleus serving the forehead gets input from both hemispheres, so a one-sided upper motor neuron lesion spares the forehead, whereas the lower face (mostly contralateral input) is weak. A facial nerve palsy weakens the whole half of the face." });

  Q2.sba({ id: "n13-spinal-tracts-08", lec: L, ref: "#ascending",
    q: "Selma, 45, has a lesion confined to her right inferior cerebellar peduncle. Her unconscious proprioception from the right leg no longer reaches the cerebellum. Which side of the body will be clumsy?",
    options: ["The right side, the same side as the lesion", "The left side", "Both sides equally, because the cerebellar vermis is midline", "Neither: unconscious proprioception has no clinical effect", "Only the face"],
    a: 0, why: "The spinocerebellar tracts carry subconscious proprioception in a two-neuron chain to the cerebellum and stay ipsilateral (never crossing, or crossing twice). The cerebellar hemisphere controls the same side of the body, so lesions of this system produce ipsilateral ataxia." });
  Q2.match({ id: "n13-spinal-tracts-09", lec: L, ref: "#principles", src: ["hippo-neuro-Q37"],
    q: "Where does each tract cross the midline?",
    options: ["In the lower medulla", "In the spinal cord, at or near the level of entry", "In the midbrain", "In the pons", "It doesn't cross: it ends on the same side"],
    items: [
      { q: "Lateral corticospinal tract", a: 0 },
      { q: "Spinothalamic tract", a: 1 },
      { q: "Dorsal column–medial lemniscus pathway", a: 0 },
      { q: "Dorsal spinocerebellar tract", a: 4 }
    ],
    why: "The lateral corticospinal tract crosses at the pyramidal decussation at the medulla–cord junction. The dorsal columns climb on the same side, synapse in the gracile and cuneate nuclei, and cross in the lower medulla as internal arcuate fibres to form the medial lemniscus. The spinothalamic tract crosses in the anterior white commissure within a segment or two of entry. The dorsal spinocerebellar tract stays ipsilateral." });
})();
