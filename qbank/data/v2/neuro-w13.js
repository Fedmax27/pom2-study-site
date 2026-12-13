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
    q: "A 55-year-old patient presents to the emergency room with complaints of altered limb functioning, hoarseness of voice, reduced facial sensation, and lower than normal blood pressure. In addition to the patient's reported symptoms, your physical examination reveals the following: Left-sided limb ataxia · Left-sided deficits in proprioception, fine touch to the upper limb · Right-sided deficits in pain & temperature sensation to the limbs · Left-sided deficits in pain & temperature sensation on the face · Left-sided hemiparalysis of the palate and oropharynx, discovered alongside dysphagia and absent gag reflex · Bradycardia\nWhat area is lesioned? Cerebellum, Midbrain, Pons, or Medulla?",
    options: ["Cerebellum", "Midbrain", "Pons", "Medulla"],
    a: 3, why: "The handout's answer: medulla. Hoarseness, dysphagia, palate weakness and an absent gag are CN IX/X signs from the nucleus ambiguus, which sits in the medulla. There's no hemiparesis and no tongue deviation, so the lesion is lateral, not medial: a lateral medullary (Wallenberg) syndrome . Crossed sensory loss (left face, right body) puts it in the brainstem; a cerebellar lesion alone carries no sensory tracts or cranial nerve nuclei. Level from the cranial nerves: III-IV midbrain, V-VIII pons, IX-XII medulla." });

  Q2.sba({ id: "n13-brainstem-06", lec: L, ref: "#bg-parts", src: ["new-neuro-Q203"],
    q: "A 55-year-old with altered limb functioning, hoarseness, reduced facial sensation and low BP. Exam: left limb ataxia; left upper limb proprioception and fine touch loss; right limb pain & temperature loss; left facial pain & temperature loss; left palate and oropharynx paralysis with dysphagia and absent gag; bradycardia.\nWhat side is lesioned? Right or Left?",
    options: ["Right", "Left"],
    a: 1, why: "The handout's answer: left. Cranial nerve signs (face, palate) and cerebellar signs appear on the same side as a brainstem lesion. The right-sided body pain and temperature loss fits a left lesion, because the spinothalamic tract has already crossed in the spinal cord." });

  // flag: The handout puts the bradycardia down to nucleus ambiguus / CN X damage. ⚠ That runs the wrong way: the nucleus ambiguus carries most of the parasympathetic fibres to the heart, so losing it removes vagal tone and would push the heart rate up. Loss of sympathetic drive from the rostral ventrolateral medulla, with a disrupted baroreflex from the nucleus tractus solitarius, explains the bradycardia and low BP better.; FLAG: Same-side loss of fine touch and proprioception only fits if the lesion reaches far enough back to catch the nucleus cuneatus, before those fibres cross. Classic lateral medullary syndrome spares the dorsal columns.; FLAG: The source asks this as an open question, which the bank could not score, so it is now multiple choice. The options were written for the bank.
  Q2.sba({ id: "n13-brainstem-07", lec: L, ref: "#bg-parts", src: ["new-neuro-Q204"],
    q: "A 55-year-old with altered limb functioning, hoarseness, reduced facial sensation and low BP. Exam: left limb ataxia; left upper limb proprioception and fine touch loss; right limb pain & temperature loss; left facial pain & temperature loss; left palate and oropharynx paralysis with dysphagia and absent gag; bradycardia. The lesion is in the left lateral medulla.\nWhat structures within the brainstem have been affected to cause each symptom?",
    options: ["Ataxia - inferior cerebellar peduncle · right body pain/temperature - lateral spinothalamic tract · left face pain/temperature - spinal trigeminal nucleus and tract · left arm fine touch/proprioception - nucleus cuneatus · palate, hoarseness, dysphagia, gag - nucleus ambiguus", "Ataxia - middle cerebellar peduncle · right body pain/temperature - medial lemniscus · left face pain/temperature - spinal trigeminal nucleus and tract · left arm fine touch/proprioception - nucleus gracilis · palate, hoarseness, dysphagia, gag - nucleus ambiguus", "Ataxia - inferior cerebellar peduncle · right body pain/temperature - lateral spinothalamic tract · left face pain/temperature - main sensory nucleus of V · left arm fine touch/proprioception - medial lemniscus · palate, hoarseness, dysphagia, gag - hypoglossal nucleus", "Ataxia - inferior cerebellar peduncle · right body pain/temperature - lateral spinothalamic tract · left face pain/temperature - spinal trigeminal nucleus and tract · left arm fine touch/proprioception - medial lemniscus · palate, hoarseness, dysphagia, gag - dorsal motor nucleus of the vagus"],
    a: 0, why: "Every finding maps to a structure in the left lateral medulla: Finding Side Structure Why that side Limb ataxia Left Inferior cerebellar peduncle (dorsal spinocerebellar tract) Spinocerebellar input stays on the same side Body pain and temperature loss Right Lateral spinothalamic tract Already crossed in the spinal cord Face pain and temperature loss Left Spinal trigeminal nucleus and tract Not yet crossed Upper limb fine touch and proprioception loss Left nucleus cuneatus These fibres cross later, as the medial lemniscus Hoarseness, dysphagia , palate weakness, absent gag Left Nucleus ambiguus (CN IX/X) A cranial nerve nucleus on the same side Bradycardia , low BP - See the warning below Autonomic centres in the lateral medulla Why the others are wrong: “Ataxia - middle cerebellar peduncle · right body pai…”: The middle peduncle is pontine. The medial lemniscus carries crossed fine touch and proprioception, not pain and temperature. The arm's dorsal column nucleus is the cuneatus, not the gracilis (legs). “Ataxia - inferior cerebellar peduncle · right body p…”: Facial pain and temperature run in the spinal trigeminal nucleus; the main sensory nucleus (pons) carries touch. A left medial lemniscus lesion would give right body proprioception loss. The hypoglossal nucleus moves the tongue, not the palate. “Ataxia - inferior cerebellar peduncle · right body p…”: The medial lemniscus is the wrong side, as in “Ataxia - inferior cerebellar peduncle · right body p…”. The dorsal motor nucleus of the vagus is parasympathetic to the gut; palate, pharynx and larynx muscles come from the nucleus ambiguus." });

  Q2.sba({ id: "n13-brainstem-08", lec: L, ref: "#bg-parts", src: ["new-neuro-Q205"],
    q: "A 55-year-old with a left lateral medullary syndrome: left limb ataxia, left facial and right body pain/temperature loss, left palate paralysis with hoarseness, dysphagia and absent gag, left upper limb proprioception loss, low BP and bradycardia.\nWhat is likely to have caused this lesion?",
    options: ["An occlusion of the anterior spinal artery supplying the left side of the medulla", "A left PICA-territory lesion: a PICA aneurysm (the handout's answer), or vertebral occlusion or dissection", "An occlusion of the left superior cerebellar artery supplying the upper cerebellum", "An occlusion of the left anterior inferior cerebellar artery (AICA) supplying the lateral pons"],
    a: 1, why: "The handout's answer: a PICA aneurysm, a lesion of the left posterior inferior cerebellar artery territory. The handoff note adds that PICA or vertebral artery occlusion, or a vertebral artery dissection , is the more common real-world cause. The notes' PICA-stroke picture matches this case: dysphagia or hoarseness, ↓ pain and temperature on the ipsilateral face and contralateral body, ipsilateral Horner, vertigo, nystagmus and ataxia. “An occlusion of the anterior spinal artery supplying…”: The anterior spinal artery supplies the medial medulla ( medial medullary syndrome ). “An occlusion of the left superior cerebellar artery…”: The superior cerebellar artery supplies the upper cerebellum and dorsolateral pons/midbrain, with no CN IX/X signs. “An occlusion of the left anterior inferior cerebella…”: An AICA stroke is lateral pontine: ipsilateral facial paralysis and hearing or vestibular signs, not palate paralysis." });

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
    a: 0, why: "Spinothalamic fibres cross the midline at the level they enter the spinal cord, via the anterior commissure, before ascending contralaterally — so transecting the anterior commissure hits that pathway and nothing else. Note the word specifically in the stem — every other option works, just not selectively: VPL (“Stimulation of the ventral posterior lateral nucleus…”: also carries dorsal column information NSAIDs (“Administration of NSAID medication, such as advil”: act peripherally, blocking prostaglandin production Motor cortex stimulation (“Stimulation of the motor cortex”: has an unclear mechanism and is not specific TCAs (“Administration of a tricyclic antidepressant such as…”: block reuptake of norepinephrine and serotonin in the dorsal horn — key components of the descending inhibitory pathway (see Q51) — but act in many places throughout the body" });

  // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.sba({ id: "n13-sensation-04", lec: L, ref: "#touch", src: ["workbook-neuro-Q51"],
    q: "Which choice correctly completes the blanks, in order?\nThe ______ horn of the spinal cord serves as an interface in pain processing. ______ and ______ are key neurotransmitters in descending inhibitory pain pathways. ______ availability may promote pain inhibition centrally.",
    options: ["dorsal; serotonin and NE; increased", "ventral; serotonin and NE; increased", "dorsal; dopamine and GABA; increased", "dorsal; serotonin and NE; decreased", "ventral; dopamine and GABA; decreased"],
    a: 0, why: "Dorsal; serotonin , NE ; increased. The dorsal horn is the interface for pain processing; serotonin and norepinephrine are the key descending-inhibitory neurotransmitters; and increased availability promotes central pain inhibition. This is exactly why TCAs work for neuropathic pain — see Q40E, where amitriptyline blocks reuptake of both." });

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
    q: "44 yo male mechanic working under hoist at an exhaust shop. Wakes with neck pain and sore right bicep muscle. At work notices he cannot pickup his toolbox with his right arm properly and thumb feels 'wooden'. Otherwise well.\nExam: CN unremarkable. Motor: bulk and tone normal, 4/5 right biceps, 4- right brachioradialis, 4+ wrist extension, weaker right biceps and brachioradialis reflex compared to left. Sensory: decreased light touch and pinprick along outer arm and radial aspect of forearm.\nWhat root?",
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
    a: 3, why: "Three separate determinations: 1. Level. The cord is affected at and below C7, which exits between the C6 and C7 vertebrae. Remember there are 8 cervical nerve roots but 7 cervical vertebrae, so the first 7 roots exit above their corresponding vertebra while C8 exits below C7. C6 is the last intact root — hence normal thumb sensation and normal biceps and brachioradialis strength. 2. Complete, not anterior. Because all sensory modalities are affected, this is a complete cord lesion. Anterior cord lesions spare the dorsal columns, leaving touch, vibration and proprioception intact (see Q44, Q65). 3. Why not the others. “Bilateral VPL and internal capsule lesions” — a bilateral VPL + internal capsule lesion could cause bilateral sensory and motor deficits, but a single cord lesion is far more likely than multiple brain lesions. “C7-8 Nerve root injury” — a C7-8 root injury would not explain the lower limb findings. “Bilateral lumbar plexus involvement” — lumbar plexus involvement would not explain the upper limb findings. And note the flaccid paralysis: upper motor neuron damage causes initial flaccid paralysis before hypertonicity and spasticity develop — so flaccidity here does not argue for a lower motor neuron lesion (compare Q35)." });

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
    a: 0, why: "Bilateral loss of pain, temperature and motor function with sparing of the dorsal column is an anterior cord syndrome, which can be caused by disruption of the anterior spinal artery supplying that territory. This is the exact mirror of Q43: B12 deficiency and syphilis more commonly cause a posterior cord syndrome — so “An infectious process, such as Syphilis”, “Atherosclerosis of her posterior spinal artery” and “Vitamin B12 deficiency” all point the wrong way, and “Trauma-induced complete spinal cord transection” would affect all modalities (Q41)." });

  // note: LETTER REF
  Q2.sba({ id: "n13-spinal-cord-09", lec: L, ref: "#anatomy", src: ["workbook-neuro-Q45"],
    q: "Which of the following is MOST consistent with a central cord syndrome?",
    options: ["More weakness in the lower extremities compared to the upper ones", "Loss of light touch, vibration and proprioception above the level of the injury", "Contralateral weakness and ipsilateral loss of pain and temperature", "Lower motor neuron pattern of weakness below the level of the lesion", "Bilateral loss of pain and temperature at the affected level"],
    a: 4, why: "The bilateral loss of pain and temperature at the affected level is due to disruption of the pain and temperature fibres crossing the midline via the anterior commissure — the fibres that Q40 asks about surgically. The full picture of central cord syndrome , which corrects each distractor: Upper motor neuron pattern of weakness below the lesion, from corticospinal tract disruption — so “Lower motor neuron pattern of weakness below the lev…” has the neuron type wrong The patient may also get lower motor neuron weakness at the level, if the anterior horn cell is affected The upper extremities are usually more affected than the lower — so “More weakness in the lower extremities compared to t…” is backwards. The reason: corticospinal neurons innervating cervical regions run more medially than those going to lumbar regions, so a central lesion hits the cervical fibres first Sensory loss below the lesion varies with the degree of dorsal column and spinothalamic involvement — so “Loss of light touch, vibration and proprioception ab…” has the direction wrong “Contralateral weakness and ipsilateral loss of pain…” is Brown-Sequard syndrome (Q42)" });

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
    a: 2, why: "Anterior cord syndrome usually arises from a clot in the anterior spinal artery — the only blood supply to the anterior cord. The posterior cord is still supplied by the 2 posterior spinal arteries, so the DCML running up the posterior cord is spared — which is why touch and vibration are normal. The anatomy predicts the deficits exactly: the anterior cord contains the ventral horns (motor) and, more laterally, the lateral spinothalamic tract (pain and temperature). Compare Q44, the same syndrome asked from the etiology side." });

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

  Q2.sba({ id: "n13-cortical-syndromes-03", lec: L, ref: "#why", src: ["module-neuro-Q43"],
    q: "Case 1. A 49 yo laboratory technician developed the sudden onset of difficulty speaking while at work. She is taken to the ER by her colleagues. In the ER, she clearly has difficulty communicating. She is unable to name, is able to follow all commands, has no verbal output, and cannot repeat.\nWhat type of aphasia is she experiencing?",
    options: ["Expressive aphasia", "Receptive aphasia", "Global aphasia"],
    a: 0, why: "Her preserved comprehension with reduced fluency is classic for expressive aphasia (Broca's)." });

  Q2.case({ id: "n13-cortical-syndromes-04", lec: L, ref: "#why", src: ["module-neuro-Q44", "module-neuro-Q45"],
    stem: "Case 1. A 49 yo laboratory technician developed the sudden onset of difficulty speaking while at work. She is taken to the ER by her colleagues. In the ER, she clearly has difficulty communicating. She is unable to name, is able to follow all commands, has no verbal output, and cannot repeat.",
    parts: [
      { type: "sata", ref: "#why",
        q: "What part of her brain is not working? (select all correct answers)",
        options: ["Posterior temporal", "Inferior frontal", "Inferior parietal", "Dominant hemisphere", "Non dominant hemisphere"],
        a: [1, 3], why: "As her aphasia is classic for expressive aphasia (Broca's), the best localization is the inferior frontal lobe of the dominant hemiphere. This is usually the left hemisphere for most people. However, there is a fraction of left handers that have their language located in the right hemisphere." },
      // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
      { type: "sba", ref: "#why",
        q: "Why is it important to report handedness in a patient with a neurological problem?",
        options: ["To determine the dominant hemisphere, where language is usually located", "To predict which side a motor deficit will appear on", "To work out which hemisphere processes vision", "Handedness changes how reflexes are graded", "Left-handed patients are at higher risk of stroke"],
        a: 0, why: "To determine the dominant hemisphere. The dominant hemisphere is where language is located." },
    ],
  });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.; FLAG: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.sata({ id: "n13-cortical-syndromes-05", lec: L, ref: "#why", src: ["module-neuro-Q46"],
    q: "Case 2. A medical student's 64 year old uncle has been struggling with his speech for the last 3 months. Her aunt asks the medical student to try an assess her uncle's speech over Facetime so that she knows what to tell their GP on their virtual phone appointment next week.\nWhich language components should be tested? Select all that apply.",
    options: ["Naming", "Comprehension", "Fluency", "Repetition", "Graphesthesia", "Saccadic eye movements"],
    a: [0, 1, 2, 3], why: "The bedside language exam has four components: fluency, comprehension, repetition and naming; together they classify the aphasias. Graphesthesia tests parietal cortical sensation and saccades test eye movements — neither is a language component." });

  Q2.case({ id: "n13-cortical-syndromes-06", lec: L, ref: "#why", src: ["module-neuro-Q47", "module-neuro-Q48"],
    stem: "Case 2. A medical student's 64 year old uncle has been struggling with his speech for the last 3 months. Her aunt asks the medical student to try an assess her uncle's speech over Facetime so that she knows what to tell their GP on their virtual phone appointment next week.",
    parts: [
      { type: "sba", ref: "#why",
        q: "Her uncle is able to name watch, shirt and pen but has difficult coming up with \"stethoscope\" and the \"face\" of the watch. His speech is fluent, but she notices that it is full of conjunctions and pronouns, but very few nouns. What type of aphasia does this match best with?",
        options: ["Global", "Expressive", "Receptive"],
        a: 2, why: "The patient has impaired comprehension (only able to do 2 step commands and not three), which means that this fits best with receptive aphasia. The fact that he has fluent speech also would be consistent with this fact." },
      { type: "sba", ref: "#why",
        q: "His family physician refers him to a neurologist. The neurologist confirms the aphasia, but does not find any other abnormalities on his examination. A CT scan is ordered by the family physician. No abnormalities were found, including no evidence for stroke, tumour, or other pathology. What is the most likely cause for his presentation?",
        options: ["He is likely just depressed.", "A stroke must have been missed by the CT, so an MRI should be ordered.", "This must be a neurodegenerative disease"],
        a: 2, why: "A patient who has progressive language impairment without imaging abnormalities, likely has Primary Progressive Aphasia, which is a neurodegenerative syndrome. Please note, that you are not responsible for knowing the diagnosis \"Primary Progressive Aphasia\". This question serves to point out to you that not all neurological dysfunction can be identified on imaging. In this case, the neurological examination and history serve to establish the diagnosis." },
    ],
  });

  // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.sba({ id: "n13-cortical-syndromes-07", lec: L, ref: "#why", src: ["module-neuro-Q49"],
    q: "Case 3. A 53 year old right hand dominant woman has a massive right hemisphere intracranial hemorrhage secondary to an arterial venous malformation. She is admitted to the neurology stroke ward. The day after the hemorrhage, the neurology team does their morning assessment. They note that she has a gaze preference to the right and she cannot move her left arm or leg.\nThe residents asks the patient why she is the hospital. She responds by saying that she is \"in the hospital for testing\". They then ask if she has anything wrong with her at this time. She says that she's only a bit tired. They push further and ask if there is anything wrong with her left side. She says \"no\". What phenomenon is this?",
    options: ["Asomatognosia", "Anosognosia", "Apraxia", "Prosopagnosia", "Receptive aphasia"],
    a: 1, why: "Anosognosia. The unawareness of a significant neurological deficit is called anosognosia. This is one of the neglect syndromes." });

  Q2.case({ id: "n13-cortical-syndromes-08", lec: L, ref: "#why", src: ["module-neuro-Q50", "module-neuro-Q51", "module-neuro-Q52"],
    stem: "Case 3. A 53 year old right hand dominant woman has a massive right hemisphere intracranial hemorrhage secondary to an arterial venous malformation. She is admitted to the neurology stroke ward. The day after the hemorrhage, the neurology team does their morning assessment. They note that she has a gaze preference to the right and she cannot move her left arm or leg.",
    parts: [
      // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
      { type: "sba", ref: "#why",
        q: "One resident next lifts her plegic left arm and presents her left hand to her in her right visual field. He asks her, \"Who's hand is this?\" She responds - \"yours\". What is this neurological phenomenon?",
        options: ["Anosognosia", "Prosopagnosia", "Asomatognosia", "Ideomotor apraxia", "Visual agnosia"],
        a: 2, why: "Asomatognosia. The inability to recognize one's own body parts is called asomatognosia. (A = \"no\", somat = \"body\", gnosia = \"knowledge\"). This is another neglect syndrome." },
      // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
      { type: "sba", ref: "#why",
        q: "Over the next couple of weeks, this patient begins to significantly improve with respect to her left sided weakness. The occupational therapist works with her daily. One morning, they attempt to get her to put on a shirt. She puts her right arm through the appropriate sleeve, but cannot figure out how to get the rest of the shirt on. This is an example of:",
        options: ["Asomatognosia", "Dressing apraxia", "Anosognosia", "Receptive aphasia", "Residual weakness of the left arm"],
        a: 1, why: "Dressing apraxia. The inability to perform a motor task despite having the strength to do so is called apraxia." },
      { type: "sba", ref: "#why",
        q: "The occupational therapist next test her vision. She is able to count fingers when presented separately in both the right and left visual fields. However, when the therapist holds up fingers to count simultaneously in the right and left fields, she is only able to count fingers in the right visual field. What is this called?",
        options: ["Left homonymous hemianopia", "Left visual neglect", "Left visual extinction"],
        a: 2, why: "Extinction is when a patient cannot appreciate stimuli simultaneously presented, but they can appreciate stimuli presented separately. This example demonstrates visual extinction. Extinguishing simultaneous touch would be be an example of sensory/tactile extinction." },
    ],
  });

  // flag: Built from the Schulich Reviews high-yield slide on non-dominant MCA stroke; checked against the upper-year note for Week 13 08 - Cortical Syndromes and Week 14 03 - Approach to Stroke.
  Q2.sba({ id: "n13-cortical-syndromes-09", lec: L, ref: "#why", src: ["reviews-neuro-Q19"],
    q: "A 70-year-old right-handed woman has sudden left face and arm weakness, worse than the leg. She ignores the left side of the room and insists nothing is wrong with her. Which artery is most likely occluded?",
    options: ["Left MCA", "Right ACA", "Right MCA", "Right PCA", "Basilar artery"],
    a: 2, why: "Neglect and anosognosia are non-dominant (right) hemisphere cortical signs, and face + arm > leg is the MCA pattern. A left MCA stroke would give aphasia with right-sided weakness. The ACA favours the leg, and the PCA gives a homonymous hemianopia." });

  Q2.sba({ id: "n13-cortical-syndromes-10", lec: L, ref: "#why", src: ["workbook-neuro-Q34"],
    q: "Which term describes someone who is unable to use a hair brush, despite having the strength to use it?",
    options: ["Ataxia", "Apraxia", "Aphasia", "Agnosia", "None of the above."],
    a: 1, why: "Apraxia is a cortical syndrome: inability to carry out a motor task despite having the power to complete it. The phrase \"despite having the strength\" in the stem is the definitional cue. Ataxia — lack of coordination in movement Aphasia — a language deficit (comprehension, production, or both) Agnosia — inability to recognize objects, persons and sounds despite otherwise normal sensation" });

  Q2.sba({ id: "n13-cortical-syndromes-11", lec: L, ref: "#why", src: ["workbook-neuro-Q36"],
    q: "A 60-year-old male with a large left-sided ischemic stroke sustains significant right-sided paresis of his arm. When asked what has happened to his right arm, he states nothing it's fine. What is this called?",
    options: ["Asomatognosia", "Apraxia", "Agnosognosia", "Selective Amnesia"],
    a: 2, why: "Anosognosia is unawareness of a significant neurological deficit — one of the neglect syndromes. Contrast Q37, which is the other one." });

  Q2.sba({ id: "n13-cortical-syndromes-12", lec: L, ref: "#why", src: ["workbook-neuro-Q37"],
    q: "A 60-year-old male with a large left-sided ischemic stroke sustains significant right-sided paresis of his arm. When asked what has happened to his right arm, he states nothing it's fine.\nThe same patient from question 36 is shown his right arm and asked whose arm is this. He states it must be the arm of the medical student. What is this phenomenon called?",
    options: ["Asomatognosia", "Apraxia", "Agnosognosia", "Selective Amnesia"],
    a: 0, why: "Asomatognosia is the inability to recognize one's own body parts — the second neglect syndrome. The pair is the point: Q36 denies the deficit ; Q37 denies the limb ." });

  Q2.sba({ id: "n13-cortical-syndromes-13", lec: L, ref: "#why", src: ["workbook-neuro-Q5"],
    q: "Susan speaks fluently and with normal intonation and grammar, but has difficulty communicating. She uses the wrong or nonsensical words, omits words, and makes up words, making it impossible to get a point across. What is Susan's diagnosis?",
    options: ["Broca's Aphasia", "Wernicke's Aphasia", "Dysarthria", "Aphonia", "Auditory Agnosia"],
    a: 1, why: "Aphasias are due to damage to language areas or their connections, in the dominant hemisphere. Wernicke's aphasia — a fluent aphasia; Wernicke's area handles comprehension of language and helps you come up with what you want to say , so a lesion gives fluent, nonsensical speech and writing. Broca's aphasia — speech and writing are laboured and broken, because Broca's area produces the motor commands for the words (spoken, written or signed). Dysarthria — a motor speech disorder giving poor articulation. Not a language problem. Aphonia — inability to produce sounds. Auditory agnosia — the auditory association cortex is damaged, so you cannot understand what you hear; you could still read and write." });

  Q2.sba({ id: "n13-cortical-syndromes-14", lec: L, ref: "#why", src: ["workbook-neuro-Q8"],
    q: "Which of the following options would be on your differential diagnosis for a patient presenting with aphasia?",
    options: ["Ischemic Stroke", "Intracranial Hemorrhage", "Hypoglycemia in the setting of a structural lesion", "Hypocalcemia", "“Ischemic Stroke”, “Intracranial Hemorrhage” and “Hypoglycemia in the setting of a structural lesion”", "All of the above"],
    a: 5, why: "All of the above. All options may cause aphasia . The teaching point is that hypocalcemia belongs on the list too, which is what separates “All of the above” from the stroke-hemorrhage-hypoglycemia option — metabolic derangements can unmask focal deficits, so the differential is not purely structural." });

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
    q: "The patient's pupils are then compared in bright light and in the dark: What is the pupillary abnormality?",
    options: ["Left Horner syndrome", "Right third nerve palsy, pupil involved", "Left third nerve palsy, pupil involved", "Right Horner syndrome"],
    a: 0, why: "The lecture names it in the lecture: \"Left Horner's (R/O ICA dissection)\". The first job is the lecture's own question: is the right pupil big, or is the left pupil small? In other words, is this a right parasympathetic paresis or a left sympathetic paresis? Compare the pupils in light and dark. The difference is small in bright light and much larger in the dark, where the right pupil dilates normally and the left does not. A pupil that cannot dilate has lost its sympathetic supply, so the abnormal pupil is the small left one: a left Horner syndrome. A parasympathetic problem (“Right third nerve palsy, pupil involved”, “Left third nerve palsy, pupil involved”: , such as a compressive third nerve palsy, leaves the big pupil unable to constrict, so the difference would be worse in bright light, and the eye would be down and out with ptosis. A right Horner syndrome (“Right Horner syndrome”: would make the right pupil the small one; here the right pupil is the larger. Next step from the lecture: rule out an internal carotid artery dissection, since the third sympathetic neuron runs along the internal carotid." });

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
    q: "Case 1 (original case). A fifty year old man has a 2 week history of difficulty climbing stairs and getting dressed. Exam shows moderate weakness of neck flexion, neck extension, and bilateral deltoids, triceps, hip flexion, and hip abduction. Reflexes normal. Tone normal. Sensation normal.\nWhere does it most likely localize to?",
    options: ["Spinal cord", "Multilevel radiculopathies", "Peripheral Nerve", "Neuromuscular Junction", "Muscle"],
    a: 4, why: "When you have these types of cases in front of you, its helpful to have an approach. I would suggest starting with UMN vs LMN. Once you have decided on that basic localization, try to assess the specific pattern that is present. Is it motor only? Is there sensory involvement? Is it unilateral/bilateral/generalized? Is it distal or proximal? In the above case, there are no UMN features present (hyperreflexia, up going plantar reflexes, increased tone). Therefore, we can assume that it has a LMN localization and would exclude spinal cord from the MCQ options. There are no sensory symptoms or signs present, so therefore we can restrict to localizations that are motor only (Anterior horn cell, neuromuscular junction, or muscle). The lack of sensory symptoms or signs excludes radiculopathies and peripheral nerve. Of the remaining localizations possible, this patient has a pattern of weakness that is symmetrical and proximal but spares the cranial region. AHC usually produces an asymmetrical or segmental pattern when presented subacutely (ie ALS or poliomyelitis like syndromes). Neuromuscular junction disorders present frequently with extraocular muscle involvement first, followed by speech and swallowing, then extremity involvement. Myopathies present with symmetrical proximal muscle weakness (neck flexion and extension, shoulder girdle and hip girdle). This patient's pattern fits best with a myopathy." });

  Q2.sba({ id: "n13-weakness-03", lec: L, ref: "#levels", src: ["module-neuro-Q56"],
    q: "Case 2. A 80 year old man has a 2 month history of difficulty walking. He also complains his feet are numb. Exam: DF 4, PF 4+ bilaterally and remainder of power is full (including KF, Hip abd, HE). Ankle reflexes absent. Remainder of reflexes normal. Pin prick reduced to level of knee over medial/lateral and posterior leg. Vibration absent to mid foot. Muscle abbreviations: DF = dorsiflexion, PF=plantar flexion, KF= knee flexion, HAb = hip abduction, HE = hip extension.\nWhere does it most likely localize to?",
    options: ["Spinal cord", "Multiple root", "Peripheral Nerve", "Neuromuscular Junction", "Muscle"],
    a: 2, why: "In the above case, there are no UMN features present (hyperreflexia, up going plantar reflexes, increased tone). Therefore, we can assume that it has a LMN localization and would exclude spinal cord from the MCQ options. There are sensory symptoms or signs present, so therefore we can restrict to localizations that are associated with sensory involvement (Multiple root or peripheral nerve). Of the remaining localizations possible, this patient has a pattern of weakness that is symmetrical and distal. The sensory loss seems to best fit with a stocking distribution. Distal weakness and stocking distribution sensory findings fits best with a length dependent peripheral neuropathy. In length dependent peripheral neuropathies, the longest nerves in the body are affected first. The longest nerves are those that go to the feet. patients will start experiencing distal numbness affecting their toes at the onset of their symptoms. As the neuropathy worsens, the numbness will rise to affect their full foot. If the neuropathy worsens further, the numbness may climb up to the knee. Once sensory symptoms have ascended to the knee, the patient might experience numbness to the tips of their fingers. (the nerves from the lumbar spine to the knees are approximately as long as the nerves from the neck to the fingers)." });

  Q2.sba({ id: "n13-weakness-04", lec: L, ref: "#levels", src: ["module-neuro-Q57"],
    q: "Case 3. 28 year old woman complains of leg weakness and balance impairment Mild (4+) weakness of both HF, KF, and DF. With normal power elsewhere. Arm reflexes are 2s, knees and ankles are 3s. Plantar responses extensor bilaterally. Vibration impaired at both great toes. Pin prick reduced globally over both legs and up to the inferior scapula bilaterally\nWhere does it most likely localize to?",
    options: ["Spinal cord", "Multiple root", "Peripheral Nerve", "Neuromuscular Junction", "Muscle"],
    a: 0, why: "In the above case, there are UMN features present (hyperreflexia, up going plantar reflexes). The only UMN localization on this list is spinal cord." });

  Q2.case({ id: "n13-weakness-05", lec: L, ref: "#levels", src: ["module-neuro-Q58", "module-neuro-Q59"],
    stem: "Case 3. 28 year old woman complains of leg weakness and balance impairment Mild (4+) weakness of both HF, KF, and DF. With normal power elsewhere. Arm reflexes are 2s, knees and ankles are 3s. Plantar responses extensor bilaterally. Vibration impaired at both great toes. Pin prick reduced globally over both legs and up to the inferior scapula bilaterally",
    parts: [
      { type: "sba", ref: "#levels",
        q: "What level of spinal cord is likely to be affected?",
        options: ["Cervical cord", "Thoracic cord", "Lumbar cord"],
        a: 1, why: "When a spinal cord lesion is being considered, it is important to consider two factors when determining the level of the spinal cord lesion: What is the highest level of UMN features? Is there a sensory level? In this case, the hyperreflexia is only in the legs and the arms are not affected. She has a sensory level of her inferior scapula posteriorly. The inferior scapular border corresponds approximately to T5. A thoracic sensory level is assessed by evaluating pin prick on the posterior torso moving up sequentially with pin touches from the lumbar region up through the thoracic region, asking the patient when they feel a change. Both sides of the torso should be assessed. Temperature could also be assessed by running the circular end of a tuning fork up the back and asking if the temperature changes." },
      { type: "sba", ref: "#levels",
        q: "What imaging should be ordered?",
        options: ["CT of her thoracic spine", "MRI of her thoracic spine"],
        a: 1, why: "MRI is the best way to image the thoracic cord. It would be important to indicate on the requisition for the MR that we suspect a sensory level of T5 so that the radiologist can ensure that both sagittal as well as axial slices are taken through the region of interest so that we can be confident that the region is imaged appropriately. If no level is specified, it is possible that the lesions may be missed with inaccurate slices." },
    ],
  });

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
  Q2.sba({ id: "n13-localization-02", lec: L, ref: "#approach", src: ["module-neuro-Q60"],
    q: "Case 1. 65 year old man brought to ER on \"stroke protocol\". Sudden onset of right sided weakness and difficulty communicating 45 minutes ago while eating lunch at a restaurant. Brought in by EMS. PHx (past medical history) = unknown. Exam demonstrates: No verbal output, but can follow commands Right facial droop Full visual fields Severe right arm weakness (not antigravity) Slight right leg weakness (antigravity, but drift) Sensory testing - no neglect\nDescribe the problem (remember to take into account the timing of onset and the main deficits):",
    options: ["Acute onset of a language deficit with right face and arm more than leg weakness", "Progressive language deficit with right leg more than arm weakness", "Acute onset of a language deficit with left-sided weakness and neglect", "Acute onset of dysarthria with right hemiparesis and a right homonymous hemianopia"],
    a: 0, why: "Acute onset (45 minutes ago) of a language deficit with right face and arm more than leg weakness. The timing says vascular: a deficit that is maximal at onset is a stroke until proven otherwise. He cannot speak but follows commands, so this is a language problem, not dysarthria; the next question asks which type of aphasia it is. Face and arm worse than leg, with full fields and no neglect, places it in the left hemisphere, in the territory of the superior division of the left MCA." });

  Q2.case({ id: "n13-localization-03", lec: L, ref: "#approach", src: ["module-neuro-Q61", "module-neuro-Q62", "module-neuro-Q63", "module-neuro-Q64"],
    stem: "Case 1. 65 year old man brought to ER on \"stroke protocol\". Sudden onset of right sided weakness and difficulty communicating 45 minutes ago while eating lunch at a restaurant. Brought in by EMS. PHx (past medical history) = unknown. Exam demonstrates: No verbal output, but can follow commands Right facial droop Full visual fields Severe right arm weakness (not antigravity) Slight right leg weakness (antigravity, but drift) Sensory testing - no neglect",
    parts: [
      { type: "sba", ref: "#approach",
        q: "What type of aphasia is present?",
        options: ["Expressive", "Receptive", "Global"],
        a: 0, why: "The patient is able to understand instructions, but is unable to communicate. This fits best with an expressive aphasia." },
      { type: "sba", ref: "#approach",
        q: "What is the localization of this case?",
        options: ["Left Thalamus", "Left Frontal Lobe", "Left Parietal Lobe", "Left Temporal Lobe", "Left Midbrain"],
        a: 1, why: "Since this is right sided weakness and aphasia, the lesion must be in the left frontal lobe. See below for further discussion." },
      { type: "sba", ref: "#approach",
        q: "Because we suspect a stroke, we should also consider what vascular territory supplies our localization. Which vascular territory fits best?",
        options: ["Left ACA territory", "Left MCA territory", "Left PCA territory", "Left basilar"],
        a: 1, why: "Nd “Tumour with associated hemorrhage”. The sudden onset of neurological events are usually due to stroke, either ischemic or hemorrhagic. A hemorrhage from an underlying tumour is a possibility. This is unlikely to be seizure, as Todd's paresis would normally follow an motor seizure (ie tonic or clonic movements) which were not observed. The sudden onset of neurological symptoms is unlikely to be due to metabolic deficits, which usually have more of a gradual onset of symptoms." },
    ],
  });

  // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.sba({ id: "n13-localization-04", lec: L, ref: "#approach", src: ["module-neuro-Q65"],
    q: "Case 2. 58 year old woman with a 1 year history of progressive balance difficulties and a 1 month history of her left leg intermittently giving way while walking. Some increased urinary frequency. PHx: nil significant Examination: CN Normal Power: UE normal LE: HF 4+/4, KE 5/5, KF 4+/4, DF 4/4-, PF 5/5 Reflexes: UE: 2’s and symmetric LE: Knees 3/3, Ankles 3/3 Plantar responses: ↑↑ Sensation:Vibration sensation absent at toes, present at ankles but reduced. Position sensation normal at toes. Pinprick mildly reduced diffusely over legs\nDescribe her problem....",
    options: ["Progressive balance impairment with left leg weakness and urinary symptoms", "Sudden onset of balance impairment with left leg weakness", "Static left leg weakness from a remote injury, with incidental urinary frequency", "Episodic balance impairment with weakness of both arms"],
    a: 0, why: "Progressive balance impairment with left leg weakness and urinary symptoms.. Need to have \"progressive\" or \"progression\" in your description. This distinguishes lesions that are static (ie congenital processes or a chronic stroke) from a lesion that can progress (ie tumour or other progressive lesion)." });

  Q2.case({ id: "n13-localization-05", lec: L, ref: "#approach", src: ["module-neuro-Q66", "module-neuro-Q67", "module-neuro-Q68"],
    stem: "Case 2. 58 year old woman with a 1 year history of progressive balance difficulties and a 1 month history of her left leg intermittently giving way while walking. Some increased urinary frequency. PHx: nil significant Examination: CN Normal Power: UE normal LE: HF 4+/4, KE 5/5, KF 4+/4, DF 4/4-, PF 5/5 Reflexes: UE: 2’s and symmetric LE: Knees 3/3, Ankles 3/3 Plantar responses: ↑↑ Sensation:Vibration sensation absent at toes, present at ankles but reduced. Position sensation normal at toes. Pinprick mildly reduced diffusely over legs",
    parts: [
      // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
      { type: "sba", ref: "#approach",
        q: "Where does this localize to?",
        options: ["Brain", "Brainstem", "Spinal cord", "Anterior horn cells", "Roots", "Plexus/plexi", "Nerve", "Neuromuscular Junction", "Muscle"],
        a: 2, why: "Bilateral leg weakness with increased knee and ankle reflexes, up-going plantar responses and impaired vibration sense in the feet — with normal arms and cranial nerves — is an upper motor neuron plus dorsal column pattern confined to the legs, which localizes to the spinal cord. Brain or brainstem lesions would involve the face, arms or cranial nerves, and nerve, root or muscle lesions would lower the reflexes, not raise them." },
      // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
      { type: "sba", ref: "#approach",
        q: "What additional part of the neurological examination should be performed to help narrow down the localization?",
        options: ["Fundoscopy", "A sensory level", "Visual field testing", "Speech and language testing", "Repeat power testing of the arms"],
        a: 1, why: "Sensory level. It would be helpful to narrow down the localization of \"spinal cord\" to a more specific level to help with ordering of imaging. If you can tell the radiologist that the lesion is expected at around T8, then the radiology team will make sure that the region has both sagittal and axial slices through it to more thoroughly evaluate the lesions." },
      { type: "sata", ref: "#approach",
        q: "A different patient complains of bilateral leg weakness. Without knowing her examination findings, what localizations should be considered?",
        options: ["Parasagittal in the brain", "Spinal cord", "Anterior horn cell", "Polyradiculopathy", "Bilateral Lumbosacral plexopathies", "Polyneuropathy", "Myopathy"],
        a: [0, 1, 2, 3, 4, 5, 6], why: "Nd “Myopathy”. These are all options. There are multiple localizations for bilateral leg weakness. How do you narrow down the possibilities? Look for examination features to determine if this is UMN vs LMN Look for associated sensory involvement (anterior horn cell and myopathy will not have sensory involvement). Examine the pattern carefully: is it pyramidal (UMN)? does it conform to one root ? is it predominately distal (polyneuropathy)? is it predominately proximal (muscle)" },
    ],
  });

  Q2.sata({ id: "n13-localization-06", lec: L, ref: "#approach", src: ["module-neuro-Q69"],
    q: "Case 3. A woman brings her mother to the emergency room because of difficulty speaking. Her mother had been speaking normally yesterday on the phone, but when she arrived to pick her up for her hair appointment, she noticed the difficulty speaking.\nWhat are the two main causes of difficulty speaking?",
    options: ["Dysarthria", "Dysphasia/aphasia", "Hypophonia", "Hypophasia"],
    a: [0, 1], why: "Dysarthria and aphasia are the two main neurological causes of difficulty speaking. Hypophonia means difficulty projecting voice, which is usually due to a respiratory cause. Hypophasia is not term that is used." });

  Q2.sata({ id: "n13-localization-07", lec: L, ref: "#approach", src: ["module-neuro-Q70", "module-neuro-Q71"],
    q: "Case 3. A woman brings her mother to the emergency room because of difficulty speaking. Her mother had been speaking normally yesterday on the phone, but when she arrived to pick her up for her hair appointment, she noticed the difficulty speaking.\nOther than slurred speech, the patient also had slight right finger to nose ataxia. The rest of her examination was unremarkable. Where does this localize (select all potential options)?",
    options: ["Left cerebellum", "Right cerebellum", "Left internal capsule", "Right internal capsule", "Left primary motor cortex", "Left pons"],
    a: [1, 2, 5], why: "Nd “Left pons”. Remember that a lesion anywhere along the cerebellar pathway can cause cerebellar dysfunction. That means that a lesion in the subcortical white matter (corona radiata or internal capsule), thalamus, midbrain, pons, or cerebellum can all cause potentially cause cerebellar signs/symptoms. The primary motor cortex is not a good option because significant weakness would have been expected as well, and this was not indicated in the stem." });

  // flag: the lecture ends the case sentence with a question mark ("...or fluency?"); copied as written.; FLAG: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.sba({ id: "n13-localization-08", lec: L, ref: "#approach", src: ["new-neuro-Q3"],
    q: "Case 3. A woman brings her mother to the emergency room because of difficulty speaking. She was just slurring her words occasionally, but had no difficulty with her comprehension, naming, repetition, or fluency?\nWhat is this called?",
    options: ["Expressive aphasia", "Receptive aphasia", "Dysarthria", "Hypophonia", "Conduction aphasia"],
    a: 2, why: "Dysarthria. The two main neurological causes of difficulty speaking are dysarthria and dysphasia/aphasia. Comprehension, naming, repetition and fluency are the main components of aphasia testing, and all four are normal here, so this is not an aphasia: slurred speech with intact language is dysarthria, an impairment of articulation rather than of language." });

  // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.sba({ id: "n13-localization-09", lec: L, ref: "#approach", src: ["new-neuro-Q4"],
    q: "Case 3. A woman brings her mother to the emergency room because of difficulty speaking. She was just slurring her words occasionally, but had no difficulty with her comprehension, naming, repetition, or fluency?\nWhere can a lesion causing dysarthria be?",
    options: ["Any lesion along the speech-production pathway: cortex, subcortical white matter, thalamus, brainstem, cerebellum, peripheral nerve, neuromuscular junction or muscle", "Only the dominant inferior frontal lobe (Broca's area)", "Only the cerebellum", "Only the hypoglossal nerve", "Only the dominant superior temporal lobe (Wernicke's area)"],
    a: 0, why: "Any lesion along the pathway for speech production. the lecture's answer: Central nervous system: cortical lesion (in the mouth area) · subcortical · thalamus · brainstem · cerebellum and its pathways Peripheral nervous system: neuropathy (e.g. recurrent laryngeal nerve) · neuromuscular junction (e.g. myasthenia gravis) · myopathy They are told apart by the concomitant symptoms: findings that can only localize to cranial nerves, upper vs lower motor neuron findings, weakness, ataxia and sensory symptoms." });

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

})();

/* 13.12 Autonomic Nervous System · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-autonomic";
  Q2.sba({ id: "n13-autonomic-01", lec: L, ref: "#review", src: ["hippo-neuro-Q31"],
    q: "A 7 year old boy is only able to produce tears from his left eye following a tooth abscess from a long-standing infection. The infection spreads along the nerves of the ANS. Which of the following nerve pathways is possibly affected to result in his symptoms?",
    options: ["CN III", "CN IV", "CN V1", "CN V2", "CN V3"],
    a: 3, why: "Post-synaptic parasympathetics for lacrimal gland innervation travels with V2." });

  // flag: Pupillary constrictor fibres pass through the ciliary ganglion (CN III, short ciliary nerves), and dilator fibres are sympathetic from the superior cervical ganglion; neither relays in the otic ganglion, which serves the parotid. The key (A and B) stands. See 12 - Autonomic Nervous System .
  Q2.sata({ id: "n13-autonomic-02", lec: L, ref: "#review", src: ["module-neuro-Q291"],
    q: "A 7 year old boy has a tooth abscess from a long-standing infection. The infection spreads following the nerves to the pterygopalatine ganglion. Which of the following functions may be impaired? (select all that apply)",
    options: ["Lacrimation", "Nasal Cavity Mucosal Secretions", "Pupillary Constriction", "Pupillary Dilation", "Salivation"],
    a: [0, 1], why: "The lacrimal and nasal cavity mucosa are innervated by post-synaptic secretomotor fibres from the pterygopalatine ganglion. Salivatory secretomotor fibres come from otic and submandibular ganglia. Pupillary constriction parasympathetic fibres and pupillary dilation sympathetic fibres pass through the otic ganglion." });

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
