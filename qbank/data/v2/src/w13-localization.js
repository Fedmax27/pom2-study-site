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
