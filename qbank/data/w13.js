/* Week 13 · Neurology (2026-11-26). Adapted from the class qbank (src = their id) unless null. */
(function () {
  const BS = "w13-brainstem", ST = "w13-spinal-tracts", SE = "w13-sensation",
        SC = "w13-spinal-cord", RF = "w13-reflexes", CB = "w13-cerebellum-basal-ganglia",
        CS = "w13-cortical-syndromes", NO = "w13-neuro-ophthalmology", WK = "w13-weakness",
        LO = "w13-localization", NR = "w13-neuroradiology", AU = "w13-autonomic",
        NE = "w13-neuroembryology";

  /* ---------------------------------------------------- 13.1 Brainstem, basal ganglia, diencephalon */
  qb(BS, "#bg-parts", ["workbook-neuro-Q73", "Workbook · Neurology"],
    "Which structures make up the striatum?",
    ["Caudate and putamen", "Putamen and globus pallidus", "Caudate and globus pallidus", "Substantia nigra and subthalamic nucleus", "Thalamus and hypothalamus"],
    0,
    "<b>Striatum = caudate + putamen.</b> Putamen + globus pallidus is the lentiform nucleus.");

  qb(BS, "#bg-disease", ["hippo-neuro-Q26", "HippoNotes"],
    "A 42-year-old whose father had the same illness develops jerky, dance-like movements he can't suppress. Which structures are degenerating?",
    ["Caudate and putamen", "Substantia nigra", "Cerebellar vermis", "Primary motor cortex", "Dorsal columns"],
    0,
    "<b>Huntington disease</b> destroys the striatum (caudate and putamen), the indirect pathway fails and unwanted movements (chorea) break through. Parkinson's is the substantia nigra.");

  qb(BS, "#bg-wiring", null,
    "Which basal ganglia nucleus is the only excitatory one?",
    ["Subthalamic nucleus", "Internal globus pallidus", "External globus pallidus", "Striatum", "Substantia nigra pars reticulata"],
    0,
    "Everything else in the loop is inhibitory. The <b>subthalamic nucleus</b> excites the internal globus pallidus, tightening the brake on the thalamus (indirect pathway).");

  qb(BS, "#diencephalon", null,
    "Which thalamic nucleus relays touch from the face to the cortex?",
    ["Ventral posteromedial (VPM)", "Ventral posterolateral (VPL)", "Lateral geniculate", "Medial geniculate", "Ventral lateral (VL)"],
    0,
    "<b>VPM = face</b>, VPL = body, LGN = vision, MGN = hearing, VA/VL = motor.");

  qb(BS, "#trigeminal", null,
    "A stroke in the left lateral medulla takes away pain and temperature from part of the face. Which side, and which nucleus?",
    ["Left face; spinal trigeminal nucleus", "Right face; spinal trigeminal nucleus", "Left face; principal sensory nucleus", "Right face; mesencephalic nucleus", "Both sides; motor nucleus of V"],
    0,
    "Facial pain and temperature fibres run down to the <b>spinal trigeminal nucleus</b> before crossing, so a lateral medullary lesion numbs the <b>same</b> side of the face.");

  qb(BS, "#trigeminal", null,
    "Which trigeminal nucleus is unusual because it holds first-order sensory cell bodies inside the brainstem?",
    ["Mesencephalic nucleus", "Principal sensory nucleus", "Spinal trigeminal nucleus", "Motor nucleus of V", "Trigeminal ganglion"],
    0,
    "First-order sensory cell bodies normally sit in a ganglion outside the CNS. The <b>mesencephalic nucleus</b> (proprioception from the jaw) is the exception.");

  qb(BS, "#cn-exits", null,
    "A tumour confined to the pons is most likely to affect which cranial nerves?",
    ["V, VI, VII and VIII", "III and IV", "IX, X, XI and XII", "I and II", "III, IV, VI and VII"],
    0,
    "<b>Rule of 4:</b> III–IV midbrain, V–VIII pons, IX–XII medulla.");

  qb(BS, "#cerebellum-function", null,
    "A 6-year-old with a midline cerebellar tumour sways when sitting and standing, but reaches for toys accurately. Which part is affected?",
    ["Vermis", "Left cerebellar hemisphere", "Right cerebellar hemisphere", "Dentate nucleus", "Middle cerebellar peduncle"],
    0,
    "The <b>vermis</b> (midline) controls the trunk and balance, so damage gives <b>truncal ataxia</b>. The hemispheres coordinate the limbs on the same side.");

  /* ---------------------------------------------------- 13.2 Spinal tracts */
  qb(ST, "#ascending", ["hippo-neuro-Q54", "HippoNotes"],
    "Which pathway carries pain and temperature, and where does it cross?",
    ["Spinothalamic; where the root enters the cord", "Dorsal columns; where the root enters the cord", "Spinothalamic; in the medulla", "Dorsal columns; in the medulla", "Spinocerebellar; in the midbrain"],
    0,
    "The <b>spinothalamic</b> first-order neuron synapses in the dorsal horn and the second-order axon crosses straight away in the <b>anterior white commissure</b>.");

  qb(ST, "#ascending", ["hippo-neuro-Q37", "HippoNotes"],
    "Where does the dorsal column–medial lemniscus pathway cross?",
    ["In the medulla", "Where it enters the cord", "In the pons", "In the thalamus", "It never crosses"],
    0,
    "It climbs on the <b>same side</b>, synapses in the gracile and cuneate nuclei of the medulla, then crosses as internal arcuate fibres and rises as the medial lemniscus.");

  qb(ST, "#ascending", null,
    "Vibration from the big toe travels up the cord in which tract?",
    ["Fasciculus gracilis", "Fasciculus cuneatus", "Lateral spinothalamic tract", "Spinocerebellar tract", "Lateral corticospinal tract"],
    0,
    "<b>Gracilis</b> (medial) carries the legs, below T6; <b>cuneatus</b> (lateral) carries the arms, above T6.");

  qb(ST, "#principles", null,
    "Where is the cell body of the first-order sensory neuron?",
    ["Dorsal root ganglion", "Dorsal horn", "Ventral horn", "Ventral posterolateral thalamus", "Postcentral gyrus"],
    0,
    "Sensation uses <b>3 neurons</b>: first in the dorsal root ganglion (pseudounipolar), second in the dorsal horn or a brainstem nucleus (its axon crosses), third in the thalamus.");

  qb(ST, "#spinocerebellar", null,
    "Which statement about the spinocerebellar tracts is true?",
    ["They end in the same-side cerebellum", "They carry conscious proprioception", "They have three neurons", "They cross once, in the medulla, like the dorsal columns", "They end in the postcentral gyrus"],
    0,
    "Spinocerebellar tracts carry <b>subconscious</b> proprioception over <b>2 neurons</b> and are ipsilateral: they never cross, or cross twice.");

  qb(ST, "#ascending", ["workbook-neuro-Q40", "Workbook · Neurology"],
    "A surgeon wants to cut pain fibres from both sides at one spinal level without affecting touch or movement. What could she cut?",
    ["The anterior white commissure", "The dorsal columns", "The lateral corticospinal tracts", "The thalamic VPL nucleus", "The pyramids"],
    0,
    "Spinothalamic fibres from both sides cross in the <b>anterior white commissure</b> at their level of entry, so cutting it targets that pathway alone.");

  qb(ST, "#descending", null,
    "Which statement about the corticobulbar tract is true?",
    ["It reaches cranial motor nuclei on both sides", "It ends on ventral horn cells in the cord", "It crosses at the pyramidal decussation", "It carries touch from the face", "It runs in the dorsal columns"],
    0,
    "<b>Corticobulbar</b> fibres go to the cranial nerve motor nuclei, mostly from <b>both</b> hemispheres. The corticospinal tract is the one that crosses at the pyramids.");

  qb(ST, "#descending", null,
    "A lesion damages the left lateral corticospinal tract at T8. Which leg is weak?",
    ["Left leg", "Right leg", "Both legs", "Neither leg", "Left arm and leg"],
    0,
    "The lateral corticospinal tract has already crossed at the medulla–cord junction, so in the cord it serves the <b>same-side</b> limbs below the lesion.");

  /* ---------------------------------------------------- 13.3 Sensation */
  qb(SE, "#central", ["workbook-neuro-Q39", "Workbook · Neurology"],
    "Why is touch acuity much worse on the back than on a fingertip?",
    ["Many afferents converge on each dorsal column neuron", "Receptors on the back fire faster", "The back has more receptors per area", "Back afferents are unmyelinated", "Signals from the back cross in the cord"],
    0,
    "On the back, many widely spaced afferents <b>converge</b> on one neuron, giving large receptive fields and low acuity. At the fingertip few afferents converge, like the fovea.");

  qb(SE, "#touch", null,
    "Which receptor best senses the vibration of a power saw?",
    ["Pacinian corpuscle", "Meissner corpuscle", "Merkel disc", "Ruffini ending", "Muscle spindle"],
    0,
    "<b>Pacinian</b>: deep, large field, rapidly adapting, so vibration. Meissner = flutter and texture; Merkel = edges (Braille); Ruffini = skin stretch.");

  qb(SE, "#touch", null,
    "Reading Braille depends mainly on which receptor?",
    ["Merkel disc", "Pacinian corpuscle", "Ruffini ending", "Golgi tendon organ", "Free nerve ending"],
    0,
    "<b>Merkel discs</b> are shallow with small fields and adapt slowly, so they pick up edges and fine detail.");

  qb(SE, "#pain-temp", null,
    "You stub your toe: a sharp, well-localized pain, then a dull ache. What carries the first, sharp pain?",
    ["Myelinated nociceptors", "Unmyelinated nociceptors", "Pacinian corpuscles", "Muscle spindles", "Warm receptors"],
    0,
    "Myelinated nociceptors are <b>fast</b>: sharp first pain that triggers withdrawal. Unmyelinated fibres give the slow, dull, lasting second pain.");

  qb(SE, "#pain-temp", null,
    "Why does touching a very hot pan feel painful rather than just warm?",
    ["Burning heat fires nociceptors", "Warm receptors fire faster", "Cold receptors switch off", "Pacinian corpuscles join in", "The dorsal columns take over the signal"],
    0,
    "Warm and cool receptors code temperature in the normal range; <b>burning or freezing</b> temperatures fire <b>nociceptors</b>.");

  qb(SE, "#hemisection", null,
    "A knife wound cuts the right half of the cord at T10. Below the lesion she loses:",
    ["Right touch and proprioception; left pain and temperature", "Left touch and proprioception; right pain and temperature", "Pain and temperature on both sides", "Touch and proprioception on both sides", "All sensation on the right only"],
    0,
    "Touch and proprioception climb on the <b>same side</b> (cross in the medulla); pain and temperature cross <b>where they enter</b>, so they are lost on the other side.");

  qb(SE, "#dermatomes", ["workbook-neuro-Q38", "Workbook · Neurology"],
    "You want to map exactly which dermatomes a damaged root supplies. Which test is most precise?",
    ["Pinprick", "Light touch with cotton", "Vibration", "Joint position", "Two-point discrimination"],
    0,
    "Neighbouring dermatomes <b>overlap more for touch</b> than for pain, so map them with <b>pain or temperature</b>.");

  qb(SE, "#s1", null,
    "Which strip of primary somatosensory cortex mainly handles proprioception?",
    ["Area 3a", "Area 3b", "Area 1", "Area 2", "Area 4"],
    0,
    "S1 has four strips, each with its own homunculus: <b>3a proprioception</b>, 3b touch, 1 texture, 2 size and shape. Area 4 is primary motor cortex.");

  /* ---------------------------------------------------- 13.4 Spinal cord */
  qb(SC, "#syndromes", ["workbook-neuro-Q43", "Workbook · Neurology"],
    "A patient with B12 deficiency has lost vibration and joint position in both legs. Strength and pinprick are normal. Which syndrome?",
    ["Posterior cord syndrome", "Anterior cord syndrome", "Central cord syndrome", "Brown-Séquard syndrome", "Cauda equina syndrome"],
    0,
    "Dorsal columns only = <b>posterior cord syndrome</b>, classically from <b>B12 deficiency or syphilis</b>.");

  qb(SC, "#syndromes", ["workbook-neuro-Q44", "Workbook · Neurology"],
    "A 72-year-old suddenly can't move her legs and has lost pain and temperature below the chest. Vibration and joint position are normal. Most likely cause?",
    ["Anterior spinal artery occlusion", "Vitamin B12 deficiency", "Syphilis", "Complete cord transection from trauma", "L5–S1 disc herniation"],
    0,
    "Paralysis and pain/temperature loss with the <b>dorsal columns spared</b> = anterior cord syndrome, from the <b>anterior spinal artery</b>.");

  qb(SC, "#syndromes", ["reviews-neuro-Q51", "Review practice question"],
    "A 75-year-old with neck arthritis falls forward and hyperextends his neck. Both arms are much weaker than both legs, hands worst. Which syndrome?",
    ["Central cord syndrome", "Anterior cord syndrome", "Brown-Séquard syndrome", "Posterior cord syndrome", "Cauda equina syndrome"],
    0,
    "<b>Central cord</b>: older patient, neck hyperextension, <b>hands more than shoulders</b>, arms more than legs, with a cape of pain loss.");

  qb(SC, "#roots", ["new-neuro-Q1", "Case-based learning"],
    "A 44-year-old mechanic wakes with neck pain. His right biceps and brachioradialis are weak with reduced reflexes, and his right thumb and radial forearm are numb. Which root?",
    ["Right C6", "Right C5", "Right C7", "Right C8", "Right T1"],
    0,
    "Weak biceps and brachioradialis, reflexes down and a numb thumb = <b>C6</b>. A C5–6 disc hits the lower root, C6.");

  qb(SC, "#roots", null,
    "Back pain shoots down the back of the leg to the sole. Plantarflexion is weak, the ankle reflex is gone and straight leg raise is positive. Which disc?",
    ["L5–S1", "L4–L5", "L3–L4", "L2–L3", "T12–L1"],
    0,
    "That's an <b>S1</b> root (weak plantarflexion, ankle reflex down, numb sole). A disc compresses the lower root, so <b>L5–S1</b>.");

  qb(SC, "#syndromes", null,
    "A 45-year-old with back pain has numbness around the anus and new trouble passing urine. What is this?",
    ["Cauda equina syndrome; an emergency", "L5 radiculopathy; routine follow-up", "Central cord syndrome; an emergency", "Mechanical back pain; reassure", "Posterior cord syndrome; check B12"],
    0,
    "<b>Saddle anaesthesia + bladder or bowel</b> symptoms = cauda equina syndrome, a surgical <b>emergency</b>.");

  qb(SC, "#assessment", ["workbook-neuro-Q55", "Workbook · Neurology"],
    "A myelopathy is a problem of the:",
    ["Spinal cord", "Nerve root", "Peripheral nerve", "Neuromuscular junction", "Muscle"],
    0,
    "<b>Myelopathy = cord</b> (upper motor neuron signs below the level); <b>radiculopathy = root</b> (lower motor neuron signs in that root's territory).");

  qb(SC, "#syndromes", ["workbook-neuro-Q42", "Workbook · Neurology"],
    "A patient has a weak left leg with lost vibration and joint position in the left leg, and lost pain and temperature in the right leg. Arms are normal. Where is the lesion?",
    ["Left thoracic cord", "Right thoracic cord", "Left cervical cord", "Right cervical cord", "Left L5 root"],
    0,
    "<b>Brown-Séquard</b>: the weak side with dorsal column loss is the side of the lesion; pain and temperature go on the other side. Normal arms put it below the cervical cord.");

  /* ---------------------------------------------------- 13.5 Reflexes and motor control */
  qb(RF, "#lesions", ["workbook-neuro-Q35", "Workbook · Neurology"],
    "Which is NOT an upper motor neuron sign?",
    ["Marked muscle wasting", "Brisk reflexes", "Upgoing toes (Babinski sign)", "Spasticity", "Clonus"],
    0,
    "Upper motor neuron lesions give spasticity, hyperreflexia, clonus and Babinski with <b>little atrophy</b>. Severe wasting is lower motor neuron.");

  qb(RF, "#force", null,
    "As you lift a heavier and heavier box, which motor units are recruited first?",
    ["Small, fatigue-resistant units", "Large, fast-fatiguing units", "All units at exactly the same moment", "Units chosen at random", "Units in the opposite arm"],
    0,
    "The <b>size principle</b>: small, fatigue-resistant units first, large powerful ones last. Force is also graded by firing rate.");

  qb(RF, "#receptors", null,
    "Which receptor sits in series with the muscle and senses force?",
    ["Golgi tendon organ", "Muscle spindle", "Pacinian corpuscle", "Merkel disc", "Gamma motor neuron"],
    0,
    "The <b>Golgi tendon organ</b> (in series, Ib) senses force. The <b>muscle spindle</b> (in parallel, Ia) senses length and velocity, tuned by gamma motor neurons.");

  qb(RF, "#reflexes", null,
    "In the knee-jerk reflex, how many synapses lie between the spindle afferent and the motor neuron to the quadriceps?",
    ["One", "Two", "Three", "None", "It depends on tap force"],
    0,
    "The stretch reflex is <b>monosynaptic</b>: spindle → Ia → alpha motor neuron of the same muscle. Inhibiting the antagonist adds an interneuron.");

  qb(RF, "#motor-unit", null,
    "Why can the eye muscles make much finer movements than the quadriceps?",
    ["Each motor neuron supplies only a few fibres", "Eye muscles have no muscle spindles", "Eye muscles are supplied by two nerves", "Eye muscle fibres are longer", "The cerebellum ignores the quadriceps"],
    0,
    "A <b>motor unit</b> is one motor neuron and all its fibres. Few fibres per neuron (eye, fingers) means finer control.");

  qb(RF, "#reflexes", null,
    "You step on a tack with your right foot. What does your left leg do?",
    ["It extends to take your weight", "It flexes as well", "It goes limp", "Nothing; the reflex is one-sided", "It shakes with clonus"],
    0,
    "<b>Flexion–crossed extension</b>: the stepped-on leg withdraws and the other leg extends to hold you up.");

  qb(RF, "#lesions", null,
    "Right after a large stroke, the paralysed arm is floppy with absent reflexes. What usually happens over the following weeks?",
    ["It becomes spastic with brisk reflexes", "It stays floppy for good", "It develops fasciculations", "It wastes severely", "It recovers fully"],
    0,
    "Upper motor neuron lesions are <b>flaccid at first</b>, then spasticity and hyperreflexia develop because motor cortex no longer restrains spinal reflexes.");

  qb(RF, "#hierarchy", null,
    "Damage to the supplementary motor area with normal strength is most likely to cause:",
    ["Apraxia", "Neglect", "Paralysis", "Chorea", "Ataxia"],
    0,
    "Higher motor areas: <b>SMA → apraxia</b>; prefrontal → can't follow rules; posterior parietal → neglect.");

  /* ---------------------------------------------------- 13.6 Cerebellum and basal ganglia physiology */
  qb(CB, "#learning", ["workbook-neuro-Q33", "Workbook · Neurology"],
    "With prism glasses on, your darts miss to one side, but after practice you adjust and start hitting the board. Which region learned the correction?",
    ["Cerebellum", "Basal ganglia", "Amygdala", "Motor cortex", "Hippocampus"],
    0,
    "The <b>cerebellum</b> recalibrates movements (motor learning). The hippocampus learns facts.");

  qb(CB, "#subdivisions", ["reviews-neuro-Q22", "Written from review slides"],
    "A patient has an intention tremor and overshoots targets with the left arm and leg. Strength is normal. Where is the lesion?",
    ["Left cerebellar hemisphere", "Right cerebellar hemisphere", "Right internal capsule", "Left motor cortex", "Right thalamus"],
    0,
    "The cerebellum works on the <b>same side</b>: it talks to the opposite motor cortex, which drives the opposite body, so the two crossings cancel.");

  qb(CB, "#circuit", null,
    "Which cells are the only output of the cerebellar cortex?",
    ["Purkinje cells", "Granule cells", "Climbing fibres", "Mossy fibres", "Basket cells"],
    0,
    "<b>Purkinje cells</b> are the only output, and they <b>inhibit</b> the deep cerebellar and vestibular nuclei.");

  qb(CB, "#learning", null,
    "With new glasses, the world swims when you turn your head until the vestibulo-ocular reflex retunes. Which input carries the error signal?",
    ["Climbing fibres from the inferior olive", "Parallel fibres from granule cells", "Mossy fibres from the pons and spinal cord", "Purkinje cell axons", "Corticospinal fibres"],
    0,
    "<b>Climbing fibres</b> are the teacher: they report the error (retinal slip) and retune the parallel-fibre synapses, the student.");

  qb(CB, "#bg-disease", null,
    "A 68-year-old has a pill-rolling tremor at rest, stiffness and slowness getting started. Which neurons are lost?",
    ["Substantia nigra dopamine cells", "Caudate and putamen neurons", "Cerebellar Purkinje cells", "Subthalamic nucleus neurons", "Motor cortex pyramidal cells"],
    0,
    "<b>Parkinson disease</b>: loss of dopamine from the substantia nigra pars compacta makes the direct pathway underactive, a hypokinetic state.");

  qb(CB, "#bg-pathways", null,
    "How does dopamine from the substantia nigra affect the two basal ganglia pathways?",
    ["Boosts direct, damps indirect", "Damps direct, boosts indirect", "Boosts both", "Damps both", "Has no effect on either"],
    0,
    "Dopamine (D1 on direct, D2 on indirect) <b>boosts direct and damps indirect</b>: both effects are pro-movement.");

  qb(CB, "#bg-disease", null,
    "A man with Parkinson disease on high-dose L-dopa develops writhing extra movements. Why?",
    ["Too much dopamine, a hyperkinetic state", "Too little dopamine reaching the striatum", "Cerebellar toxicity from the drug", "A small stroke in the motor cortex", "Compression of the spinal cord"],
    0,
    "Excess dopamine, like Huntington's loss of the indirect pathway, is <b>hyperkinetic</b>: chorea.");

  qb(CB, "#subdivisions", null,
    "A lesion of the flocculonodular lobe (vestibulocerebellum) causes:",
    ["Wide-based ataxic gait and nystagmus", "Intention tremor of the arm on that side", "Resting tremor", "Chorea", "Weakness of one leg"],
    0,
    "Vestibulocerebellum → <b>gait ataxia and nystagmus</b>; spinocerebellum → leg ataxia; cerebrocerebellum → limb dysmetria and intention tremor.");

  qb(CB, "#side-loops", null,
    "What do the cerebellum and basal ganglia have in common?",
    ["Output loops back to cortex via the thalamus", "They contain upper motor neurons", "Their lesions cause weakness", "They project straight to the spinal cord", "Their lesions cause opposite-side signs"],
    0,
    "Both are <b>side loops</b>: input from wide areas of cortex, output through the thalamus back to motor cortex. Neither has upper motor neurons, so neither causes weakness.");

  /* ---------------------------------------------------- 13.7 Cortical syndromes */
  qb(CS, "#types", ["workbook-neuro-Q5", "Workbook · Neurology"],
    "Susan speaks fluently with normal rhythm and grammar, but uses wrong and made-up words and can't follow what you say. Diagnosis?",
    ["Wernicke's aphasia", "Broca's aphasia", "Dysarthria", "Global aphasia", "Conduction aphasia"],
    0,
    "<b>Fluent but nonsensical</b> with poor comprehension = Wernicke's (posterior temporal, dominant hemisphere).");

  qb(CS, "#apraxia", ["workbook-neuro-Q34", "Workbook · Neurology"],
    "A man has full strength in his arm but can't use a hairbrush when asked. What is this called?",
    ["Apraxia", "Ataxia", "Aphasia", "Agnosia", "Neglect"],
    0,
    "<b>Apraxia</b> = unable to do a learned motor task despite having the strength.");

  qb(CS, "#neglect", ["workbook-neuro-Q36", "Workbook · Neurology"],
    "After a large right hemisphere stroke, a woman with a paralysed left arm insists nothing is wrong with it. What is this called?",
    ["Anosognosia", "Asomatognosia", "Apraxia", "Aphasia", "Extinction"],
    0,
    "<b>Anosognosia</b> = unaware of the deficit. It is one of the neglect syndromes of the non-dominant parietal lobe.");

  qb(CS, "#neglect", ["module-neuro-Q50", "Case-based learning"],
    "Shown her own paralysed left hand, the same patient says it belongs to the doctor. What is this?",
    ["Asomatognosia", "Anosognosia", "Prosopagnosia", "Dressing apraxia", "Visual agnosia"],
    0,
    "<b>Asomatognosia</b> = not recognizing her own limb. Anosognosia denies the deficit; asomatognosia denies the limb.");

  qb(CS, "#syndromes", ["reviews-neuro-Q19", "Written from review slides"],
    "A 70-year-old right-handed woman has sudden left face and arm weakness, worse than the leg. She ignores the left side of the room and says she's fine. Which artery?",
    ["Right middle cerebral artery", "Left middle cerebral artery", "Right anterior cerebral artery", "Right posterior cerebral artery", "Basilar artery"],
    0,
    "<b>Neglect and anosognosia</b> = non-dominant (right) parietal; face and arm > leg = <b>middle cerebral artery</b>.");

  qb(CS, "#testing", ["module-neuro-Q46", "Case-based learning"],
    "Which should you test at the bedside to assess language? Select all that apply.",
    ["Naming", "Comprehension", "Fluency", "Repetition", "Graphesthesia", "Saccades"],
    [0, 1, 2, 3],
    "Language testing = <b>naming, comprehension, fluency and repetition</b>. Graphesthesia is a cortical sensory test.");

  qb(CS, "#cortical-sensory", ["module-neuro-Q52", "Case-based learning"],
    "A patient counts fingers correctly in each visual field shown alone, but when both fields are tested at once she only reports the right. What is this?",
    ["Left visual extinction", "Left homonymous hemianopia", "Left monocular blindness", "Bitemporal hemianopia", "Right visual neglect"],
    0,
    "<b>Extinction</b>: each stimulus is seen alone, but one is lost when both are given together. A hemianopia would miss the left even alone.");

  qb(CS, "#dominant", ["module-neuro-Q45", "Case-based learning"],
    "Why record handedness in a neurological history?",
    ["It suggests which hemisphere holds language", "It predicts which side a motor deficit will appear on", "It shows which hemisphere handles vision", "It changes how reflexes are graded", "It predicts stroke risk"],
    0,
    "Handedness points to the <b>dominant hemisphere</b>: the left in right-handers and in most left-handers.");

  qb(CS, "#cortical-sensory", null,
    "Before you test graphesthesia or stereognosis, what must be true for the result to localize?",
    ["Primary sensation is intact", "The patient is right-handed", "Reflexes are normal", "Vision is normal in both eyes", "The patient can speak"],
    0,
    "Cortical sensory signs only point to the parietal cortex if <b>primary sensation</b> (touch, position) is intact; otherwise the hand simply can't feel.");

  qb(CS, "#pearls", ["reviews-neuro-Q21", "Written from review slides"],
    "A 60-year-old has sudden vertigo and double vision, with reduced pain sensation on the left side of the face and the right arm and leg. Where is the lesion?",
    ["Brainstem", "Left cerebral cortex", "Right internal capsule", "Cervical spinal cord", "Right cerebellar hemisphere"],
    0,
    "Brainstem pearls: <b>vertigo plus</b> something, <b>diplopia plus</b> something, and <b>crossed</b> sensory loss (face one side, body the other).");

  /* ---------------------------------------------------- 13.8 Neuro-ophthalmology */
  qb(NO, "#sixth", ["workbook-neuro-Q90", "Workbook · Neurology"],
    "A 50-year-old with double vision has a left abducens palsy. Which movement can't he make?",
    ["Move the left eye outward", "Move the left eye inward", "Move the left eye up", "Move the right eye outward", "Move the right eye down"],
    0,
    "The abducens supplies the <b>lateral rectus</b>, which abducts the eye. LR6 SO4, everything else III.");

  qb(NO, "#fourth", null,
    "A man has vertical double vision and tilts his head away from one side. Old photos show the same tilt. Most likely?",
    ["Congenital fourth nerve palsy", "Sixth nerve palsy", "Third nerve palsy", "Horner syndrome", "Myasthenia gravis"],
    0,
    "<b>Fourth nerve palsy</b>: the eye sits higher, vertical diplopia, head tilted away. Often congenital; old photos give it away.");

  qb(NO, "#third", null,
    "A 50-year-old walks in with a new droopy eyelid, the eye down and out, and a large unreactive pupil. Next step?",
    ["Emergency CT angiogram", "Check glucose and review in a week", "Outpatient MRI in a month", "Eye patch and reassurance", "Lumbar puncture"],
    0,
    "Pupil fibres ride on the outside of III, so a <b>blown pupil</b> in a walking patient = expanding aneurysm until proven otherwise.");

  qb(NO, "#sixth", null,
    "A woman with morning headaches has horizontal double vision worse looking left, and her left eye won't turn out. What must you look for?",
    ["Papilledema", "A small pupil", "A relative afferent defect", "Ptosis", "A head tilt"],
    0,
    "A <b>sixth nerve palsy</b> can be a false localizing sign of raised intracranial pressure, so check the fundi for <b>papilledema</b>.");

  qb(NO, "#anisocoria", ["new-neuro-Q2", "Case-based learning"],
    "The pupil difference is small in bright light and much bigger in the dark. The left pupil is the small one, with a mild left ptosis. Diagnosis?",
    ["Left Horner syndrome", "Right third nerve palsy", "Left third nerve palsy", "Right Horner syndrome", "Physiological anisocoria"],
    0,
    "Worse in the dark = the small pupil can't dilate = <b>sympathetic</b> loss on that side: Horner. Rule out <b>carotid dissection</b>.");

  qb(NO, "#rapd", ["reviews-neuro-Q6", "Review practice question"],
    "A patient has blurry vision. Eye movements are normal and pupils equal. Light in the right eye constricts both pupils, but when the light swings to the left eye both pupils dilate. Where is the lesion?",
    ["Left optic nerve", "Right optic nerve", "Left oculomotor nerve", "Right oculomotor nerve", "Optic chiasm"],
    0,
    "A <b>relative afferent pupillary defect</b> = optic nerve on the side where the pupils dilate, often optic neuritis.");

  qb(NO, "#nystagmus", null,
    "Which can cause gaze-evoked nystagmus? Select all that apply.",
    ["Cerebellar disease", "Brainstem disease", "Alcohol", "Phenytoin", "Horner syndrome"],
    [0, 1, 2, 3],
    "Gaze-evoked nystagmus beats toward the gaze: <b>cerebellum or brainstem</b>, or drugs such as alcohol, phenytoin and lithium.");

  qb(NO, "#nystagmus", null,
    "Jerk nystagmus is named for the direction of its:",
    ["Fast phase", "Slow phase", "Lesion", "Head turn", "Larger eye"],
    0,
    "The <b>slow drift</b> is the abnormal part, but jerk nystagmus is named for the <b>fast</b> corrective phase.");

  qb(NO, "#fields", null,
    "A right temporal lobe tumour damages the optic radiation. Which field defect results?",
    ["Upper quadrant on the left", "Lower quadrant on the left", "Outer half of both fields", "All of the right eye's field", "Upper quadrant on the right"],
    0,
    "Temporal (Meyer's loop) → <b>\"pie in the sky\"</b>, the opposite upper quadrant. Parietal → \"pie on the floor\".");

  /* ---------------------------------------------------- 13.9 Approach to weakness */
  qb(WK, "#pyramidal", ["hippo-neuro-Q58", "HippoNotes"],
    "Which pattern of weakness is pyramidal?",
    ["Weak arm extensors and leg flexors", "Weak arm flexors and leg extensors", "Weak hips and shoulders only", "Weak hands and feet only", "Weak face only"],
    0,
    "Upper motor neuron (pyramidal) weakness hits the <b>arm extensors and leg flexors</b>, so the arm flexes and the leg stays straight.");

  qb(WK, "#patterns", ["workbook-neuro-Q49", "Workbook · Neurology"],
    "A 64-year-old has trouble standing from a chair and climbing stairs, but buttons and laces are easy. No sensory loss. Where?",
    ["Muscle", "Neuromuscular junction", "Peripheral nerve", "Spinal cord", "Brain"],
    0,
    "<b>Symmetric proximal</b> weakness, sometimes with the neck, and no sensory loss = <b>myopathy</b>.");

  qb(WK, "#patterns", null,
    "A 60-year-old has weakness and wasting of the right hand and left leg, with fasciculations. Sensation is normal. Where?",
    ["Anterior horn cells", "Neuromuscular junction", "Muscle", "Peripheral nerves", "Internal capsule"],
    0,
    "Lower motor neuron signs, <b>asymmetric and segmental</b>, with no sensory loss = <b>anterior horn cell</b>.");

  qb(WK, "#patterns", ["hippo-neuro-Q60", "HippoNotes"],
    "An 80-year-old has numb feet in a stocking pattern, weak toes and absent ankle reflexes. Other reflexes are normal. Where?",
    ["Peripheral nerves", "Spinal cord", "Muscle", "Neuromuscular junction", "Anterior horn cells"],
    0,
    "Distal weakness + stocking sensory loss + lost ankle jerks = <b>length-dependent polyneuropathy</b>; numbness reaches the knees before the fingertips.");

  qb(WK, "#patterns", null,
    "A man has right face, arm and leg weakness, all equally severe, with no sensory loss, aphasia or field defect. Where?",
    ["Left internal capsule", "Left middle cerebral cortex", "Left anterior cerebral cortex", "Right internal capsule", "Cervical spinal cord"],
    0,
    "<b>Face = arm = leg</b> with nothing else = the <b>internal capsule</b>, where all the fibres are packed together. Cortical lesions favour face/arm or leg.");

  qb(WK, "#patterns", null,
    "A woman's left leg is much weaker than her left arm and face. Which artery?",
    ["Right anterior cerebral artery", "Right middle cerebral artery", "Left anterior cerebral artery", "Left middle cerebral artery", "Right posterior cerebral artery"],
    0,
    "<b>Leg > face and arm</b> = anterior cerebral artery (medial surface); face and arm > leg = middle cerebral artery.");

  qb(WK, "#levels", null,
    "Painful weakness of one arm falls in the territory of several nerves and roots. Where is the lesion?",
    ["Brachial plexus", "C6 nerve root", "Median nerve", "Cervical spinal cord", "Motor cortex"],
    0,
    "<b>Plexus</b> = one limb, more than one nerve or root. A root gives a myotome; a nerve its own muscles.");

  qb(WK, "#umn-lmn", null,
    "Where does the anterior horn cell belong when you sort weakness into upper vs lower motor neuron?",
    ["Lower motor neuron", "Upper motor neuron", "Both at once", "Neither; it's sensory", "Depends on the level"],
    0,
    "It sits in the cord but it is the <b>lower motor neuron</b>: atrophy, fasciculations, reduced reflexes.");

  /* ---------------------------------------------------- 13.10 Approach to localization */
  qb(LO, "#case1", ["module-neuro-Q64", "Case-based learning"],
    "A 70-year-old has sudden right face and arm weakness and can't get words out, but understands everything. Which part of the left middle cerebral artery is blocked?",
    ["A distal branch (M2 or M3)", "The main trunk (M1)", "The anterior cerebral artery", "The posterior cerebral artery", "The basilar artery"],
    0,
    "Expressive (not global) aphasia with face and arm > leg is <b>partial</b> middle cerebral artery territory, so a distal branch rather than M1.");

  qb(LO, "#approach", null,
    "Which kind of lesion usually develops over days to weeks?",
    ["Inflammation or infection", "Ischemic stroke", "Intracerebral hemorrhage", "Trauma", "Degenerative brain disease"],
    0,
    "Tempo → lesion: stroke and hemorrhage <b>hyperacute</b>, trauma acute, inflammation and infection <b>subacute</b>, degeneration chronic.");

  qb(LO, "#case2", ["module-neuro-Q67", "Case-based learning"],
    "A woman has progressive leg weakness, brisk reflexes, upgoing toes and urinary urgency. What should you add to the exam before ordering imaging?",
    ["A sensory level", "Fundoscopy", "Visual fields", "Language testing", "Repeat arm power"],
    0,
    "This is a <b>cord</b> lesion. The sensory level approximates the cord level, so the MRI covers the right segment.");

  qb(LO, "#case3", ["new-neuro-Q3", "Case-based learning"],
    "A woman's speech is slurred, but her naming, comprehension, repetition and fluency are all normal. What is this?",
    ["Dysarthria", "Expressive aphasia", "Receptive aphasia", "Conduction aphasia", "Hypophonia"],
    0,
    "Slurred speech with intact language = <b>dysarthria</b>, a problem of articulation. Hypophonia is a quiet voice.");

  qb(LO, "#case3", ["module-neuro-Q70", "Case-based learning"],
    "The same woman has slight right finger-to-nose ataxia and no weakness. Where could the lesion be? Select all that apply.",
    ["Right cerebellum", "Left internal capsule", "Left pons", "Left cerebellum", "Right internal capsule", "Left primary motor cortex"],
    [0, 1, 2],
    "Ataxia can come from <b>anywhere on the cerebellar pathway</b>. The cerebellar hemisphere gives same-side signs; beyond the peduncles (pons, capsule) the signs are opposite. Motor cortex would cause weakness.");

  qb(LO, "#case3", ["module-neuro-Q71", "Case-based learning"],
    "Which test should be ordered first for her?",
    ["CT head", "Lumbar puncture", "EEG", "Nerve conduction studies", "Carotid ultrasound"],
    0,
    "<b>CT first</b>: quick, cheap and shows blood. MRI can follow if needed. (Her CT showed a right cerebellar hemorrhage.)");

  qb(LO, "#approach", ["hippo-neuro-Q41", "HippoNotes"],
    "A 73-year-old wakes unable to find her words. Where is the lesion most likely?",
    ["Cortex", "Subcortical white matter", "Brainstem", "Spinal cord", "Cerebellum"],
    0,
    "<b>Aphasia is a cortical sign</b>, like neglect, apraxia, cortical sensory loss and an isolated homonymous hemianopia.");

  /* ---------------------------------------------------- 13.11 Neuroradiology */
  qb(NR, "#mri", ["hippo-neuro-Q50", "HippoNotes"],
    "Which appears bright on a T2-weighted MRI?",
    ["CSF", "Skull", "White matter", "Air in the sinuses", "Cortical bone"],
    0,
    "<b>\"WW2\": water white on T2.</b> CSF and edema are bright; on T1 fluid is dark.");

  qb(NR, "#resolution", null,
    "Telling grey matter from white matter, which have similar densities, depends on which kind of resolution?",
    ["Contrast resolution", "Spatial resolution", "Temporal resolution", "Radiation dose", "Scan speed"],
    0,
    "<b>Contrast</b> = telling similar densities apart; <b>spatial</b> = telling nearby objects apart; <b>temporal</b> = seeing change over time.");

  qb(NR, "#ultrasound", ["hippo-neuro-Q51", "HippoNotes"],
    "Which modality has the best temporal resolution and uses no radiation?",
    ["Ultrasound", "CT", "MRI", "Radiograph", "Fluoroscopy"],
    0,
    "<b>Ultrasound</b> shows movement and flow in real time (Doppler) with no radiation. MRI also avoids radiation but is slow.");

  qb(NR, "#mri", null,
    "On MRI, a region is bright on DWI and dark on ADC. What does that mean?",
    ["True restricted diffusion, as in acute stroke", "T2 shine-through only", "Old blood products", "Normal CSF signal", "Calcification in the lesion"],
    0,
    "DWI is T2-weighted, so bright T2 lesions can glow (shine-through). <b>Bright DWI + dark ADC</b> = real restriction: acute infarct or a very cellular tumour.");

  qb(NR, "#mri", null,
    "Which MRI sequence is used to look for blood products?",
    ["SWI", "T1", "FLAIR", "DWI", "T2"],
    0,
    "<b>SWI</b> (susceptibility-weighted) shows blood products.");

  qb(NR, "#case", null,
    "A man has vertigo, then collapses. Non-contrast CT shows a bright, dense basilar artery. Next step?",
    ["CT angiogram", "MRI next week", "Lumbar puncture", "Skull radiograph", "Carotid ultrasound"],
    0,
    "A <b>hyperdense basilar artery</b> suggests clot; CT angiogram confirmed a basilar tip occlusion, treated by thrombectomy.");

  qb(NR, "#xray", null,
    "Digital subtraction angiography is a form of:",
    ["Fluoroscopy", "CT", "MRI", "Ultrasound", "Plain radiograph"],
    0,
    "<b>Fluoroscopy</b> = one angle over time (video). A radiograph is one angle, one moment; CT is one moment from any angle.");

  qb(NR, "#mri", ["module-neuro-Q78", "Case-based learning"],
    "An MRI technologist thinks she sees a small lesion at the cerebellopontine angle. What could show it better? Select all that apply.",
    ["Give gadolinium contrast", "Add another MRI sequence", "Raise the X-ray dose", "Repeat it as a plain radiograph"],
    [0, 1],
    "Lesions look different on T1 and T2, and <b>enhancement with gadolinium</b> helps the differential. MRI uses no X-rays.");

  /* ---------------------------------------------------- 13.12 Autonomic nervous system */
  qb(AU, "#ganglia", ["module-neuro-Q291", "Case-based learning"],
    "A tooth infection spreads to the pterygopalatine ganglion. Which functions could be impaired? Select all that apply.",
    ["Tear secretion", "Nasal mucus secretion", "Pupil constriction", "Parotid saliva", "Pupil dilation"],
    [0, 1],
    "The <b>pterygopalatine</b> ganglion (VII via the greater petrosal) supplies the lacrimal gland and nasal and palatal glands. Pupil constriction is ciliary; parotid is otic.");

  qb(AU, "#ganglia", ["module-neuro-Q293", "Case-based learning"],
    "A middle cranial fossa fracture cuts the greater petrosal nerve. What follows?",
    ["Dry nose and palate", "Dry mouth from the parotid", "Loss of taste on the front of the tongue", "A dilated pupil", "Loss of sensation in the pharynx"],
    0,
    "The <b>greater petrosal</b> carries parasympathetic fibres to the pterygopalatine ganglion: tears and nasal/palatal mucus. Chorda tympani carries taste.");

  qb(AU, "#horner", ["module-neuro-Q292", "Case-based learning"],
    "A knife wound cuts the oculomotor nerve. Which finding would NOT be expected?",
    ["A constricted pupil", "Loss of accommodation", "Severe ptosis", "The eye resting down and out", "Double vision"],
    0,
    "III carries parasympathetic fibres to the pupil sphincter and ciliary muscle, so the pupil is <b>dilated</b>, with no accommodation, severe ptosis and the eye down and out.");

  qb(AU, "#ganglia", null,
    "A tumour damages the otic ganglion. Which secretion falls?",
    ["Parotid saliva", "Tears", "Submandibular saliva", "Nasal mucus", "Facial sweat"],
    0,
    "<b>Otic</b> ganglion (IX via the lesser petrosal) → parotid. Submandibular ganglion (VII, chorda tympani) → submandibular and sublingual glands.");

  qb(AU, "#ganglia", null,
    "A chorda tympani injury reduces saliva from which glands?",
    ["Submandibular and sublingual", "Parotid", "Lacrimal", "Nasal and palatal", "Sweat glands of the face and neck"],
    0,
    "The <b>chorda tympani</b> (VII) brings parasympathetic fibres to the submandibular ganglion, which supplies the submandibular and sublingual glands.");

  qb(AU, "#horner", null,
    "Which finding points to Horner syndrome rather than a third nerve palsy?",
    ["A small pupil with mild ptosis", "A large pupil with severe ptosis", "The eye resting down and out", "Loss of accommodation", "Double vision"],
    0,
    "<b>Horner</b> = miosis, mild ptosis, anhidrosis; the eye moves normally. Third nerve palsy = dilated pupil, severe ptosis, eye down and out.");

  qb(AU, "#sympathetic-head", null,
    "Sympathetic fibres to the eye synapse in which ganglion?",
    ["Superior cervical ganglion", "Ciliary ganglion", "Pterygopalatine ganglion", "Otic ganglion", "Trigeminal ganglion"],
    0,
    "They leave T1–T3, climb the chain without synapsing, synapse in the <b>superior cervical ganglion</b>, ride the carotid plexus and hitch onto branches of V.");

  qb(AU, "#bladder", null,
    "Which nerves contract the detrusor to empty the bladder?",
    ["Pelvic splanchnics", "Lumbar sympathetics", "Pudendal nerve", "Vagus nerve", "Obturator nerve"],
    0,
    "Parasympathetic <b>pelvic splanchnics (S2–S4)</b> contract the detrusor and relax the internal sphincter. Sympathetics close the internal sphincter; the pudendal runs the external sphincter.");

  /* ---------------------------------------------------- 13.13 Neuroembryology */
  qb(NE, "#ntd", ["hippo-neuro-Q56", "HippoNotes"],
    "A newborn is born without the top of the skull or the front of the brain. Diagnosis?",
    ["Anencephaly", "Lissencephaly", "Polymicrogyria", "Myelomeningocele", "Agenesis of the corpus callosum"],
    0,
    "<b>Anencephaly</b>: the cranial neural tube fails to close. Folic acid lowers the risk of neural tube defects.");

  qb(NE, "#neurulation", ["hippo-neuro-Q57", "HippoNotes"],
    "In which trimester does the neural tube close?",
    ["First", "Second", "Third", "At birth", "In the first year of life"],
    0,
    "The cranial neuropore closes around <b>day 24–25</b> and the caudal one by day 26–28, often before a pregnancy is known, so folic acid has to start early.");

  qb(NE, "#gastrulation", null,
    "Which structure induces the overlying ectoderm to become the neural plate?",
    ["Notochord", "Neural crest", "Yolk sac", "Somites", "Amnion"],
    0,
    "The <b>notochord</b> (mesoderm) signals with sonic hedgehog to induce the neural plate.");

  qb(NE, "#processes", null,
    "Which come from the neural crest? Select all that apply.",
    ["Melanocytes", "The enteric nervous system", "Facial cartilage", "The retina", "Ventral horn motor neurons"],
    [0, 1, 2],
    "<b>Neural crest</b> → peripheral and enteric nervous system, melanocytes, facial cartilage. The retina (diencephalon) and motor neurons come from the neural tube.");

  qb(NE, "#vesicles", null,
    "Which secondary brain vesicle becomes the pons and cerebellum?",
    ["Metencephalon", "Myelencephalon", "Mesencephalon", "Diencephalon", "Telencephalon"],
    0,
    "Rhombencephalon → <b>metencephalon</b> (pons, cerebellum) + myelencephalon (medulla). The diencephalon gives the thalamus, hypothalamus and retina.");

  qb(NE, "#spinal-cord", null,
    "The basal plate of the developing spinal cord becomes the:",
    ["Ventral (motor) horn", "Dorsal (sensory) horn", "Dorsal root ganglion", "Lateral white matter", "Central canal"],
    0,
    "<b>Basal plate → motor</b> (ventral horn); alar plate → sensory (dorsal horn); intermediate plate → intermediate horn.");

  qb(NE, "#ntd", null,
    "A newborn has a sac on the lower back containing spinal cord and nerve roots, and weak legs. Which defect?",
    ["Myelomeningocele", "Meningocele", "Spina bifida occulta", "Anencephaly", "Lissencephaly"],
    0,
    "Spina bifida from mild to severe: <b>occulta</b> (bony defect only) < <b>meningocele</b> (meninges) < <b>myelomeningocele</b> (cord and roots in the sac).");

  qb(NE, "#migration", null,
    "A child with lissencephaly most often presents with:",
    ["Intractable epilepsy", "A sac on the lower back", "An absent skull vault", "Isolated leg weakness", "Hearing loss"],
    0,
    "Migration disorders (lissencephaly, polymicrogyria, heterotopia, agenesis of the corpus callosum) present with <b>intractable epilepsy</b>.");

  qb(NE, "#spinal-cord", null,
    "Why does the adult spinal cord end at L1–L2?",
    ["The vertebral column outgrows the cord", "The cord shrinks after birth", "The lower end of the cord dies off before birth", "The cord is pulled up by the brain", "The lumbar cord turns into roots"],
    0,
    "The vertebral column <b>grows faster</b> than the cord, leaving the cauda equina and filum terminale below.");
})();
