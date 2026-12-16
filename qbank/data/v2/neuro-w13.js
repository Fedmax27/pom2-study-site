/* neuro-w13: bundled from qbank/data/v2/src/ by qbank/tools/bundle_v2.py. Edit the src files, not this one. */

/* 13.1 Brainstem, Basal Ganglia, Diencephalon and Cerebellum · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-brainstem";
  // SKIPPED (pairing/unkeyed/free): hippo-neuro-Q26, new-neuro-Q192
  Q2.sba({ id: "n13-brainstem-01", lec: L, ref: "#bg-parts", src: ["hippo-neuro-Q27"],
    q: "What would you expect to see on post-mortem examination of Parkinson’s disease brains?",
    options: ["Significant shrinkage of the brain", "Significant enlargement of the brain", "Loss of neuromelanin pigmentation in the substantial nigra", "Excess neuromelanin pigmentation in the substantia nigra"],
    a: 2, why: "Post-mortem examination of Parkinson’s disease brain at a macroscopic level shows no brain shrinkage; there is not significant difference between Parkinson’s disease brains and age-matched controls in the number of neurons. In the Parkinson’s disease brain, there is significant and specific degeneration of the dopaminergic neuron of the substantia nigra." });

  Q2.sba({ id: "n13-brainstem-02", lec: L, ref: "#bg-parts", src: ["hippo-neuro-Q44"],
    q: "Which of the following states are true (multiple correct answers)?",
    options: ["the major inhibitory neurotransmitter in the brain is glutamate", "Upon physical contact with an object, the neurons convey the length of contact through the frequency of action potential fired.", "Acetylcholine Is the excitatory neurotransmitter at the neuromuscular junction.", "Ionotropic receptors transmit signals through a second –messenger system", "The GABA receptor is a metabotropic receptor."],
    a: 2, why: "Glutamate is the major excitatory neurotransmitter in the brain. Axons convey the length of physical contact with an object through the duration of action potential firing. Metabotropic receptors transmit signals through a second-messenger system, not ionotropic receptors, which opens ion channels open binding of neurotransmitters. The GABA receptor is a ionotropic receptor." });

  Q2.sba({ id: "n13-brainstem-03", lec: L, ref: "#bg-parts", src: ["hippo-neuro-Q52"],
    q: "What of the following is not involved in the ascending pathway of the cerebellum",
    options: ["Thalamus", "Pons", "Superior cerebral peduncle", "Motor cortex"],
    a: 1, why: "The pons is involved in the descending pathway, but not ascending pathway of the cerebellum." });

  // flag: The stem said cerebral ataxia, but the key and explanation describe cerebellar ataxia. 04 - Neurophysiology of the Cerebellum and Basal Ganglia: cerebellar deficits present on the same side as the lesion. The stem now says cerebellar; key unchanged. Reader reports #411, #336.
  Q2.sba({ id: "n13-brainstem-04", lec: L, ref: "#bg-parts", src: ["hippo-neuro-Q53"],
    q: "Which of the following is a presentation of cerebellar ataxia from a lesion on one side of the cerebellum?",
    options: ["Tendency to fall bilaterally", "Tendency to fall ipsilaterally", "Tendency to fall contralaterally", "Flexor rigidity"],
    a: 1, why: "The cerebellum controls the motor function of the ipsilateral body, so a lesion on one side makes the patient fall toward that side." });

  Q2.sba({ id: "n13-brainstem-05", lec: L, ref: "#bg-parts", src: ["new-neuro-Q202"],
    q: "<p>A 55-year-old patient presents to the emergency room with complaints of altered limb functioning, hoarseness of voice, reduced facial sensation, and lower than normal blood pressure. In addition to the patient's reported symptoms, your physical examination reveals the following: Left-sided limb ataxia · Left-sided deficits in proprioception, fine touch to the upper limb · Right-sided deficits in pain & temperature sensation to the limbs · Left-sided deficits in pain & temperature sensation on the face · Left-sided hemiparalysis of the palate and oropharynx, discovered alongside dysphagia and absent gag reflex · Bradycardia</p><p>What area is lesioned? Cerebellum, Midbrain, Pons, or Medulla?</p>",
    options: ["Cerebellum", "Midbrain", "Pons", "Medulla"],
    a: 3, why: "The handout's answer: medulla. Hoarseness, dysphagia, palate weakness and an absent gag are CN IX/X signs from the nucleus ambiguus, which sits in the medulla. There's no hemiparesis and no tongue deviation, so the lesion is lateral, not medial: a lateral medullary (Wallenberg) syndrome . Crossed sensory loss (left face, right body) puts it in the brainstem; a cerebellar lesion alone carries no sensory tracts or cranial nerve nuclei. Level from the cranial nerves: III-IV midbrain, V-VIII pons, IX-XII medulla." });

  Q2.case({ id: "n13-brainstem-06", lec: L, ref: "#bg-parts", src: ["new-neuro-Q203", "new-neuro-Q204"],
    stem: "<p>A 55-year-old with altered limb functioning, hoarseness, reduced facial sensation and low BP. Exam: left limb ataxia; left upper limb proprioception and fine touch loss; right limb pain & temperature loss; left facial pain & temperature loss; left palate and oropharynx paralysis with dysphagia and absent gag; bradycardia.</p>",
    parts: [
      { type: "sba", ref: "#bg-parts", q: "What side is lesioned? Right or Left?", options: ["Right", "Left"], a: 1, why: "The handout's answer: left. Cranial nerve signs (face, palate) and cerebellar signs appear on the same side as a brainstem lesion. The right-sided body pain and temperature loss fits a left lesion, because the spinothalamic tract has already crossed in the spinal cord." },
      { type: "sba", ref: "#bg-parts", add: "The lesion is in the left lateral medulla.", q: "What structures within the brainstem have been affected to cause each symptom?", options: ["Ataxia - inferior cerebellar peduncle · right body pain/temperature - lateral spinothalamic tract · left face pain/temperature - spinal trigeminal nucleus and tract · left arm fine touch/proprioception - nucleus cuneatus · palate, hoarseness, dysphagia, gag - nucleus ambiguus", "Ataxia - middle cerebellar peduncle · right body pain/temperature - medial lemniscus · left face pain/temperature - spinal trigeminal nucleus and tract · left arm fine touch/proprioception - nucleus gracilis · palate, hoarseness, dysphagia, gag - nucleus ambiguus", "Ataxia - inferior cerebellar peduncle · right body pain/temperature - lateral spinothalamic tract · left face pain/temperature - main sensory nucleus of V · left arm fine touch/proprioception - medial lemniscus · palate, hoarseness, dysphagia, gag - hypoglossal nucleus", "Ataxia - inferior cerebellar peduncle · right body pain/temperature - lateral spinothalamic tract · left face pain/temperature - spinal trigeminal nucleus and tract · left arm fine touch/proprioception - medial lemniscus · palate, hoarseness, dysphagia, gag - dorsal motor nucleus of the vagus"], a: 0, why: "Every finding maps to a structure in the left lateral medulla: Finding Side Structure Why that side Limb ataxia Left Inferior cerebellar peduncle (dorsal spinocerebellar tract) Spinocerebellar input stays on the same side Body pain and temperature loss Right Lateral spinothalamic tract Already crossed in the spinal cord Face pain and temperature loss Left Spinal trigeminal nucleus and tract Not yet crossed Upper limb fine touch and proprioception loss Left nucleus cuneatus These fibres cross later, as the medial lemniscus Hoarseness, dysphagia , palate weakness, absent gag Left Nucleus ambiguus (CN IX/X) A cranial nerve nucleus on the same side Bradycardia , low BP - See the warning below Autonomic centres in the lateral medulla Why the others are wrong: “Ataxia - middle cerebellar peduncle · right body pai…”: The middle peduncle is pontine. The medial lemniscus carries crossed fine touch and proprioception, not pain and temperature. The arm's dorsal column nucleus is the cuneatus, not the gracilis (legs). “Ataxia - inferior cerebellar peduncle · right body p…”: Facial pain and temperature run in the spinal trigeminal nucleus; the main sensory nucleus (pons) carries touch. A left medial lemniscus lesion would give right body proprioception loss. The hypoglossal nucleus moves the tongue, not the palate. “Ataxia - inferior cerebellar peduncle · right body p…”: The medial lemniscus is the wrong side, as in “Ataxia - inferior cerebellar peduncle · right body p…”. The dorsal motor nucleus of the vagus is parasympathetic to the gut; palate, pharynx and larynx muscles come from the nucleus ambiguus." },
    ],
    wrap: "Pain and temperature loss on one side of the face and the other side of the body, with ataxia, hoarseness and dysphagia, is a lateral medullary syndrome on the side of the facial loss." });

  Q2.sba({ id: "n13-brainstem-08", lec: L, ref: "#bg-parts", src: ["new-neuro-Q205"],
    q: "<p>A 55-year-old with a left lateral medullary syndrome: left limb ataxia, left facial and right body pain/temperature loss, left palate paralysis with hoarseness, dysphagia and absent gag, left upper limb proprioception loss, low BP and bradycardia.</p><p>What is likely to have caused this lesion?</p>",
    options: ["An occlusion of the anterior spinal artery supplying the left side of the medulla", "A left PICA-territory lesion: a PICA aneurysm (the handout's answer), or vertebral occlusion or dissection", "An occlusion of the left superior cerebellar artery supplying the upper cerebellum", "An occlusion of the left anterior inferior cerebellar artery (AICA) supplying the lateral pons"],
    a: 1, why: "The handout's answer: a PICA aneurysm, a lesion of the left posterior inferior cerebellar artery territory. The handoff note adds that PICA or vertebral artery occlusion, or a vertebral artery dissection , is the more common real-world cause. The notes' PICA-stroke picture matches this case: dysphagia or hoarseness, ↓ pain and temperature on the ipsilateral face and contralateral body, ipsilateral Horner, vertigo, nystagmus and ataxia. “An occlusion of the anterior spinal artery supplying…”: The anterior spinal artery supplies the medial medulla ( medial medullary syndrome ). “An occlusion of the left superior cerebellar artery…”: The superior cerebellar artery supplies the upper cerebellum and dorsolateral pons/midbrain, with no CN IX/X signs. “An occlusion of the left anterior inferior cerebella…”: An AICA stroke is lateral pontine: ipsilateral facial paralysis and hearing or vestibular signs, not palate paralysis." });

  // NOTE (classmate): The source asks this as an open question, which the bank could not score, so it is now multiple choice. The options were written for the bank.
  Q2.sba({ id: "n13-brainstem-09", lec: L, ref: "#bg-parts", src: ["new-neuro-Q192"],
    q: "<p>47 year old smoker with treated hypertension, recent URTI with frequent coughing and a \"pulled muscle\" in his neck, now with sudden severe vertigo, vomiting and inability to walk. O/E: partial right ptosis, right pupil 3mm vs left 5mm (both reactive); gaze-evoked nystagmus worse to the right; decreased light touch on right face; no facial weakness, dysarthria or tongue weakness; power full, reflexes symmetric; pin and temperature reduced over left body; right finger-to-nose dysmetria.</p><p>Localize the lesion.</p>",
    options: ["Right cerebellar hemisphere alone", "Right medial medulla", "Left pons", "Right lateral medulla"],
    a: 3,
    why: "This is a right lateral medullary (Wallenberg) syndrome . Every finding maps to a lateral medullary structure: Finding Right lateral medulla structure Vertigo, vomiting, nystagmus Vestibular nuclei Right Horner syndrome Descending sympathetic fibres Right facial sensory loss Spinal trigeminal tract and nucleus (same-side face) Left body pain and temperature loss Spinothalamic tract (already crossed in the cord) Right dysmetria Inferior cerebellar peduncle This matches the notes' PICA-stroke picture: ↓ pain and temperature on the ipsilateral face and contralateral body, ipsilateral Horner, vertigo, nystagmus and ataxia. You should still check swallowing and voice, because nucleus ambiguus involvement (dysphagia, hoarseness) is common. How you get to \"lateral medulla\": Crossed face/body sensory loss → lower brainstem. Face pain fibres descend uncrossed in the spinal trigeminal tract, through the lower pons and medulla, before they cross. Only there do they sit next to the already-crossed body fibres. No CN VI palsy, no facial weakness → not the pons. Only lateral structures are hit → lateral, not medial. The pyramid (power full), CN XII (tongue normal) and medial lemniscus are all medial and spared. The distractors: “Right cerebellar hemisphere alone”: The cerebellum carries no sensory tracts and no sympathetic fibres. It cannot explain the Horner's or the crossed sensory loss. (PICA supplies both the lateral medulla and the inferior cerebellum, so the cerebellum may well be infarcted too, but the localization has to include the medulla.) “Right medial medulla”: medial medullary syndrome gives contralateral hemiparesis, an ipsilateral tongue deviation and loss of proprioception. He has none of these. “Left pons”: A left-sided lesion cannot give a right Horner's and right facial sensory loss. A pontine lesion would also bring CN VI or VII signs." });
  Q2.match({ id: "n13-brainstem-10", lec: L, ref: "#bg-parts", src: ["hippo-neuro-Q26"],
    q: "Deep grey matter. Match each condition to the structure most affected.",
    options: ["Substantia nigra", "Striatum (caudate and putamen)", "Nucleus accumbens", "Subthalamic nucleus", "Cerebellar vermis", "Red nucleus"],
    items: [
      { q: "Parkinson's disease", a: 0 },
      { q: "Huntington's disease", a: 1 },
      { q: "Schizophrenia", a: 2 }
    ],
    why: "Parkinson's disease is the loss of dopaminergic neurons in the substantia nigra pars compacta. Huntington's disease destroys the striatum, the caudate first, so the indirect pathway fails and chorea appears. The nucleus accumbens (ventral striatum) belongs to the mesolimbic dopamine pathway implicated in schizophrenia. A subthalamic lesion causes hemiballismus, and the vermis is cerebellar." });
})();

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

/* 13.4 Spinal Cord: Assessment, Syndromes and Radiculopathy · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-spinal-cord";
  // SKIPPED (pairing/unkeyed/free): workbook-neuro-Q52
  Q2.sba({ id: "n13-spinal-cord-01", lec: L, ref: "#anatomy", src: ["hippo-neuro-Q36"],
    q: "A 92 year old gentleman comes in with a complaint of loss of movement in his hands but not shoulders. He has recently experienced a fall. Which lesions of the spinal cord are most likely in this case?",
    options: ["Anterior cord injury", "Posterior cord injury", "Central cord injury", "Brown Sequard"],
    a: 2, why: "Central cord injury corresponds with a suspended sensory loss of pain and temperature, as well as a loss of motor function in the hands but not the proximal arm." });

  Q2.sba({ id: "n13-spinal-cord-02", lec: L, ref: "#anatomy", src: ["new-neuro-Q1"],
    q: "<p>44 yo male mechanic working under hoist at an exhaust shop. Wakes with neck pain and sore right bicep muscle. At work notices he cannot pickup his toolbox with his right arm properly and thumb feels 'wooden'. Otherwise well.</p><p>Exam: CN unremarkable. Motor: bulk and tone normal, 4/5 right biceps, 4- right brachioradialis, 4+ wrist extension, weaker right biceps and brachioradialis reflex compared to left. Sensory: decreased light touch and pinprick along outer arm and radial aspect of forearm.</p><p>What root?</p>",
    options: ["Right C5", "Right C6", "Right C7", "Right C8"],
    a: 1, why: "The lecture answers \"Right C6\" in the lecture, and expects a right C5-6 disc herniation: in the neck a disc herniation compresses the lower root, and the C6 root runs in the C5-6 foramen over that disc. Why C6 and not its neighbours, from the root table in Anatomy of the Back & Spinal Cord and the assessment lecture: The weakness is in elbow flexion (biceps, brachioradialis) and wrist extension, with the biceps and brachioradialis reflexes reduced. The International Standards chart puts wrist extensors at C6. The numbness runs along the outer arm and radial forearm to a \"wooden\" thumb, which is the C6 dermatome (lateral forearm, thumb and index finger). C5 would add shoulder abduction weakness, with numbness from the lateral shoulder to the elbow but not the thumb. C7 would weaken elbow extension and reduce the triceps reflex, with numbness in the middle finger. C8 supplies the finger flexors (International Standards chart); no finger flexor weakness is reported, and the sensory change is on the radial (thumb) side. It is a root (lower motor neuron) lesion because one arm is involved, with reduced reflexes, in a dermatome and myotome pattern." });

  Q2.sba({ id: "n13-spinal-cord-03", lec: L, ref: "#anatomy", src: ["reviews-neuro-Q3"],
    q: "57F with left leg weakness and sensory symptoms. No facial weakness or arm weakness. Mild weakness of left HF, KF, and DF. Reduced vibration at left great toe and reduced pinprick throughout her right leg. What is the most likely diagnosis?",
    options: ["Cervical myelopathy", "Lumbar stenosis", "Thoracic Brown- Sequard Syndrome", "Cervical Brown- Sequard Syndrome"],
    a: 2, why: "The deck gives no explanation. Reasoning ours, checked against the Spinal Cord note: a hemisection gives ipsilateral weakness and loss of vibration (corticospinal tract, dorsal columns) with contralateral loss of pain and temperature (spinothalamic tract). Here that is left motor + left vibration, right pinprick, so a left hemicord lesion. The arm and face are spared, which puts the lesion below the cervical cord, in the thoracic cord." });

  // flag: Built from the Schulich Reviews high-yield slide on central cord syndrome; checked against the upper-year note for Week 13 06 - Spinal Cord.
  Q2.sba({ id: "n13-spinal-cord-04", lec: L, ref: "#anatomy", src: ["reviews-neuro-Q51"],
    q: "A 75-year-old with cervical spondylosis falls forward and hyperextends his neck. He has weakness that is much worse in both arms than in both legs. What is the most likely syndrome?",
    options: ["Anterior cord syndrome", "Brown-Sequard syndrome", "Posterior cord syndrome", "Cauda equina syndrome", "Central cord syndrome"],
    a: 4, why: "Central cord syndrome affects the upper limbs more than the lower, because the arm fibres of the lateral corticospinal tract lie most medially. The review's classic setting is a hyperextension injury in an older patient with cervical disease." });

  Q2.sba({ id: "n13-spinal-cord-05", lec: L, ref: "#anatomy", src: ["workbook-neuro-Q41"],
    q: "A 37-year-old man was in a motor vehicle collision. After the accident, he had numbness from his chest down, as well as on the medial side of his arms, forearms, and hands. He lost the ability to feel pain and temperature as well as touch, vibration, and proprioception in those areas. Sensation was preserved on his head, neck, lateral aspect of arms, forearms and hands, and on his thumbs. He also had flaccid paralysis of all muscles in his legs as well as his triceps, wrist flexors, finger extensors, and intrinsic hand muscles. His deltoid, bicep and brachioradialis strength was preserved bilaterally. He has lost control of bowel and bladder. Where is the lesion?",
    options: ["Bilateral VPL and internal capsule lesions", "C7-8 Nerve root injury", "Anterior spinal cord lesion at C5-C6 level", "Complete spinal cord lesion at C6-C7 level", "Bilateral lumbar plexus involvement"],
    a: 3, why: "Three separate determinations: 1. Level. The cord is affected at and below C7, which exits between the C6 and C7 vertebrae. Remember there are 8 cervical nerve roots but 7 cervical vertebrae, so the first 7 roots exit above their corresponding vertebra while C8 exits below C7. C6 is the last intact root — hence normal thumb sensation and normal biceps and brachioradialis strength. 2. Complete, not anterior. Because all sensory modalities are affected, this is a complete cord lesion. Anterior cord lesions spare the dorsal columns, leaving touch, vibration and proprioception intact. 3. Why not the others. “Bilateral VPL and internal capsule lesions” — a bilateral VPL + internal capsule lesion could cause bilateral sensory and motor deficits, but a single cord lesion is far more likely than multiple brain lesions. “C7-8 Nerve root injury” — a C7-8 root injury would not explain the lower limb findings. “Bilateral lumbar plexus involvement” — lumbar plexus involvement would not explain the upper limb findings. And note the flaccid paralysis: upper motor neuron damage causes initial flaccid paralysis before hypertonicity and spasticity develop — so flaccidity here does not argue for a lower motor neuron lesion." });

  Q2.sba({ id: "n13-spinal-cord-06", lec: L, ref: "#anatomy", src: ["workbook-neuro-Q42"],
    q: "A patient is experiencing left leg weakness, and loss of light touch, vibration, and proprioception in the left leg along with loss of pain and temperature sensation in the right leg. Localize the lesion:",
    options: ["Left cervical spinal cord", "Left thoracic spinal cord", "Right thoracic spinal cord", "Right cervical spinal cord", "Anterior cervical spinal cord"],
    a: 1, why: "Hemitransection of the cord = Brown-Sequard syndrome : ipsilateral weakness and loss of light touch/proprioception/vibration, contralateral loss of pain and temperature. The decussation levels explain the split: dorsal column fibres travel ipsilaterally until the medulla, whereas spinothalamic fibres cross at the level of the spinal cord before ascending. So the side with the dorsal column loss is the side of the lesion — left. Level: a cervical lesion would likely affect the upper limbs too, not just the lower. A thoracic lesion blocks traffic between the lumbosacral cord and the brain, affecting the lower extremities only." });

  Q2.sba({ id: "n13-spinal-cord-07", lec: L, ref: "#anatomy", src: ["workbook-neuro-Q43"],
    q: "A patient is referred to your neurology clinic for their B12 deficiency. On examination, you find a loss of light touch, proprioception and vibration up to the umbilicus, with preserved pinprick and temperature sensation. No motor weakness is noted. Where is the lesion?",
    options: ["T10 Central Cord Syndrome", "T10 Anterior Cord Syndrome", "T10 Posterior Cord Syndrome", "T8 Brown-Sequard Syndrome", "T8 Complete Transection"],
    a: 2, why: "A posterior cord lesion affects the dorsal column , giving loss of light touch, proprioception and vibration at and below that level with pain and temperature spared. The level comes from the landmark: T10 nerve roots supply sensation to the umbilicus. And the etiology fits: posterior cord syndromes occur as a consequence of B12 deficiency or syphilis — which is why the stem opens with the B12 deficiency." });

  Q2.sba({ id: "n13-spinal-cord-08", lec: L, ref: "#anatomy", src: ["workbook-neuro-Q44"],
    q: "A 72-year-old woman suddenly experiences motor weakness and loss of pain and temperature sensation in her legs with preserved light touch, vibration and proprioception. What is the most likely cause of her symptoms?",
    options: ["Embolisms in her anterior spinal artery", "An infectious process, such as Syphilis", "Trauma-induced complete spinal cord transection", "Atherosclerosis of her posterior spinal artery", "Vitamin B12 deficiency"],
    a: 0, why: "Bilateral loss of pain, temperature and motor function with sparing of the dorsal column is an anterior cord syndrome, which can be caused by disruption of the anterior spinal artery supplying that territory. This is the exact mirror of Q43: B12 deficiency and syphilis more commonly cause a posterior cord syndrome — so “An infectious process, such as Syphilis”, “Atherosclerosis of her posterior spinal artery” and “Vitamin B12 deficiency” all point the wrong way, and “Trauma-induced complete spinal cord transection” would affect all modalities." });

  // note: LETTER REF
  Q2.sba({ id: "n13-spinal-cord-09", lec: L, ref: "#anatomy", src: ["workbook-neuro-Q45"],
    q: "Which of the following is MOST consistent with a central cord syndrome?",
    options: ["More weakness in the lower extremities compared to the upper ones", "Loss of light touch, vibration and proprioception above the level of the injury", "Contralateral weakness and ipsilateral loss of pain and temperature", "Lower motor neuron pattern of weakness below the level of the lesion", "Bilateral loss of pain and temperature at the affected level"],
    a: 4, why: "The bilateral loss of pain and temperature at the affected level is due to disruption of the pain and temperature fibres crossing the midline via the anterior commissure — the fibres that Q40 asks about surgically. The full picture of central cord syndrome , which corrects each distractor: Upper motor neuron pattern of weakness below the lesion, from corticospinal tract disruption — so “Lower motor neuron pattern of weakness below the lev…” has the neuron type wrong The patient may also get lower motor neuron weakness at the level, if the anterior horn cell is affected The upper extremities are usually more affected than the lower — so “More weakness in the lower extremities compared to t…” is backwards. The reason: corticospinal neurons innervating cervical regions run more medially than those going to lumbar regions, so a central lesion hits the cervical fibres first Sensory loss below the lesion varies with the degree of dorsal column and spinothalamic involvement — so “Loss of light touch, vibration and proprioception ab…” has the direction wrong “Contralateral weakness and ipsilateral loss of pain…” is Brown-Sequard syndrome" });

  Q2.sba({ id: "n13-spinal-cord-10", lec: L, ref: "#anatomy", src: ["workbook-neuro-Q46"],
    q: "A 54-year-old presents with back pain that radiates down the lateral aspect of the leg into the foot. On examination, strength is reduced in foot dorsiflexion, toe extension, foot inversion, and foot eversion. On physical exam, you note that he has decreased sensation to the lateral aspect of the lower leg and dorsum of the foot. He has down-going toes and no spasticity is noted. Localize the lesion.",
    options: ["L1 anterior cord syndrome", "L2 posterior cord syndrome", "L4 radiculopathy", "L5 radiculopathy", "S1 radiculopathy"],
    a: 3, why: "Two determinations: Lower motor neuron, not upper: the atrophied muscle, hyporeflexive joint, down-going toes and lack of spasticity all point to an LMN lesion — i.e. a radiculopathy , not a cord syndrome. Level: localized to L5 by the L5 dermatome — lateral lower leg and dorsum of the foot — and by the myotome (dorsiflexion, toe extension, inversion and eversion)." });

  Q2.sba({ id: "n13-spinal-cord-11", lec: L, ref: "#anatomy", src: ["workbook-neuro-Q47"],
    q: "A 61-year-old female sees her family doctor for shooting pain in her neck that radiates down her right arm into her middle finger. On examination, you note that her right triceps and wrist flexors are atrophied and weak, and she has sensory deficits on her right middle finger. Her right triceps reflex is hyporeflexive. A disc herniation in which location would best explain her symptoms?",
    options: ["Posterior C3-4", "Posterolateral C4-5", "Posterior C5-6", "Posterolateral C6-7", "Posterior C7-T1"],
    a: 3, why: "A C6-7 posterolateral disc herniation compresses the C7 nerve root, giving lower motor neuron weakness of triceps and wrist flexors plus sensory deficits on the middle finger — all three of her findings. The posterior-vs-posterolateral distinction is the other half of the question: posterior (central) herniations compress the spinal cord behind the disc, producing upper motor neuron weakness below the lesion — which is not what she has." });

  Q2.sba({ id: "n13-spinal-cord-12", lec: L, ref: "#anatomy", src: ["workbook-neuro-Q53"],
    q: "Jeff presents to the ER complaining of unsteadiness. Examination shows decreased sense of position, vibration, and stereognosis in all extremities. Jeff is unable to stand without wavering for more than a few seconds when his eyes are closed. There are no other abnormal findings. Jeff's lesion(s) is most likely in the:",
    options: ["Inferior cerebellar peduncles bilaterally", "Corticospinal tracts", "Spinothalamic tracts, bilaterally", "Lateral columns of the spinal cord, bilaterally", "Dorsal columns of the spinal cord, bilaterally"],
    a: 4, why: "The dorsal columns convey well-localized fine touch, vibration, two-point discrimination and proprioception from skin and joints — and every one of Jeff's deficits (position sense, vibration, stereognosis) is on that list. The eyes-closed detail is the clincher: losing balance only when vision is removed is a positive Romberg, which is proprioceptive rather than cerebellar." });

  Q2.sba({ id: "n13-spinal-cord-13", lec: L, ref: "#anatomy", src: ["workbook-neuro-Q55"],
    q: "The difference between radiculopathy and myelopathy is:",
    options: ["radiculopathy is dysfunction of a nerve root; myelopathy is dysfunction in the spinal cord", "myelopathy is dysfunction in a nerve root; radiculopathy is dysfunction in the spinal cord", "radiculopathies are more painful than myelopathies", "myelopathies are typically caused by infection; radiculopathies are more often caused by metastases"],
    a: 0, why: "Radiculopathy = dysfunction of a nerve root (e.g. C4 radiculopathy). Myelopathy = functional disturbance or pathological change in the spinal cord. This is the distinction Q47 turns on clinically." });

  Q2.match({ id: "n13-spinal-cord-14", lec: L, ref: "#anatomy", src: ["workbook-neuro-Q52"],
    q: "Nerve injury. Match each description to its grade of injury.",
    options: ["Neurapraxia", "Axonotmesis", "Neurotmesis", "Wallerian degeneration alone", "Synkinesis"],
    items: [
      { q: "Compression or brief ischemia: conduction is blocked by demyelination, but the axon is intact; recovery is complete once myelin is restored.", a: 0 },
      { q: "A crush injury: axons degenerate distally, but the Schwann cells and endoneurial tubes survive; recovery is slow and may be incomplete over long distances.", a: 1 },
      { q: "Axons and all their connective tissue sheaths are cut; function is lost distally, scarring limits regrowth, and surgical repair is often needed.", a: 2 }
    ],
    why: "Neurapraxia is a conduction block with intact axons — the best prognosis. Axonotmesis divides the axons but keeps the endoneurial tubes, so the regrowing axons are guided back to their targets, slowly. Neurotmesis cuts everything, so regrowth is blocked by scar and usually needs surgery. Wallerian degeneration is the process distal to an axonal injury, and synkinesis is a complication of misdirected regrowth." });
})();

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

/* 13.6 Neurophysiology: Cerebellum and Basal Ganglia · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-cerebellum-basal-ganglia";
  Q2.sba({ id: "n13-cerebellum-basal-ganglia-01", lec: L, ref: "#side-loops", src: ["hippo-neuro-Q28"],
    q: "45-year-old man has been experiencing an increase in accidents at work over the last couple of months, such as accidentally cutting his fingers with his knife and dropping plates. In the emergency room, you (the physician) notice that he was stumbling often and had difficulty with his upper limb coordination. He told you that he has had a difficult time at work using his knife recently and mentioned that “it must be due to being tired”. You also noted that the man had a short temper and got angry with some of the other patients in the waiting room. MRI of the brain showed ventricular enlargement and degeneration of cortical layers. Genetic testing showed over 69 CAG repeats on the short arm of chromosome 4. What is at the top of your differential diagnosis?",
    options: ["Huntington’s disease", "Parkinson’s disease", "Schizophrenia", "Cerebellar ataxia due to alcoholism"],
    a: 0, why: "MRI findings and genetic testing are consistent with Huntington’s disease." });

  Q2.sba({ id: "n13-cerebellum-basal-ganglia-02", lec: L, ref: "#side-loops", src: ["hippo-neuro-Q34"],
    q: "Billie Eilish constantly wriggles her ears back and forth, raises her eyebrows, clicks her jaws, and flexes her arms as a result of a condition she was diagnosed with at age 11: Tourette’s Syndrome. Which structure is most likely affected in this disorder?",
    options: ["Vestibulo-cerebellum", "Spinocerebellum", "Cerebrocerebellum", "Basal Ganglia"],
    a: 3, why: "The basal ganglia is responsible for releasing appropriate movements and suppressing inappropriate ones." });

  // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.sba({ id: "n13-cerebellum-basal-ganglia-03", lec: L, ref: "#side-loops", src: ["hippo-neuro-Q35"],
    q: "Which statement correctly contrasts Huntington's disease with Parkinson's disease?",
    options: ["Huntington's is hypokinetic, from loss of dopaminergic neurons in the substantia nigra; Parkinson's is hyperkinetic, from striatal degeneration", "Huntington's is hyperkinetic, from too little basal ganglia inhibition of the thalamus; Parkinson's is hypokinetic, from loss of dopaminergic neurons in the substantia nigra pars compacta", "Both are hypokinetic disorders of the substantia nigra, differing only in age of onset", "Huntington's is hyperkinetic, from cerebellar degeneration; Parkinson's is hypokinetic, from loss of cortical cholinergic neurons"],
    a: 1, why: "Huntington’s is a hyperkinetic disorder caused by too little inhibition on the thalamus through the basal ganglia. Parkinson’s is a hypokinetic disorder caused by a loss of dopaminergic cells in the substantia nigra pars compacta." });

  // flag: Built from the Schulich Reviews high-yield slide on cerebellar lesions are ipsilateral; checked against the upper-year note for Week 13 04 - Neurophysiology of the Cerebellum and Basal Ganglia.
  Q2.sba({ id: "n13-cerebellum-basal-ganglia-04", lec: L, ref: "#side-loops", src: ["reviews-neuro-Q22"],
    q: "A patient has intention tremor and dysmetria of the left arm and left leg, with normal strength. Where is the lesion most likely?",
    options: ["Left cerebellar hemisphere", "Right cerebellar hemisphere", "Right internal capsule", "Left motor cortex", "Right thalamus"],
    a: 0, why: "Cerebellar lesions affect the same side of the body: the cerebellum talks to the opposite motor cortex, which drives the opposite side of the body, so the two crossings cancel." });

  Q2.match({ id: "n13-cerebellum-basal-ganglia-05", lec: L, ref: "#subdivisions",
    q: "Cerebellar syndromes. For each patient, choose the region most likely affected.",
    options: ["Vestibulocerebellum (flocculonodular lobe)", "Spinocerebellum (vermis and intermediate zone)", "Right cerebrocerebellum (lateral hemisphere)", "Left cerebrocerebellum (lateral hemisphere)", "Substantia nigra pars compacta"],
    items: [
      { q: "Ollie, 6: wide-based unsteady gait and nystagmus; limb coordination is fine sitting down. MRI shows a midline tumour at the fourth ventricle roof.", a: 0 },
      { q: "Frank, 62, a heavy drinker: staggering gait, can't walk heel-to-toe, but finger-to-nose is nearly normal.", a: 1 },
      { q: "Rita, 55: her right hand overshoots on finger-to-nose with a tremor that worsens near the target; strength is normal.", a: 2 },
      { q: "Gus, 68: a slow, shuffling gait, a resting pill-rolling tremor and cogwheel rigidity.", a: 4 }
    ],
    why: "Vestibulocerebellum: balance and eye movements — wide-based ataxic gait, nystagmus. Spinocerebellum: the legs and trunk — gait ataxia, failed heel-to-toe, hypotonia (alcohol targets the anterior vermis). Cerebrocerebellum (via the dentate): planning of limb movements — dysmetria and intention tremor on the same side as the lesion. A hypokinetic picture with rest tremor and rigidity is Parkinson's disease, from loss of the substantia nigra's dopamine." });

  Q2.sba({ id: "n13-cerebellum-basal-ganglia-06", lec: L, ref: "#bg-pathways",
    q: "Why does loss of dopamine from the substantia nigra make movement slow and scarce?",
    options: ["Dopamine normally boosts the direct (go) pathway and damps the indirect (stop) pathway", "Dopamine is the main transmitter of upper motor neurons", "Dopamine directly excites lower motor neurons in the ventral horn, so less force is produced", "The cerebellum depends on nigral dopamine", "Dopamine inhibits the thalamus"],
    a: 0, why: "The basal ganglia release wanted movements by disinhibiting the thalamus. Dopamine from the substantia nigra pars compacta facilitates the direct pathway and suppresses the indirect one — net pro-movement. Without it the brake wins: akinesia, bradykinesia and rigidity. Neither the basal ganglia nor the cerebellum contains upper motor neurons." });

  Q2.sba({ id: "n13-cerebellum-basal-ganglia-07", lec: L, ref: "#learning",
    q: "Lena gets new, stronger glasses and for a few days the world seems to swim when she turns her head; then it settles. Which cerebellar signal retunes her vestibulo-ocular reflex?",
    options: ["Climbing fibres from the inferior olive carrying an error signal", "Mossy fibres from the spinal cord and pons carrying a copy of the command", "Purkinje cells exciting the deep nuclei until the vestibular nuclei fire more strongly", "Dopamine from the substantia nigra", "Direct cortical input to the eye muscles"],
    a: 0, why: "The cerebellum is a repair shop for movement. Climbing fibres from the inferior olive deliver an error signal — here retinal slip — that adjusts Purkinje cell responses to parallel-fibre input until the reflex gain matches the new lenses. Purkinje cells are the cerebellar cortex's only output, and they inhibit the deep nuclei." });
})();

/* 13.7 Cortical Syndromes · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-cortical-syndromes";
  // SKIPPED (pairing/unkeyed/free): new-neuro-Q188, new-neuro-Q189
  Q2.sba({ id: "n13-cortical-syndromes-01", lec: L, ref: "#why", src: ["hippo-neuro-Q40"],
    q: "A patient has a lesion in the left occipital lobe. Which of the following may she present with?",
    options: ["Loss of blink reflex in the right eye", "Loss of blink reflex in the left eye", "Neglect of items on the right side", "Neglect of items on the left side"],
    a: 2, why: "Blink reflex is still intact in patients with visual neglect. The occipital lobe sees items on the contralateral side." });

  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 08 - Cortical Syndromes , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n13-cortical-syndromes-02", lec: L, ref: "#why", src: ["hippo-neuro-Q45"],
    q: "What is the difference broca’s aphasia and wernickes aphasia:",
    options: ["Broca’s aphasia involves injury to the frontal lobe, therefore patients have disrupted comprehension. Wernicke’s aphasia involves injury to the parietal lobe, therefore patients have disrupted language expression.", "Broca’s aphasia involves injury to the temporal lobe, therefore patients have disrupted comprehension. Wernicke’s aphasia involves injury to the frontal lobe, therefore patients have disrupted language expression.", "Broca’s aphasia involves injury to the frontal lobe, therefore patients have disrupted language expression. Wernicke’s aphasia involves injury to the temporal lobe, therefore patients have disrupted comprehension.", "Broca’s aphasia involves injury to the parietal lobe, therefore patients have disrupted comprehension. Wernicke’s aphasia involves injury to the temporal lobe, therefore patients have disrupted language expression."],
    a: 2, why: "From 08 - Cortical Syndromes. Broca's area is in the inferior frontal lobe, next to motor cortex, so its aphasia is a motor (expressive) deficit. Wernicke's area is in the posterior temporal lobe, next to auditory cortex, so its aphasia is a sensory (receptive) deficit in understanding. Fluency does not follow comprehension: a Wernicke patient producing nonsense words is still fluent. “Broca’s aphasia involves injury to the frontal lobe,…” swaps the deficits and puts Wernicke's in the parietal lobe. “Broca’s aphasia involves injury to the temporal lobe…” swaps both the lobes and the deficits. puts Broca's in the parietal lobe and gives Wernicke's the expressive deficit." });

  Q2.case({ id: "n13-cortical-syndromes-03", lec: L, ref: "#why", src: ["module-neuro-Q43", "module-neuro-Q44", "module-neuro-Q45"],
    stem: "<p>A 49 yo laboratory technician developed the sudden onset of difficulty speaking while at work. She is taken to the ER by her colleagues. In the ER, she clearly has difficulty communicating. She is unable to name, is able to follow all commands, has no verbal output, and cannot repeat.</p>",
    parts: [
      { type: "sba", ref: "#why", q: "What type of aphasia is she experiencing?", options: ["Expressive aphasia", "Receptive aphasia", "Global aphasia"], a: 0, why: "Her preserved comprehension with reduced fluency is classic for expressive aphasia (Broca's)." },
      { type: "sata", ref: "#why", q: "What part of her brain is not working? (select all correct answers)", options: ["Posterior temporal", "Inferior frontal", "Inferior parietal", "Dominant hemisphere", "Non dominant hemisphere"], a: [1, 3], why: "As her aphasia is classic for expressive aphasia (Broca's), the best localization is the inferior frontal lobe of the dominant hemiphere. This is usually the left hemisphere for most people. However, there is a fraction of left handers that have their language located in the right hemisphere." },
      { type: "sba", ref: "#why", q: "Why is it important to report handedness in a patient with a neurological problem?", options: ["To determine the dominant hemisphere, where language is usually located", "To predict which side a motor deficit will appear on", "To work out which hemisphere processes vision", "Handedness changes how reflexes are graded", "Left-handed patients are at higher risk of stroke"], a: 0, why: "To determine the dominant hemisphere. The dominant hemisphere is where language is located." },
    ],
    wrap: "No speech output with intact comprehension is an expressive aphasia from the dominant inferior frontal lobe. Handedness tells you which hemisphere is dominant." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.; FLAG: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.case({ id: "n13-cortical-syndromes-05", lec: L, ref: "#why", src: ["module-neuro-Q46", "module-neuro-Q47", "module-neuro-Q48"],
    stem: "<p>A medical student's 64 year old uncle has been struggling with his speech for the last 3 months. Her aunt asks the medical student to try an assess her uncle's speech over Facetime so that she knows what to tell their GP on their virtual phone appointment next week.</p>",
    parts: [
      { type: "sata", ref: "#why", q: "Which language components should be tested? Select all that apply.", options: ["Naming", "Comprehension", "Fluency", "Repetition", "Graphesthesia", "Saccadic eye movements"], a: [0, 1, 2, 3], why: "The bedside language exam has four components: fluency, comprehension, repetition and naming; together they classify the aphasias. Graphesthesia tests parietal cortical sensation and saccades test eye movements — neither is a language component." },
      { type: "sba", ref: "#why", q: "Her uncle is able to name watch, shirt and pen but has difficult coming up with \"stethoscope\" and the \"face\" of the watch. His speech is fluent, but she notices that it is full of conjunctions and pronouns, but very few nouns. What type of aphasia does this match best with?", options: ["Global", "Expressive", "Receptive"], a: 2, why: "The patient has impaired comprehension (only able to do 2 step commands and not three), which means that this fits best with receptive aphasia. The fact that he has fluent speech also would be consistent with this fact." },
      { type: "sba", ref: "#why", q: "His family physician refers him to a neurologist. The neurologist confirms the aphasia, but does not find any other abnormalities on his examination. A CT scan is ordered by the family physician. No abnormalities were found, including no evidence for stroke, tumour, or other pathology. What is the most likely cause for his presentation?", options: ["He is likely just depressed.", "A stroke must have been missed by the CT, so an MRI should be ordered.", "This must be a neurodegenerative disease"], a: 2, why: "A patient who has progressive language impairment without imaging abnormalities, likely has Primary Progressive Aphasia, which is a neurodegenerative syndrome. Please note, that you are not responsible for knowing the diagnosis \"Primary Progressive Aphasia\". This question serves to point out to you that not all neurological dysfunction can be identified on imaging. In this case, the neurological examination and history serve to establish the diagnosis." },
    ],
    wrap: "Test naming, comprehension, fluency and repetition. A fluent aphasia with poor comprehension is receptive, and one that progresses slowly with nothing else on exam or scan points to a neurodegenerative disease." });

  // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.case({ id: "n13-cortical-syndromes-07", lec: L, ref: "#why", src: ["module-neuro-Q49", "module-neuro-Q50", "module-neuro-Q51", "module-neuro-Q52"],
    stem: "<p>A 53 year old right hand dominant woman has a massive right hemisphere intracranial hemorrhage secondary to an arterial venous malformation. She is admitted to the neurology stroke ward. The day after the hemorrhage, the neurology team does their morning assessment. They note that she has a gaze preference to the right and she cannot move her left arm or leg.</p>",
    parts: [
      { type: "sba", ref: "#why", add: "The resident asks the patient why she is in the hospital. She responds by saying that she is \"in the hospital for testing\". They then ask if she has anything wrong with her at this time. She says that she's only a bit tired. They push further and ask if there is anything wrong with her left side. She says \"no\".", q: "What phenomenon is this?", options: ["Asomatognosia", "Anosognosia", "Apraxia", "Prosopagnosia", "Receptive aphasia"], a: 1, why: "Anosognosia. The unawareness of a significant neurological deficit is called anosognosia. This is one of the neglect syndromes." },
      { type: "sba", ref: "#why", q: "One resident next lifts her plegic left arm and presents her left hand to her in her right visual field. He asks her, \"Who's hand is this?\" She responds - \"yours\". What is this neurological phenomenon?", options: ["Anosognosia", "Prosopagnosia", "Asomatognosia", "Ideomotor apraxia", "Visual agnosia"], a: 2, why: "Asomatognosia. The inability to recognize one's own body parts is called asomatognosia. (A = \"no\", somat = \"body\", gnosia = \"knowledge\"). This is another neglect syndrome." },
      { type: "sba", ref: "#why", q: "Over the next couple of weeks, this patient begins to significantly improve with respect to her left sided weakness. The occupational therapist works with her daily. One morning, they attempt to get her to put on a shirt. She puts her right arm through the appropriate sleeve, but cannot figure out how to get the rest of the shirt on. This is an example of:", options: ["Asomatognosia", "Dressing apraxia", "Anosognosia", "Receptive aphasia", "Residual weakness of the left arm"], a: 1, why: "Dressing apraxia. The inability to perform a motor task despite having the strength to do so is called apraxia." },
      { type: "sba", ref: "#why", q: "The occupational therapist next test her vision. She is able to count fingers when presented separately in both the right and left visual fields. However, when the therapist holds up fingers to count simultaneously in the right and left fields, she is only able to count fingers in the right visual field. What is this called?", options: ["Left homonymous hemianopia", "Left visual neglect", "Left visual extinction"], a: 2, why: "Extinction is when a patient cannot appreciate stimuli simultaneously presented, but they can appreciate stimuli presented separately. This example demonstrates visual extinction. Extinguishing simultaneous touch would be be an example of sensory/tactile extinction." },
    ],
    wrap: "A large right hemisphere lesion gives the non-dominant syndromes: anosognosia, asomatognosia, dressing apraxia and left visual extinction." });

  // flag: Built from the Schulich Reviews high-yield slide on non-dominant MCA stroke; checked against the upper-year note for Week 13 08 - Cortical Syndromes and Week 14 03 - Approach to Stroke.
  Q2.sba({ id: "n13-cortical-syndromes-09", lec: L, ref: "#why", src: ["reviews-neuro-Q19"],
    q: "A 70-year-old right-handed woman has sudden left face and arm weakness, worse than the leg. She ignores the left side of the room and insists nothing is wrong with her. Which artery is most likely occluded?",
    options: ["Left MCA", "Right ACA", "Right MCA", "Right PCA", "Basilar artery"],
    a: 2, why: "Neglect and anosognosia are non-dominant (right) hemisphere cortical signs, and face + arm > leg is the MCA pattern. A left MCA stroke would give aphasia with right-sided weakness. The ACA favours the leg, and the PCA gives a homonymous hemianopia." });

  Q2.sba({ id: "n13-cortical-syndromes-10", lec: L, ref: "#why", src: ["workbook-neuro-Q34"],
    q: "Which term describes someone who is unable to use a hair brush, despite having the strength to use it?",
    options: ["Ataxia", "Apraxia", "Aphasia", "Agnosia", "None of the above."],
    a: 1, why: "Apraxia is a cortical syndrome: inability to carry out a motor task despite having the power to complete it. The phrase \"despite having the strength\" in the stem is the definitional cue. Ataxia — lack of coordination in movement Aphasia — a language deficit (comprehension, production, or both) Agnosia — inability to recognize objects, persons and sounds despite otherwise normal sensation" });

  Q2.case({ id: "n13-cortical-syndromes-11", lec: L, ref: "#why", src: ["workbook-neuro-Q36", "workbook-neuro-Q37"],
    stem: "<p>A 60-year-old male with a large left-sided ischemic stroke sustains significant right-sided paresis of his arm. When asked what has happened to his right arm, he states nothing it's fine.</p>",
    parts: [
      { type: "sba", ref: "#why", q: "What is this called?", options: ["Asomatognosia", "Apraxia", "Anosognosia", "Selective Amnesia"], a: 2, why: "Anosognosia is unawareness of a significant neurological deficit — one of the neglect syndromes. Contrast asomatognosia, the other one: failing to recognize the limb as one's own." },
      { type: "sba", ref: "#why", add: "He is then shown his right arm and asked whose arm is this. He states it must be the arm of the medical student.", q: "What is this phenomenon called?", options: ["Asomatognosia", "Apraxia", "Anosognosia", "Selective Amnesia"], a: 0, why: "Asomatognosia is the inability to recognize one's own body parts — the second neglect syndrome. The pair is the point: anosognosia denies the deficit; asomatognosia denies the limb." },
    ],
    wrap: "Denying a deficit is anosognosia; failing to recognize a limb as one's own is asomatognosia." });

  Q2.sba({ id: "n13-cortical-syndromes-13", lec: L, ref: "#why", src: ["workbook-neuro-Q5"],
    q: "Susan speaks fluently and with normal intonation and grammar, but has difficulty communicating. She uses the wrong or nonsensical words, omits words, and makes up words, making it impossible to get a point across. What is Susan's diagnosis?",
    options: ["Broca's Aphasia", "Wernicke's Aphasia", "Dysarthria", "Aphonia", "Auditory Agnosia"],
    a: 1, why: "Aphasias are due to damage to language areas or their connections, in the dominant hemisphere. Wernicke's aphasia — a fluent aphasia; Wernicke's area handles comprehension of language and helps you come up with what you want to say , so a lesion gives fluent, nonsensical speech and writing. Broca's aphasia — speech and writing are laboured and broken, because Broca's area produces the motor commands for the words (spoken, written or signed). Dysarthria — a motor speech disorder giving poor articulation. Not a language problem. Aphonia — inability to produce sounds. Auditory agnosia — the auditory association cortex is damaged, so you cannot understand what you hear; you could still read and write." });

  Q2.sba({ id: "n13-cortical-syndromes-14", lec: L, ref: "#why", src: ["workbook-neuro-Q8"],
    q: "Which of the following options would be on your differential diagnosis for a patient presenting with aphasia?",
    options: ["Ischemic Stroke", "Intracranial Hemorrhage", "Hypoglycemia in the setting of a structural lesion", "Hypocalcemia", "“Ischemic Stroke”, “Intracranial Hemorrhage” and “Hypoglycemia in the setting of a structural lesion”", "All of the above"],
    a: 5, why: "All of the above. All options may cause aphasia . The teaching point is that hypocalcemia belongs on the list too, which is what separates “All of the above” from the stroke-hemorrhage-hypoglycemia option — metabolic derangements can unmask focal deficits, so the differential is not purely structural." });

  // NOTE (classmate): The source asks this as an open question, which the bank could not score, so it is now multiple choice. The options were written for the bank.
  Q2.case({ id: "n13-cortical-syndromes-15", lec: L, ref: "#why", src: ["new-neuro-Q188", "new-neuro-Q189"],
    stem: "<p>70 year old woman wakes up and asks her husband \"who else is in bed with us\". He calls 911 immediately when he realizes her speech is slurred and she's not moving her left side. PHx: HTN, DM2, MI 6 years ago. O/E: Oriented, but somewhat drowsy. Obvious left facial droop, dysarthria. Only attends to right side. Eyes do not track past midline. Moderate weakness of left arm (some movement to peripheral pain) and left leg. Does not recognize left hand (believes it's the examiner's). Left hemianesthesia.</p>",
    parts: [
      { type: "sba", ref: "#why", q: "Describe the problem.", options: ["Gradually progressive left hemiparesis with expressive aphasia, right hemisensory loss and a gaze preference to the left", "Sudden left hemiparesis and hemisensory loss found on waking, with dysarthria, left neglect, asomatognosia and a rightward gaze preference", "Sudden weakness of both legs with a sensory level at the umbilicus, urinary retention and preserved arm strength", "Sudden left hemiparesis with right facial weakness, diplopia, vertigo and a crossed pattern of sensory loss"], a: 1, why: "This is an acute focal deficit discovered on waking. Her last-known-well time is when she went to bed, which makes it a wake-up stroke. Each finding, translated: On the slide Sign \"Who else is in bed with us?\" · thinks her left hand is the examiner's asomatognosia : she does not recognise her own left arm Only attends to the right side Left hemispatial neglect (visual and sensory) Eyes do not track past midline Gaze preference to the right; she won't look left Left facial droop, left arm and leg weakness Left hemiparesis Left hemianesthesia Left hemisensory loss Slurred speech dysarthria (articulation), not aphasia (language) “Gradually progressive left hemiparesis with expressi…”: She has no aphasia (slurred speech with intact language is dysarthria), the onset is sudden, and her gaze goes to the right, not the left. “Sudden weakness of both legs with a sensory level at…”: Weakness of both legs with a sensory level is a spinal cord pattern. Her face and arm are involved. “Sudden left hemiparesis with right facial weakness,…”: Crossed face/body signs and diplopia point to the brainstem. Her face and body are weak on the same side, and she has cortical signs." },
      { type: "sba", ref: "#why", q: "Localize the lesion.", options: ["Left (dominant) hemisphere cortex, frontal lobe: left MCA territory", "Right internal capsule: a lacunar (small vessel) stroke", "Right (non-dominant) hemisphere cortex, frontal and parietal: right MCA territory", "Right pons: a basilar perforator (paramedian pontine) stroke"], a: 2, why: "A single cortical sign is enough to put the lesion in the cortex. Aphasia points to the dominant hemisphere; neglect points to the non-dominant one, which in most people is the right. Right parietal: left hemispatial neglect , asomatognosia , left hemisensory loss Right frontal: left face and arm weakness. The eyes look toward the lesion because the right frontal eye field is out. Face and arm involved → MCA territory. A right MCA stroke classically gives left neglect, anosognosia , and left face/arm > leg weakness. A left homonymous hemianopia is likely too, but neglect makes it hard to test. The distractors: “Left (dominant) hemisphere cortex, frontal lobe: lef…”: A dominant-hemisphere lesion gives aphasia and right-sided weakness. “Right internal capsule: a lacunar (small vessel) stroke”: A lacunar stroke is pure motor or pure sensory, with no cortical signs. Neglect is a cortical sign. “Right pons: a basilar perforator (paramedian pontine…”: A brainstem lesion gives no cortical signs and usually crossed findings, vertigo or diplopia." },
    ],
    wrap: "Left hemiparesis with left neglect, asomatognosia and a rightward gaze preference localizes to the right frontal and parietal cortex, in the right MCA territory." });

})();

/* 13.8 Neuro-ophthalmology · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-neuro-ophthalmology";
  Q2.sba({ id: "n13-neuro-ophthalmology-01", lec: L, ref: "#diplopia", src: ["hippo-neuro-Q38"],
    q: "A 48 year old female complains of double vision. She is currently on ramipril, hydrochlorothiazide, metformin, and acetazolamide. Cranial nerve exam reveals an intorted left eye, but pupil sizes are normal. What is the most likely cause of her diplopia?",
    options: ["Unruptured berry aneurysm", "Ruptured berry aneurysm", "Diabetes complication", "Congenital"],
    a: 2, why: "Intorted eye is a 3rd nerve palsy, with parasympathetics spared. Diabetes affects the microvasculature, which can spare the parasympathetic innervation for pupil size." });

  // note: LETTER REF
  Q2.sba({ id: "n13-neuro-ophthalmology-02", lec: L, ref: "#diplopia", src: ["new-neuro-Q2"],
    q: "<p>A man notices that his pupils are different sizes. His left upper eyelid sits slightly lower than the right, and his left pupil looks smaller. His eye movements are full and he has no double vision.</p><p>His pupils are compared in bright light and in the dark. In bright light they are almost the same size. In the dark, the right pupil dilates widely but the left stays small.</p><p>What is the pupillary abnormality?</p>",
    options: ["Left Horner syndrome", "Right third nerve palsy, pupil involved", "Left third nerve palsy, pupil involved", "Right Horner syndrome"],
    a: 0,
    why: "Ask the lecture's question: <b>is the right pupil big, or is the left pupil small?</b> That is, a right parasympathetic problem or a left sympathetic one. The light-and-dark comparison answers it. The difference is small in bright light and much larger in the dark, where the right pupil dilates normally and the left can't. A pupil that can't dilate has lost its <b>sympathetic</b> supply, so the small left pupil is the abnormal one: a <b>left Horner syndrome</b>, with its mild ptosis. A <b>third nerve palsy</b> involving the pupil leaves the big pupil unable to constrict, so the difference would be worst in bright light, and the eye would be down and out with a marked ptosis. A <b>right Horner syndrome</b> would make the right pupil the small one. Next step from the lecture: rule out an <b>internal carotid artery dissection</b>, since the third sympathetic neuron runs along the internal carotid." });

  // flag: "congugate" (for conjugate) is as written on the slide.
  Q2.sba({ id: "n13-neuro-ophthalmology-03", lec: L, ref: "#diplopia", src: ["reviews-neuro-Q6"],
    q: "A patient is presenting with blurry vision. EOMs normal. Gaze congugate. Pupils are equal at baseline. Both pupils constrict when light is shone in the R eye, but when light is shone in the L pupil, it appears to dilate. Where does this localize?",
    options: ["L CN 3", "R CN 3", "L Optic Nerve", "R Optic Nerve"],
    a: 2, why: "The deck's notes: RAPD; often from optic neuritis; can be from MS. The optic nerve is the afferent limb of the light reflex, so a left optic nerve lesion makes both pupils \"dilate\" when the light swings to the left eye." });

  // flag: The key reads only "Refer to the highlighted example below and the accompanying image" — a visual-field diagram printed in the PDF (p. 322) that is not carried into this note.; FLAG: 07 - Neurophthalmology is where the lecture names the quadrantanopias: a lesion of the upper bank of the left occipital lobe gives a right homonymous inferior quadrantanopia. 11 - Neurophysiology of Vision goes only as far as homonymous hemianopia. The question stays in the Week 12 set but now sends you to 07 - Neurophthalmology first. Reader report #246.
  Q2.sba({ id: "n13-neuro-ophthalmology-04", lec: L, ref: "#diplopia", src: ["workbook-neuro-Q11"],
    q: "If a patient cannot see objects in the bottom right side of their vision (from both eyes), what type of visual deficit would this be called?",
    options: ["Right homonymous hemianopia", "Left homonymous inferior defect", "Right homonymous inferior quadrantanopia", "Left homonymous superior quadrantanopia", "Bitemporal hemianopia"],
    a: 2, why: "Right homonymous inferior quadrantanopia. Build the name from the three descriptors in the stem: right side of vision, both eyes (= homonymous), and only the bottom quarter (= inferior quadrantanopia rather than a full hemianopia). See homonymous hemianopia ." });

  Q2.sba({ id: "n13-neuro-ophthalmology-05", lec: L, ref: "#diplopia", src: ["workbook-neuro-Q111"],
    q: "When you are using your eyes to track a plane flying across the sky in the distance, the type of eye movement you are using is:",
    options: ["Saccade", "Pursuit", "Vergence", "Vestibular ocular reflex", "Nystagmus"],
    a: 1, why: "Smooth pursuit allows tracking of objects moving across the field of vision without moving the head. Two constraints that define it against the distractors: you cannot use smooth pursuit without a moving object, and pursuit differs from the vestibulo-ocular reflex, which only occurs when you turn your head while staring at a stationary object." });

  Q2.sba({ id: "n13-neuro-ophthalmology-06", lec: L, ref: "#diplopia", src: ["workbook-neuro-Q90"],
    q: "A 50-year-old man comes to your clinic because he is seeing double. You determine he has a left abducens palsy. Which direction(s) is he incapable of moving his eye?",
    options: ["Left eye - Straight up", "Right eye - Straight down", "Left eye - abduct", "Left eye - adduct", "Right eye - abduct"],
    a: 2, why: "The abducens nerve (CN VI) supplies the lateral rectus, which abducts the eye (lateral gaze). Damage to the left abducens causes ipsilateral weakness of the left lateral rectus — so he cannot abduct the left eye. The name carries the function: abducens abducts ." });

  Q2.sba({ id: "n13-neuro-ophthalmology-07", lec: L, ref: "#diplopia", src: ["workbook-neuro-Q91"],
    q: "You are evaluating a patient on their extraocular eye movements and want to test the action of superior rectus alone. Which of the directions do you tell the patient to look?",
    options: ["Left eye - abduct and up; Right eye - abduct and up", "Left eye - adduct and up; Right eye - adduct and up", "Left eye - abduct and down; Right eye - abduct and down", "Left eye - adduct and down; Right eye - adduct and down"],
    a: 0, why: "To test a muscle you test its primary action. In isolation the superior rectus elevates and adducts, with elevation primary — but the inferior oblique also elevates the eye, so its upward pull has to be eliminated. The trick is the axis of the globe: ABduct (toward the ear) → aligns the superior and inferior recti with the axis of the globe, so only they can move the eye up or down ADduct (toward the nose) → aligns the superior/inferior obliques with the axis, making them the primary vertical movers So abduct + elevate isolates superior rectus." });

  Q2.sba({ id: "n13-neuro-ophthalmology-08", lec: L, ref: "#diplopia", src: ["workbook-neuro-Q92"],
    q: "You are evaluating a patient in your family medicine practice who presents with an eye that is \"up and in\". Which nerve and muscle(s) are affected?",
    options: ["Abducens - lateral rectus", "Trochlear - superior oblique", "Trochlear - lateral rectus", "Oculomotor - superior oblique", "Oculomotor - medial rectus, inferior rectus, superior rectus, inferior oblique"],
    a: 1, why: "CN IV (trochlear) innervates superior oblique, which normally depresses and abducts the eye (\"down and out\"). Lose it and the eye rests \"up and in\" — the exact opposite. Note the mechanism of injury: the trochlear nerve is commonly injured by trauma because it is a thin nerve. And contrast Q29, where a CN III lesion leaves the eye \"down and out\" — the two palsies are mirror images." });

  Q2.sba({ id: "n13-neuro-ophthalmology-09", lec: L, ref: "#diplopia", src: ["workbook-neuro-Q93"],
    q: "You are evaluating a patient with the classic symptoms of Horner Syndrome. Which of the following would you expect to see in this patient?",
    options: ["Mydriasis", "Vasoconstriction", "Diaphoresis", "Corneal reflex"],
    a: 3, why: "Horner's syndrome classically gives miosis, ptosis and anhidrosis — all ipsilateral — from a lesion of the cervical sympathetic trunk. So “Mydriasis” (mydriasis), “Vasoconstriction” (vasoconstriction) and “Diaphoresis” (diaphoresis) are each the opposite of what a sympathetic lesion produces. Of the four, only the corneal reflex remains intact, because the long ciliary nerve (a branch of the optic nerve) carries the afferent limb of the corneal reflex, and only the sympathetic fibres travelling through it are lost. Those sympathetic fibres innervate the dilator pupillae, so losing them leaves the pupil CONSTRICTED. Clinically useful corollary: the presence or absence of a corneal reflex distinguishes true Horner syndrome from a problem with the long ciliary nerve itself." });

})();

/* 13.9 Approach to Weakness · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-weakness";
  // SKIPPED (pairing/unkeyed/free): hippo-neuro-Q60, new-neuro-Q196, new-neuro-Q197, new-neuro-Q198, new-neuro-Q199, new-neuro-Q200, new-neuro-Q201
  // flag: The key stands. 09 - Approach to Weakness gives LMN reflexes as normal, reduced or absent, so option A was also true. A now describes an upgoing plantar response, which the lecture gives to UMN lesions, so D is the one true statement. Reader report #385.
  Q2.sba({ id: "n13-weakness-01", lec: L, ref: "#levels", src: ["hippo-neuro-Q58"],
    q: "Which of the following statements is TRUE regarding UMN vs LMN lesions?",
    options: ["LMN lesions may present with an upgoing plantar response (positive Babinski sign).", "LMN lesions may present with hyperreflexia and spasticity.", "UMN lesions can present with muscle atrophy while LMN lesions can present with normal bulk or atrophy.", "UMN lesions can present with weak arm extensors and leg flexors.", "UMN lesions can localize to the brain, brainstem, spinal cord, or anterior horn cells."],
    a: 3, why: "UMN lesions follow a pyramidal pattern of weakness: the arm extensors and leg flexors are weaker, so patients may hold the arm flexed to the chest and walk with a straight leg. Incorrect answers: “LMN lesions may present with an upgoing plantar resp…”: the plantar response is downgoing in an LMN lesion; an upgoing toe is a UMN sign. “LMN lesions may present with hyperreflexia and spast…”: hyperreflexia and spasticity are both UMN signs. “UMN lesions can present with muscle atrophy while LM…”: UMN lesions leave the bulk normal, while LMN lesions cause atrophy. “UMN lesions can localize to the brain, brainstem, sp…”: the anterior horn cell is a localization of LMN lesions." });

  Q2.sba({ id: "n13-weakness-02", lec: L, ref: "#levels", src: ["module-neuro-Q55"],
    q: "<p>Case 1 (original case). A fifty year old man has a 2 week history of difficulty climbing stairs and getting dressed. Exam shows moderate weakness of neck flexion, neck extension, and bilateral deltoids, triceps, hip flexion, and hip abduction. Reflexes normal. Tone normal. Sensation normal.</p><p>Where does it most likely localize to?</p>",
    options: ["Spinal cord", "Multilevel radiculopathies", "Peripheral Nerve", "Neuromuscular Junction", "Muscle"],
    a: 4, why: "When you have these types of cases in front of you, its helpful to have an approach. I would suggest starting with UMN vs LMN. Once you have decided on that basic localization, try to assess the specific pattern that is present. Is it motor only? Is there sensory involvement? Is it unilateral/bilateral/generalized? Is it distal or proximal? In the above case, there are no UMN features present (hyperreflexia, up going plantar reflexes, increased tone). Therefore, we can assume that it has a LMN localization and would exclude spinal cord from the MCQ options. There are no sensory symptoms or signs present, so therefore we can restrict to localizations that are motor only (Anterior horn cell, neuromuscular junction, or muscle). The lack of sensory symptoms or signs excludes radiculopathies and peripheral nerve. Of the remaining localizations possible, this patient has a pattern of weakness that is symmetrical and proximal but spares the cranial region. AHC usually produces an asymmetrical or segmental pattern when presented subacutely (ie ALS or poliomyelitis like syndromes). Neuromuscular junction disorders present frequently with extraocular muscle involvement first, followed by speech and swallowing, then extremity involvement. Myopathies present with symmetrical proximal muscle weakness (neck flexion and extension, shoulder girdle and hip girdle). This patient's pattern fits best with a myopathy." });

  Q2.sba({ id: "n13-weakness-03", lec: L, ref: "#levels", src: ["module-neuro-Q56"],
    q: "<p>A 80 year old man has a 2 month history of difficulty walking. He also complains his feet are numb. Exam: DF 4, PF 4+ bilaterally and remainder of power is full (including KF, Hip abd, HE). Ankle reflexes absent. Remainder of reflexes normal. Pin prick reduced to level of knee over medial/lateral and posterior leg. Vibration absent to mid foot. Muscle abbreviations: DF = dorsiflexion, PF=plantar flexion, KF= knee flexion, HAb = hip abduction, HE = hip extension.</p><p>Where does it most likely localize to?</p>",
    options: ["Spinal cord", "Multiple root", "Peripheral Nerve", "Neuromuscular Junction", "Muscle"],
    a: 2,
    why: "In the above case, there are no UMN features present (hyperreflexia, up going plantar reflexes, increased tone). Therefore, we can assume that it has a LMN localization and would exclude spinal cord from the MCQ options. There are sensory symptoms or signs present, so therefore we can restrict to localizations that are associated with sensory involvement (Multiple root or peripheral nerve). Of the remaining localizations possible, this patient has a pattern of weakness that is symmetrical and distal. The sensory loss seems to best fit with a stocking distribution. Distal weakness and stocking distribution sensory findings fits best with a length dependent peripheral neuropathy. In length dependent peripheral neuropathies, the longest nerves in the body are affected first. The longest nerves are those that go to the feet. patients will start experiencing distal numbness affecting their toes at the onset of their symptoms. As the neuropathy worsens, the numbness will rise to affect their full foot. If the neuropathy worsens further, the numbness may climb up to the knee. Once sensory symptoms have ascended to the knee, the patient might experience numbness to the tips of their fingers. (the nerves from the lumbar spine to the knees are approximately as long as the nerves from the neck to the fingers)." });

  Q2.case({ id: "n13-weakness-04", lec: L, ref: "#levels", src: ["module-neuro-Q57", "module-neuro-Q58", "module-neuro-Q59"],
    stem: "<p>A 28-year-old woman complains of leg weakness and impaired balance. She has mild (4+) weakness of hip flexion, knee flexion and ankle dorsiflexion on both sides, with normal power elsewhere. Arm reflexes are 2; knee and ankle reflexes are 3. Both plantar responses are extensor. Vibration is impaired at both great toes.</p>",
    parts: [
      { type: "sba", ref: "#levels", add: "Pin prick is reduced over both legs and up to the inferior scapula on both sides.", q: "Where does it most likely localize to?", options: ["Spinal cord", "Multiple root", "Peripheral Nerve", "Neuromuscular Junction", "Muscle"], a: 0, why: "In the above case, there are UMN features present (hyperreflexia, up going plantar reflexes). The only UMN localization on this list is spinal cord." },
      { type: "sba", ref: "#levels", q: "What level of spinal cord is likely to be affected?", options: ["Cervical cord", "Thoracic cord", "Lumbar cord"], a: 1, why: "When a spinal cord lesion is being considered, it is important to consider two factors when determining the level of the spinal cord lesion: What is the highest level of UMN features? Is there a sensory level? In this case, the hyperreflexia is only in the legs and the arms are not affected. She has a sensory level of her inferior scapula posteriorly. The inferior scapular border corresponds approximately to T5. A thoracic sensory level is assessed by evaluating pin prick on the posterior torso moving up sequentially with pin touches from the lumbar region up through the thoracic region, asking the patient when they feel a change. Both sides of the torso should be assessed. Temperature could also be assessed by running the circular end of a tuning fork up the back and asking if the temperature changes." },
      { type: "sba", ref: "#levels", q: "What imaging should be ordered?", options: ["CT of her thoracic spine", "MRI of her thoracic spine"], a: 1, why: "MRI is the best way to image the thoracic cord. It would be important to indicate on the requisition for the MR that we suspect a sensory level of T5 so that the radiologist can ensure that both sagittal as well as axial slices are taken through the region of interest so that we can be confident that the region is imaged appropriately. If no level is specified, it is possible that the lesions may be missed with inaccurate slices." },
    ],
    wrap: "Upper motor neuron signs in both legs with a sensory level on the trunk localize to the thoracic cord, imaged with an MRI of the thoracic spine." });

  Q2.match({ id: "n13-weakness-06", lec: L, ref: "#patterns",
    q: "Where is the weakness coming from? For each patient, choose the most likely level.",
    options: ["Cerebral cortex (middle cerebral artery territory)", "Internal capsule", "Spinal cord", "Anterior horn cell", "Peripheral nerve (length-dependent polyneuropathy)", "Neuromuscular junction", "Muscle"],
    items: [
      { q: "Hal, 70: sudden weakness of his left face and arm, with his leg much less affected, and left-sided neglect.", a: 0 },
      { q: "Rosa, 66: sudden equal weakness of her right face, arm and leg; no sensory loss, no language or visual problems.", a: 1 },
      { q: "Marta, 48: double vision and drooping eyelids that worsen through the day, then slurred speech and choking on dinner; reflexes and sensation are normal.", a: 5 },
      { q: "Jules, 52: slowly progressive weakness and wasting of his right hand, then his left leg, with fasciculations; no sensory loss.", a: 3 },
      { q: "Nora, 59: 6 months of trouble rising from chairs, lifting her arms to brush her hair and holding up her head; reflexes and sensation are normal.", a: 6 },
      { q: "Earl, 74: numb feet to the knees and fingertips just starting to tingle, weak toe extension, and absent ankle jerks.", a: 4 }
    ],
    why: "Step 1: upper or lower motor neuron. Step 2: sensory involvement. Step 3: the pattern. Face and arm more than leg is cortex (MCA); face equal to arm equal to leg is the internal capsule. Without sensory loss, a lower motor neuron picture is anterior horn cell (asymmetric, segmental, fasciculations), neuromuscular junction (fluctuating, eyes first, then bulbar) or muscle (symmetric, proximal, including the neck). Distal weakness with stocking sensory loss and lost ankle jerks is a length-dependent polyneuropathy. A cord lesion would give para- or quadriparesis with a sensory level and bladder symptoms." });

  Q2.sba({ id: "n13-weakness-07", lec: L, ref: "#pyramidal",
    q: "Weeks after a left hemisphere stroke, Walter, 71, has stiff, brisk right limbs with an upgoing toe. Which muscle groups will be weakest in his right arm and leg?",
    options: ["Arm extensors and leg flexors", "Arm flexors and leg extensors", "All groups equally", "Distal muscles only, sparing the proximal ones", "Proximal muscles only"],
    a: 0, why: "Upper motor neuron (pyramidal) weakness falls most on the arm extensors and the leg flexors, leaving the antigravity arm flexors and leg extensors relatively strong — which produces the classic posture: flexed arm, extended leg, circumducting gait." });

  Q2.sba({ id: "n13-weakness-08", lec: L, ref: "#umn-lmn",
    q: "Which finding most reliably places a weak limb's lesion in the lower motor neuron rather than the upper?",
    options: ["Wasting with fasciculations", "Increased tone with a catch", "Brisk reflexes with a spreading of the response", "An upgoing plantar response", "Weakness of the arm extensors more than the flexors"],
    a: 0, why: "Lower motor neuron lesions — anterior horn cell to muscle — cause atrophy, fasciculations, normal-to-absent reflexes and normal tone. Upper motor neuron lesions (brain, brainstem, cord) cause no atrophy, brisk reflexes, spasticity, upgoing toes and pyramidal-pattern weakness." });
  // NOTE (classmate): The source asks this as an open question, which the bank could not score, so it is now multiple choice. The options were written for the bank.
  Q2.case({ id: "n13-weakness-09", lec: L, ref: "#levels", src: ["new-neuro-Q197", "new-neuro-Q198", "new-neuro-Q196", "new-neuro-Q199"],
    stem: "<p>A 63-year-old woman has a 6-month history of progressive right hand weakness, chronic unchanged neck pain, and occasional tingling of her little finger. On exam: atrophy of the right first dorsal interosseous and hypothenar eminence, no fasciculations; first dorsal interosseous and abductor digiti minimi 4-; grip and proximal arm strength normal; reflexes 2 and symmetric; reduced pinprick over the right little finger; normal sensation of the medial arm; no Horner syndrome.</p>",
    parts: [
      { type: "sba", ref: "#levels", q: "Describe the problem.", options: ["Six months of progressive, painless right FDI and hypothenar weakness and wasting, with 5th finger numbness and normal reflexes", "Acute, painful right arm weakness with sensory loss down the lateral forearm and a reduced biceps reflex", "Progressive weakness of both hands with fasciculations, brisk reflexes, upgoing toes and no sensory loss", "Progressive right hand weakness with thenar wasting and numbness of the thumb, index and middle fingers"], a: 0, why: "A slowly progressive, one-sided, focal lower motor neuron problem: Wasting and weakness of two ulnar-supplied hand muscles (FDI and ADM) Grip and proximal strength normal Sensory loss confined to the 5th finger Reflexes normal, no fasciculations, no Horner's Weakness confined to one nerve's muscles fits a single nerve lesion. The distractors: “Acute, painful right arm weakness with sensory loss…”: The history is six months and painless, and the sensory change is in the 5th finger, not the lateral forearm. “Progressive weakness of both hands with fasciculatio…”: That describes amyotrophic lateral sclerosis (both sides, upper and lower motor neuron signs, no sensory loss). She has one hand, normal reflexes and a sensory change. “Progressive right hand weakness with thenar wasting…”: That describes the median nerve (carpal tunnel). Her wasting is hypothenar and FDI, and her numbness is in the 5th finger." },
      { type: "sba", ref: "#levels", q: "Why does the absence of Horner syndrome matter?", options: ["It rules out an ulnar neuropathy at the elbow, since a compressed ulnar nerve also carries sympathetic fibres", "It rules out motor neuron disease, which typically causes Horner syndrome early in its course", "It argues against a T1 root or lower plexus lesion, such as an apical lung (Pancoast) tumour", "It proves the cervical spinal cord is not compressed, so no imaging of the neck is needed"], a: 2, why: "The sympathetic supply to the eye leaves the cord at T1 and runs over the lung apex Horner's syndrome . A T1 root lesion, or a lower trunk lesion at the apex (classically an apical lung tumour), can give hand wasting plus Horner syndrome. A wasted hand with no Horner's makes that combination less likely. It also matters because missing an apical lung cancer would be the serious error in this case. The distractors: “It rules out an ulnar neuropathy at the elbow, since…”: An ulnar neuropathy never causes Horner's, so its absence cannot rule one out. “It rules out motor neuron disease, which typically c…”: Motor neuron disease does not cause Horner's either. “It proves the cervical spinal cord is not compressed…”: A cervical cord lesion can cause a central Horner's, but the absence of one does not exclude cord compression." },
      { type: "sba", ref: "#levels", q: "Localize the lesion.", options: ["Right C8 nerve root", "Right lower trunk of the brachial plexus", "Right median nerve at the wrist", "Right ulnar nerve"], a: 3, why: "Everything abnormal is ulnar territory: FDI and ADM are ulnar-supplied hand muscles. The 5th finger is ulnar sensory territory. The findings that argue against anything more proximal: Normal medial arm sensation. That skin is supplied from T1 via the medial cord, outside the ulnar nerve, so a root, lower trunk or medial cord lesion would usually reach it. Normal grip. A C8 root or lower trunk lesion also weakens the long finger flexors and median-supplied thenar muscles. No Horner's. Elbow or wrist? The elbow ( cubital tunnel syndrome ) is the most common site. To decide at the bedside: FDP to the 4th and 5th fingers and FCU are weak in an elbow lesion. Sensation over the dorsal ulnar hand is spared in a wrist ( Guyon's canal ) lesion. The distractors: “Right C8 nerve root”: A C8 radiculopathy would weaken thenar muscles and long finger flexors too. Her chronic, unchanged neck pain is a distractor. “Right lower trunk of the brachial plexus”: A lower trunk lesion takes in every C8/T1 hand muscle, including thenar, plus medial arm and forearm sensation, and can come with a Horner's. “Right median nerve at the wrist”: The median nerve supplies thenar muscles and the lateral three and a half fingers, not FDI, the hypothenar muscles or the 5th finger." },
      { type: "sba", ref: "#levels", q: "What is the differential diagnosis, from most to least likely?", options: ["Amyotrophic lateral sclerosis first, given the painless wasting, then multifocal motor neuropathy", "Ulnar neuropathy at the elbow first, then at the wrist, with C8 radiculopathy, lower plexopathy and MND less likely", "C8 radiculopathy from her chronic neck pain first, then cervical myelopathy from spondylosis", "Carpal tunnel syndrome first, then a median neuropathy at the elbow (pronator syndrome)"], a: 1, why: "Ulnar neuropathy at the elbow : the most common ulnar entrapment Ulnar neuropathy at the wrist C8 radiculopathy : less likely. The neck pain is chronic and unchanged, grip is normal and the medial arm is spared. Lower trunk plexopathy: an apical lung tumour or neurogenic thoracic outlet syndrome . Less likely with no Horner's and normal medial arm sensation. Motor neuron disease: least likely. ALS causes no sensory loss, and she has no fasciculations and normal reflexes. (Not in the notes: nerve conduction studies and EMG sort these out. The sensory nerve action potential is preserved in a root lesion, which sits proximal to the dorsal root ganglion, and reduced in an ulnar nerve or plexus lesion.) The distractors: “Amyotrophic lateral sclerosis first, given the painl…”: Sensory loss in the 5th finger argues against ALS. “C8 radiculopathy from her chronic neck pain first, t…”: The neck pain hasn't changed, and her findings are confined to one nerve. “Carpal tunnel syndrome first, then a median neuropat…”: Carpal tunnel is a median nerve problem." },
    ],
    wrap: "Wasting of the first dorsal interosseous and hypothenar muscles with little-finger numbness, spared medial arm sensation and no Horner syndrome points to the ulnar nerve. Ulnar neuropathy at the elbow leads the differential, ahead of C8, the lower plexus and motor neuron disease." });

  // NOTE (classmate): The slide gives a left foot drop but numbness over the right lateral leg. Copied as written; almost certainly one side throughout (taken here as the left).; FLAG: The source asks this as an open question, which the bank could not score, so it is now multiple choice. The options were written for the bank.
  Q2.case({ id: "n13-weakness-12", lec: L, ref: "#levels", src: ["new-neuro-Q200", "new-neuro-Q201"],
    stem: "<p>A 22-year-old man woke one week ago with a left foot drop. It is painless, and he has numbness over the lateral left leg and the dorsum of the foot.</p>",
    parts: [
      { type: "sba", ref: "#levels", q: "What other history would you like?", options: ["Recent travel, sexual history, tick exposure and vaccinations, looking for an infectious neuropathy", "Family history of stroke, his cholesterol and smoking, looking for a vascular cause in the brain", "Compression risks (deep sleep, intoxication, leg crossing, squatting, weight loss), back pain, prior palsies, diabetes", "Head injury, seizures, headache and visual loss, looking for a parasagittal lesion in the brain"], a: 2, why: "Waking up with a painless foot drop and numbness over the lateral leg and top of the foot fits a common peroneal neuropathy : compression at the fibular head. The history should look for the cause and for anything that points elsewhere. Ask about Why Deep sleep in one position, alcohol or drugs The usual compression story behind waking with a palsy Leg crossing, squatting, kneeling, casts or braces Pressure at the fibular head Recent weight loss Loss of the fat padding over the nerve Back pain, sciatica L5 radiculopathy , the main alternative Previous palsies, a family history A hereditary tendency to pressure palsies, or an inherited neuropathy Diabetes, systemic symptoms Mononeuropathy from diabetes or vasculitis Bowel or bladder symptoms, other neurological symptoms Cord or central causes “Recent travel, sexual history, tick exposure and vac…”, “Family history of stroke, his cholesterol and smokin…” and D each cover one remote cause and miss the compression history that fits this case best." },
      { type: "sba", ref: "#levels", q: "What would you include on a focused examination?", options: ["Fundoscopy, visual fields and pupils, looking for raised intracranial pressure from a brain lesion", "Inversion and hip abduction strength, the ankle reflex, sole vs dorsum sensation, Tinel's at the fibular head, UMN signs", "A Romberg test, vibration and joint position sense at the toes, looking for a dorsal column lesion", "A straight leg raise alone, since a foot drop is radicular until proven otherwise"], a: 1, why: "The exam has to separate a common peroneal neuropathy from an L5 radiculopathy , a sciatic nerve lesion and a central cause. The key is testing muscles that share the L5 root but are supplied by different nerves: Test Peroneal L5 root Sciatic Dorsiflexion, big toe extension, eversion Weak Weak Weak Ankle inversion (tibialis posterior, tibial nerve) Normal Weak Weak Hip abduction (gluteus medius) Normal Weak Normal Plantarflexion, ankle reflex Normal Normal Weak, reduced Sensation Lateral leg and dorsum only; sole spared L5 dermatome Wider, including the sole Also: Tinel's sign and a palpable mass at the fibular head Straight leg raise and a back exam Upper motor neuron signs (brisk reflexes, Babinski), which would point centrally Pes cavus or hammer toes (an inherited neuropathy) Gait: a steppage gait fits foot drop The distractors: “Fundoscopy, visual fields and pupils, looking for ra…” and C don't test the leg's muscles or nerves at all. “A straight leg raise alone, since a foot drop is rad…”: A straight leg raise alone cannot separate peroneal from L5, and the history here (painless, woke with it) favours compression." },
    ],
    wrap: "A painless foot drop on waking points to compression of the common fibular nerve at the fibular head. Ask about compression risks, and examine inversion and hip abduction, which are spared in a fibular palsy but weak in an L5 root lesion." });

  Q2.match({ id: "n13-weakness-14", lec: L, ref: "#levels", src: ["hippo-neuro-Q60"],
    q: "Localizing weakness (1 of 2). For each patient, choose the level of the lesion.",
    options: ["Peripheral nerve", "Muscle", "Subcortical (internal capsule or thalamus)", "Neuromuscular junction", "Spinal cord", "Brainstem", "Cortex"],
    items: [
      { q: "An 80-year-old man with numb feet and reduced pinprick over the leg; dorsiflexion and plantarflexion 4/5 on both sides, power otherwise full; absent ankle reflexes, other reflexes normal.", a: 0 },
      { q: "A 55-year-old man with moderate weakness of both deltoids, triceps, hip flexors and hip abductors; normal reflexes, tone and sensation.", a: 1 },
      { q: "A 29-year-old woman with reduced sensation over her left face, left arm and left leg equally.", a: 2 },
      { q: "A 32-year-old woman with ptosis that gets worse through the day; normal reflexes and sensation.", a: 3 }
    ],
    why: "Distal weakness with stocking sensory loss and lost ankle jerks is a length-dependent peripheral neuropathy. Symmetric proximal weakness with normal reflexes and sensation is muscle. Face, arm and leg affected equally points to a compact subcortical lesion — internal capsule or thalamus. Fatigable ptosis with normal sensation and reflexes is the neuromuscular junction." });

  Q2.match({ id: "n13-weakness-15", lec: L, ref: "#levels", src: ["hippo-neuro-Q60"],
    q: "Localizing weakness (2 of 2). For each patient, choose the level of the lesion.",
    options: ["Peripheral nerve", "Muscle", "Subcortical (internal capsule or thalamus)", "Neuromuscular junction", "Spinal cord", "Brainstem", "Cortex"],
    items: [
      { q: "A 40-year-old woman with progressive balance trouble; hip flexors, knee flexors and dorsiflexors 4/5 on both sides, arms normal; brisk knee and ankle reflexes; reduced pinprick up to the umbilicus.", a: 4 },
      { q: "A 45-year-old man with vertigo and headache; reduced sensation over the right face, and weakness of the left arm extensors and left hip flexors.", a: 5 },
      { q: "A 77-year-old woman who can't see objects in her left visual field, with loss of sensation over her left face and arm.", a: 6 }
    ],
    why: "Leg-only upper motor neuron weakness with a sensory level at the umbilicus (T10) is the spinal cord. Face signs on one side and limb signs on the other — 'crossed' findings — place the lesion in the brainstem. A visual field defect with face and arm sensory loss points to the cortex, here the right hemisphere." });
})();

/* 13.10 Approach to Localization · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-localization";
  // SKIPPED (pairing/unkeyed/free): module-neuro-Q72, new-neuro-Q191, new-neuro-Q195, workbook-neuro-Q23, workbook-neuro-Q25
  // flag: The source gave the letter and no reasoning. This explanation is reasoned from 10 - Approach to Localization , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n13-localization-01", lec: L, ref: "#approach", src: ["hippo-neuro-Q41"],
    q: "A 73 year old woman wakes up unable to find words in her speech. Where is the lesion most likely localized?",
    options: ["Cortical", "Subcortical", "Brainstem"],
    a: 0, why: "Aphasia is a cortical sign. From 10 - Approach to Localization. Once a lesion is placed in the brain, the lecture sorts it by signs that only one level can produce. Aphasia heads the list of cortical signs, followed by neglect, apraxia, cortical sensory loss (agraphesthesia, astereognosis) and isolated homonymous hemianopia. Language depends on the cortex of the dominant hemisphere. “Subcortical”, subcortical lesions cause pure motor or pure sensory hemibody deficits (face = arm = leg) or ataxic hemiparesis, and language is spared. “Brainstem”, brainstem lesions cause vertigo or diplopia plus another sign, or crossed face-versus-body sensory loss. Do not confuse word-finding difficulty (aphasia) with slurred speech (dysarthria). Dysarthria can come from any of the three levels and leaves comprehension, naming, repetition and fluency intact." });

  // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The source's printed answer is cut short, so the keyed option and its explanation are reasoned from the case and the lecture, not an official key. The options no longer name the type of aphasia, because the next question (Q61) asks exactly that and the keyed option gave it away. Reader report #502.
  Q2.case({ id: "n13-localization-02", lec: L, ref: "#approach", src: ["module-neuro-Q60", "module-neuro-Q61", "module-neuro-Q62", "module-neuro-Q63", "module-neuro-Q64"],
    stem: "<p>A 65-year-old man is brought to the ER by EMS on the \"stroke protocol\". He developed right-sided weakness and difficulty communicating suddenly, 45 minutes ago, while eating lunch at a restaurant. His past medical history is unknown.</p><p>Exam: no verbal output, but he can follow commands; right facial droop; full visual fields; severe right arm weakness (not antigravity); slight right leg weakness (antigravity, but drifts); sensory testing shows no neglect.</p>",
    parts: [
      { type: "sba", ref: "#approach", q: "Describe the problem, taking into account the timing of onset and the main deficits.", options: ["Acute onset of a language deficit with right face and arm more than leg weakness", "Progressive language deficit with right leg more than arm weakness", "Acute onset of a language deficit with left-sided weakness and neglect", "Acute onset of dysarthria with right hemiparesis and a right homonymous hemianopia"], a: 0, why: "Acute onset (45 minutes ago) of a language deficit with right face and arm more than leg weakness. The timing says vascular: a deficit that is maximal at onset is a stroke until proven otherwise. He cannot speak but follows commands, so this is a language problem, not dysarthria; the next question asks which type of aphasia it is. Face and arm worse than leg, with full fields and no neglect, places it in the left hemisphere, in the territory of the superior division of the left MCA." },
      { type: "sba", ref: "#approach", q: "What type of aphasia is present?", options: ["Expressive", "Receptive", "Global"], a: 0, why: "The patient is able to understand instructions, but is unable to communicate. This fits best with an expressive aphasia." },
      { type: "sba", ref: "#approach", q: "What is the localization of this case?", options: ["Left Thalamus", "Left Frontal Lobe", "Left Parietal Lobe", "Left Temporal Lobe", "Left Midbrain"], a: 1, why: "Since this is right sided weakness and aphasia, the lesion must be in the left frontal lobe. See below for further discussion." },
      { type: "sba", ref: "#approach", q: "Because we suspect a stroke, we should also consider what vascular territory supplies our localization. Which vascular territory fits best?", options: ["Left ACA territory", "Left MCA territory", "Left PCA territory", "Left basilar"], a: 1, why: "The sudden onset of neurological events are usually due to stroke, either ischemic or hemorrhagic. A hemorrhage from an underlying tumour is a possibility. This is unlikely to be seizure, as Todd's paresis would normally follow an motor seizure (ie tonic or clonic movements) which were not observed. The sudden onset of neurological symptoms is unlikely to be due to metabolic deficits, which usually have more of a gradual onset of symptoms." },
    ],
    wrap: "Sudden expressive aphasia with the right face and arm weaker than the leg localizes to the left frontal lobe, in the left MCA territory." });

  // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.case({ id: "n13-localization-04", lec: L, ref: "#approach", src: ["module-neuro-Q65", "module-neuro-Q66", "module-neuro-Q67", "module-neuro-Q68"],
    stem: "<p>A 58-year-old woman has had 1 year of progressive trouble with her balance and 1 month of her left leg giving way now and then as she walks. She has some increased urinary frequency and no past history.</p><p>Cranial nerves and arm strength are normal. Leg power (right/left): hip flexion 4+/4, knee extension 5/5, knee flexion 4+/4, ankle dorsiflexion 4/4−, plantar flexion 5/5. Arm reflexes are 2+ and symmetric; knee and ankle reflexes are 3+ on both sides, and both plantar responses are up-going. Vibration is absent at the toes and reduced at the ankles; position sense at the toes is normal. Pinprick is mildly reduced over both legs.</p>",
    parts: [
      { type: "sba", ref: "#approach", q: "Describe her problem.", options: ["Progressive balance impairment with left leg weakness and urinary symptoms", "Sudden onset of balance impairment with left leg weakness", "Static left leg weakness from a remote injury, with incidental urinary frequency", "Episodic balance impairment with weakness of both arms"], a: 0, why: "Progressive balance impairment with left leg weakness and urinary symptoms.. Need to have \"progressive\" or \"progression\" in your description. This distinguishes lesions that are static (ie congenital processes or a chronic stroke) from a lesion that can progress (ie tumour or other progressive lesion)." },
      { type: "sba", ref: "#approach", q: "Where does this localize?", options: ["Brain", "Spinal cord", "Anterior horn cells", "Nerve roots", "Peripheral nerves"], a: 1, why: "Weak legs with brisk knee and ankle reflexes and up-going plantar responses is an <b>upper motor neuron</b> pattern, and lost vibration at the toes adds the <b>dorsal columns</b>. With normal arms and cranial nerves, that is the <b>spinal cord</b>, below the segments for the arms. Nerve and root lesions lower the reflexes rather than raising them, and anterior horn cell disease causes no sensory loss. A parasagittal brain lesion can weaken both legs with brisk reflexes, but it wouldn't take away vibration at the toes." },
      { type: "sba", ref: "#approach", q: "Which further part of the examination will most help narrow the localization?", options: ["Fundoscopy", "A sensory level", "Visual field testing", "Speech and language testing", "Repeat power testing of the arms"], a: 1, why: "A <b>sensory level</b> narrows \"spinal cord\" to a segment, so the imaging can target it: if you tell the radiologist you expect the lesion around T8, they make sure that region gets both sagittal and axial slices." },
      { type: "pick", ref: "#approach", q: "Weakness of both legs can come from many levels. Choose the 2 of these that never cause sensory loss.", options: ["Parasagittal brain lesion", "Anterior horn cell disease", "Polyradiculopathy", "Bilateral lumbosacral plexopathy", "Polyneuropathy", "Myopathy"], a: [1, 5], why: "Weakness of both legs can come from a parasagittal brain lesion, the spinal cord, the anterior horn cells, several roots, both lumbosacral plexuses, a polyneuropathy or muscle. <b>Anterior horn cell disease</b> and <b>myopathy</b> are purely motor, so sensory loss rules them out. Then the pattern narrows the rest: upper or lower motor neuron signs, whether it fits one root, and whether it is mainly distal (polyneuropathy) or proximal (muscle)." },
    ],
    wrap: "Progressive balance trouble with brisk reflexes, upgoing toes and absent vibration in the legs localizes to the spinal cord. Sensation testing narrows the level, and weakness without sensory loss comes from the anterior horn cell, junction or muscle." });

  Q2.case({ id: "n13-localization-06", lec: L, ref: "#approach", src: ["module-neuro-Q69", "new-neuro-Q3", "new-neuro-Q4"],
    stem: "<p>A woman brings her mother to the emergency room because of difficulty speaking. Her mother had been speaking normally on the phone yesterday, but when the daughter arrived to pick her up for a hair appointment, she noticed the difficulty.</p>",
    parts: [
      { type: "sata", ref: "#approach", q: "What are the two main causes of difficulty speaking?", options: ["Dysarthria", "Dysphasia/aphasia", "Hypophonia", "Hypophasia"], a: [0, 1], why: "Dysarthria and aphasia are the two main neurological causes of difficulty speaking. Hypophonia means difficulty projecting voice, which is usually due to a respiratory cause. Hypophasia is not term that is used." },
      { type: "sba", ref: "#approach", add: "Her mother is only slurring her words occasionally, with no difficulty with comprehension, naming, repetition or fluency.", q: "What is this called?", options: ["Expressive aphasia", "Receptive aphasia", "Dysarthria", "Hypophonia", "Conduction aphasia"], a: 2, why: "Dysarthria. The two main neurological causes of difficulty speaking are dysarthria and dysphasia/aphasia. Comprehension, naming, repetition and fluency are the main components of aphasia testing, and all four are normal here, so this is not an aphasia: slurred speech with intact language is dysarthria, an impairment of articulation rather than of language." },
      { type: "sba", ref: "#approach", q: "Where can a lesion causing dysarthria be?", options: ["Any lesion along the speech-production pathway: cortex, subcortical white matter, thalamus, brainstem, cerebellum, peripheral nerve, neuromuscular junction or muscle", "Only the dominant inferior frontal lobe (Broca's area)", "Only the cerebellum", "Only the hypoglossal nerve", "Only the dominant superior temporal lobe (Wernicke's area)"], a: 0, why: "Any lesion along the pathway for speech production. the lecture's answer: Central nervous system: cortical lesion (in the mouth area) · subcortical · thalamus · brainstem · cerebellum and its pathways Peripheral nervous system: neuropathy (e.g. recurrent laryngeal nerve) · neuromuscular junction (e.g. myasthenia gravis) · myopathy They are told apart by the concomitant symptoms: findings that can only localize to cranial nerves, upper vs lower motor neuron findings, weakness, ataxia and sensory symptoms." },
    ],
    wrap: "Difficulty speaking is either dysarthria (a motor problem) or aphasia (a language problem). Slurring with normal language is dysarthria, which can come from anywhere along the speech-production pathway." });

  Q2.case({ id: "n13-localization-07", lec: L, ref: "#approach", src: ["module-neuro-Q70", "module-neuro-Q71", "module-neuro-Q72"],
    stem: "<p>A woman brings her mother to the emergency room. Her mother was speaking normally on the phone yesterday, but today her speech is slurred. Her comprehension, naming, repetition and fluency are normal.</p>",
    parts: [
      { type: "sata", ref: "#approach", add: "She also has slight right finger-to-nose ataxia. The rest of her examination is unremarkable.", q: "Where could this localize? Select all the potential options.", options: ["Left cerebellum", "Right cerebellum", "Left internal capsule", "Right internal capsule", "Left primary motor cortex", "Left pons"], a: [1, 2, 5], why: "Remember that a lesion anywhere along the cerebellar pathway can cause cerebellar dysfunction. That means that a lesion in the subcortical white matter (corona radiata or internal capsule), thalamus, midbrain, pons, or cerebellum can all cause potentially cause cerebellar signs/symptoms. The primary motor cortex is not a good option because significant weakness would have been expected as well, and this was not indicated in the stem." },
      { type: "sba", ref: "#approach", add: "Her non-contrast CT shows a bright (hyperdense) area in the right cerebellar hemisphere.", q: "What is the abnormality?", options: ["Left cerebellar ischemic infarct", "Right cerebellar hemorrhage", "Subarachnoid hemorrhage in the basal cisterns", "Right frontal subdural hematoma", "A normal scan"], a: 1, why: "On non-contrast CT, acute blood is bright (hyperdense), while an acute infarct is normal or dark. A bright area in the right cerebellar hemisphere is a right cerebellar hemorrhage, which explains her ataxic dysarthria. Cerebellar hemisphere lesions cause cerebellar signs on the same side; lesions of cerebellar outputs beyond the peduncles cause contralateral signs." },
    ],
    wrap: "Slurred speech with right-sided ataxia can come from the right cerebellum, or the left internal capsule or pons. A bright area on non-contrast CT is blood: a right cerebellar hemorrhage." });

  // flag: Built from the Schulich Reviews high-yield slide on brainstem localization; checked against the upper-year note for Week 13 10 - Approach to Localization and Week 13 08 - Cortical Syndromes.
  Q2.sba({ id: "n13-localization-10", lec: L, ref: "#approach", src: ["reviews-neuro-Q21"],
    q: "A 60-year-old has sudden vertigo and double vision, with reduced pain sensation on the left side of the face and on the right arm and leg. Where is the lesion?",
    options: ["Left cerebral cortex", "Right internal capsule", "Cerebellar hemisphere", "Cervical spinal cord", "Brainstem"],
    a: 4, why: "Brainstem signs are vertigo plus something else, diplopia plus something else, and crossed sensory findings (one side of the face, the opposite side of the body). A hemispheric lesion affects the face and body on the same side." });

  Q2.sba({ id: "n13-localization-11", lec: L, ref: "#approach", src: ["reviews-neuro-Q5"],
    q: "A patient is presenting with isolated sensory symptoms equally affecting face, arm, and leg, on the left side. Where does this localize?",
    options: ["R Internal Capsule", "R MCA territory", "R ACA territory", "Brainstem"],
    a: 0, why: "The deck's notes: subcortical structures; equally affecting. A pure sensory hemibody change of face, arm and leg equally is a subcortical sign (Approach to Localization). MCA territory spares the leg relatively, ACA territory favours the leg, and a brainstem lesion gives crossed face/body findings." });

  // flag: The key's final sentence reads "a clot in the left middle cerebral artery could result in motor and sensory findings on the left side of the body" — it means the right side, as its own first paragraph establishes.
  Q2.sba({ id: "n13-localization-12", lec: L, ref: "#approach", src: ["workbook-neuro-Q22"],
    q: "A 73-year-old male complains of a sudden onset of numbness and weakness of the right side of his body. His face, arm, and hand are more affected than his leg, foot, and genitals. He also developed a Wernicke's aphasia. A clot in which of the following arteries would best explain his symptoms?",
    options: ["Left anterior cerebral artery", "Left middle cerebral artery", "Right posterior cerebral artery", "Right labyrinthine artery", "Right basilar artery"],
    a: 1, why: "This is the section's model localization walk-through, in three steps. 1. Which side of the brain? Findings on the patient's right face and right arm plus language impairment localize to the left hemisphere — most people are left-hemisphere dominant for language (Broca's and Wernicke's areas). 2. Which level? Not brainstem — a brainstem lesion gives crossed findings (opposite sides of face and body). Not spinal cord — a right cord lesion could give right arm weakness and numbness, but language is cortical and would be preserved, as would facial movement and sensation, which are cranial-nerve mediated. 3. Which artery? You need two things — the homuncular organization and the vascular territories: Lateral to medial, the pre- and post-central gyri run HAL: Head, Arm, Leg ACA → medial frontal and parietal lobes (hence leg/foot/genitals) MCA → lateral frontal, parietal and temporal lobes (hence face and arm more than leg) PCA → medial and inferior temporal and occipital surfaces Labyrinthine artery → inner ear; basilar artery → branches to cerebellum, pons, midbrain Face and arm affected more than leg, plus aphasia, on the right body = left MCA." });

  // flag: The key concedes that diplopia suggests CN VI and then adds that "because the mass is in the pons region, it is most likely affecting multiple cranial nerves" — which does not actually justify picking a single letter. Dysphagia is worse: it is a CN IX/X (medullary) function, not a pontine one at all. Take B as the best-of-a-flawed-set answer; the durable content is the pons = V, VI, VII, VIII grouping.
  Q2.sba({ id: "n13-localization-13", lec: L, ref: "#approach", src: ["workbook-neuro-Q24"],
    q: "A 38-year-old female presents with vertigo, facial numbness, diplopia, and dysphagia. An MRI shows a mass in the pons region. Which of the following cranial nerves is most likely affected by the mass?",
    options: ["CN III", "CN V", "CN VI", "CN VII", "CN VIII"],
    a: 1, why: "The pons contains CN V, VI, VII and VIII — so the question is which of those best explains the cluster. Facial numbness points to the trigeminal nerve (CN V) , which carries sensation from the face and also controls the muscles of chewing." });

  Q2.sba({ id: "n13-localization-14", lec: L, ref: "#approach", src: ["workbook-neuro-Q30"],
    q: "A patient recently developed drooping of the lower half of their face on the left-hand side, as well as right hemiparesis (weakness of the right side of their body). Their left eye is noticeably drier and their left pupil is now deviated medially. Sounds seem louder in their left ear. What is the most likely location of the lesion?",
    options: ["Left facial nerve", "Left motor cortex", "Right midbrain", "Right medulla", "Left pons"],
    a: 4, why: "Three steps. 1. Crossed findings = brainstem. Weakness of the left face and right body is the signature: cranial nerves innervate the ipsilateral face, while corticospinal neurons in the brainstem innervate the contralateral body. So the lesion is on the left side of the brainstem. 2. Which cranial nerves? → which level. The nerves involved are CN VI and CN VII, and the pons is where both exit the brainstem. 3. Check every finding against those two nerves: CN VI lesion → medial deviation of the eye, because lateral rectus no longer abducts it CN VII normally supplies muscles of facial expression, stapedius (which dampens noise), taste from the anterior 2/3 of the tongue, and the lacrimal, submandibular and sublingual glands — so a CN VII lesion gives lower-face paralysis, hyperacusis (sounds louder), impaired taste, and dry mouth and dry eyes. That accounts for the droop, the loud ear and the dry eye." });

  // note: LETTER REF
  Q2.sba({ id: "n13-localization-15", lec: L, ref: "#approach", src: ["workbook-neuro-Q31"],
    q: "A patient is experiencing dysarthria in addition to hemiplegia and loss of touch and proprioception on the right side of his body. What is the most likely location of the lesion?",
    options: ["Right Ventral Posterolateral (VPL) Nucleus", "Left Midbrain", "Right Pons", "Left Medulla", "Cranial Nerve XII"],
    a: 3, why: "The reasoning narrows in stages: 1. Side and possible levels. Right-body weakness could come from the left brain (motor cortex, internal capsule, brainstem) or the right spinal cord, peripheral nerve, NMJ or muscle. 2. Why a \"convergence zone\". Because a large part of the body (both arm and leg) is affected and there are both motor and sensory findings, the lesion must be somewhere sensory and motor fibres for an entire side lie close together — internal capsule/thalamus, brainstem, or spinal cord. 3. The dysarthria localizes it. Dysarthria (slurred speech) comes from impairment of the hypoglossal nerve or its nucleus in the medulla — poor tongue control impairs speech. (It could also come from a CN X palsy, which also arises from the medulla.) So: left medulla. 4. Where within the medulla. Anteriorly, because the pyramids are involved; and medially, because touch and proprioception rather than pain and temperature are impaired — the medial lemniscus is more medial than the spinothalamic tract. And the reason there are no crossed sensory findings (no left-face sensory loss) is that the CN V nucleus sits more laterally. On option “Right Ventral Posterolateral (VPL) Nucleus”: a lesion in the LEFT VPL could cause loss of all sensory modalities on the right body, and if large enough could extend into the internal capsule to add hemiparesis — but even then it would not be the best answer, because it does not account for the dysarthria. (And the option as printed says Right VPL, which is the wrong side entirely.)" });

  // NOTE (classmate): The source asks this as an open question, which the bank could not score, so it is now multiple choice. The options were written for the bank.
  Q2.sba({ id: "n13-localization-16", lec: L, ref: "#approach", src: ["new-neuro-Q191"],
    q: "<p>47 year old man develops the sudden onset of severe vertigo and unsteadiness. He has vomited twice. His wife brings him to the emergency room because he cannot walk unassisted. He smokes 1ppd, has treated hypertension, and has recently recovered from an URTI associated with frequent coughing. He thinks he may have pulled a muscle in his neck while coughing. O/E: cognition intact. Full visual fields. Partial right ptosis. Rt pupil 3mm, Lt pupil 5mm but both reactive. EOM full, but gaze evoked nystagmus worse with right gaze. Subjective decrease to light touch on right face. No facial weakness, dysarthria, or tongue weakness. Power full and reflexes symmetric. Pin and temperature sensation reduced over left side of body. Dysmetria with right FTN testing. Cannot ambulate secondary to vertigo/unsteadiness.</p><p>Describe the problem.</p>",
    options: ["Sudden vertigo and vomiting with right-sided hearing loss and tinnitus, and an otherwise normal neurological exam", "Sudden right hemiparesis with left facial weakness, diplopia and a left-sided loss of joint position sense", "Sudden vertigo and ataxia with a right Horner syndrome, right facial and left body pain/temperature loss, and normal strength", "Gradually worsening right arm clumsiness with left-sided weakness, brisk reflexes and upgoing toes on the left"],
    a: 2,
    why: "An acute vestibular syndrome ( vertigo , vomiting, nystagmus , can't walk), plus: Right Horner syndrome : partial right ptosis with the smaller pupil on the right (3 vs 5 mm), both reactive. A small pupil means the sympathetics are out. A third nerve palsy would give a large pupil. Crossed sensory loss: right face, left body Right limb ataxia: right finger-to-nose dysmetria Strength, reflexes, tongue and speech all normal \"Vertigo plus another symptom\" and crossed face/body sensory symptoms both point to the brainstem. “Sudden vertigo and vomiting with right-sided hearing…”: That pattern describes an isolated peripheral vestibular problem. It ignores the Horner's, the crossed sensory loss and the dysmetria. “Sudden right hemiparesis with left facial weakness,…”: His power is full and he has no facial weakness. “Gradually worsening right arm clumsiness with left-s…”: The onset was sudden and he has no weakness or upper motor neuron signs." });

  // NOTE (classmate): The source asks this as an open question, which the bank could not score, so it is now multiple choice. The options were written for the bank.
  Q2.sba({ id: "n13-localization-17", lec: L, ref: "#approach", src: ["new-neuro-Q195"],
    q: "<p>Case 2b. The Case 2 patient (right lateral medullary syndrome, suspected vertebral artery dissection) suddenly slumps over at lunch in hospital. O/E: no vocalizations, cannot follow most commands; pupils 2mm, not obviously reactive; bilateral abduction impairments with vertical gaze preserved; absent bilateral corneal and gag reflexes; snoring respirations; extensor posturing of arms and legs to central pain, no voluntary movement.</p><p>Localize the lesion.</p>",
    options: ["Both sides of the pons, extending into the medulla: basilar artery territory", "Both cerebral hemispheres (diffuse cortical injury)", "The midbrain alone", "The right lateral medulla alone, as before"],
    a: 0, why: "The thrombus from the vertebral dissection has most likely extended or embolized into the basilar artery. A basilar stroke gives quadriplegia and locked-in syndrome . Finding Localization Pinpoint (2 mm), poorly reactive pupils Pons: sympathetic pathways out on both sides Neither eye abducts Both CN VI nuclei or nerves (pons) Vertical gaze preserved Midbrain (CN III, IV) spared No corneal reflexes on either side CN V in and CN VII out (pons) No gag, snoring respirations CN IX and X (medulla) Extensor posturing, no voluntary movement Corticospinal tracts on both sides, below the red nucleus Next steps: Secure the airway. CTA of the vertebral and basilar arteries. Emergency reperfusion: thrombectomy for a large-vessel occlusion. The distractors: “Both cerebral hemispheres (diffuse cortical injury)”: Diffuse cortical injury leaves the brainstem reflexes intact. His pupils, corneals, gag and lateral gaze are all lost. “The midbrain alone”: Vertical gaze and the CN III functions are the preserved findings, so the midbrain is relatively spared. “The right lateral medulla alone, as before”: A unilateral lateral medullary lesion cannot explain bilateral CN VI palsies, absent corneals or quadriplegic posturing." });
  Q2.match({ id: "n13-localization-18", lec: L, ref: "#approach", src: ["workbook-neuro-Q23"],
    q: "Thalamic nuclei. Match each nucleus to its main job.",
    options: ["Relays touch, pain and position sense from the body", "Relays sensation from the face", "Relays visual information", "Relays auditory information", "Relays cerebellar and basal ganglia output to the motor cortex", "Relays limbic input to the cingulate gyrus"],
    items: [
      { q: "Ventral posterolateral nucleus", a: 0 },
      { q: "Ventral posteromedial nucleus", a: 1 },
      { q: "Lateral geniculate nucleus", a: 2 },
      { q: "Medial geniculate nucleus", a: 3 },
      { q: "Ventral lateral nucleus", a: 4 }
    ],
    why: "The thalamus is the relay to the cortex. Ventral posterolateral carries the body's sensation (medial lemniscus, spinothalamic) and ventral posteromedial the face's (trigeminal) to the postcentral gyrus. The lateral geniculate relays vision to V1, the medial geniculate hearing to auditory cortex, and the ventral lateral nucleus carries cerebellar and basal ganglia output to motor cortex." });

  Q2.match({ id: "n13-localization-19", lec: L, ref: "#approach", src: ["workbook-neuro-Q25"],
    q: "Higher cortical deficits (1 of 2). Match each deficit to its description.",
    options: ["Cannot recognize objects by touch", "Cannot recognize objects by sight", "Cannot tell sounds apart", "Cannot carry out learned movements despite normal strength", "Speech is effortful and halting, with comprehension preserved", "Speech flows, but spoken and written language can't be understood", "Cannot produce sound with the voice"],
    items: [
      { q: "Tactile agnosia", a: 0 },
      { q: "Visual agnosia", a: 1 },
      { q: "Auditory agnosia", a: 2 },
      { q: "Apraxia", a: 3 }
    ],
    why: "An agnosia is failure to recognize despite intact sensation: by touch (tactile, parietal), by sight (visual, the ventral 'what' stream), or by sound (auditory). Apraxia is failure to carry out learned, skilled movements despite normal strength, sensation and comprehension, usually from left parietal or frontal lesions." });

  Q2.match({ id: "n13-localization-20", lec: L, ref: "#approach", src: ["workbook-neuro-Q25"],
    q: "Higher cortical deficits (2 of 2). Match each deficit to its description.",
    options: ["Cannot recognize objects by touch", "Cannot recognize objects by sight", "Cannot tell sounds apart", "Cannot carry out learned movements despite normal strength", "Speech is effortful and halting, with comprehension preserved", "Speech flows, but spoken and written language can't be understood", "Cannot produce sound with the voice"],
    items: [
      { q: "Non-fluent (expressive, Broca's) aphasia", a: 4 },
      { q: "Fluent (receptive, Wernicke's) aphasia", a: 5 },
      { q: "Aphonia", a: 6 }
    ],
    why: "Broca's aphasia (inferior frontal gyrus) is effortful, halting speech with comprehension relatively preserved. Wernicke's aphasia (posterior superior temporal gyrus) is fluent but empty speech with poor comprehension of spoken and written language. Aphonia is loss of the voice itself — a problem of sound production, not language." });

})();

/* 13.11 Neuroradiology · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-neuroradiology";
  Q2.sba({ id: "n13-neuroradiology-01", lec: L, ref: "#resolution", src: ["hippo-neuro-Q50"],
    q: "Which of the following will appear white/bright on a T2-weighted MRI",
    options: ["CSF", "White matter", "Grey matter", "Skull", "Optic tract"],
    a: 0, why: "Fluid is white on T2 – weighted MRI, which could indicate CSF, edema, etc." });

  Q2.sba({ id: "n13-neuroradiology-02", lec: L, ref: "#resolution", src: ["hippo-neuro-Q51"],
    q: "Which of the following would be the most effective in diagnosing an aortic dissection",
    options: ["MRI", "CT with contrast", "CT without contrast", "Ultrasound", "Radiography"],
    a: 3, why: "Ultrasound has a very high temporal resolution, which is useful in visualizing the dissection flap and blood flow." });

  Q2.sata({ id: "n13-neuroradiology-03", lec: L, ref: "#resolution", src: ["module-neuro-Q78"],
    q: "The technologist performing an outpatient MRI on a 39 year-old male with 3 month onset of progressive unilateral sensorineural hearing loss contacts you at your workstation. They suspect that they see a small lesion in the right cerebellopontine angle and asks whether any additional steps are necessary. What techniques could you use to better resolve this intracranial abnormality on MRI?",
    options: ["Administer gadolinium contrast", "Use an alternate MR sequence", "Increase scan duration to maximize x-ray penetration"],
    a: [0, 1], why: "Certain types of tissues have different appearances on T1 and T2 sequences. Therefore, when assessing a lesion on an MRI, it is helpful to assess the signal intensity on both sequences. When a lesion is seen on an MR, it is helpful to see if it enhances with gadolinium. Enhancement of a lesion helps with the differential diagnosis of that lesion." });

  Q2.sba({ id: "n13-neuroradiology-04", lec: L, ref: "#resolution", src: ["module-neuro-Q79"],
    q: "An 11 year old male with 3 day history of fever presents to your rural hospital at 0300 AM with a four-hour history of increasing dysphagia. Physical exam is positive for fever, and significant apprehension including refusal to speak or lay flat. You suspect epiglottitis. Which imaging strategy would you recommend?",
    options: ["Transfer by ambulance to tertiary center for emergent MRI", "CT with contrast as the first case in the morning", "Page on-call CT tech for STAT CT with contrast", "Neck radiograph in the emergency department", "Direct inspection with tongue depressor or laryngoscope, radiation is contraindicated in pediatric patients"],
    a: 3, why: "With this patient being unable to lie flat, you have to consider imaging modalities where the patient does not have to lie flat. With both the MRI and the CT, the patient has to lie flat. With an Xray, the patient does not have to lie flat. Epiglottitis can be suspected based on Xray results. Direct inspection via laryngoscope can also allow for the diagnosis. However, the last option is not correct because Xrays are not \"contraindiated in pediatric patients\". Xrays can be used to diagnose conditions in pediatric patients (being aware that Xray exposure should be minimized if possible in everyone)." });

  // flag: The key restates the option and stops.; FLAG: The notes do not cover this question's load-bearing fact; the reasoning is from general principles and should be checked against the lecture or the facilitator.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 13 - Neuroradiology , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n13-neuroradiology-05", lec: L, ref: "#resolution", src: ["workbook-neuro-Q131"],
    q: "Which of the following imaging modalities is considered the gold standard for diagnosing hydrocephalus?",
    options: ["Computed Tomography (CT)", "Magnetic Resonance Imaging (MRI)", "X-Ray", "Ultrasound"],
    a: 1, why: "MRI. See hydrocephalus . From Neuroradiology. Diagnosing hydrocephalus means showing the enlarged ventricles and their cause (an obstruction to CSF flow or over-production). MRI has the best contrast resolution (+++) of the modalities in the lecture, with fluid dark on T1, bright on T2 and CSF suppressed on FLAIR - so it shows the ventricles, the obstructing lesion and the periventricular edema best, without radiation. “Computed Tomography (CT)” fails as the gold standard: CT is the fast, widely available first look when ICP is up, at the cost of lower contrast resolution and radiation. “X-Ray” fails: a plain x-ray shows bone, not ventricles. “Ultrasound” fails: ultrasound sees the ventricles only through an open fontanelle in infants - a screen, not the standard." });

  // note: LETTER REF
  Q2.sba({ id: "n13-neuroradiology-06", lec: L, ref: "#resolution", src: ["workbook-neuro-Q27"],
    q: "Which of the following is true regarding CT scans?",
    options: ["CT scans are better than MRI's for looking at brain parenchyma", "CT scans are rarely used to look for cranial bleeds", "CT scans are better than MRI's at imaging the posterior fossa", "Acute bleeds have high attenuation (are bright) on CT", "Grey matter is darker than white matter on CT"],
    a: 3, why: "The denser the material, the brighter it is on CT. Blood is much denser than water because it contains dense globin molecules — so acute bleeds are bright. And the corollary worth knowing: as blood ages and the globin degrades, it loses its bright white appearance, becoming isodense and eventually hypodense relative to the brain. That is the basis for dating a bleed. “CT scans are better than MRI's at imaging the poster…” is false for an anatomical reason: the posterior fossa is difficult to see clearly on CT because the petrous bone is very thick." });

  Q2.match({ id: "n13-neuroradiology-07", lec: L, ref: "#mri",
    q: "MRI sequences. For each finding, choose the sequence that shows it best.",
    options: ["T1 with gadolinium", "T2", "FLAIR", "Diffusion-weighted imaging with ADC", "Susceptibility-weighted imaging (SWI)"],
    items: [
      { q: "Tiny old microbleeds scattered through the brain of a patient with long-standing hypertension.", a: 4 },
      { q: "An acute ischemic stroke 90 minutes old, bright on one sequence and dark on its matching map.", a: 3 },
      { q: "Multiple sclerosis plaques next to the ventricles, made easy to see by suppressing the bright CSF.", a: 2 },
      { q: "A ring-enhancing metastasis after contrast is given.", a: 0 }
    ],
    why: "T1 shows anatomy and gadolinium enhancement; T2 shows pathology (water white — edema and CSF bright); FLAIR is T2 with CSF suppressed, ideal for lesions next to the ventricles; DWI bright with ADC dark is true restricted diffusion, as in acute stroke; SWI shows blood products, including microbleeds." });

  Q2.sba({ id: "n13-neuroradiology-08", lec: L, ref: "#choosing",
    q: "A 3-week-old has a rapidly growing head and a bulging fontanelle. Which first imaging test best balances what you need to see against risk?",
    options: ["Cranial ultrasound through the open fontanelle", "CT head", "MRI of the brain under general anesthesia, for the best detail", "Skull x-ray", "Cerebral angiography"],
    a: 0, why: "Choose the modality that resolves what you need with the least harm. An open fontanelle is an acoustic window: ultrasound shows the ventricles with no radiation and no sedation, and is ideal for following hydrocephalus over time. CT adds radiation; MRI gives the best contrast but is slow and needs the infant still." });

  Q2.sba({ id: "n13-neuroradiology-09", lec: L, ref: "#case",
    q: "Mohan, 66, had sudden vertigo and then collapsed. His non-contrast CT shows a bright, dense basilar artery. What is the next imaging step?",
    options: ["CT angiogram to confirm the occlusion and plan thrombectomy", "MRI in the morning", "Repeat non-contrast CT in 24 hours to see if an infarct appears", "Carotid Doppler ultrasound to look for the source of the embolus", "Lumbar puncture"],
    a: 0, why: "A hyperdense basilar artery is clot in the vessel. CT angiogram — contrast boosting contrast resolution — confirms the basilar occlusion and maps it for thrombectomy, which in the lecture's case sent the patient home on day 1. Waiting for MRI loses brain; Dopplers don't image the basilar." });
})();

/* 13.12 Autonomic Nervous System · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-autonomic";
  Q2.case({ id: "n13-autonomic-01", lec: L, ref: "#review", src: ["hippo-neuro-Q31", "module-neuro-Q291"],
    stem: "<p>A 7-year-old boy has a tooth abscess from a long-standing infection. The infection spreads along the nerves of the autonomic nervous system.</p>",
    parts: [
      { type: "sba", ref: "#review", add: "He can now produce tears only from his left eye.", q: "Which nerve pathway is possibly affected to cause his symptoms?", options: ["CN III", "CN IV", "CN V1", "CN V2", "CN V3"], a: 3, why: "Post-synaptic parasympathetics for lacrimal gland innervation travels with V2." },
      { type: "sata", ref: "#review", add: "The infection has reached the pterygopalatine ganglion.", q: "Which functions may be impaired? Select all that apply.", options: ["Lacrimation", "Nasal Cavity Mucosal Secretions", "Pupillary Constriction", "Pupillary Dilation", "Salivation"], a: [0, 1], why: "The lacrimal and nasal cavity mucosa are innervated by post-synaptic secretomotor fibres from the pterygopalatine ganglion. Salivatory secretomotor fibres come from otic and submandibular ganglia. Pupillary constriction parasympathetic fibres and pupillary dilation sympathetic fibres pass through the otic ganglion." },
    ],
    wrap: "Tears and nasal mucosal secretions travel with branches of V2 from the pterygopalatine ganglion, so an infection there takes both away." });

  // note: LETTER REF; FLAG: The levator palpebrae superioris is skeletal muscle supplied by CN III; only the small superior tarsal muscle is sympathetic. A severed oculomotor nerve therefore paralyses the levator and gives complete ptosis, and the eye rests down and out (abducted, from the unopposed lateral rectus). The lecture note sets this against Horner syndrome: "the levator, on CN III, still works" in Horner, so its ptosis is milder ( 12 - Autonomic Nervous System ). The module keys only E, which is true, but B and C are also true of a complete CN III lesion.
  Q2.sba({ id: "n13-autonomic-03", lec: L, ref: "#review", src: ["module-neuro-Q292"],
    q: "A knife wound has severed the oculomotor nerve in a 45-year-old man. Which of the following conditions will occur because of this injury?",
    options: ["Constricted pupil", "Abduction of the eyeball", "Complete ptosis", "Impaired lacrimal secretion", "Paralysis of the ciliary muscle"],
    a: 4, why: "The oculomotor nerve carries parasympathetic fibres to the ciliary and sphincter papillae ciliary muscles; thus, a lesion of the oculomotor nerve leads to ciliary muscle paralysis and a dilated pupil. The other options: Constricted pupil: The oculomotor nerve carries parasympathetic fibres to the ciliary and sphincter papillae ciliary muscles; thus, a lesion of the oculomotor nerve leads to ciliary muscle paralysis and a dilated pupil. Abduction of the eyeball: The abducens nerve supplies the lateral rectus, which is an abductor of the eye and thus would be unaffected. Complete ptosis: The elevator palpebral superiors inserts on the tarsal plate in the upper eyelid, which is innervated by sympathetic fibres, which don't run with oculomotor. Thus, a lesion of the oculomotor nerve does not cause complete ptosis. Impaired lacrimal secretion: Secretomotor fibres for lacrimal secretion come through the pterygopalatine ganglion. Thus, severance of the oculomotor nerve has no effect of lacrimal secretion." });

  // note: LETTER REF
  Q2.sba({ id: "n13-autonomic-04", lec: L, ref: "#review", src: ["module-neuro-Q293"],
    q: "A 37-year-old man presents to the ED via ambulance after a direct blow to the head. Radiographs show a fracture of the floor of the middle cranial cavity, causing severance of the greater petrosal nerve. Which of the following conditions could be produced by this injury?",
    options: ["Increased lacrimal gland secretion", "Loss of taste sensation in the anterior tongue", "Dryness in the nose and palate", "Decreased parotid gland secretion", "Loss of sensation in the pharynx"],
    a: 2, why: "The greater petrosal nerve carries parasympathetic (pre-synaptic) fibres which are secretomotor fibres, to the lacrimal glands and mucous glands in the nasal cavity. Thus,a lesion in the greater petrosal nerve causes dryness in the nose and palate and decreased lacrimal secretion. The other options: Increased lacrimal gland secretion: The greater petrosal nerve carries parasympathetic (pre-synaptic) fibres which are secretomotor fibres, to the lacrimal glands and mucous glands in the nasal cavity. Thus,a lesion in the greater petrosal nerve causes dryness in the nose and palate and DECREASED lacrimal secretion. Loss of taste sensation in the anterior tongue: The lingual nerve carries taste sensation fibres from the anterior 2/3 of the tongue. Decreased parotid gland secretion: The lesser petrosal nerve carries secretomotor fibres to the otic ganglion destined for the parotid gland. Loss of sensation in the pharynx: Sensation of the pharynx is carried by the glossopharyngeal nerve." });

  // note: LETTER REF
  Q2.sba({ id: "n13-autonomic-05", lec: L, ref: "#review", src: ["module-neuro-Q294"],
    q: "A 51 year-old woman traveling across Canada can see the beautiful blue sky with white clouds but is unable to focus on her face in the mirror. Her lack of accommodation results from compression or lesion of which of the following muscles?",
    options: ["Ciliary muscle", "Dilator pupillae", "Sphincter pupillae", "Tarsal muscle"],
    a: 0, why: "Accommodation occurs with contraction of the ciliary muscles and is mediated by parasympathetic fibres running within the oculomotor nerve. The other options: Dilator pupillae: The dilator pupillae dilates the pupil Sphincter pupillae: The sphincter pupillae constricts the pupil Tarsal muscle: The levator palpebral superiors inserts on the tarsal smooth muscle plate in the upper eyelid and skin of the upper eyelid and opens the eye by elevating the upper eyelid." });

  Q2.sata({ id: "n13-autonomic-06", lec: L, ref: "#review", src: ["module-neuro-Q295"],
    q: "A 71-year-old man suffers from a known benign tumor at the foramen ovale. Which of the following nerve fibres could be injured by this condition.",
    options: ["Post-synaptic parasympathetic fibres", "Taste fibres from the anterior tongue", "General somatic afferent fibres", "Pre-synaptic parasympathetic fibres", "General somatic efferent fibres"],
    a: [2, 4], why: "Taste fibres and pre-synaptic parasympathetic fibres travelling to the submandibular ganglion from CN VII through Chorda Tympani join up with the lingual branch of V3 after it exits the foramen ovale and thus will be unaffected. The mandibular division of trigeminal nerve carries general somatic afferent fibres from the temple, cheek, mandible, lip, lower jaw region and general somatic efferent fibres to the muscles of mastication." });

  Q2.sba({ id: "n13-autonomic-07", lec: L, ref: "#horner",
    q: "After a neck dissection, Pierre has a small right pupil, a slightly droopy right eyelid and a dry right side of his face. His eye moves normally. What was injured?",
    options: ["The right cervical sympathetic chain", "The right oculomotor nerve in the cavernous sinus", "The right facial nerve", "The right trigeminal nerve", "The right optic nerve"],
    a: 0, why: "Same-side miosis, mild ptosis and facial anhidrosis with normal eye movements is Horner syndrome, from interruption of the sympathetic pathway to the head — T1–T3, the cervical chain and the superior cervical ganglion. A third nerve palsy gives the opposite pupil — dilated — with severe ptosis and an eye that rests down and out." });

  Q2.sba({ id: "n13-autonomic-08", lec: L, ref: "#bladder",
    q: "After a sacral spinal cord injury that destroys S2–S4, what happens to Lou's bladder?",
    options: ["The detrusor can't contract, so he retains urine and empties incompletely", "The detrusor contracts uncontrollably, so he leaks with sudden urgency and frequency", "The internal sphincter can't close, so urine dribbles out continuously all day", "Bladder function is unaffected", "He loses only bladder sensation"],
    a: 0, why: "Parasympathetic fibres from S2–S4 (pelvic splanchnics) contract the detrusor and relax the internal sphincter. Losing them leaves a flaccid, poorly contracting bladder: retention, hesitancy, incomplete emptying and overflow, with recurrent infections. The sympathetics close the internal sphincter; the somatic pudendal nerve runs the external one." });

  Q2.sba({ id: "n13-autonomic-09", lec: L, ref: "#ganglia",
    q: "A tumour at the jugular foramen damages Ida's glossopharyngeal nerve. Which gland's secretion falls on that side?",
    options: ["Parotid gland", "Submandibular gland", "Lacrimal gland", "Sublingual gland", "Nasal mucous glands"],
    a: 0, why: "Four parasympathetic ganglia. Ciliary (III): pupil and accommodation. Pterygopalatine (VII via the greater petrosal): tears and nasal/palatal mucus. Submandibular (VII via chorda tympani): submandibular and sublingual saliva. Otic (IX via the lesser petrosal): the parotid. Postganglionic fibres ride branches of V to reach their targets." });
})();

/* 13.13 Neuroembryology · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-neuroembryology";
  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 11 - Neuroembryology , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n13-neuroembryology-01", lec: L, ref: "#gastrulation", src: ["hippo-neuro-Q56"],
    q: "You are called in to assess a newborn without a skull or the front portion of their brain. Which of the following diagnoses is most likely?",
    options: ["Anencephaly", "Lissencephaly", "Microlissencephaly", "Polymicrogyria"],
    a: 0, why: "From 11 - Neuroembryology. A newborn without a skull or the front of the brain is anencephaly: failed closure of the cranial neural tube, so parts of the brain and skull never form. There is no treatment, almost all affected babies die shortly after birth, and folic acid in pregnancy is preventive. “Lissencephaly” fails: lissencephaly is a migration defect giving a smooth cortex with few gyri; the skull is there. “Microlissencephaly” fails: microlissencephaly is the same smooth brain with a small head at birth, still with a skull. “Polymicrogyria” fails: polymicrogyria is too many small folds, with the cortex reduced from 6 layers to 2-3." });

  Q2.sba({ id: "n13-neuroembryology-02", lec: L, ref: "#gastrulation", src: ["hippo-neuro-Q57"],
    q: "In what trimester does the neural tube close?",
    options: ["First", "Second", "Third"],
    a: 0, why: "The neural tube closes at D21-24, roughly Week 6 of development. Therefore, early folic acid supplementation is essential." });

})();
