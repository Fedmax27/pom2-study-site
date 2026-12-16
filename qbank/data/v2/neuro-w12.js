/* neuro-w12: bundled from qbank/data/v2/src/ by qbank/tools/bundle_v2.py. Edit the src files, not this one. */

/* 12.3 Introduction to Neuroanatomy · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-intro-neuroanatomy";
  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 05 - Introduction to Neuroanatomy , not transcribed from an answer key. Check it against the lecture before relying on it.; FLAG: The source showed a brain image that is missing from the HippoNotes document itself, so it cannot be restored. 05 - Introduction to Neuroanatomy (Week 12) defines the coronal, axial and sagittal planes; the stem now describes a coronal slice in words, and the key B stands. Reader reports #494, #482.
  Q2.sba({ id: "n12-intro-neuroanatomy-01", lec: L, ref: "#divisions", src: ["hippo-neuro-Q12"],
    q: "A slice of the brain shows the left and right hemispheres side by side as mirror images, with both lateral ventricles above the thalami and both temporal lobes hanging below them. In which plane was the brain cut?",
    options: ["Sagittal", "Coronal", "Axial", "Transverse"],
    a: 1, why: "From 05 - Introduction to Neuroanatomy. The three planes: a coronal cut runs from dorsal to ventral, like a slice of bread, so both hemispheres, the ventricles above the thalami and the temporal lobes below appear together, symmetric about the midline. An axial cut is parallel to the horizon, so structures sit beside or in front of each other, not stacked above and below. A sagittal cut runs front to back and shows one hemisphere in profile. “Sagittal” would show a side-on profile with the corpus callosum as an arch, not two hemispheres side by side. “Axial”, “Transverse” are the same plane (transverse is another name for axial), which is a hint that neither can be the single answer." });

  // flag: Neurology has not been taught yet this year, so this was checked only against the inherited notes.
  Q2.sba({ id: "n12-intro-neuroanatomy-02", lec: L, ref: "#divisions", src: ["reviews-neuro-Q2"],
    q: "52F has occlusion in right ICA. Which two arteries have allowed blood continue reaching the right frontal lobe?",
    options: ["PCA", "ACA and AComm", "MCA and ACA", "AComm and PComm"],
    a: 3, why: "The deck's note: AComm and PComm completing the circuit. The circle of Willis (ACA, AComm, MCA, ICA, PCA, PComm) lets the left ACA (via the AComm) and the posterior circulation (via the PComm) refill the right anterior circulation distal to the ICA block." });

  // flag: The key gives the letter only.
  Q2.sba({ id: "n12-intro-neuroanatomy-03", lec: L, ref: "#divisions", src: ["workbook-neuro-Q121"],
    q: "Which of the following is an inhibitory neurotransmitter?",
    options: ["Norepinephrine", "GABA", "Glutamate", "Histamine", "Serotonin"],
    a: 1, why: "GABA . Glutamate is the principal excitatory CNS neurotransmitter; the amines listed are modulatory." });

  Q2.sba({ id: "n12-intro-neuroanatomy-04", lec: L, ref: "#divisions", src: ["workbook-neuro-Q2"],
    q: "Which cells are most directly responsible for myelinating neurons in the CNS?",
    options: ["Schwann cells", "Oligodendrocytes", "Microglial cells", "Astrocytes", "Ependymal cells"],
    a: 1, why: "The full glial roster, all in one place: Cell Role Oligodendrocytes myelinate CNS neurons — hence the target in multiple sclerosis Schwann cells myelinate PNS neurons Microglia macrophages of the CNS Astrocytes support neurons and vasculature (nutrients, etc.) Ependymal cells secrete CSF in the ventricles" });

  Q2.sba({ id: "n12-intro-neuroanatomy-05", lec: L, ref: "#divisions", src: ["workbook-neuro-Q3"],
    q: "Which region of the brain is responsible for moving your right hand?",
    options: ["Right precentral gyrus", "Left precentral gyrus", "Right postcentral gyrus", "Left postcentral gyrus", "Insular cortex"],
    a: 1, why: "Two independent facts must both be right: Precentral gyrus (the ridge in front of the central sulcus) = primary motor cortex, part of the frontal lobe. The postcentral gyrus (behind the sulcus) = primary sensory cortex, receiving touch, proprioception, vibration, pain and temperature, part of the parietal lobe. The left motor cortex controls the right side of the body, and vice versa." });

  Q2.sba({ id: "n12-intro-neuroanatomy-06", lec: L, ref: "#divisions", src: ["workbook-neuro-Q4"],
    q: "Which area of the brain is responsible for taste?",
    options: ["Corpus Callosum", "Uncus", "Insular Cortex", "Cingulate Gyrus", "Broca's area"],
    a: 2, why: "The insular cortex is responsible for taste. Corpus callosum — connects the two hemispheres Uncus — smell. The key's mnemonic: \"you can smell your uncle, but you shouldn't taste him\" Cingulate gyrus — part of the limbic system (emotion and memory) Broca's area — coordinates the motor movements involved in speech" });

})();

/* 12.4 Introduction to Neurology · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-intro-neurology";
  Q2.sata({ id: "n12-intro-neurology-01", lec: L, ref: "#glossary", src: ["hippo-neuro-Q10"],
    q: "What is your differential diagnosis for acute onset of aphasia? (Select all that apply.)",
    options: ["Migraine", "Post ictal Todd’s paresis", "Metabolic Derangement", "Psychogenic"],
    a: [0, 1, 2, 3], why: "“Migraine”,“Post ictal Todd’s paresis”,“Metabolic Derangement”,“Psychogenic”; Differential diagnosis for acute onset of aphasia includes ischemic stroke, intracranial hemorrhage, migraine, post ictal todd’s paresis, metabolic derangement in the setting of underlying structural lesion and psychogenic." });

  Q2.sba({ id: "n12-intro-neurology-02", lec: L, ref: "#glossary", src: ["hippo-neuro-Q24"],
    q: "69-year-old woman presents with right-sided hemiparesis, right-sided hemisensory loss, right-sided homonymous hemianopia, and aphasia. Past medical history is significant for hypertension, hypercholesterolemia, and diabetes mellitus. What vessel has been occluded?",
    options: ["Right anterior cerebral artery (ACA)", "Right middle cerebral artery (MCA)", "Left middle cerebral artery (MCA)", "Left posterior cerebral artery (PCA)"],
    a: 2, why: "Complete MCA strokes will primarily cause a visual field loss or homonymous hemianopia to the opposite side because they affect the optic radiations projecting to the occipital cortex. MCA strokes on the left side can cause an aphasia, right sided hemiparesis, and right sided hemisensory loss." });

  Q2.case({ id: "n12-intro-neurology-03", lec: L, ref: "#glossary", src: ["module-neuro-Q234", "module-neuro-Q235"],
    stem: "<p>A 44 yo physician developed the sudden onset of seeing flashes of light on the right hand side while studying. She does her own exam and finds that she has distorted vision in both right sides of her vision, when she closes either eye. It lasts about 20 minutes and then resolves. She develops a throbbing left sided headache after her vision resolves.</p>",
    parts: [
      { type: "sba", ref: "#glossary", q: "Where does this localize to?", options: ["Right retina", "Right optic nerve", "Right occipital lobe", "Left occipital lobe"], a: 3, why: "From the module: Case 1 Localization: Impaired vision in the right hemifield of both the right eye and the left eye, localizes to behind the optic chiasm (to the optic tract or visual cortex in the occipital pole). If the lesion was anterior to the optic chiasm (such as the eye or the optic nerve), only monocular (single eye) vision would be impaired. Since there was only vision affected and no other symptoms, the best localization for this would be the left visual cortex in the occipital lobe. Although left optic tract is possible, it is less likely because no other symptoms were present and the optic tract is so close to other brain structures." },
      { type: "sba", ref: "#glossary", q: "What are possible diagnoses?", options: ["Cerebral hemorrhage", "Cerebral ischemic stroke", "Brain tumour", "Migraine", "Optic neuritis"], a: 3, why: "From the module: Case 1 DDx: Her onset of symptoms was over minutes, which suggests a hyperacute onset. However, the symptoms were brief and only lasted 20 minutes before resolving. The symptoms were followed by a unilateral headache. If the visual symptoms had persisted, we would have been concerned about occipital lobe stroke (either ischemic or hemorrhagic). Because the symptoms and were followed by a headache, the most likely explanation for the visual symptoms is a migraine aura." },
    ],
    wrap: "Flashing lights that spread over 20 minutes and are followed by a headache are a migraine aura from the occipital lobe opposite the affected field." });

  Q2.case({ id: "n12-intro-neurology-05", lec: L, ref: "#glossary", src: ["module-neuro-Q236", "module-neuro-Q237"],
    stem: "<p>A 75 year old man starts having difficulty with speaking. Initially, his family noted 2 months ago that he had difficulty recalling the names of familiar objects. Then one month ago, he started using the wrong word for things. Over the last week, his sentences have not been making any sense to his family members. His exam shows a slight right facial droop, reduced inability to name objects, difficulty with repetition, but he could follow commands. Reflexes normal.</p>",
    parts: [
      { type: "sba", ref: "#glossary", q: "Likely localization?", options: ["Right cerebral cortex", "Left cerebral cortex", "Right basal ganglia", "Left basal ganglia", "Brainstem"], a: 1, why: "From the module: Language localization Found in the \"dominant\" hemisphere For right handers, dominant hemisphere is almost always left hemisphere For left handers, dominant hemisphere is still mostly left hemisphere (27% right hemisphere) Motor/expressive language found in inferior frontal lobe in dominant hemisphere Receptive language found in posterior temporal lobe in dominant hemisphere" },
      { type: "sata", ref: "#glossary", q: "Differential diagnosis (more than one may be correct)", options: ["Ischemic stroke", "Migraine", "Brain tumour", "Subdural hematoma", "Alzheimer's dementia"], a: [2, 3], why: "From the module: This patient had progressive symptoms over 2 months. This is considered \"subacute\" progression. Pathology that fits best for subacute progression include infection, tumour, inflammation and slowly progressive hemorrhage. Strokes would happen acutely and would improve over time (not progress). Dementia such as Alzheimer's disease is chronically progressive and slowly progresses over years typically. This patient had a subdural hematoma over his left cortex (in CT images, the right side of the image is the left side of the brain. Consider the scan as if you are looking at the patient from the foot of the bed). The dark lens shaped collection under his skull is a chronic subdural hematoma. Acute blood is white on CT scans, but chronic blood turns dark. The hematoma is pushing the brain over to the right, causing \"midline shift\". Subdural hematomas are slowly progressive blood collections on the outside of the brain (but underneath the dura which is one of the meningeal layers). Subdural hematomas can happen secondary to trauma (even minor trauma) and elderly individuals are particularly susceptible to these hemorrhages." },
    ],
    wrap: "Word-finding trouble that worsens over months localizes to the left cerebral cortex, and a slowly growing lesion such as a tumour or subdural hematoma fits." });

  Q2.case({ id: "n12-intro-neurology-07", lec: L, ref: "#glossary", src: ["module-neuro-Q238", "module-neuro-Q239"],
    stem: "<p>A 68 yo woman complains of progressive difficulty walking over the past 3 weeks. She has fallen a couple of times. She has also notices that her hands are not as coordinated as she had been previously. She is urinating more frequently and with greater urgency. Exam shows: subtle weakness of her hip flexion bilaterally but otherwise full strength. She has very brisk reflexes in her arms and her legs, and both toes are upgoing. Vibration sensation is impaired significantly at both great toes. Her gait is wide based and unsteady.</p>",
    parts: [
      { type: "sba", ref: "#glossary", q: "First, is this UMN or LMN?", options: ["UMN", "LMN"], a: 0, why: "This is UMN because of the brisk reflexes and the upgoing toes." },
      { type: "sba", ref: "#glossary", q: "Having established this is UMN, what is the localization?", options: ["Brain cortex", "Subcortical brain (white matter problem)", "Brainstem", "Spinal Cord"], a: 3, why: "From the module: This case localizes to the spinal cord. With brain process, we typically expect unilateral findings (the brain is too large to have a single lesion causing bilateral symmetrical symptoms). Similarly, with white matter brain lesions, we expect unilateral findings and a single lesion would have to be too large to cause bilateral symmetrical symptoms. This presentation fits best with a spinal cord lesion and more specifically a cervical spinal cord lesion. The bladder symptoms (urinary frequency) are also suggestive of a spinal cord lesion. If this was just a thoracic spinal cord lesion, we would not expect hand symptoms. cervical spinal cord lesion could cause both hand and leg symptoms. This patient has cervical spondolytic myelopathy. This means that her spinal cord is being compressed by degenerative changes of her vertebral bodies and the discs between the vertebral bodies. The spinal cord is compressed at C4/C5 and the compression has caused injury to the spinal cord (the white signal within the spinal cord is the injury)." },
    ],
    wrap: "Upper motor neuron signs in the legs with impaired vibration and an unsteady gait localize to the spinal cord." });

  Q2.sba({ id: "n12-intro-neurology-09", lec: L, ref: "#glossary", src: ["module-neuro-Q240"],
    q: "<p>A 59 year old woman has noticed that she doesn’t have the same energy to do activities over the last 6 months. She complains that she is generally feeling stiff and slowed down. She denies sensory symptoms, has no bladder changes, and has had no weight loss. Her exam shows reduced blinking rate, soft speech, normal power, normal reflexes, mild rigidity in both arms, slow finger tapping movements bilaterally, and reduced arm swing with walking. Localization? DDx?</p><p>Best localization is....</p>",
    options: ["Subcortical white matter", "Basal ganglia", "Spinal cord", "Peripheral nerve", "Muscle"],
    a: 1,
    why: "From the module: Slowed movement, with normal reflexes and strength is classic for a basal ganglia problem. The most common slowly progressive basal ganglia problem is Parkinson's disease. This patient has a classic description of Parkinson's disease with reduced blinking rate, slowness of movement, rigidity, and reduced arm swing." });

})();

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

/* 12.7 Cranial Nerve Anatomy and Pathology · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-cranial-nerves";
  Q2.sba({ id: "n12-cranial-nerves-01", lec: L, ref: "#overview", src: ["hippo-neuro-Q15"],
    q: "53-year-old man presents with a history of daily stabbing headache associated with dizziness, progressive blurred vision, right ocular pain, ptosis and ophthalmoplegia. Upon examination, he is found to have a CN III palsy and ipsilateral Horner syndrome. Brain MRI identified a lesion homogeneously enhanced after gadolinium administration on T1-weighted images. Findings were consistent with a meningioma. What is at the top of your differential diagnosis?",
    options: ["Diabetic third nerve palsy", "Cavernous sinus syndrome", "Third nerve compression via posterior communicating artery aneurysm", "Midbrain stroke"],
    a: 1, why: "Cavernous sinus syndrome (CSS) is a condition caused by any pathology involving the cavernous sinus which may present as a combination of unilateral ophthalmoplegia (cranial nerve (CN) III, IV, VI), autonomic dysfunction (Horner syndrome) or sensory CN V1- CN V2 loss. The common clinical findings of CSS are as follows: Total/partial ophthalmoplegia: CN III palsy, CN IV palsy, CN VI palsy, Facial sensory loss: CN V1 loss and CN V2 loss, Horner syndrome: loss of sympathetic tone due to damage of sympathetic plexus, and Proptosis and chemosis: due to increased pressure within cavernous sinus. CSS is caused by any pathology or lesion present within the cavernous sinus that disrupts the function of other anatomical structures. The most common cause of CSS is mass effect from tumor. Other common causes of CSS include trauma and self-limited inflammatory disease. Less common causes are vascular etiologies and infections." });

  // note: LETTER REF; FLAG: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 06 - Cranial Nerve Anatomy and Function , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sata({ id: "n12-cranial-nerves-02", lec: L, ref: "#overview", src: ["hippo-neuro-Q16"],
    q: "Which of the following methods can be used to test the vestibulocochlear nerve (CN VIII)? (Select all that apply)",
    options: ["Weber test", "Rinne test", "Nystagmus test", "Romberg test"],
    a: [0, 1, 2, 3], why: "From 06 - Cranial Nerve Anatomy and Function. CN VIII carries two sensory functions, hearing and balance, and the note tests each: a hearing test, the Romberg sign, and assessment for nystagmus. “Weber test”, “Rinne test” are the hearing tests: 09 - Hearing Loss pairs Weber (lateralizes) with Rinne (separates conductive from sensorineural) and says to always do both. tests the vestibular half: an acute vestibular loss produces nystagmus. “Romberg test” is listed for CN VIII too: with the eyes closed, balance rests on vestibular input plus proprioception, so a vestibular lesion can unmask a positive Romberg." });

  Q2.sba({ id: "n12-cranial-nerves-03", lec: L, ref: "#overview", src: ["hippo-neuro-Q17"],
    q: "29-year-old male presents with a 1-year history of headaches, weight loss, decreased muscle strength, stamina, decreased libido and morning erections. He shaves every second day. Investigations showed decreased testosterone(nmol/L) but elevated prolactin (1257ug/l). MRI showed a pituitary mass. What is at the top of your differential diagnosis, and what cranial nerve should you test?",
    options: ["Diabetes Mellitus and Oculomotor Nerve (CN III)", "Prader-Willi syndrome and Vestibulocochlear Nerve (CN VIII)", "Kallmann syndrome and Olfactory Nerve (CN I)", "Macroprolactinoma and Optic Nerve (CN II)"],
    a: 3, why: "Macroprolactinoma can cause compression of the optic chiasm which disrupts the nasal fibers of the optic nerve leading to a bitemporal visual field defect. Refer to “Clinical Presentation and Evaluation of Pituitary Gland Disease” lecture, slide 7-9." });

  Q2.sba({ id: "n12-cranial-nerves-04", lec: L, ref: "#overview", src: ["hippo-neuro-Q18"],
    q: "17-year-old male presents with absent pubertal development. He was born to consanguineous parents and had normal delivery. He has no siblings. He had normal developmental milestones. Bilateral cryptorchidism was discovered at age six years and surgically corrected. Physical examination showed that his secondary sexual characters were deficient (Tanner stage 1). He had micropenis (stretched phallus length 2.5 cm). The scrotal contents were barely palpated on both sides. Investigations showed low FSH/LH and normal prolactin. MRI showed agenesis of the olfactory bulb. What is at the top of your differential diagnosis and what cranial nerve should you test?",
    options: ["Diabetes Mellitus and Oculomotor Nerve (CN III)", "Prader-Willi syndrome and Vestibulocochlear Nerve (CN VIII)", "Kallmann syndrome and Olfactory Nerve (CN I)", "Macroprolactinoma and Optic Nerve (CN II)"],
    a: 2, why: "Kallmann syndrome (KS) is a genetic disorder that prevents a person from starting or fully completing puberty. Kallmann syndrome is classified under hypogonadotropic hypogonadism. To distinguish it from other forms of hypogonadotropic hypogonadism, Kallmann syndrome has the additional symptom of a total lack of sense of smell (anosmia) or a reduced sense of smell. Refer to “Disorders of Puberty”, slide 31." });

  Q2.sba({ id: "n12-cranial-nerves-05", lec: L, ref: "#overview", src: ["hippo-neuro-Q30"],
    q: "A 51 year-old woman traveling across Canada can see the beautiful blue sky with white clouds but is unable to focus on her face in the mirror. Her son notices a distinct droopy eyelid as well as an inferolaterally directed right eye and takes her to a walk-in clinic. What is this woman most likely experiencing?",
    options: ["Bell’s Palsy", "Third Nerve Palsy", "Fourth Nerve Palsy", "Sixth Nerve Palsy", "Horner Syndrome"],
    a: 1, why: "CN III Palsy presents with pupil dilation, intorsion of the eye (directed down and out), complete ptosis, and lack of accommodation." });

  // flag: The Cranial Nerve Anatomy note lists "third nerve compression via PCOM aneurysm", and the Neurophthalmology summary calls the blown pupil compressive. The embedded third nerve palsy page instead lists PComm aneurysm under the pupil-sparing "down & out" presentation. The deck's key follows the compressive reading. Check it against this year's lecture.
  Q2.sba({ id: "n12-cranial-nerves-06", lec: L, ref: "#overview", src: ["reviews-neuro-Q1"],
    q: "32M makes appointment to see family doctor because of diplopia. He is alert with droopy right eyelid and larger right pupil. Most likely diagnosis?",
    options: ["Uncal herniation", "PComm aneurysm", "Horner Syndrome", "Strabismus"],
    a: 1, why: "The deck's notes: dysconjugate gaze, ptosis, blown pupil = CN III palsy; a PComm aneurysm is one of the most common causes of CN III palsy while the patient is awake. Horner syndrome gives a constricted, not dilated, pupil with mild ptosis. Uncal herniation also blows the pupil, but the patient would not be alert. (Reasoning on the distractors ours, checked against the Cranial Nerve Anatomy and Function and Neurophthalmology notes.)" });

  // flag: "brought presents to ER" is as written on the slide.; FLAG: Neurology has not been taught yet this year, so this was checked only against the inherited notes.
  Q2.sba({ id: "n12-cranial-nerves-07", lec: L, ref: "#overview", src: ["reviews-neuro-Q9"],
    q: "45M brought presents to ER with sudden onset new R facial droop and slurred speech. They are unable to blink on the right side and have complete paralysis of facial muscles including on their forehead. They have had a recent viral infection. There is no rash. They deny any headache or symptoms in the limbs. Where does this localize and what is the likely cause?",
    options: ["CNVII, Ramsay Hunt Syndrome", "L MCA territory, stroke", "CNVII, Bell’s Palsy", "CNVII nucleus, infection"],
    a: 2, why: "The deck's notes: complete paralysis of facial muscles (CN VII); Ramsay Hunt is more shingles/rash; Bell's palsy is more post-viral. Forehead involvement and an eye that cannot close mean a peripheral (LMN) lesion; a central lesion such as an MCA stroke spares the forehead." });

  Q2.sba({ id: "n12-cranial-nerves-08", lec: L, ref: "#overview", src: ["workbook-neuro-Q125"],
    q: "A patient presents with left facial weakness with the left forehead being spared. These symptoms could be attributed to a:",
    options: ["Left lower motor neuron lesion", "Right lower motor neuron lesion", "Left upper motor neuron lesion", "Right upper motor neuron lesion"],
    a: 3, why: "The forehead is supplied by both motor cortices, so a right-sided stroke gives left facial weakness with the left forehead spared — the left forehead still has input from the left motor cortex. The rule in one line: an UMN lesion is forehead-sparing; a LMN lesion affects the entire face, because the facial nerve itself is damaged and no signal gets through at all. See facial nerve palsy ." });

  Q2.sba({ id: "n12-cranial-nerves-09", lec: L, ref: "#overview", src: ["workbook-neuro-Q26"],
    q: "A patient presents with unilateral facial paralysis and loss of taste sensation on the anterior two-thirds of the tongue. Imaging reveals a mass in the posterior fossa of the brainstem. Which cranial nerve is most likely affected by the mass?",
    options: ["Cranial nerve III", "Cranial nerve V", "Cranial nerve VII", "Cranial nerve IX", "Cranial nerve XII"],
    a: 2, why: "The facial nerve (CN VII) . The loss of taste on the anterior two-thirds of the tongue is due to the chorda tympani, a branch of the facial nerve — pair that with the facial paralysis and CN VII accounts for both findings at once." });

  // note: LETTER REF
  Q2.sba({ id: "n12-cranial-nerves-10", lec: L, ref: "#overview", src: ["workbook-neuro-Q28"],
    q: "Which of the following cranial nerves is correctly matched with one of its targets?",
    options: ["Oculomotor nerve → lateral rectus muscle", "Trigeminal nerve → muscles of mastication", "Facial nerve → parotid gland", "Vagus nerve → sternocleidomastoid", "Glossopharyngeal nerve → intrinsic tongue muscles"],
    a: 1, why: "The trigeminal nerve handles sensory perception of the face and controls the muscles of mastication (via V3). Every distractor is a real pairing with the wrong nerve attached: Lateral rectus → abducens (VI) ; abducens abducts Parotid gland → glossopharyngeal (IX) — “Facial nerve → parotid gland” is the best trap in the question, because the facial nerve does travel through the parotid gland without innervating it Sternocleidomastoid → spinal accessory (XI) Intrinsic tongue muscles → hypoglossal (XII)" });

  // note: LETTER REF; FLAG: The key writes "superior rectus moves it inferiorly and slightly medially from the neutral position". It means superior oblique , which is the muscle spared by a CN III lesion and the reason the eye deviates down. Superior rectus is CN III-innervated and elevates the eye.
  Q2.sba({ id: "n12-cranial-nerves-11", lec: L, ref: "#overview", src: ["workbook-neuro-Q29"],
    q: "Which of the following is consistent with a lesion of cranial nerve III?",
    options: ["Ipsilateral pupil is constricted", "Contralateral pupil is dilated", "Inability to close ipsilateral eyelid", "Contralateral pupil is deviated superiorly and laterally", "Ipsilateral pupil is deviated inferiorly and laterally"],
    a: 4, why: "CN III (oculomotor) drives ipsilateral pupillary constriction and eyelid elevation, plus all ipsilateral extraocular muscles except lateral rectus and superior oblique — the mnemonic LR6, SO4. So a CN III lesion gives: pupil dilation, ptosis, and deviation of the eye inferiorly (because the still-working superior oblique pulls it down) and laterally (because the still-working lateral rectus pulls it out) — the classic \"down and out\". All findings are ipsilateral, which kills “Contralateral pupil is dilated” and “Contralateral pupil is deviated superiorly and later…”. “Inability to close ipsilateral eyelid” is CN VII, which closes the eye." });

  Q2.sba({ id: "n12-cranial-nerves-12", lec: L, ref: "#overview", src: ["workbook-neuro-Q62"],
    q: "A 36-year-old woman is taken to the emergency department for stitches of a laceration just above the right eyebrow. Branches of which of the following nerves must be anesthetized?",
    options: ["Cranial Nerve V1", "Cranial Nerve V2", "Cranial Nerve V3", "Cranial Nerve VII"],
    a: 0, why: "The ophthalmic division of the trigeminal nerve (V1) supplies the forehead, upper eyelid and most of the nose — that is what needs anesthetizing. See 05 - cranial nerve V ." });

  Q2.sba({ id: "n12-cranial-nerves-13", lec: L, ref: "#overview", src: ["workbook-neuro-Q77"],
    q: "Which of the following is not a function of the facial nerve and its branches?",
    options: ["Supplies taste to anterior 2/3 of tongue", "Parasympathetic innervation to lacrimal gland", "Motor innervation to muscles of face", "Parasympathetic innervation to submandibular and sublingual glands", "Supplies taste to posterior 1/3 of tongue"],
    a: 4, why: "Taste to the posterior 1/3 of the tongue is supplied by the glossopharyngeal nerve (IX) . Everything else on the list is CN VII — the same functional roster used in Q26 and Q30." });

  // note: LETTER REF
  Q2.sba({ id: "n12-cranial-nerves-14", lec: L, ref: "#overview", src: ["workbook-neuro-Q78"],
    q: "A 55-year-old male presents to your clinic with acute facial paralysis. He is able to raise his forehead normally and has left facial weakness. He has a history of hypertension, diabetes, hypercholesterolemia and smoking. What is the most likely cause of his facial weakness?",
    options: ["Right-sided stroke affecting right motor cortex", "Bell's palsy", "Left-sided stroke affecting left motor cortex", "Herpes zoster oticus", "Facial neuroma"],
    a: 0, why: "The forehead receives innervation from both the left and right motor cortices, so a right-sided stroke gives left facial weakness with normal forehead raising — forehead sparing is the hallmark of an upper motor neuron lesion. Bell's palsy is the trap, because it is the common cause of acute facial paralysis — but Bell's palsy is a lower motor neuron lesion and would not spare the forehead. Also note the stroke risk factors stacked in the stem: hypertension, diabetes, hypercholesterolemia, smoking." });

  // note: LETTER REF
  Q2.sba({ id: "n12-cranial-nerves-15", lec: L, ref: "#overview", src: ["workbook-neuro-Q79"],
    q: "Which of the following presenting features is not a prognostic variable for Bell's palsy?",
    options: ["Age<60 years", "Late onset of return of facial function", "Incomplete palsy", "No diabetes or hypertension", "All of the above are prognostic variables"],
    a: 4, why: "All of them are prognostic. The good prognostic variables for Bell's palsy : Incomplete palsy — 94% of patients progress to full recovery Early onset of return of function — return within 1 week → ~90% recover; 2nd week → 83%; 3rd week → 60% Age < 60 years Normal hearing and tearing No diabetes and no hypertension Note “Late onset of return of facial function” is phrased as the bad version (\"late onset of return\") — it is still a prognostic variable, just an adverse one, which is exactly why “All of the above are prognostic variables” is correct." });

})();

/* 12.8 Facial Anatomy · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-facial-anatomy";
  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 07 - Facial Anatomy , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n12-facial-anatomy-01", lec: L, ref: "#skeleton", src: ["hippo-neuro-Q19"],
    q: "What supplies sensation over the ear and the skin in the temporal region?",
    options: ["Frontal Nerve", "Infraorbital Nerve", "Mental Nerve", "Great Auricular Nerve", "Auriculotemporal Nerve"],
    a: 4, why: "From 07 - Facial Anatomy. The auriculotemporal nerve is a branch of V3 that runs with the superficial temporal artery and vein, supplying the skin in front of the ear, the temporal scalp and the TMJ. “Frontal Nerve” (frontal, V1) gives off the supraorbital nerve to the forehead. “Infraorbital Nerve” (infraorbital, V2) supplies the midface through the infraorbital foramen. “Mental Nerve” (mental, V3) supplies the chin through the mental foramen. “Great Auricular Nerve” (great auricular, C2-C3) supplies the angle of the mandible and is the one facial territory outside the trigeminal nerve." });

  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 07 - Facial Anatomy , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n12-facial-anatomy-02", lec: L, ref: "#skeleton", src: ["hippo-neuro-Q20"],
    q: "What supplies sensation over the angle of the mandible?",
    options: ["Frontal Nerve", "Infraorbital Nerve", "Mental Nerve", "Great Auricular Nerve", "Auriculotemporal Nerve"],
    a: 3, why: "From 07 - Facial Anatomy. The great auricular nerve comes from the cervical plexus (ventral rami of C2 and C3) and supplies the skin over the angle of the mandible, the one patch of the face the trigeminal nerve does not cover. “Frontal Nerve” (frontal, V1) is the forehead. “Infraorbital Nerve” (infraorbital, V2) is the midface and upper lip. “Mental Nerve” (mental, V3) is the chin and lower lip, anterior to the angle. “Auriculotemporal Nerve” (auriculotemporal, V3) is in front of the ear and the temporal scalp." });

  // note: LETTER REF; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 07 - Facial Anatomy , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n12-facial-anatomy-03", lec: L, ref: "#skeleton", src: ["hippo-neuro-Q21"],
    q: "Which of the following pairings are incorrect?",
    options: ["Frontalis – raises eyebrows", "Zygomaticus major – pulls mouth", "Orbicularis oris – closes eye", "Platysma – helps to depress mandible", "Occipitalis – moves scalp"],
    a: 2, why: "Orbicularis oris closes the mouth From 07 - Facial Anatomy. The sphincters are named for the opening they surround: orbicularis oris surrounds the lips and closes the mouth; it is orbicularis oculi that closes the eye. That makes “Orbicularis oris – closes eye” the incorrect pairing. “Frontalis – raises eyebrows” is correct: frontalis (occipitofrontalis over the frontal bone) raises the eyebrows. “Zygomaticus major – pulls mouth” is correct: zygomaticus major pulls the corners of the mouth up into a smile. “Platysma – helps to depress mandible” is correct as the lecture states it: platysma helps depress the mandible. “Occipitalis – moves scalp” is correct: occipitalis moves the scalp." });

  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 07 - Facial Anatomy , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n12-facial-anatomy-04", lec: L, ref: "#skeleton", src: ["hippo-neuro-Q22"],
    q: "What are the muscles of mastication?",
    options: ["Masseter and temporalis", "Orbicularis oris and orbicularis oculi", "Zygomaticus major and zygomaticus minor", "Buccinator and platysma"],
    a: 0, why: "From 07 - Facial Anatomy. The muscles of mastication act on the TMJ and are supplied by V3, not the facial nerve. The lecture names masseter (strongly closes and protrudes the jaw) and temporalis (closes and retracts it). “Orbicularis oris and orbicularis oculi” fails: the orbicularis muscles are facial-expression sphincters of the mouth and eye (CN VII). “Zygomaticus major and zygomaticus minor” fails: the zygomatici raise the corners of the mouth. “Buccinator and platysma” fails: buccinator helps chewing by keeping food between the teeth but is a muscle of facial expression; platysma is too." });

  // note: LETTER REF; FLAG: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 07 - Facial Anatomy , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sata({ id: "n12-facial-anatomy-05", lec: L, ref: "#skeleton", src: ["hippo-neuro-Q23"],
    q: "Which of the following pairings are correct? (Select all that apply.)",
    options: ["Temporal – Frontalis", "Zygomatic – Zygomaticus Major", "Buccal – Buccinator", "Mandibular – Orbicularis Oris", "Cervical - Platysma"],
    a: [0, 1, 2, 3, 4], why: "From 07 - Facial Anatomy. CN VII splits in the parotid into five branches, each matched to the muscle it supplies, and every pairing here matches the lecture: Temporal → occipitofrontalis (frontalis), plus the upper orbicularis oculi. Zygomatic → zygomaticus major, plus the lower orbicularis oculi. Buccal → buccinator, plus part of orbicularis oris. Marginal mandibular → the inferior orbicularis oris. Cervical → platysma. “Mandibular – Orbicularis Oris” is the one to hesitate on: orbicularis oris has two supplies (buccal above, marginal mandibular below), so both pairings are correct." });

  // note: LETTER REF
  Q2.sba({ id: "n12-facial-anatomy-06", lec: L, ref: "#skeleton", src: ["module-neuro-Q282"],
    q: "A 24-year-old man is taken to the emergency department for treatment after he was assaulted during a robbery. In order to stitch a laceration on his forehead just above the left eyebrow, branches of which of the following nerves must be anesthetized?",
    options: ["C1 Ventral Ramus", "CN V1", "CN V2", "CN V3", "CN VII"],
    a: 1, why: "The ophthalmic division of Trigeminal nerve (V1) supplies the forehead, upper eyelid and most of the nose and would be implicated for this treatment. C1 Ventral Ramus: Most cervical plexus nerves supply the neck and posterior aspect of the skull. The C1 ventral ramus does not carry any sensory neurons from the skin over the face. CN V2: The maxillary division of Trigeminal nerve (V2) supplies the mid face, lower eyelid, upper lip, and lateral to the orbit and would not be implicated for this treatment. CN V3: The mandibular division of Trigeminal nerve (V3) supplies most of the skin over the mandible, anterior to ear, and lateral scalp and would not be implicated for this treatment. CN VII: The facial nerve (CN VII) provides motor innervation to the muscles of facial expression." });

  // note: LETTER REF
  Q2.sba({ id: "n12-facial-anatomy-07", lec: L, ref: "#skeleton", src: ["module-neuro-Q283"],
    q: "A 15-year-old girl is brought to the emergency department by her parents because they are scared that she has had a stroke. On physical exam she was asked to smile: the left corner of her mouth stayed down, and she could not wrinkle her left forehead or fully close her left eye. An MRI showed a 1cm bony mass on her skull that is compressing a nerve, which seems to be the cause of her symptoms. Which of the following nerves is being compressed?",
    options: ["CN V1", "CN V2", "CN V3", "CN VII"],
    a: 3, why: "Carries motor innervation to the muscles of facial expression, which are responsible for smiling. This girl's left facial nerve is being compressed and is responsible for her symptoms. CN V1: Carries sensory innervation from the upper portion of the face CN V2: Carries sensory innervation from the mid portion of the face and parasympathetic innervation to the lacrimal gland CN V3: Carries sensory innervation from the lower portion of the face, taste from the anterior 2/3 of the tongue, and motor to the muscles of mastication. The muscles of mastication are not involved in smiling." });

  // note: LETTER REF
  Q2.sba({ id: "n12-facial-anatomy-08", lec: L, ref: "#skeleton", src: ["module-neuro-Q284"],
    q: "A 51-year-old woman sees a plastic surgeon for treatment options for minimizing or eliminating the wrinkles that have formed near the lateral corners of her eyes (\"Crow’s feet\"). The surgeon suggests Botox injections. Botox injections and subsequent paralysis to which of the following facial muscles will be most effective in reducing the appearance of these wrinkles?",
    options: ["Frontalis", "Orbicularis Oculi", "Orbicularis Oris", "Zygomaticus Major"],
    a: 1, why: "Orbicularis oculi encircles the eye and is involved in the formation of crow's feet wrinkles. Frontalis: Frontalis lies over the forehead and is involved in the formation of forehead lines. Orbicularis Oris: Orbicularis oris encircles the mouth and is involved in the formation of lip wrinkles Zygomaticus Major: Zygomaticus major is involved in smiling and is responsible for the formation of laugh lines." });

  // note: LETTER REF
  Q2.sba({ id: "n12-facial-anatomy-09", lec: L, ref: "#skeleton", src: ["module-neuro-Q285"],
    q: "A 63-year old woman is seen for her annual physical exam. During her exam, she notes that she has experienced tingling and numbness along her jaw and has had difficulty chewing (mastication). Which of the following nerves is most likely compressed or injured?",
    options: ["CN V1", "CN V2", "CN V3", "CN VII"],
    a: 2, why: "Carries sensory innervation from the lower portion of the face, taste from the anterior 2/3 of the tongue, and motor to the muscles of mastication. This is the nerve that is likely affected in this case. CN V1: Carries sensory innervation from the upper portion of the face and is not involved in motor to the muscles of mastication CN V2: Carries sensory innervation from the mid portion of the face and parasympathetic innervation to the lacrimal gland and is not involved in motor to the muscles of mastication CN VII: Carries motor innervation to the muscles of facial expression and is not involved in sensory to the face or motor to the muscles of mastication." });

  // note: LETTER REF
  Q2.sba({ id: "n12-facial-anatomy-10", lec: L, ref: "#skeleton", src: ["module-neuro-Q286"],
    q: "A 7-year-old boy contracts mumps, causing painful swelling of his right parotid gland. The physician assistant treating him is concerned about structures within the gland. Which of the following structures within the parotid gland would most likely be compressed?",
    options: ["Branch of V3", "Buccinator muscle", "External Jugular Vein", "Facial Artery", "Facial Nerve"],
    a: 4, why: "Facial nerve (CN VII) is embedded within the parotid gland and due to the parotid fascia surrounding the gland, if the gland were to become inflamed the facial nerve would likely be compressed and result in paralysis to the muscles of fascial expression on that side. Branch of V3: V3 arises deep to the ramus of the mandible and innervated the muscles of mastication from the deep aspect. The parotid gland is superficial to the ramus of the mandible and thus it is unlikely swelling of the gland would compress this structure. Buccinator muscle: The buccinator muscle sits anterior to the parotid gland and is unlikely to be compressed from the swelling of this gland. External Jugular Vein: The retromandibular vein, which drains into the external jugular vein, may be compressed by swelling of the parotid gland, but the external jugular vein itself begins inferior to the parotid gland with the junction of the retromandibular vein and the posterior auricular vein. Facial Artery: Facial artery branches from the external carotid artery inferior to the parotid gland and then courses toward the midline and is unlikely to be compressed from the swelling of this gland." });

})();

/* 12.9 Neuroanatomy: Cortex · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-cortex";
  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 12 - Neuroanatomy of the Cortex , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n12-cortex-01", lec: L, ref: "#overview", src: ["hippo-neuro-Q11"],
    q: "What body parts have the largest representations on the sensory homunculus?",
    options: ["Arms and hands", "Legs and feet", "Face and hands", "Trunk and genitals"],
    a: 2, why: "From 12 - Neuroanatomy of the Cortex. The sensory homunculus gives cortex to body parts by receptor density, not size, so the densely innervated face (lips, tongue) and hands (fingertips) get the largest areas of the postcentral gyrus. The motor homunculus follows the same logic for fine movement, and the hands dominate there too. “Arms and hands” fails: the hands are large but the arms are not. “Legs and feet” fails: legs and feet sit on a small strip on the medial surface (ACA territory). “Trunk and genitals” fails: the trunk is tiny; the genitals are represented but small." });

  Q2.sba({ id: "n12-cortex-02", lec: L, ref: "#overview", src: ["hippo-neuro-Q13"],
    q: "Lou had a stroke 1 week ago. You are assessing him at your family clinic and find that he has poor fluency, poor repetition, and poor naming, but can follow commands. Which area of his brain did his stroke most likely affect?",
    options: ["R frontal lobe", "L frontal lobe", "R temporal lobe", "L temporal lobe", "R parietal lobe"],
    a: 1, why: "The findings of poor fluency, repetition, and naming, with preserved command following, would be seen in Broca’s aphasia. Broca’s area is found in the frontal lobe. It is most commonly found in the patient’s dominant hemisphere, which most often is their L hemisphere." });

  // flag: The key stands. Option C was about twice as long as the others, which gave it away. It now uses the wording of 12 - Neuroanatomy of the Cortex: multimodal association areas integrate with past experience and plan a response. Reader report #250.
  Q2.sba({ id: "n12-cortex-03", lec: L, ref: "#overview", src: ["hippo-neuro-Q14"],
    q: "Which of the following statements regarding cerebrum function is TRUE?",
    options: ["The parietal lobe comprises the primary motor cortex and the ventral stream of the visual system", "Occipital seizures often begin with auditory hallucinations and can be triggered by repetitive sounds", "The anterior multimodal association area integrates incoming information with past experience to plan a response", "The function of the neurons in the postcentral gyrus is to send impulses to the spinal cord for motor activity", "The face is mapped most medially on the sensory and motor homunculi"],
    a: 2, why: "The description of the anterior multimodal association area is true. The parietal lobe comprises the somatosensory cortex and the dorsal stream of the visual system. Occipital seizures often begin with visual hallucinations and can be triggered by flashing lights or repeating patterns. The function of the neurons in the precentral gyrus is to send impulses to the spinal cord for motor activity, not the postcentral gyrus; the postcentral gyrus contains the primary somatosensory cortex. The face is mapped more laterally on the sensory and motor homunculi." });

  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: 12 - Neuroanatomy of the Cortex credits the prefrontal cortex with working memory but never names the medial frontal or ventromedial prefrontal cortex. Keying B and C as correct is reasonable, but it rests on treating them as prefrontal subregions, not on anything the note says about them specifically.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 12 - Neuroanatomy of the Cortex , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sata({ id: "n12-cortex-04", lec: L, ref: "#overview", src: ["hippo-neuro-Q48"],
    q: "Which of the following is involved in the formation of memory (multiple correct answers)",
    options: ["Hippocampus", "Medial frontal cortex", "Ventromedial prefrontal cortex", "Amygdala"],
    a: [0, 1, 2, 3], why: "From 12 - Neuroanatomy of the Cortex. Memory is distributed: The hippocampus forms new memories and converts short-term to long-term; bilateral loss (patient H.M.) causes anterograde amnesia. The amygdala, anteromedial to it, has an integral role in emotion, learning and memory. “Medial frontal cortex”. The prefrontal cortex is a multimodal association area responsible for working memory, and association cortex links new input to memories of past experience. All four count." });

  Q2.sba({ id: "n12-cortex-05", lec: L, ref: "#overview", src: ["hippo-neuro-Q49"],
    q: "What type of memory impairments are involved in medial frontal syndrome",
    options: ["Anterograde and retrograde memory", "Utilization behavior", "Abnormal working memory", "Deficient spatial memory"],
    a: 0, why: "Utilization behavior can be found in dorsolateral syndrome, which involves connections between the dorsal lateral prefrontal cortex with the thalamus, hypothalamus, amygdala, and hippocampus. Abnormal working memory can be a result of damaged dorsolateral prefrontal cortex." });

})();

/* 12.10 Cranial Cavity · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-cranial-cavity";
  Q2.sba({ id: "n12-cranial-cavity-01", lec: L, ref: "#skull", src: ["hippo-neuro-Q25"],
    q: "What would you be concerned about if the interventricular foramen become blocked?",
    options: ["Microcephaly", "Meningitis", "Hydrocephalus", "Craniosynostosis"],
    a: 2, why: "If an interventricular foramen became blocked, cerebrospinal fluid could not flow from the lateral ventricles into the third ventricle. Cerebrospinal fluid would continue to form within that ventricle, so the blocked ventricle would swell with fluid - a condition known as hydrocephalus." });

  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 08 - Anatomy of the Cranial Cavity , not transcribed from an answer key. Check it against the lecture before relying on it.; FLAG: The source keyed A, B, E, F; the bank now scores B, E, F.
  // 08 - Anatomy of the Cranial Cavity: CN III, IV, V1 and V2 run in the lateral wall of the cavernous sinus, with the internal carotid and CN VI inside. The optic chiasm is not a content of the sinus, so A is wrong, and the explanation already said so. Reader report #317.
  Q2.sata({ id: "n12-cranial-cavity-02", lec: L, ref: "#skull", src: ["hippo-neuro-Q43"],
    q: "Which of the following structures will be affected by a cavernous sinus thrombus (multiple correct answers)?",
    options: ["Optic chiasm", "CN IV", "CN VIII", "CN V3", "CN V2", "Internal carotid artery"],
    a: [1, 4, 5], why: "From 08 - Anatomy of the Cranial Cavity, and the cavernous sinus note. The contents of the cavernous sinus are the internal carotid artery (with its sympathetic plexus) and CN III, IV, V1, V2 and VI. That is why compression, whether by thrombus, pituitary mass or carotid aneurysm, causes ophthalmoplegia, orbital and facial pain, chemosis and trigeminal sensory loss. “CN IV” (CN IV), “CN V2” (CN V2), “Internal carotid artery” (ICA): all run through the sinus, so all are affected. “Optic chiasm”, optic chiasm: not a content of the sinus. “CN VIII”, CN VIII: runs in the internal acoustic meatus of the posterior fossa. “CN V3”, CN V3: leaves through the foramen ovale and does not pass through the sinus." });

  Q2.sba({ id: "n12-cranial-cavity-03", lec: L, ref: "#skull", src: ["reviews-neuro-Q11"],
    q: "Which meningeal space is implicated in post-meningitis hydrocephalus?",
    options: ["Subdural", "Subarachnoid", "Epidural"],
    a: 1, why: "The deck gives no explanation. Reasoning ours, checked against Anatomy of the Cranial Cavity: CSF lies in the subarachnoid space (between arachnoid and pia) and returns to the venous sinuses through the arachnoid granulations. Meningitis inflames these same layers, so impaired CSF drainage after meningitis is a subarachnoid-space problem. The subdural and epidural spaces are potential spaces that hold no CSF." });

  Q2.sba({ id: "n12-cranial-cavity-04", lec: L, ref: "#skull", src: ["workbook-neuro-Q19"],
    q: "A large blood clot in the cavernous sinus compressed one of the nerves running through the lateral wall of the sinus resulting in numbness of the left upper eyelid, eyebrow, and forehead. Which nerve did it compress?",
    options: ["Optic nerve (CN II)", "Oculomotor nerve (CN III)", "Ophthalmic nerve (CN V1)", "Maxillary nerve (CN V2)", "Abducens nerve (CN VI)"],
    a: 2, why: "Two filters: What runs where — CN III, IV, V1 and V2 run in the lateral wall of the cavernous sinus ; CN VI runs through the sinus; the optic nerve runs above it, carrying visual input from the retina to the LGN of the thalamus. That eliminates “Optic nerve (CN II)” and “Abducens nerve (CN VI)”. What is numb — CN III, IV and VI are motor to the eye, so they cannot cause numbness. V1 (ophthalmic) supplies the upper eyelid, eyebrow and forehead; V2 (maxillary) supplies the cheeks and maxillary teeth." });

  Q2.sba({ id: "n12-cranial-cavity-05", lec: L, ref: "#skull", src: ["workbook-neuro-Q20"],
    q: "A 32-year-old man crashes his car into a pole. His head hits the steering wheel, fracturing his cribriform plate and severing the nerves that pass through it. Which of the following deficits will he have from this specific injury?",
    options: ["Reduced vision", "Impaired sense of smell", "Loss of taste sensation", "Difficulty hearing", "Vertigo"],
    a: 1, why: "Cranial nerve I (olfactory) passes through the cribriform plate of the ethmoid bone and is responsible for smell." });

  // note: LETTER REF
  Q2.sba({ id: "n12-cranial-cavity-06", lec: L, ref: "#skull", src: ["workbook-neuro-Q61"],
    q: "Which of the following separates the two cerebral hemispheres?",
    options: ["Central sulcus", "Longitudinal fissure", "Corpus callosum", "Calcarine sulcus", "Lateral sulcus"],
    a: 1, why: "The longitudinal fissure. “Corpus callosum” is the trap: the corpus callosum connects the hemispheres, it does not separate them." });

})();

/* 12.11 Orbital Anatomy · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-orbit";
  Q2.sba({ id: "n12-orbit-01", lec: L, ref: "#bony-orbit", src: ["hippo-neuro-Q42"],
    q: "If the optic nerve is damaged, which affected artery can lead to blindness?",
    options: ["Middle meningeal artery", "Central retinal artery", "Supratrochlear artery", "Dorsal nasal artery", "Posterior ciliary artery"],
    a: 1, why: "The central retinal artery and vein runs within the sheath of the optic nerve." });

  Q2.sba({ id: "n12-orbit-02", lec: L, ref: "#bony-orbit", src: ["workbook-neuro-Q10"],
    q: "Which of the following is true regarding rods?",
    options: ["They have higher visual acuity than cones", "They are responsible for colour vision", "They are found primarily in the fovea", "They are more sensitive to light than cones", "Their function is tested using a Snellen eye chart"],
    a: 3, why: "Rods are more sensitive to light than cones, hence \"night vision\". Every other option is a cone property: Cones have higher visual acuity, are responsible for colour vision, and are what the Snellen chart tests. The fovea contains primarily cones; the peripheral retina contains primarily rods." });

  // note: LETTER REF
  Q2.sba({ id: "n12-orbit-03", lec: L, ref: "#bony-orbit", src: ["workbook-neuro-Q103"],
    q: "<p>A 15-year-old boy can read a book only when he holds it out as far as his arm reaches. When he brings it close to his face, the print blurs. Distant objects look clear.</p><p>His eyeballs are too __________, so you prescribe __________ lenses, as he has __________.</p>",
    options: ["Long, diverging, myopia", "Short, converging, hyperopia", "Long, diverging, hyperopia", "Short, converging, myopia", "Short, magnifying, presbyopia"],
    a: 1, why: "Near print blurs and distance is clear, so his near vision is the problem: he is far-sighted (hyperopia). The eyeball is too short, so light from a near object would come into focus behind the retina. A converging (plus) lens adds focusing power and brings the image forward onto the retina. A myopic eye is the opposite: too long, clear up close, blurred at a distance, and corrected with a diverging (minus) lens. A myope would bring the book closer, not push it away. So a long eye with diverging lenses can't go with hyperopia, and a short eye with converging lenses can't go with myopia. “Short, magnifying, presbyopia” is excluded by age: presbyopia is the lens stiffening with age, usually after 40, not a 15-year-old's problem." });

  // note: LETTER REF
  Q2.sba({ id: "n12-orbit-04", lec: L, ref: "#bony-orbit", src: ["workbook-neuro-Q12"],
    q: "How would vision be affected if a pituitary tumor compressed the optic chiasm?",
    options: ["Loss of left visual field bilaterally", "Loss of right visual field bilaterally", "Loss of vision in left eye", "Loss of temporal vision bilaterally", "Loss of nasal vision bilaterally"],
    a: 3, why: "Fibres from the nasal half of each retina — which see objects in the temporal visual fields — are the ones that cross at the optic chiasm. Disrupting them therefore produces bitemporal hemianopsia (loss of temporal vision bilaterally). The nasal-retina/temporal-field inversion is the whole trick, and is why “Loss of nasal vision bilaterally” is the trap." });

  // note: LETTER REF
  Q2.sba({ id: "n12-orbit-05", lec: L, ref: "#bony-orbit", src: ["workbook-neuro-Q14"],
    q: "Damage to the inferior temporal lobe is more likely to cause which of the following visual deficits?",
    options: ["Difficulty in perception of objects", "Difficulty in recognizing spatial locations", "Difficulty in recognition of objects", "Both “Difficulty in perception of objects” and “Difficulty in recognition of objects”", "All of the above"],
    a: 3, why: "This requires the dorsal and ventral streams of vision: Stream Route Function Dorsal — the \"where\" pathway occipital → posterior parietal cortex spatial location, and selecting an appropriate action Ventral — the \"what\" pathway occipital → inferior temporal lobe perception and recognition of objects Because the lesion is in the inferior temporal lobe, the ventral system is damaged, so both perception (“Difficulty in perception of objects”) and recognition (“Difficulty in recognition of objects”) of objects are affected — but spatial location (“Difficulty in recognizing spatial locations”) is spared. Hence both “Difficulty in perception of objects” and “Difficulty in recognition of objects”, not “All of the above”." });

  Q2.sba({ id: "n12-orbit-06", lec: L, ref: "#bony-orbit", src: ["workbook-neuro-Q21"],
    q: "Narrowing of which of the following could result in reduced vision in the left eye (from compression of the optic nerve)?",
    options: ["Left Superior orbital fissure", "Right Supraorbital foramen", "Left Optic Canal", "Right Foramen rotundum", "Left Foramen ovale"],
    a: 2, why: "The left optic nerve carries visual input from the retina to the LGN of the thalamus and travels through the optic canal. The foramen roster, which this question and Q19 between them cover: Superior orbital fissure — CN III, IV, V1, VI Supraorbital foramen — a branch of V1 continues through it Foramen rotundum — V2 Foramen ovale — V3" });

  Q2.sba({ id: "n12-orbit-07", lec: L, ref: "#bony-orbit", src: ["workbook-neuro-Q6"],
    q: "If a person has an eyeball that is too long or a lens that is too round, what is their diagnosis?",
    options: ["Presbyopia", "Presbycusis", "Hyperopia", "Hypercusis", "Myopia"],
    a: 4, why: "Myopia (near-sightedness) means you can only focus on close targets. The reason from the geometry: when objects are close they are larger, and their image can make it all the way to the back of a long eyeball; when far away they are too small to reach the retina of a long eye. The four distractors are two matched pairs — eye vs. ear: Hyperopia — far-sightedness; only distant objects focus Presbyopia — age-related, a stiff lens that cannot adjust to close objects Presbycusis — age-related hearing loss of high-pitched frequencies Hyperacusis — over-sensitivity to certain noises" });

  Q2.sba({ id: "n12-orbit-08", lec: L, ref: "#bony-orbit", src: ["workbook-neuro-Q7"],
    q: "If a person has an eyeball that is too short or a lens that is too flat, what kind of lenses do they need in their glasses?",
    options: ["Convex", "Concave", "Bifocal", "Divergent", "Trifocal"],
    a: 0, why: "Convex = convergent lenses help focus the light sooner, which is what a far-sighted person needs to see objects close to themselves. Concave = divergent lenses are for the near-sighted. Note that “Concave” and “Divergent” name the same lens, as do A and \"convergent\"." });

})();

/* 12.12 Neurophysiology: Vision · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-vision";
  Q2.sba({ id: "n12-vision-01", lec: L, ref: "#eye", src: ["hippo-neuro-Q39"],
    q: "A patient presents with bitemporal hemianopia. What is the most probable lesion?",
    options: ["Pituitary tumor", "MCA stroke", "PCA stroke", "Right optic nerve injury"],
    a: 0, why: "Pituitary tumors tend to compress the optic chiasm, affecting the temporal visual fields which are crossing there." });

  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 11 - Neurophysiology of Vision , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n12-vision-02", lec: L, ref: "#eye", src: ["hippo-neuro-Q46"],
    q: "Which component of the eye is responsible for accommodation",
    options: ["The lens and ciliary muscles", "The iris and pupil", "The ciliary muscle and pupil", "The pupil and cornea", "The posterior chamber and fovea"],
    a: 0, why: "From 11 - Neurophysiology of Vision. Accommodation is the lens changing shape to keep the image focused on the retina. The ciliary muscles change its shape through the suspensory fibres. When they contract, the lens rounds up for near vision. When they relax, the lens flattens for distance. “The iris and pupil”: the iris and pupil control how much light enters (the pupillary light reflex), not focus. “The ciliary muscle and pupil”: only half right. The pupil constricts along with accommodation (both are driven by CN III through the ciliary ganglion) but does no focusing itself. “The pupil and cornea”: light passes through the cornea first, but the lecture gives the focusing change to the lens. “The posterior chamber and fovea”: the fovea receives the image, and the posterior chamber is a fluid space." });

  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 11 - Neurophysiology of Vision , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n12-vision-03", lec: L, ref: "#eye", src: ["hippo-neuro-Q47"],
    q: "Which of the following eye pathology is caused by increased intra-ocular pressure compressing axons of retinal ganglion cell",
    options: ["cataract", "Horner syndrome", "Macular degeneration", "Glaucoma", "Myopia"],
    a: 3, why: "From 11 - Neurophysiology of Vision. The lecture defines glaucoma as raised intraocular pressure compressing the axons of retinal ganglion cells, the axons that form the optic nerve. It takes peripheral vision first, giving \"tunnel vision\". ( 06 - Monocular Vision Impairment refines this: glaucoma is the optic neuropathy itself, and it can occur at normal pressure.) “cataract” fails: cataract is clouding of the lens from misfolded proteins. “Horner syndrome” fails: Horner syndrome is a sympathetic-chain lesion (ptosis, miosis, anhidrosis), not a pressure problem. “Macular degeneration” fails: macular degeneration is deposits or new vessels under the fovea, distorting central vision. “Myopia” fails: myopia is a refractive error." });

  Q2.match({ id: "n12-vision-04", lec: L, ref: "#pathways",
    q: "Visual field defects. For each lesion, choose the resulting field defect.",
    options: ["Blindness of the right eye", "Bitemporal hemianopia", "Left homonymous hemianopia", "Right homonymous hemianopia", "Normal visual fields"],
    items: [
      { q: "Optic neuritis of the right optic nerve.", a: 0 },
      { q: "A pituitary adenoma pressing up on the optic chiasm.", a: 1 },
      { q: "A stroke in the right occipital cortex around the calcarine sulcus.", a: 2 },
      { q: "A tumour compressing the left optic tract.", a: 3 }
    ],
    why: "Nasal retinal fibres — which see the temporal fields — cross at the chiasm, so each hemisphere sees the opposite visual field. An optic nerve lesion blinds that eye; a chiasmal lesion takes both temporal fields; any lesion behind the chiasm (optic tract, radiation, V1) gives a contralateral homonymous hemianopia." });

  Q2.sba({ id: "n12-vision-05", lec: L, ref: "#retina",
    q: "Agnes, 74, has macular degeneration damaging her fovea. Which ability will she lose most?",
    options: ["Sharp central detail and colour, such as reading and recognizing faces", "Night vision", "Detection of movement at the edges of vision", "Her pupillary light reflex", "Peripheral vision in dim light, such as walking at dusk without stumbling"],
    a: 0, why: "The fovea holds only cones with small receptive fields: colour and the sharpest vision, but poor in dim light. Losing it ruins reading and face recognition while peripheral, rod-rich vision — sensitive to light, colourless and blurry — continues." });

  Q2.sba({ id: "n12-vision-06", lec: L, ref: "#streams",
    q: "After a stroke in the inferior temporal lobes, Victor can describe the shape and colour of objects and walk around obstacles, but can't recognize his wife's face until she speaks. Which stream is damaged?",
    options: ["Ventral 'what' stream", "Dorsal 'where/action' stream", "The optic tract", "The lateral geniculate nucleus", "The superior colliculus"],
    a: 0, why: "The ventral 'what' stream runs from V1 to inferior temporal cortex and identifies objects and faces; its lesions cause visual agnosia and prosopagnosia. The dorsal stream to parietal cortex handles motion and visually guided reaching; its lesions cause motion blindness and optic ataxia." });

  Q2.sba({ id: "n12-vision-07", lec: L, ref: "#eye",
    q: "Ben, 12, struggles to read the board at school but reads books easily. Which lens corrects him?",
    options: ["A concave (diverging) lens for myopia", "A convex (converging) lens for hyperopia", "A cylindrical lens, because this pattern is early presbyopia", "No lens: this is normal", "A convex lens for myopia"],
    a: 0, why: "Unable to see far but fine near is myopia: the eye focuses distant light in front of the retina, so a concave (diverging) lens moves the focus back. Hyperopia — trouble seeing near — is corrected with a convex lens." });
})();
