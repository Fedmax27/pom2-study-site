/* Week 15 (+ Week 16 Monday, filed as 15.15–15.16) · Neurology (2026-12-11).
   POM2 originals written from the 15.1–15.16 lecture pages. */
(function () {
  const MOV = "w15-movement-disorders", BT = "w15-brain-tumours", ALS = "w15-als",
        EPI = "w15-epilepsy-cases", ATX = "w15-child-ataxia", CSZ = "w15-child-seizures",
        HYP = "w15-infant-hypotonia", GEN = "w15-non-mendelian-genetics",
        INT = "w15-integration-medicine-neurology", VRT = "w15-vertigo", HL = "w15-hearing-loss",
        PO = "w15-pediatric-ophthalmology", RE = "w15-red-eye-ocular-trauma",
        MVL = "w15-monocular-vision-loss", AUT = "w15-autopsy", MAID = "w15-dying-patient-maid";

  /* ---------------------------------------------- 15.1 Movement Disorders */
  qb(MOV, "#vs-et", null,
    "A 58-year-old has shaky hands for 6 years, worst when holding a cup or pouring, in both arms equally, with a “yes-yes” head nod. A glass of wine helps. Finger tapping is fast and full, tone is normal. What is this?",
    ["Essential tremor", "Parkinson's disease", "Drug-induced parkinsonism", "Exaggerated physiological tremor", "Multiple systems atrophy"],
    0,
    "Tremor with <b>posture and action</b>, <b>symmetric</b>, with a head tremor and better with alcohol, and <b>no bradykinesia or rigidity</b> = essential tremor. Parkinson's tremor is asymmetric and at rest, with other parkinsonian signs.");

  qb(MOV, "#vs-et", null,
    "His tremor now makes him spill soup and he wants treatment. He has no asthma. What is the best first choice?",
    ["Propranolol", "Levodopa–carbidopa", "Pramipexole", "An anticholinergic", "Deep brain stimulation"],
    0,
    "Essential tremor is treated once it limits function, with a <b>beta-blocker (propranolol) or primidone</b>. Levodopa and dopamine agonists do nothing for it. Deep brain stimulation is kept for tremor that doesn't respond to medication.");

  qb(MOV, "#vs-parkinsonism", null,
    "A 70-year-old on several medications develops symmetric slowness and stiffness over 2 months. Which drug on her list is the likeliest cause?",
    ["Risperidone", "Salbutamol", "Prednisone", "Levothyroxine", "Ramipril"],
    0,
    "<b>Antipsychotics</b> (and the antiemetics metoclopramide and prochlorperazine) block dopamine receptors and cause parkinsonism, usually symmetric and over a short time. Salbutamol, prednisone and too much thyroid hormone cause tremor, not bradykinesia and rigidity.");

  qb(MOV, "#vs-parkinsonism", null,
    "An 80-year-old started prochlorperazine for dizziness 3 months ago. She now has a masked face, symmetric bradykinesia and rigidity, and a shuffling gait. What is the best next step?",
    ["Stop prochlorperazine", "Start levodopa–carbidopa", "Order an MRI of the brain", "Add an anticholinergic", "Refer her for deep brain stimulation"],
    0,
    "A culprit drug, a short history and symmetric signs = <b>drug-induced parkinsonism</b>. The fix is to stop the drug and see whether the signs go. Levodopa doesn't help a blocked dopamine receptor.");

  qb(MOV, "#treatment", null,
    "Why is levodopa given with carbidopa rather than on its own?",
    ["Carbidopa stops it being converted in the blood", "Carbidopa carries it across the blood–brain barrier", "Carbidopa stimulates dopamine receptors directly", "Carbidopa slows dopamine breakdown in the brain", "Carbidopa prevents peak-dose dyskinesias"],
    0,
    "Dopamine can't cross the blood–brain barrier; <b>levodopa</b> can, but dopa decarboxylase in the blood would convert most of it first. <b>Carbidopa blocks that peripheral enzyme</b> and doesn't enter the brain, so more levodopa gets there. Slowing breakdown in the brain is what MAO-B inhibitors do.");

  qb(MOV, "#treatment", null,
    "A 61-year-old teacher has a year of mild left-hand stiffness and slowness with slightly reduced left arm swing. She works, dresses and cooks without trouble. What do you advise?",
    ["Watch and wait", "Start levodopa–carbidopa now", "MRI to rule out a tumour", "Start propranolol", "Refer her for deep brain stimulation"],
    0,
    "This is early Parkinson's disease, and treatment starts <b>only when symptoms limit function</b>. A typical, gradual, asymmetric story needs no scan. Propranolol is for essential tremor.");

  qb(MOV, "#vs-parkinsonism", null,
    "A 66-year-old has 18 months of a gradually worsening right-hand resting tremor, now with mild slowness on the left too. He takes no dopamine-blocking drugs. What investigation does he need?",
    ["None needed", "MRI brain with contrast", "Non-contrast CT head", "An EEG", "Thyroid function tests and ultrasound"],
    0,
    "A gradual story over a year or more, with <b>asymmetric but bilateral</b> signs and no culprit drug, is Parkinson's disease on clinical grounds. A stroke would be sudden, and a tumour wouldn't take this long or give signs on both sides.");

  qb(MOV, "#parkinsons", null,
    "You move a patient's wrist slowly, then quickly. Which finding fits Parkinson's disease rather than a stroke?",
    ["Stiffness equal at any speed", "Stiffness that rises with speed", "A catch that suddenly gives way", "Floppy tone with brisk reflexes", "Normal tone with an upgoing toe"],
    0,
    "Parkinsonian <b>rigidity is velocity-independent</b>, brought out by having the patient open and close the other hand. Spasticity from an upper motor neuron lesion increases with speed and can give way like a clasp-knife.");

  qb(MOV, "#parkinsons", null,
    "You stand behind a patient and give a firm backward tug at the shoulders. She takes four shuffling steps back before you catch her. What does this show?",
    ["Postural instability", "Normal age-related balance", "Akinesia", "Cerebellar ataxia", "Bradykinesia"],
    0,
    "The <b>Tug (pull) test</b>: one or two steps back is normal; <b>more than two</b>, shuffling backwards or falling without a step means postural instability, the P in T.R.A.P.");

  qb(MOV, "#treatment", null,
    "A 67-year-old has had Parkinson's for 9 years on levodopa. About an hour after each dose her arms and legs writhe restlessly; just before the next dose she freezes and can't get out of her chair. What are the writhing movements?",
    ["Peak-dose dyskinesias", "Wearing off", "Tardive dyskinesia", "Essential tremor", "Drug-induced akathisia"],
    0,
    "Years of levodopa bring <b>motor fluctuations</b>: <b>dyskinesias</b> (mostly chorea) at peak dose, and <b>wearing off</b> (sudden parkinsonism) before the next dose. Tardive dyskinesia follows antipsychotics.");

  qb(MOV, "#treatment", null,
    "A 74-year-old with Parkinson's disease is made nil by mouth before bowel surgery. What should happen to his levodopa?",
    ["Keep giving it on time", "Hold it until he is eating normally again", "Replace it with IV dopamine", "Swap it for an anticholinergic", "Stop it until he is discharged"],
    0,
    "<b>Never stop levodopa suddenly</b>: withdrawal causes a sudden, severe worsening. Patients who are NPO still get it with sips. IV dopamine doesn't cross the blood–brain barrier.");

  qb(MOV, "#treatment", null,
    "Which Parkinson's feature responds least reliably to levodopa?",
    ["Tremor", "Bradykinesia", "Rigidity", "Slowness getting out of a chair", "Small handwriting"],
    0,
    "Levodopa works best on <b>bradykinesia and rigidity</b>; its effect on <b>tremor</b> is variable and it can be resistant. Anticholinergics are the tremor-specific option.");

  qb(MOV, "#psp-msa", null,
    "A 70-year-old has fallen backwards several times in the past year. He can't look up or down when asked, but his eyes move fully up and down when you tilt his head. His neck is stiffer than his limbs, and levodopa did little. What is this?",
    ["Progressive supranuclear palsy", "Multiple systems atrophy", "Parkinson's disease", "Vascular parkinsonism from small strokes", "Essential tremor"],
    0,
    "<b>Vertical gaze palsy</b>, <b>early falls</b>, axial more than limb rigidity and a poor levodopa response = PSP. The doll's-eye movement shows the eye nuclei work: the palsy is <b>supranuclear</b>.");

  qb(MOV, "#psp-msa", null,
    "A 58-year-old has fainted on standing several times, has urinary incontinence and erectile dysfunction, and over a year has developed slurred speech and a wide-based, unsteady gait. What is this?",
    ["Multiple systems atrophy", "Progressive supranuclear palsy", "Parkinson's disease", "Essential tremor", "Drug-induced parkinsonism"],
    0,
    "<b>Autonomic failure</b> (orthostatic hypotension, bladder, erections) plus <b>cerebellar signs</b> = MSA, cerebellar type. Like PSP, it responds poorly to levodopa and progresses faster than Parkinson's disease.");

  qb(MOV, "#classes", null,
    "Two days after a small stroke, a 75-year-old has sudden, violent flinging movements of his whole left arm that knock things off the bedside table. What is this movement?",
    ["Hemiballismus", "Chorea", "Athetosis", "Focal dystonia", "A tic"],
    0,
    "<b>Ballismus</b> is lightning-fast flinging of a whole limb, usually one side. Chorea is fidgety and dance-like, athetosis slow and writhing, dystonia a sustained fixed posture, and a tic an urge that can be held back for a while.");

  /* ---------------------------------------------- 15.2 Brain Tumours */
  qb(BT, "#symptoms", null,
    "A patient with a brain tumour says her headache is worst when she wakes and eases after she gets up. Why mornings?",
    ["CO2 rises in sleep and dilates brain vessels", "Cortisol is lowest first thing in the morning", "The tumour grows fastest overnight", "Blood pressure dips during sleep", "CSF is absorbed faster when upright at night"],
    0,
    "Breathing is shallower in sleep, so <b>CO2 rises</b>, cerebral vessels dilate and the extra blood volume adds to the mass. Lying flat also reduces venous drainage from the head. A tight skull can't absorb either.");

  qb(BT, "#monro-kellie", null,
    "A meningioma grows for years with normal intracranial pressure. Then a small further increase in size brings on headache and vomiting. Why so suddenly?",
    ["Its CSF and venous reserve is used up", "The tumour has turned malignant", "The skull has finally stopped expanding to fit it", "The tumour has started to bleed into itself", "The brain has stopped making CSF"],
    0,
    "<b>Monro-Kellie</b>: brain + blood + CSF in a fixed box. A mass is first compensated by displacing <b>venous blood and CSF</b>; once that reserve is gone, the curve turns steep and a small extra volume sends the pressure up.");

  qb(BT, "#symptoms", null,
    "Which fit raised intracranial pressure? (Select all that apply.)",
    ["Headache worse lying down and with coughing", "Nausea and vomiting", "Hypertension with a slow pulse", "Headache relieved by lying flat", "Low blood pressure with a fast pulse", "A headache that wakes her, eased by ibuprofen"],
    [0, 1, 2],
    "The pressure headache is <b>persistent, progressive and positional</b> (worse lying down, coughing, straining), with vomiting from the medulla's vomiting centre, and the <b>Cushing response</b> is hypertension with reflex bradycardia. It doesn't respond to simple analgesia; better lying flat is a low-pressure headache.");

  qb(BT, "#symptoms", null,
    "A 50-year-old has 3 weeks of a worsening morning headache with vomiting. Her optic discs look normal. What is true?",
    ["Pressure can be high before the discs swell", "Normal optic discs rule out raised pressure", "Without papilledema, migraine is likeliest", "She needs only analgesia and review", "A lumbar puncture is safe before any imaging"],
    0,
    "<b>Papilledema is a late sign</b>; its absence doesn't rule out raised pressure. A new, progressive pressure-type headache needs imaging, and a lumbar puncture below a mass can cause herniation.");

  qb(BT, "#icp", null,
    "A CT shows a large frontal mass. Why is a lumbar puncture to measure opening pressure dangerous?",
    ["It can trigger herniation", "The reading is falsely low with a mass", "The needle can seed tumour cells into the spine", "It raises the pressure further", "It can cause a spinal epidural hematoma"],
    0,
    "With a <b>space-occupying lesion</b>, removing fluid from below lets the brain shift down: herniation. Pressure is measured by a neurosurgical intracranial monitor instead, which can also drain CSF.");

  qb(BT, "#herniation", null,
    "A patient with a large posterior fossa mass suddenly stops breathing and his heart slows. Which herniation is this?",
    ["Tonsillar", "Uncal", "Subfalcine", "Transcalvarial", "Central"],
    0,
    "<b>Tonsillar</b> herniation pushes the cerebellar tonsils into the foramen magnum and <b>compresses the medulla</b>: cardiorespiratory arrest, usually fatal. Uncal herniation gives a third nerve palsy, subfalcine can compress the ACA.");

  qb(BT, "#herniation", null,
    "After uncal herniation from a large hematoma, a survivor has a new homonymous hemianopia. Which artery was compressed?",
    ["Posterior cerebral artery", "Anterior cerebral artery", "Middle cerebral artery", "Anterior choroidal artery", "Basilar artery"],
    0,
    "Downward herniation over the tentorium compresses the <b>PCA</b>, giving an <b>occipital infarct</b> and a field cut. Subfalcine herniation under the falx is the one that compresses the ACA.");

  qb(BT, "#metastases", null,
    "A 68-year-old with 50 pack-years and weight loss has 3 weeks of morning headaches. Contrast MRI shows three round, well-circumscribed enhancing lesions at the grey-white junction. What is most likely?",
    ["Metastases", "Glioblastoma", "Meningiomas", "Primary CNS lymphoma", "Low-grade glioma"],
    0,
    "<b>Multiple, well-circumscribed, avidly enhancing</b> lesions in a smoker = metastases, the commonest brain tumours; lung is the commonest source, then breast, melanoma and renal. Tissue is still needed to confirm.");

  qb(BT, "#mets-treatment", null,
    "Two patients have a newly found brain metastasis. Ana had a focal seizure last night; Ben has had none. Who should start antiseizure medication?",
    ["Ana only", "Ben only", "Both", "Neither", "Both, until surgery"],
    0,
    "Antiseizure drugs are only for patients who <b>have had a seizure</b>; there's no prophylaxis. Ana also can't drive, and the Ministry of Transportation must be notified.");

  qb(BT, "#gliomas", null,
    "A 78-year-old has 2 months of headache and increasing confusion. Contrast MRI shows an irregular ring-enhancing mass with a necrotic centre spreading across the corpus callosum into both frontal lobes. What is it?",
    ["Glioblastoma", "Metastasis", "Meningioma", "Low-grade glioma", "Pilocytic astrocytoma"],
    0,
    "Ring enhancement around a <b>necrotic core</b>, crossing the corpus callosum (a “butterfly”), is almost diagnostic of <b>glioblastoma</b>. A low-grade glioma usually doesn't enhance; metastases are well circumscribed.");

  qb(BT, "#gbm", null,
    "His butterfly tumour is too deep to remove safely. What is the next step after steroids?",
    ["Stereotactic biopsy", "Maximal resection anyway", "Radiation without tissue", "Serial MRI to watch it", "Lumbar puncture for cytology"],
    0,
    "Treatment needs a <b>tissue diagnosis</b>; a deep tumour is sampled by <b>stereotactic biopsy</b> (a frame, a thin needle and a frozen section during the procedure). Radiation never comes before tissue.");

  qb(BT, "#gbm", null,
    "A 60-year-old in good function has an accessible left frontal tumour that looks like a glioblastoma. What is the standard plan?",
    ["Surgery, radiation, temozolomide", "Radiation now, without a tissue diagnosis", "Resection alone, which can cure it", "Biopsy, then serial MRI only", "Chemotherapy alone, avoiding surgery and radiation"],
    0,
    "<b>Maximal safe resection</b>, then <b>radiation with temozolomide</b>. Glioblastoma infiltrates diffusely, so surgery doesn't cure it, but removing all visible tumour improves prognosis; median survival is still about 18 months.");

  qb(BT, "#gliomas", null,
    "Which glioma result predicts the best prognosis?",
    ["IDH-mutant, 1p/19q co-deleted", "IDH wild-type, 1p/19q intact", "IDH wild-type, 1p/19q co-deleted", "IDH-mutant, 1p/19q intact", "Ring enhancement with necrosis"],
    0,
    "<b>IDH mutation</b> and <b>1p/19q co-deletion</b> both predict a better response to treatment; together they define oligodendroglioma, the more favourable glioma. IDH wild-type with 1p/19q intact is the worst.");

  qb(BT, "#lgg", null,
    "A 32-year-old's first seizure leads to an MRI showing a non-enhancing right frontal low-grade glioma. Two years later, follow-up MRI shows it has started to enhance. What does this mean?",
    ["Malignant transformation", "Response to treatment", "Benign calcification", "Bleeding into a cyst", "Expected post-seizure scarring"],
    0,
    "Enhancement usually means <b>high grade</b>, so a low-grade glioma that begins to enhance is transforming, and it's time to treat (biopsy or resection, usually radiation). Clear progression and new symptoms are the other triggers.");

  qb(BT, "#lymphoma", null,
    "A 45-year-old with untreated HIV has a single enhancing lesion deep in the left hemisphere beside the thalamus. Which tumour is most associated with this setting?",
    ["Primary CNS lymphoma", "Glioblastoma", "Meningioma", "Pilocytic astrocytoma", "Oligodendroglioma"],
    0,
    "<b>Primary CNS lymphoma</b> arises from the CNS's own lymphocytes (mostly B-cell non-Hodgkin), is restricted to the CNS and is linked to <b>immunosuppression and HIV</b>, though it is now rising in older immunocompetent people too.");

  qb(BT, "#cases2", null,
    "A 65-year-old has 12 years of steadily worsening apathy, lost his job and marriage, and was treated for depression. A CT after a fall shows a huge, uniformly enhancing frontal mass. What does the long history suggest?",
    ["A benign, slow-growing tumour", "A metastasis from an occult primary", "A rapidly growing glioblastoma", "Primary CNS lymphoma", "A brain abscess"],
    0,
    "The length of the history hints at the type: <b>weeks to months = highly malignant</b>, <b>years = benign or slow</b>. Frontal tumours can present as personality change mistaken for depression or dementia.");

  qb(BT, "#paraneoplastic", null,
    "An 18-month-old develops chaotic, darting eye movements and jerking of the limbs and trunk. Which cancer should be looked for?",
    ["Neuroblastoma", "Small cell lung cancer", "Thymoma", "Ovarian cancer", "Retinoblastoma"],
    0,
    "<b>Opsoclonus-myoclonus</b> in a child is a paraneoplastic syndrome of <b>neuroblastoma</b>. Small cell lung goes with Lambert-Eaton and limbic encephalitis, thymoma with myasthenia, ovarian with cerebellar degeneration.");

  /* ---------------------------------------------- 15.3 Multidisciplinary Care in ALS */
  qb(ALS, "#diagnosis", null,
    "A 58-year-old has 6 months of a weak right hand. The first dorsal interosseous is wasted and fasciculating, yet the reflexes in that arm are brisk and the right toe is upgoing. Sensation and bladder are normal. What is the most likely diagnosis?",
    ["Amyotrophic lateral sclerosis", "Cervical radiculopathy", "Length-dependent peripheral neuropathy", "Multiple sclerosis", "Myasthenia gravis"],
    0,
    "<b>Upper and lower motor neuron signs in the same limb</b> (wasting and fasciculations next to brisk reflexes), with no sensory or bladder involvement, means both motor neurons are dying: ALS. A root or nerve gives lower signs plus sensory loss; MS gives upper signs.");

  qb(ALS, "#diagnosis", null,
    "Which finding argues most strongly against ALS?",
    ["Numbness in both feet", "Fasciculations of the tongue", "A brisk jaw jerk", "Wasting of the hand muscles", "Slurred, nasal speech"],
    0,
    "ALS is <b>purely motor</b>: no real sensory, bladder or coordination problems. Tongue fasciculations (lower), a brisk jaw jerk (upper) and wasting all fit, and bulbar onset is common.");

  qb(ALS, "#diagnosis", null,
    "A neurologist suspects ALS. Which test confirms the diagnosis?",
    ["None; it's a clinical diagnosis", "MRI of the brain and whole spine", "Nerve conduction studies", "Lumbar puncture for CSF protein", "Muscle biopsy showing denervation"],
    0,
    "No blood, CSF or imaging finding proves ALS. It needs a progressive motor history and <b>upper + lower signs in at least two regions</b>; nerve conduction, MRI and CSF are done to rule out mimics such as a demyelinating neuropathy or a structural lesion.");

  qb(ALS, "#treatment", null,
    "A patient with ALS now has morning headaches, orthopnea and shallow breathing. Which treatment does most to extend his life at this stage?",
    ["BiPAP", "Riluzole", "Edaravone", "IV immunoglobulin", "Prednisone"],
    0,
    "Death in ALS is from <b>respiratory failure</b> or aspiration, so <b>BiPAP</b> extends life once breathing fails. Riluzole and edaravone only modestly slow the disease; ALS is not immune-mediated.");

  qb(ALS, "#treatment", null,
    "A patient newly diagnosed with ALS asks what riluzole will do for her. What do you tell her?",
    ["It modestly slows progression", "It restores the lost motor neurons", "It reverses weakness within weeks", "It stops the disease completely", "It is given only once breathing fails"],
    0,
    "<b>Riluzole</b>, an oral glutamate antagonist that reduces excitotoxicity, and IV edaravone, an antioxidant, both <b>slow ALS modestly</b>. There is no cure; the most important treatment is multidisciplinary clinic care.");

  qb(ALS, "#slp", null,
    "A patient with ALS coughs when he drinks water and his voice sounds wet afterwards. Who should assess him first?",
    ["Speech-language pathologist", "Dietitian", "Physiotherapist for chest care", "Occupational therapist", "Social worker"],
    0,
    "Coughing and a wet voice suggest fluid entering the airway. Swallowing assessment (bedside, modified barium swallow, FEES) and texture changes are the <b>speech-language pathologist's</b> job; the dietitian then adapts nutrition and tube feeds.");

  qb(ALS, "#slp", null,
    "Which test shows whether thin liquids are going into his windpipe as he swallows?",
    ["Modified barium swallow", "Esophageal manometry", "Plain barium swallow", "Chest X-ray", "Pulmonary function tests"],
    0,
    "A <b>modified barium swallow</b> watches textures mixed with barium under fluoroscopy, thin liquids first, to catch aspiration (FEES does the same with a scope). Manometry tests esophageal peristalsis, and a plain barium swallow looks for structural esophageal problems.");

  qb(ALS, "#slp", null,
    "A patient with ALS sounds as though he is talking through his nose. What explains this?",
    ["A weak palate can't close off the nose", "A stiff, overactive tongue", "Cerebellar loss of coordination", "Reduced amplitude from basal ganglia loss", "Vocal cord paralysis from the vagus nerve"],
    0,
    "Nasal speech is the <b>flaccid (lower motor neuron)</b> part of ALS dysarthria: the weak palate lets air escape through the nose. The spastic (upper) part sounds stiff and strained; ALS usually mixes both.");

  qb(ALS, "#physio", null,
    "A patient with ALS can now sleep only propped up on three pillows. What does this most likely signal?",
    ["Diaphragm weakness", "Heart failure", "Aspiration pneumonia", "Anxiety at night", "Spasticity of the neck"],
    0,
    "<b>Orthopnea</b> in ALS is a sign of <b>diaphragm weakness</b>. The physiotherapist raises the head of the bed and teaches cough assist; the physician starts BiPAP with respirology.");

  qb(ALS, "#others", null,
    "Which of these is the physician's role in the ALS clinic rather than the physiotherapist's?",
    ["Prescribing BiPAP", "Teaching manual cough assist", "Advising a wedge pillow", "Fitting an ankle-foot orthosis", "Range-of-motion exercises"],
    0,
    "The physiotherapist manages breathing, cough, arms and gait (wedge pillows, cough assist, foot-drop splints, range of motion). <b>Starting and monitoring BiPAP</b> belongs to the physician, with respirology.");

  qb(ALS, "#ot", null,
    "A patient with ALS is too weak to shift his weight in his wheelchair and is developing a sore on his sacrum. Who arranges a tilt-in-space chair?",
    ["Occupational therapist", "Home-care physiotherapist", "Nurse", "Dietitian", "Social worker"],
    0,
    "<b>Wheelchairs, splints and home modifications</b> belong to the occupational therapist. Tilting lets him alternate upright and reclined to relieve pressure. Physiotherapy fits canes and walkers, not wheelchairs.");

  qb(ALS, "#others", null,
    "A patient with ALS is worried about her income, her insurance and getting her will and power of attorney in place. Who on the team helps most?",
    ["Social worker", "Nurse", "Occupational therapist", "Physician", "Dietitian"],
    0,
    "The <b>social worker</b> covers supports, work, income and insurance, wills and powers of attorney, home care and disability funding, and counselling for adjustment and mood. The nurse is the point of contact between visits.");

  /* ---------------------------------------------- 15.4 Epilepsy Cases (in-person) */
  qb(EPI, "#review", null,
    "Why does it matter whether a seizure is focal or generalized? (Select all that apply.)",
    ["Focal onset prompts a search for a structural lesion", "It changes which anti-seizure drug suits", "It shapes the prognosis and surgical options", "Generalized seizures need no EEG", "Focal seizures never recur"],
    [0, 1, 2],
    "Focal onset suggests a <b>lesion</b> (tumour, stroke, scar), so MRI; some narrow-spectrum drugs can <b>worsen generalized epilepsies</b>; and drug-resistant focal epilepsy may be <b>curable with surgery</b>.");

  qb(EPI, "#case1", null,
    "A 54-year-old drying dishes says he feels lightheaded and sweaty, his vision greys, and he slumps to the floor. His wife sees him stiffen for a few seconds. Within a minute he is talking normally. What is most likely?",
    ["Convulsive syncope", "Generalized tonic-clonic seizure", "Focal impaired-awareness seizure", "Psychogenic non-epileptic event", "Hypoglycemia"],
    0,
    "Standing, a <b>prodrome</b> (lightheaded, sweaty, greying vision), a few seconds of stiffening and a <b>rapid, full recovery</b> = syncope. A few jerks happen in syncope too; long post-ictal confusion is what points to a seizure.");

  qb(EPI, "#case1", null,
    "Which feature of a transient loss of consciousness favours a seizure over syncope?",
    ["Long confusion afterwards", "Greying vision just beforehand", "Happening while standing in the heat", "A few jerks while pale and limp", "Sweating and nausea beforehand"],
    0,
    "<b>Post-ictal confusion</b>, a <b>lateral tongue bite</b> and a slow recovery point to a seizure. A prodrome, an upright posture and brief jerks with a quick recovery fit syncope.");

  qb(EPI, "#case1", null,
    "He is now back to normal in the ER. Besides glucose, which test should every patient with an unexplained transient loss of consciousness get?",
    ["ECG", "EEG", "MRI brain", "Lumbar puncture", "Carotid Doppler"],
    0,
    "The dangerous cause of transient loss of consciousness is <b>cardiac syncope</b> (arrhythmia, long QT, heart block), so every patient gets an <b>ECG</b>, with glucose and electrolytes. CT is for a head injury, focal deficit or slow recovery.");

  qb(EPI, "#case2", null,
    "A 24-year-old has his first unprovoked tonic-clonic seizure. The outpatient EEG shows intermittent generalized spike-wave. What does this mean?",
    ["It counts as epilepsy", "A provoked seizure that needs no follow-up", "A focal lesion is likely: he needs an urgent MRI", "A normal variant with no meaning", "The event was probably psychogenic"],
    0,
    "Generalized epileptiform discharges point to a <b>genetic generalized epilepsy</b> with a high chance of more seizures, so one seizure plus this EEG meets the definition of epilepsy and treatment is reasonable.");

  qb(EPI, "#case2", null,
    "In the same young man, the EEG instead showed focal slowing over the left temporal lobe. What does that call for?",
    ["An MRI of the brain", "No further tests; reassure him", "Repeat EEG in a year before acting", "A tilt-table test", "Lumbar puncture to rule out encephalitis"],
    0,
    "<b>Focal slowing</b> means local brain dysfunction, a possible tumour or stroke, so <b>MRI is essential</b>. Focal spikes would also mean focal epilepsy with a high recurrence risk.");

  qb(EPI, "#case2", null,
    "Asked carefully, the same young man admits that for a year he has had sudden jerks at breakfast that make him drop his cup. What does this change?",
    ["It's epilepsy, not a first seizure", "Nothing; the jerks are physiological", "It points to a movement disorder", "It makes cardiac syncope the likeliest cause", "It means the seizure was provoked"],
    0,
    "Earlier unrecognized events, such as <b>morning myoclonic jerks</b> or absences, turn a “first seizure” into <b>epilepsy</b> (think juvenile myoclonic epilepsy), which changes the case for treatment.");

  qb(EPI, "#case3", null,
    "A 28-year-old with epilepsy controlled on phenytoin takes a combined oral contraceptive pill. What is the concern?",
    ["Phenytoin makes the pill fail", "The pill raises phenytoin to toxic levels", "The pill lowers her seizure threshold", "Phenytoin raises her estrogen level", "There is no interaction"],
    0,
    "Phenytoin is a <b>liver enzyme inducer</b>, so the estrogen and progestin are cleared faster and the <b>pill can fail</b>. Carbamazepine, oxcarbazepine and topiramate do the same; with lamotrigine it's the other way round (estrogen lowers lamotrigine).");

  qb(EPI, "#case3", null,
    "Which contraceptive is not weakened by her phenytoin?",
    ["Copper IUD", "Combined pill", "Contraceptive patch", "Vaginal ring", "Progestin-only pill"],
    0,
    "Enzyme inducers speed the breakdown of hormones taken by mouth or through the skin. An <b>IUD</b> (copper or levonorgestrel) or depot medroxyprogesterone avoids the problem, or she can switch to a non-inducing anti-seizure drug.");

  qb(EPI, "#case3", null,
    "She now wants to get pregnant and asks to stop her anti-seizure medication so the baby isn't exposed. What do you advise?",
    ["Keep it, and review the drug with neurology", "Stop it now, before conception", "Stop it for the first trimester only", "Switch to valproate before conceiving", "Stop it once her pregnancy test is positive"],
    0,
    "<b>Don't stop it</b>: uncontrolled tonic-clonic seizures (falls, fetal hypoxia, status, sudden death) are more dangerous than most drugs. Plan with neurology, use the lowest effective dose of a safer drug, and start <b>folic acid before conception</b>. Valproate is the worst in pregnancy.");

  qb(EPI, "#case4", null,
    "After a generalized tonic-clonic seizure, a man holds his right arm internally rotated and can't rotate it outwards. What is the likely injury?",
    ["Posterior shoulder dislocation", "Anterior shoulder dislocation", "Inferior shoulder dislocation", "Rotator cuff tear from the fall", "Todd's paralysis"],
    0,
    "<b>Posterior dislocation</b> is the classic seizure injury: arm held internally rotated, external rotation blocked. It's easy to miss on a single front view, so get an <b>axillary or scapular-Y view</b>.");

  qb(EPI, "#videos", null,
    "Which feature favours a psychogenic non-epileptic event over an epileptic seizure?",
    ["Eyes closed throughout the event", "A bitten side of the tongue", "Onset from sleep", "Confusion for an hour afterwards", "Cyanosis during the event"],
    0,
    "Clues to a non-epileptic event: <b>eyes closed</b>, side-to-side head shaking, pelvic thrusting, waxing and waning movements, long duration, and recall with a quick recovery. A lateral tongue bite, arising from sleep and post-ictal confusion favour epilepsy.");

  /* ---------------------------------------------- 15.5 Child with Ataxia */
  qb(ATX, "#what", null,
    "A 6-year-old sways when sitting and walks with a wide-based, staggering gait, but reaches for toys accurately with each hand. Where is the lesion?",
    ["Cerebellar vermis", "Left cerebellar hemisphere", "Right cerebellar hemisphere", "Dorsal columns of the cord", "Both frontal lobes"],
    0,
    "The midline <b>vermis</b> controls the trunk, so a vermis lesion gives <b>truncal ataxia</b> (can't sit steady, wide-based gait) with good limb coordination. A hemisphere lesion gives limb ataxia.");

  qb(ATX, "#what", null,
    "A 7-year-old overshoots and has an intention tremor when reaching with his left hand; his right hand is normal. Where is the lesion?",
    ["Left cerebellar hemisphere", "Right cerebellar hemisphere", "Left frontal lobe", "Right frontal lobe", "Cerebellar vermis"],
    0,
    "A cerebellar hemisphere controls the limbs on <b>its own side</b>, so left limb ataxia = <b>left hemisphere</b>. A frontal (motor cortex) lesion gives weakness on the opposite side, not dysmetria.");

  qb(ATX, "#causes", null,
    "A 4-year-old had chickenpox 2 weeks ago. Since yesterday she walks as if drunk, with a wide-based gait. She is afebrile, alert and well, with no headache and no injury. What is most likely?",
    ["Post-infectious cerebellar ataxia", "Friedreich ataxia", "Guillain–Barré syndrome", "Cerebellar astrocytoma", "Encephalitis from the varicella virus"],
    0,
    "A virus in the past 1–3 weeks, <b>abrupt onset</b> peaking in a day or two, and a well, afebrile child with no headache = post-infectious cerebellar ataxia, which improves over weeks. Encephalitis brings fever and altered consciousness; a tumour is progressive with headache.");

  qb(ATX, "#management", null,
    "A 3-year-old got into her grandmother's purse an hour ago and is now drowsy and unsteady. Her grandmother takes phenytoin. She is protecting her airway and her vitals are normal. What is the best next step?",
    ["Observe and call Poison Control", "Urgent CT head before anything else is done", "Lumbar puncture", "Send her home with family watching", "Start IV acyclovir"],
    0,
    "Sedating drugs (anti-seizure drugs, alcohol, cough syrup) are a common cause of acute ataxia. An alert child with a clear ingestion can be <b>watched without imaging</b>; <b>Poison Control</b> advises. She can't go home while still sedated.");

  qb(ATX, "#causes", null,
    "A 6-year-old has been getting clumsier with his right hand for 6 weeks and now wakes with headaches and vomits before breakfast. His family has migraines. What next?",
    ["Image his head now", "Reassure: post-viral ataxia", "Start migraine prophylaxis", "Nerve conduction studies", "Review again in a month"],
    0,
    "<b>Progressive</b> ataxia with a <b>morning headache and vomiting</b> is a posterior fossa tumour (medulloblastoma, cerebellar astrocytoma) until imaging says otherwise: it can block the fourth ventricle. Post-infectious ataxia gets better, not worse.");

  qb(ATX, "#causes", null,
    "A 5-year-old suddenly becomes unsteady and vomits a few hours after a chiropractic neck adjustment. What must be ruled out?",
    ["Vertebral artery dissection", "Post-infectious cerebellar ataxia", "Medulloblastoma", "Friedreich ataxia", "Drug intoxication"],
    0,
    "<b>Abrupt</b> ataxia after neck manipulation or a car crash = a can't-miss <b>stroke from vertebral artery dissection</b>. Image the head; ataxia after trauma always gets imaging.");

  qb(ATX, "#imaging", null,
    "Which children with ataxia need head imaging? (Select all that apply.)",
    ["A 5-year-old with ataxia and a new facial droop", "An 8-year-old whose clumsiness has worsened over 2 months", "A 6-year-old who is unsteady after falling off a bike", "An alert 4-year-old who drank a bottle of cough syrup", "A 13-month-old new walker with a wide, normal-for-age gait"],
    [0, 1, 2],
    "Image for ataxia with <b>any other neurologic finding</b>, a <b>subacute course</b> (weeks to months) or <b>trauma</b>. An alert child with a known ingestion can be observed, and a new walker is wide-based at baseline.");

  qb(ATX, "#imaging", null,
    "A 7-year-old has 4 days of fever, headache, vomiting and irritability, resists neck movement and overshoots when reaching. In what order do the tests go?",
    ["Head imaging, then lumbar puncture", "Lumbar puncture, then imaging if abnormal", "EEG, then lumbar puncture", "MRI as an outpatient", "Nerve conduction studies, then an MRI"],
    0,
    "Fever, meningismus and ataxia = possible <b>meningitis or encephalitis</b>, a can't-miss cause. With a focal sign, the head is <b>imaged before the lumbar puncture</b> to make sure there is no focal process.");

  qb(ATX, "#causes", null,
    "A 12-year-old has 3 years of slowly worsening clumsiness, slurred speech and nystagmus. Ankle and knee reflexes are absent. His older sister has the same, and his parents are well. What is the likely diagnosis?",
    ["Friedreich ataxia", "Post-infectious cerebellar ataxia", "Medulloblastoma", "Guillain–Barré syndrome", "Huntington's disease"],
    0,
    "Slowly progressive ataxia, dysarthria, nystagmus and <b>absent reflexes</b>, with an affected sibling and well parents (<b>autosomal recessive</b>) = Friedreich ataxia, a GAA repeat in the frataxin gene.");

  qb(ATX, "#what", null,
    "A 9-year-old has sudden severe spinning, vomits, and can't stand without falling; it worsens when he turns his head. Finger-nose and heel-shin are accurate when he lies still. Which system is most likely failing?",
    ["Vestibular", "Cerebellar vermis", "Cerebellar hemisphere", "Proprioception", "Motor strength"],
    0,
    "Severe <b>vertigo</b>, vomiting and position-induced worsening with normal limb coordination point to the <b>vestibular</b> system, an ataxia mimic. Do the whole neuro exam: weakness and lost proprioception can look like ataxia too.");

  /* ---------------------------------------------- 15.6 Child with Seizures */
  qb(CSZ, "#what", null,
    "A 2-year-old has been having a generalized tonic-clonic seizure for 6 minutes when she reaches the ED. Her airway is supported and her glucose is normal. What now?",
    ["Give a benzodiazepine", "Wait until it has lasted 30 minutes", "Load levetiracetam first", "CT head before any drug", "Give a dextrose bolus"],
    0,
    "A convulsion lasting <b>more than 5 minutes</b> is treated as status epilepticus: it's unlikely to stop on its own and neurons start dying. The 30-minute definition is not the trigger to treat. Benzodiazepines are first line.");

  qb(CSZ, "#management", null,
    "A 4-year-old is still convulsing at 5 minutes and the nurses can't get an IV. Which is the best first drug?",
    ["Intranasal midazolam", "Oral levetiracetam", "Intramuscular phenytoin", "Oral phenobarbital", "Nothing until IV access"],
    0,
    "With no IV, give a benzodiazepine by another fast route: <b>intranasal midazolam</b> or sublingual lorazepam. Repeat every 3–5 minutes and watch the breathing.");

  qb(CSZ, "#management", null,
    "Despite three doses of benzodiazepine, a 6-year-old is still seizing. His airway and blood pressure are supported. What comes next?",
    ["Load levetiracetam IV", "A fourth benzodiazepine dose", "Oral carbamazepine", "A lumbar puncture", "Watch for 10 more minutes"],
    0,
    "After 2–3 failed benzodiazepine doses, move to <b>second line</b>: load an anti-seizure drug IV, most often <b>levetiracetam</b> (or phenytoin/fosphenytoin; phenobarbital in neonates). Still seizing after that = refractory status, ICU.");

  qb(CSZ, "#what", null,
    "A 4-day-old has brief repeated episodes of bicycling legs and eye fluttering, with drops in oxygen saturation. Glucose and electrolytes are normal. Which test confirms what these are?",
    ["EEG", "CT head", "ECG", "Lumbar puncture", "Spine MRI"],
    0,
    "Neonatal seizures are <b>subtle</b>: lip smacking, eye deviation, bicycling, apnea and vital-sign changes, and some are only seen on <b>EEG</b>, which is the test for unclear events and subtle neonatal seizures.");

  qb(CSZ, "#febrile", null,
    "A 2-year-old with an ear infection and fever had one 2-minute generalized seizure. She is back to normal and playing, with no neck stiffness. What is the management?",
    ["Reassure; discharge once at baseline", "Lumbar puncture to rule out meningitis", "EEG before she leaves", "Start a daily anti-seizure medication", "Admit overnight for an MRI and EEG"],
    0,
    "A <b>simple febrile seizure</b> (generalized, under 15 minutes, once in 24 hours, age 6 months to 5 years, normal child) usually needs <b>no work-up</b>: treat the fever's cause, reassure and discharge.");

  qb(CSZ, "#febrile", null,
    "Which features make a febrile seizure complex? (Select all that apply.)",
    ["Jerking of the left side only", "Lasting 20 minutes", "A second seizure the same day", "A temperature of 39.5°C", "Age 18 months", "A sibling with febrile seizures"],
    [0, 1, 2],
    "Complex = <b>focal</b>, <b>over 15 minutes</b>, <b>recurs within 24 hours</b>, a post-ictal focal deficit, or a known neurologic condition. How high the fever is, an age in the 6 month–5 year window and a family history don't make it complex.");

  qb(CSZ, "#febrile", null,
    "After her simple febrile seizure, the parents ask what lies ahead. What do you tell them?",
    ["Another febrile seizure is common; epilepsy is rare", "Another febrile seizure is rare; epilepsy is common", "Both another seizure and epilepsy are likely", "Neither is likely after one simple seizure", "She needs daily medication to prevent another"],
    0,
    "About a third of children have another febrile seizure (30–40%), but <b>fewer than 2% develop epilepsy</b>. No daily medication is needed.");

  qb(CSZ, "#febrile", null,
    "A 13-month-old with a fever had a 5-minute generalized seizure. An hour later she is still drowsy and irritable, with a bulging fontanelle. What is the main concern?",
    ["Bacterial meningitis", "Simple febrile seizure", "Teething fever", "A breath-holding spell", "Benign sleep myoclonus"],
    0,
    "Not returning to baseline, a toxic look or <b>meningeal signs</b> (a bulging fontanelle in an infant) point away from a benign febrile seizure towards <b>meningitis or encephalitis</b>: septic work-up and antibiotics.");

  qb(CSZ, "#evaluate", null,
    "Which test does every seizing child get straight away?",
    ["Bedside glucose", "CT head", "EEG", "Lumbar puncture", "MRI brain"],
    0,
    "Everyone gets ABCs, a <b>bedside glucose</b> and a blood gas with electrolytes: hypoglycemia and hyponatremia are quick, fixable causes. CT, LP and EEG are targeted to the story.");

  qb(CSZ, "#management", null,
    "A 9-month-old fed watered-down formula is seizing. Blood gas: sodium 117 mmol/L (normal 135–145), glucose 4.8 mmol/L (3.3–5.5). Besides a benzodiazepine, what treats the cause?",
    ["3% hypertonic saline", "Normal saline bolus", "IV 10% dextrose", "Calcium gluconate", "Extra free water by mouth"],
    0,
    "Severe <b>hyponatremia</b> is a fixable cause of seizures, treated with <b>3% hypertonic saline</b> IV. The glucose is normal, so dextrose won't help; more free water would lower the sodium further.");

  qb(CSZ, "#management", null,
    "A seizing toddler's glucose is 1.9 mmol/L (normal 3.3–5.5). Why is the dextrose given as D10 rather than D50 through his peripheral IV?",
    ["D50 is hypertonic and harms veins", "D50 overshoots into hyperglycemia", "D10 crosses the blood–brain barrier faster", "D50 lowers the sodium too quickly", "D10 also stops the seizure directly"],
    0,
    "Concentrated dextrose (D25, D50) is <b>hypertonic</b>, so through a peripheral line it causes phlebitis and thrombosis. The rule of 50 gives the same sugar as D10 in a larger volume.");

  /* ---------------------------------------------- 15.7 Infant with Hypotonia */
  qb(HYP, "#differential", null,
    "A 4-month-old with trisomy 21 lies with her limbs hanging loosely and has poor head control, yet she kicks and lifts her arms well against gravity. How is she best described?",
    ["Hypotonic but not weak", "Weak but not hypotonic", "Both hypotonic and weak", "Neither hypotonic nor weak", "Spastic with normal power"],
    0,
    "<b>Hypotonia</b> is low resistance to passive stretch; <b>weakness</b> is low power. Not every floppy infant is weak: central causes such as trisomy 21 lower tone but keep strength against gravity.");

  qb(HYP, "#acute", null,
    "A 3-week-old is brought in suddenly floppy, grey and mottled, with a capillary refill of 5 seconds and a temperature of 38.6°C. What is the commonest cause of this picture?",
    ["Sepsis or meningitis", "Spinal muscular atrophy", "Trisomy 21", "Congenital muscular dystrophy", "Prader-Willi syndrome"],
    0,
    "Acute floppiness is an emergency, and <b>infection</b> is its commonest cause. Start ABCDE (fluid for poor circulation), then the septic work-up and antibiotics. The other options cause chronic hypotonia.");

  qb(HYP, "#acute", null,
    "In the ABCDE of a lethargic, floppy infant, what must be checked and treated at “D”?",
    ["Blood glucose", "Creatine kinase", "TSH", "Ammonia", "Karyotype"],
    0,
    "<b>D is Disability and Dextrose</b>: level of consciousness and blood sugar, and hypoglycemia is treated at once. TSH, ammonia, CK and genetics come later in the work-up.");

  qb(HYP, "#acute", null,
    "A 4-month-old is drowsy and floppy. The father first says she rolled off the couch, then that her brother dropped her. She has a bruise behind the ear. What must be on the differential?",
    ["Non-accidental trauma", "Infant botulism", "Spinal muscular atrophy", "Congenital hypothyroidism", "Prader-Willi syndrome"],
    0,
    "<b>Non-accidental trauma</b> belongs on every acute hypotonia list, and especially when the <b>history doesn't fit or keeps changing</b>. Undress and look for injury (E in ABCDE).");

  qb(HYP, "#exam", null,
    "A 5-month-old is floppy but bright-eyed, smiling and following faces. She can't lift her arms or legs against gravity, her reflexes are absent, and she feeds slowly and breathes with her belly. What is most likely?",
    ["Spinal muscular atrophy", "Trisomy 21", "Hypoxic-ischemic encephalopathy", "Prader-Willi syndrome", "Congenital hypothyroidism"],
    0,
    "<b>Alert, cognition normal, weak against gravity, reflexes absent</b>, with feeding and breathing trouble = a <b>peripheral</b> cause; at the motor neuron, that's spinal muscular atrophy. The others are central causes with normal or brisk reflexes.");

  qb(HYP, "#exam", null,
    "Which findings in a floppy infant point to a central (brain) cause? (Select all that apply.)",
    ["Brisk reflexes with clonus", "Primitive reflexes that haven't faded", "Delay in speech, social and motor skills", "Absent deep tendon reflexes", "Facial weakness and a weak suck", "Bright and alert, with only motor delay"],
    [0, 1, 2],
    "Central: brisk reflexes, persistent primitive reflexes, clonus, <b>global delay</b>, normal strength, often dysmorphic. Peripheral: alert with motor-only delay, true weakness, <b>reduced or absent reflexes</b>, facial, feeding and breathing weakness.");

  qb(HYP, "#history", null,
    "A term baby feeds well for 2 days, then becomes floppy, vomits and grows drowsy. Which kind of cause fits this timing best?",
    ["An inborn error of metabolism", "Hypoxic-ischemic encephalopathy", "Trisomy 21", "Spinal muscular atrophy", "Congenital muscular dystrophy"],
    0,
    "Floppy <b>from birth</b> points to HIE or a chromosomal cause; floppy <b>after the first day</b>, once feeds start, points to a <b>metabolic</b> disorder such as a urea cycle defect. Lost skills later suggest a degenerative disease.");

  qb(HYP, "#workup", null,
    "For that baby, which blood test is most useful next?",
    ["Ammonia", "Creatine kinase", "TSH", "Karyotype", "Hemoglobin A1c"],
    0,
    "<b>Ammonia</b> is the metabolic screen for a <b>urea cycle defect</b>, along with extended electrolytes and specialized metabolic tests. While waiting, give high dextrose to keep the baby anabolic and stop feeds.");

  qb(HYP, "#workup", null,
    "A floppy infant who is weak against gravity, with absent reflexes, has a markedly raised creatine kinase. Where is the problem most likely?",
    ["Muscle", "Anterior horn cell", "Neuromuscular junction", "Brain", "Peripheral nerve"],
    0,
    "<b>CK leaks from damaged muscle</b>, so it is raised in most muscle disorders (the muscular dystrophies). It points to muscle; EMG, biopsy and genetic testing make the specific diagnosis.");

  qb(HYP, "#differential", null,
    "A newborn whose mother has myasthenia gravis is floppy with a weak suck for the first days of life, then recovers. Why?",
    ["Her mother's antibodies", "She inherited a congenital myasthenic gene", "Her mother's medication caused it", "Birth asphyxia injured her brain", "She has spinal muscular atrophy"],
    0,
    "<b>Transient neonatal myasthenia</b>: the mother's antibodies cross the placenta and block the baby's neuromuscular junctions until they clear. Congenital myasthenic syndromes are genetic and don't resolve.");

  qb(HYP, "#exam", null,
    "A floppy 6-month-old has an enlarged liver and spleen. Which group of disorders does this suggest?",
    ["Lysosomal or glycogen storage disorders", "Mitochondrial respiratory chain disorders", "Spinal muscular atrophy", "Chromosomal syndromes such as trisomy 21", "Infant botulism"],
    0,
    "<b>Hepatosplenomegaly</b> suggests stored material: <b>lysosomal or glycogen storage</b> disorders. Heart failure in a floppy infant points to a muscle or mitochondrial disorder instead.");

  /* ---------------------------------------------- 15.8 Non-Mendelian Genetics */
  qb(GEN, "#mito-basics", null,
    "A 30-year-old man has a disease caused by a mitochondrial DNA point mutation. What is the chance he passes it to his children?",
    ["Essentially none", "50% of his children", "All of his children", "Only his daughters", "Only his sons"],
    0,
    "mtDNA comes from the <b>mother</b>: the egg carries many mitochondria, the sperm only a few, and those are lost at fertilization. His sister, if affected, would be the one to pass it on.");

  qb(GEN, "#mito-why", null,
    "A woman carries a mitochondrial DNA point mutation. One of her children is severely affected, one mildly and one not at all. What best explains the range?",
    ["The genetic bottleneck in her eggs", "Anticipation of an unstable repeat", "Incomplete dominance of the allele", "Genomic imprinting", "Random X-inactivation"],
    0,
    "Early oocytes receive only a few mitochondria, which then multiply, so chance decides whether an egg ends up mostly mutant, mixed or mostly normal: the <b>bottleneck</b>. That's why recurrence risk is so hard to predict.");

  qb(GEN, "#mito-why", null,
    "Why do brain, retina, skeletal muscle and heart tend to fail first in mitochondrial disease?",
    ["High energy demand gives a low threshold", "They contain no normal mitochondria at all", "They divide fastest, spreading mutant mtDNA", "Their nuclear genes are mutated too", "They store the most lactate during exercise"],
    0,
    "A tissue fails once its share of faulty mitochondria passes a <b>threshold</b>, and that threshold is lowest in tissues with the <b>highest energy demand</b>. Neurons and muscle don't divide; mutant mtDNA accumulates in them, so the disease worsens over time.");

  qb(GEN, "#mito-clinical", null,
    "A 12-year-old has sensorineural hearing loss, diabetes, short stature and now a hypertrophic cardiomyopathy. Blood lactate is 4.8 mmol/L (normal 0.5–2.2). What is the most likely group of disorders?",
    ["Mitochondrial disorder", "Huntington's disease", "Myotonic dystrophy", "Friedreich ataxia", "Type 1 diabetes with complications"],
    0,
    "Two or more findings in <b>unrelated organs</b> (ear, pancreas, heart) suggest one shared problem: energy supply. <b>Raised lactate</b> fits, because without oxidative phosphorylation pyruvate is shunted to lactate. Genetic panels have largely replaced muscle biopsy.");

  qb(GEN, "#mito-basics", null,
    "A boy's mitochondrial disease is caused by a large mtDNA deletion. Neither parent is affected. What is the recurrence risk for his future siblings?",
    ["Low: deletions usually arise new", "High: deletions pass down the maternal line", "One in four: autosomal recessive", "One in two: autosomal dominant", "Certain for brothers, none for sisters"],
    0,
    "mtDNA <b>deletions and duplications are usually sporadic</b>, arising new in the affected person. Point mutations are maternally inherited, and nuclear-gene mitochondrial disease follows Mendelian rules.");

  qb(GEN, "#mito-nuclear", null,
    "Two healthy parents have two children with a mitochondrial depletion syndrome caused by a nuclear gene. What is the likely inheritance?",
    ["Autosomal recessive", "Maternal (mtDNA)", "Sporadic, arising new", "Autosomal dominant", "X-linked recessive"],
    0,
    "Most mitochondrial proteins, including the machinery that copies mtDNA, are coded by <b>nuclear genes</b>, so these diseases are Mendelian, <b>mostly autosomal recessive</b>. Two affected children of healthy parents fits recessive.");

  qb(GEN, "#hd", null,
    "A 46-year-old has a year of fidgety, jerky movements of her face and limbs, and depression. Her late father had “restless” head movements. Which MRI finding is most likely?",
    ["Atrophy of both caudate nuclei", "Pallor of the substantia nigra", "Atrophy of the cerebellar vermis", "Periventricular white-matter lesions", "Sclerosis of the hippocampus"],
    0,
    "Chorea plus psychiatric symptoms with a dominant family history = <b>Huntington's disease</b>. The <b>caudate shrinks</b>, so the frontal horns look wide and boxy, with cortical atrophy. Nigral pallor is a pathology finding in Parkinson's, not an MRI sign.");

  qb(GEN, "#hd-genetics", null,
    "Her test shows alleles of 42 and 17 CAG repeats (normal 26 or fewer; 36–39 reduced penetrance; 40 or more full penetrance). What does this mean for her and her 20-year-old daughter?",
    ["Confirmed HD; daughter's risk is 50%", "Confirmed HD; daughter's risk is 25%", "Uncertain HD; daughter's risk is 50%", "Uncertain HD; daughter's risk is 25%", "Not HD; daughter not at risk"],
    0,
    "42 is in the <b>full-penetrance</b> range, so it confirms the diagnosis. Huntington's is <b>autosomal dominant</b>: each child has a 50% chance of inheriting the expanded allele.");

  qb(GEN, "#hd-testing", null,
    "Her healthy daughter asks you to order the Huntington's test today so she knows. What do you do?",
    ["Refer for genetic counselling", "Order the test today as asked", "Order an MRI instead of the gene test", "Tell her testing waits for symptoms", "Test her only if she is planning children"],
    0,
    "<b>Pre-symptomatic testing</b> predicts an incurable disease in a healthy person, so it is ordered <b>only after counselling</b> by a geneticist or genetic counsellor (hasty results have led to suicides). Symptomatic patients can be tested by any physician.");

  qb(GEN, "#dm1", null,
    "Both Huntington's disease and myotonic dystrophy show anticipation. From which parent do the big expansions usually come?",
    ["Father for HD; mother for congenital DM1", "Mother for HD; father for congenital DM1", "Father in both diseases", "Mother in both diseases", "Either parent equally in both"],
    0,
    "<b>Juvenile Huntington's</b> usually follows a big jump down the <b>paternal</b> line; <b>congenital myotonic dystrophy</b> (over 1000 CTG repeats) is usually passed on by the <b>mother</b>.");

  qb(GEN, "#dm1", null,
    "A 28-year-old can't let go after shaking your hand. He has a long narrow face, ptosis, frontal balding and his father had cataracts in his 40s. Which complication must be screened for?",
    ["Cardiac arrhythmias", "Chronic kidney failure", "Liver cirrhosis", "Pulmonary fibrosis", "Retinal detachment"],
    0,
    "<b>Myotonia</b> with the typical face and early family cataracts = <b>myotonic dystrophy type 1</b> (a CTG repeat in DMPK). The classic form brings <b>cardiac arrhythmias and conduction defects</b>, so screen the heart.");

  qb(GEN, "#dm1", null,
    "A newborn is profoundly floppy, needs breathing support and has an expressionless face with ptosis and a tented upper lip. What simple step is most likely to point to the diagnosis?",
    ["Shake the mother's hand", "Examine the father for chorea", "Check the baby's ammonia", "Ask about honey in the diet", "Order a karyotype for trisomy 21"],
    0,
    "<b>Congenital myotonic dystrophy</b> comes from a huge CTG expansion, usually passed on by the <b>mother</b>, who may be only mildly affected. Her grip that won't let go (myotonia) is the clue.");

  /* ---------------------------------------------- 15.9 Integration of Medicine and Neurology */
  qb(INT, "#case1", null,
    "A 66-year-old on nivolumab for metastatic melanoma has 3 weeks of weakness: mild bilateral ptosis, weak neck flexion, shoulder abduction and hip flexion 4/5, distal strength 5/5, normal reflexes and sensation. Where is the lesion?",
    ["Neuromuscular junction or muscle", "Compression of the cervical spinal cord", "Several cervical and lumbar nerve roots", "Peripheral nerves", "Both cerebral hemispheres"],
    0,
    "No upper motor neuron signs, so it's lower motor neuron. <b>Proximal weakness with ptosis and normal reflexes and sensation</b> = junction or muscle; a nerve, root or anterior horn problem would drop reflexes or add sensory loss.");

  qb(INT, "#case1", null,
    "His creatine kinase is 7,400 U/L (normal 30–200). What is the most likely diagnosis?",
    ["Checkpoint-inhibitor myositis", "Paraneoplastic cerebellitis", "Chemotherapy neuropathy", "Melanoma in the cervical cord", "Guillain–Barré syndrome"],
    0,
    "A very high CK means <b>muscle injury</b>. Nivolumab (anti-PD-1) and ipilimumab (anti-CTLA-4) <b>release the brake on T cells</b>, which then attack the tumour and sometimes the patient's own muscle, junction, liver, colon or lung.");

  qb(INT, "#case1", null,
    "Oncology plans to start steroids for his myositis. What is the main trade-off?",
    ["Weaker immune attack on the tumour", "Steroids worsen myositis", "Steroids cause a painful neuropathy", "Steroids can trigger a myasthenic crisis", "Steroids raise his CK further"],
    0,
    "Steroids suppress the <b>same immune response</b> that is fighting the tumour, so controlling the autoimmune reaction is weighed against losing cancer control, along with whether to stop the checkpoint inhibitor.");

  qb(INT, "#case1", null,
    "A woman on chemotherapy for breast cancer develops numb, tingling feet. Which way of cancer harming the nervous system is this most likely to be?",
    ["Toxic effect of treatment", "Direct tumour invasion", "Paraneoplastic antibodies", "Checkpoint-inhibitor autoimmunity", "Compression of the spinal cord"],
    0,
    "<b>Chemotherapy neuropathy</b> is very common: a toxic effect of treatment. The other ways are the tumour itself (compression, invasion), paraneoplastic antibodies (limbic encephalitis, dermatomyositis, myasthenia, cerebellitis) and checkpoint-inhibitor autoimmunity.");

  qb(INT, "#case2", null,
    "A healthy 50-year-old has 2 months of breathlessness that is much worse lying flat; she now sleeps in a recliner. Heart and lung exams, echo, stress test and upright pulmonary function tests are normal. What is the likely diagnosis?",
    ["Bilateral phrenic neuropathy", "Heart failure", "Asthma", "Panic disorder with nocturnal attacks", "Recurrent small pulmonary emboli"],
    0,
    "Breathless <b>only when supine</b>, with the heart excluded, means <b>diaphragm weakness</b>. Upright, the intercostals take over, which is why upright tests are normal; supine tests are much worse.");

  qb(INT, "#case2", null,
    "Why does diaphragm weakness cause breathlessness mainly when lying flat?",
    ["The diaphragm does most of the work supine", "Lying flat compresses the phrenic nerves", "Fluid shifts into the lungs when supine", "Lying flat narrows the upper airway", "The intercostals are paralysed when supine"],
    0,
    "Lying flat, breathing depends on the <b>diaphragm pushing the abdominal contents down</b>; upright, gravity helps and the intercostal muscles share the load. Fluid shifting into the lungs is the heart-failure explanation.");

  qb(INT, "#case2", null,
    "Respiratory muscle weakness is worked up like any weakness. Which level does not cause it?",
    ["Brachial plexus", "Anterior horn cells", "Neuromuscular junction", "C3–C5 nerve roots", "High cervical spinal cord"],
    0,
    "Muscle, junction (myasthenia), nerve (phrenic, Guillain–Barré), roots (C3, 4, 5 keep the diaphragm alive), anterior horn (ALS) and high cervical cord can all cause it. The <b>brain and the plexus</b> don't.");

  qb(INT, "#case3", null,
    "A malnourished 50-year-old with alcohol use disorder is given IV dextrose in the ED. Hours later he is confused, can't walk without help and has nystagmus with weak lateral gaze. What should have been given before the dextrose?",
    ["Thiamine", "Vitamin B12", "Folate", "Pyridoxine", "Naloxone"],
    0,
    "<b>Wernicke encephalopathy</b>: confusion, ophthalmoplegia and ataxia from <b>thiamine (B1) deficiency</b>. Glucose switches on metabolism that burns the last thiamine, so give <b>thiamine before glucose</b> whenever nutrition is in doubt.");

  qb(INT, "#case3", null,
    "A 62-year-old vegan has numb feet, lost vibration and joint position sense in the toes and a positive Romberg. MCV 109 fL (normal 80–100). Which deficiency is most likely?",
    ["Vitamin B12", "Thiamine", "Copper", "Vitamin D", "Pyridoxine (B6)"],
    0,
    "A macrocytosis plus <b>dorsal column loss</b> and neuropathy = <b>subacute combined degeneration</b> from B12 deficiency, common in vegans. Classically the corticospinal tracts are involved too.");

  qb(INT, "#case3", null,
    "Four years after gastric bypass, a woman develops a stiff, unsteady gait with lost vibration sense in her feet. Her B12 level is normal. Which deficiency should be checked?",
    ["Copper", "Thiamine", "Vitamin D", "Folate", "Iron"],
    0,
    "<b>Copper</b> is absorbed in the stomach, so deficiency follows bariatric or gastric surgery and causes a <b>myelopathy</b> that looks almost identical to B12's subacute combined degeneration.");

  qb(INT, "#case3", null,
    "A 17-year-old with severe anorexia is fed quickly by nasogastric tube. Two days later she is confused, weak and has a seizure. Phosphate 0.3 mmol/L (normal 0.8–1.5), potassium 2.9 mmol/L (3.5–5.0). How could this have been prevented?",
    ["Refeed slowly; check electrolytes", "Give glucose first, then thiamine", "Feed faster to correct the deficit", "Restrict her fluid intake", "Start a prophylactic anti-seizure medication"],
    0,
    "<b>Refeeding syndrome</b>: calories switch cells back on and electrolytes rush in, so phosphate, potassium and magnesium fall, causing encephalopathy, weakness, seizures and arrhythmias. Prevention is <b>slow refeeding</b> with frequent electrolyte checks and replacement.");

  qb(INT, "#case4", null,
    "A 68-year-old develops sudden non-fluent aphasia and, two days later, a left homonymous hemianopia. Temperature 38.1°C, heart rate 110. What is the most likely mechanism?",
    ["Septic emboli", "A single left MCA infarct", "A tumour in the right occipital lobe", "A multiple sclerosis relapse", "A lacunar stroke"],
    0,
    "Aphasia (left frontal) plus a left hemianopia (right occipital) needs <b>lesions in both hemispheres</b>. Acute and stepwise multifocal deficits mean multiple emboli, and fever and tachycardia point to <b>infective endocarditis</b>.");

  qb(INT, "#case4", null,
    "In that man with suspected endocarditis and a new stroke, which are correct steps? (Select all that apply.)",
    ["Two sets of blood cultures from two sites", "Ask the lab to hold cultures for slow growers", "Transthoracic echo, then transesophageal if negative", "tPA if he arrives within 4.5 hours", "Treat a single positive culture as proof"],
    [0, 1, 2],
    "Endocarditis stroke: <b>no tPA</b> (high bleeding risk); <b>two sets of cultures</b> from two sites (one positive set may be skin contamination); hold them for slow-growing HACEK organisms; TTE then TEE; and look for the source, especially the teeth.");

  qb(INT, "#case4", null,
    "Over 2 months, a 60-year-old develops gradually worsening right hand weakness and then left leg weakness. MRI shows several ring-enhancing lesions in both hemispheres. Which cause fits this time course best?",
    ["Metastases or abscesses", "Atrial fibrillation emboli", "A single large infarct", "Cerebral vasculitis flare", "Libman-Sacks endocarditis"],
    0,
    "Multifocal lesions that are <b>subacute and slowly progressive</b> suggest metastases or abscesses. <b>Acute, stepwise</b> multifocal deficits suggest emboli (atrial fibrillation, infective or non-bacterial endocarditis, cardiac tumour).");

  /* ---------------------------------------------- 15.10 Vertigo */
  qb(VRT, "#apparatus", null,
    "Why does the sudden loss of one vestibular nerve make a person feel the room spinning while sitting still?",
    ["The brain reads it as a head turn", "The damaged nerve fires at a very high rate", "Loose otoconia drift into the semicircular canals", "Fluid builds up in the inner ear", "The eyes lose the ability to fixate"],
    0,
    "Each nerve fires about <b>100 times a second at rest</b>, and the brain reads only the <b>difference</b> between sides. One side going quiet looks exactly like a head turn toward the healthy side, so the patient feels spinning.");

  qb(VRT, "#nystagmus", null,
    "A 40-year-old has sudden vestibular neuritis in the right ear. Which combination do you expect?",
    ["Fast phase to the left; falls to the right", "Fast phase to the right; falls to the left", "Fast phase to the left; falls to the left", "Fast phase to the right; falls to the right", "No nystagmus; falls either way"],
    0,
    "The healthy left side's unopposed input pushes the eyes slowly toward the dead right ear, and the fast phase snaps them back: <b>fast phase away from the bad ear</b>. The same imbalance makes the patient <b>fall toward the bad ear</b>.");

  qb(VRT, "#nystagmus", null,
    "Cold water is run into the left ear of an awake, healthy volunteer lying with the head up 30°. Which way does the fast phase of the nystagmus beat?",
    ["To the right", "To the left", "Upward", "Downward", "There is no nystagmus"],
    0,
    "<b>COWS: Cold Opposite, Warm Same</b>, for the fast phase. Cold lowers the firing of that ear, as if the head turned away, so the eyes drift toward the cold ear and the fast phase beats away. In coma only the slow drift is seen.");

  qb(VRT, "#apparatus", null,
    "Which structures sense that you are accelerating upward in an elevator?",
    ["Utricle and saccule", "Semicircular canals", "Cochlea", "Vestibular nuclei", "Cerebellar flocculus"],
    0,
    "The <b>otolith organs</b> (utricle and saccule) sense <b>linear acceleration and gravity</b>: the otoconia make their gel membrane heavy, so it lags and bends the hair cells. The canals sense rotation; the cochlea is hearing.");

  qb(VRT, "#approach", null,
    "Which symptom in a “dizzy” patient points away from a vestibular cause?",
    ["Losing consciousness", "A spinning sensation", "Nausea and vomiting", "Worse with head movement", "Tinnitus in one ear"],
    0,
    "Vestibular dizziness is episodic <b>vertigo</b>, worse with head movement, with vagal and sometimes cochlear symptoms. <b>Loss of consciousness is not vestibular</b>: think cardiac or neurologic causes.");

  qb(VRT, "#bppv", null,
    "A 62-year-old has 15-second spells of spinning when she rolls over in bed or looks up at a shelf. Her hearing is normal. The Dix-Hallpike is positive on the right. What is the best treatment?",
    ["Epley maneuver in clinic", "Daily betahistine", "A course of oral steroids", "Vestibular sedatives for months", "Labyrinthectomy"],
    0,
    "Brief positional vertigo with normal hearing = <b>BPPV</b>, from loose otoconia in the posterior canal. The <b>Epley maneuver</b> walks them back into the utricle: one session works in about 80%, three in 95%. Sedatives only blunt the symptoms.");

  qb(VRT, "#bppv", null,
    "Which features of the nystagmus on a Dix-Hallpike fit posterior canal BPPV? (Select all that apply.)",
    ["A few seconds' delay before it starts", "A torsional beat", "It fades within about 20 seconds", "It gets stronger each time it's repeated", "Each eye beats in a different direction", "It lasts as long as the head stays down"],
    [0, 1, 2],
    "Posterior canal BPPV: <b>latency</b>, <b>torsional</b> nystagmus, <b>limited duration</b>, reversal on sitting up, <b>fatigue</b> with repeats, and conjugate (both eyes get the same signal).");

  qb(VRT, "#bppv", null,
    "Why is BPPV almost always in the posterior semicircular canal?",
    ["It is the lowest canal", "It has the most hair cells", "It is the canal closest to the cochlea", "It has no cupula to stop particles moving", "It is the canal most exposed to head trauma"],
    0,
    "Loose otoconia sink: the <b>posterior canal is the lowest</b> when upright and lying, so debris enters through the common crus and gets stuck there. The lateral canal is a rare site, the superior very rare.");

  qb(VRT, "#meniere", null,
    "A 45-year-old has had several attacks of vertigo lasting 2–3 hours, each with roaring tinnitus and fullness in the left ear. Between attacks her low-frequency hearing on the left comes and goes. What is the most likely diagnosis?",
    ["Menière's disease", "BPPV", "Vestibular neuritis", "Vestibular schwannoma", "Superior canal dehiscence"],
    0,
    "Episodic vertigo lasting <b>minutes to hours</b>, <b>fluctuating low-frequency sensorineural loss</b>, tinnitus and aural fullness = Menière's disease, from endolymphatic hydrops. BPPV lasts seconds; neuritis lasts days.");

  qb(VRT, "#meniere", null,
    "What is the first-line management for her Menière's disease?",
    ["Low-salt diet and less caffeine", "Labyrinthectomy", "Intratympanic gentamicin injections", "Vestibular neurectomy", "The Epley maneuver done in clinic"],
    0,
    "Start <b>non-ablative</b>: salt restriction, cutting caffeine and stress, vestibular suppressants for attacks, diuretics or betahistine; this controls vertigo in about 80%. Gentamicin and surgery destroy balance function and are kept for failures.");

  qb(VRT, "#neuritis", null,
    "Ten days after a cold, a 35-year-old has had 3 days of constant spinning and vomiting with direction-fixed horizontal nystagmus. Her hearing is normal. What is the most likely diagnosis?",
    ["Vestibular neuritis", "Viral labyrinthitis", "Menière's disease", "BPPV", "Vestibular schwannoma"],
    0,
    "Sudden vertigo lasting <b>days</b> after a respiratory infection with <b>hearing spared</b> = vestibular neuritis. If hearing loss and tinnitus come with it, it's labyrinthitis. A posterior fossa stroke is the main thing to exclude.");

  qb(VRT, "#neuritis", null,
    "A patient with vestibular neuritis is seen on day 2 of symptoms. Which treatment helps most?",
    ["Oral steroids", "Oral antiviral drugs", "The Epley maneuver", "Vestibular sedatives for several months", "IV antibiotics"],
    0,
    "<b>Oral steroids</b> help if started early (the first 72 hours), with short-term anti-emetics and vestibular sedatives. Antivirals don't help, and long-term sedatives slow the brain's compensation.");

  qb(VRT, "#neuritis", null,
    "After 3 weeks of IV gentamicin for a perforated bowel, a 70-year-old never felt spinning, but now is unsteady in the dark and says the world bounces as he walks. What happened?",
    ["Loss of both vestibular organs", "Posterior canal BPPV", "Menière's disease", "Vestibular neuritis in the right ear", "A small stroke in the cerebellum"],
    0,
    "Systemic aminoglycosides damage <b>both ears equally</b>, so there's no left–right imbalance: <b>no vertigo or nystagmus</b>, just disequilibrium and <b>oscillopsia</b>. It's usually permanent; stop the drug.");

  qb(VRT, "#sscd", null,
    "A 38-year-old says loud sounds make the world move, and she can hear her own footsteps and even her eyes moving. What is the likely cause?",
    ["Superior canal dehiscence", "Menière's disease", "Vestibular schwannoma", "Otosclerosis of the stapes", "Vestibular neuritis"],
    0,
    "A hole in the bone over the <b>superior canal</b> makes a third window into the inner ear: vertigo from loud sounds or pressure, and <b>autophony</b> (hearing her own voice, footsteps, eyes). Fine-cut temporal bone CT shows it.");

  qb(VRT, "#sscd", null,
    "Why does a vestibular schwannoma usually not cause vertigo, even though it grows on the vestibular nerve?",
    ["The brain adapts to slow growth", "It never affects vestibular fibres", "It damages both ears at once", "It blocks vertigo signals in the brainstem", "Its fluid cushions the nerve"],
    0,
    "The loss is so <b>gradual</b> that the brain keeps up. Vestibular schwannoma presents with <b>progressive one-sided sensorineural hearing loss and tinnitus</b> instead (15.11).");

  /* ---------------------------------------------- 15.11 Hearing Loss */
  qb(HL, "#sound", null,
    "Why does a broken ossicular chain cause hearing loss even though the cochlea is healthy?",
    ["Air barely moves the cochlear fluid", "The ossicles hold the hair cells in place", "The ossicles carry the nerve signal to the brain", "The eardrum stops vibrating", "The Eustachian tube can't open"],
    0,
    "The ossicles <b>concentrate the eardrum's force onto the small oval window</b>, turning air pressure into enough mechanical pressure to move the cochlear fluid. Lose them and sound can't reach the cochlea: a conductive loss.");

  qb(HL, "#cochlea", null,
    "Why do ageing and noise take the high frequencies first?",
    ["High pitches sit at the base, which wears most", "High-frequency hair cells are fewer and larger", "Low frequencies travel through bone instead", "The apex of the cochlea has a better blood supply", "The auditory cortex loses the high pitches first"],
    0,
    "The cochlea is <b>tonotopic</b>: the stiff <b>base</b> is tuned to high frequencies and the floppy apex to low. Every sound passes the base first, so it takes the most wear, which is why presbycusis and noise loss start high.");

  qb(HL, "#history-exam", null,
    "A 30-year-old has had a muffled right ear for 2 days since a cold. Weber lateralizes to the right; Rinne on the right is bone louder than air, and normal on the left. What is this?",
    ["Right conductive loss", "Right sensorineural loss", "Left conductive loss", "Left sensorineural loss", "Normal hearing"],
    0,
    "<b>Weber goes to the conductive ear</b>, and <b>bone > air on Rinne</b> means conductive loss in that ear. After a cold this is likely middle-ear fluid, usually benign.");

  qb(HL, "#snhl", null,
    "A 50-year-old wakes with his right ear “dead” and ringing. The canal and eardrum look normal. Weber lateralizes to the left; Rinne is air louder than bone in both ears. What is the best next step?",
    ["Urgent audiogram and steroids", "Reassure him that it will settle by itself", "Decongestant and review in 6 weeks", "Oral antibiotics for otitis media", "Syringe the ear to remove wax"],
    0,
    "Weber to the good ear with a normal Rinne = <b>right sensorineural</b> loss. A <b>sudden</b> sensorineural loss is an otologic emergency: urgent ENT, audiogram, MRI, and oral and/or intratympanic <b>steroids started early</b>; 60–80% recover.");

  qb(HL, "#snhl", null,
    "A 52-year-old has 2 years of slowly worsening hearing and tinnitus in the left ear only. The audiogram shows a left sensorineural loss; the right is normal. Which diagnosis must be excluded?",
    ["Vestibular schwannoma", "Presbycusis", "Otosclerosis", "Otitis media with effusion", "Impacted wax"],
    0,
    "<b>Asymmetric sensorineural loss</b> needs a gadolinium MRI for a <b>vestibular schwannoma</b>, the commonest cerebellopontine angle lesion. Presbycusis is symmetric; otosclerosis, effusion and wax are conductive.");

  qb(HL, "#snhl", null,
    "A 52-year-old who spent 30 years in a sawmill has an audiogram with a dip at 4000 Hz in both ears. His 78-year-old father's audiogram slopes down smoothly at the high frequencies in both ears. What are their diagnoses?",
    ["Noise-induced loss; presbycusis", "Presbycusis; noise-induced loss", "Otosclerosis; presbycusis", "Noise-induced loss; otosclerosis", "Menière's disease; presbycusis"],
    0,
    "Noise over 85 dB gives a classic <b>4000 Hz notch</b> that deepens with years. <b>Presbycusis</b> is symmetric, slowly progressive and slopes down at the high frequencies.");

  qb(HL, "#chl", null,
    "A 34-year-old has slowly worsening hearing in both ears. Her eardrums look normal and she has never had ear infections or trauma. Rinne is bone louder than air on both sides, and the audiogram shows a dip in bone conduction around 2000 Hz. What is the cause?",
    ["Otosclerosis", "Presbycusis", "Cholesteatoma", "Otitis media with effusion", "Vestibular schwannoma"],
    0,
    "<b>Conductive loss with a normal eardrum</b> and no infection or trauma = otosclerosis: extra bone fixes the stapes footplate. The bone-conduction dip is <b>Carhart's notch</b>. Treatment is a hearing aid or stapedectomy.");

  qb(HL, "#chl", null,
    "A swimmer has a painful, swollen ear canal with discharge, and pulling the pinna hurts. You can't see the eardrum. Which drops are the safest choice?",
    ["Ciprofloxacin–dexamethasone", "Gentamicin", "Neomycin–polymyxin–hydrocortisone", "Tobramycin–dexamethasone", "Hydrogen peroxide"],
    0,
    "Bacterial <b>otitis externa</b> (Pseudomonas most often): clean, acidify and use antibiotic drops. With the drum unseen, a perforation is possible, so avoid aminoglycoside drops; <b>ciprofloxacin–dexamethasone isn't ototoxic</b>.");

  qb(HL, "#history-exam", null,
    "On pneumatic otoscopy, a child's eardrum doesn't move when you puff air at it. What does this suggest?",
    ["Fluid behind the eardrum", "A normal middle ear", "Wax against the eardrum", "A blocked ear canal opening", "Sensorineural hearing loss"],
    0,
    "A normal eardrum moves with a puff of air; <b>fluid behind it stops it moving</b>. That's how otitis media with effusion, often silent and underdiagnosed, is found.");

  qb(HL, "#chl", null,
    "A 4-year-old has had fluid behind both eardrums for over 3 months without pain or fever. Her daycare says her speech is behind. What is the next step?",
    ["A formal hearing test", "A course of oral antibiotics", "CT of the temporal bones", "A steroid nasal spray", "Recheck her in a year"],
    0,
    "Bilateral effusion for <b>3 months</b> means a <b>hearing test</b>. Ear tubes are considered for bilateral effusion over 3 months with hearing loss, or persistent fluid with speech delay.");

  qb(HL, "#chl", null,
    "A blow from the front fractures the temporal bone through the otic capsule. What is expected?",
    ["Sensorineural loss; facial nerve at risk", "Conductive loss; facial nerve at risk", "Sensorineural loss; trigeminal nerve at risk", "Conductive loss; trigeminal nerve at risk", "Hearing spared; no nerve at risk"],
    0,
    "A <b>transverse</b> fracture (front–back force, 20%) crosses the inner ear: <b>sensorineural</b> loss with less recovery, and facial nerve injury in half. The commoner longitudinal fracture disrupts the canal and ossicles: conductive loss.");

  qb(HL, "#snhl", null,
    "Which drug's ototoxicity is usually reversible when it is stopped?",
    ["Aspirin", "Gentamicin", "Cisplatin", "Carboplatin", "Vincristine"],
    0,
    "<b>Aspirin and quinine</b> cause reversible hearing loss (macrolides, temporary). Aminoglycosides and platinum chemotherapy kill hair cells, usually for good.");

  qb(HL, "#snhl", null,
    "A child born deaf develops trouble seeing at night and a narrowing visual field in her teens. Which syndrome is this?",
    ["Usher syndrome", "Pendred syndrome", "Alport syndrome", "Waardenburg syndrome", "Jervell and Lange-Nielsen syndrome"],
    0,
    "Syndromic deafness: <b>Usher</b> + retinitis pigmentosa; Pendred + a thyroid defect; Alport + kidney disease; Waardenburg + pigment changes; Jervell and Lange-Nielsen + long QT. Most congenital deafness is non-syndromic.");

  qb(HL, "#history-exam", null,
    "A 60-year-old has a deep ache in his left ear for a month. The ear canal, eardrum and hearing are normal. What should you do?",
    ["Examine his throat, tongue and teeth", "Prescribe antibiotic and steroid ear drops", "Treat for acute otitis media", "Order an audiogram", "Reassure him and review again in 3 months"],
    0,
    "With a normal ear, think <b>referred otalgia</b>: the T's are <b>teeth, tongue, tonsils, TMJ and throat</b>. Look there for the source.");

  qb(HL, "#cochlea", null,
    "A cochlear implant can restore hearing only if which structure works?",
    ["The auditory nerve", "The inner hair cells", "The ossicles", "The eardrum", "The oval window"],
    0,
    "The implant's electrode sits in the cochlea and <b>bypasses the outer and middle ear and the hair cells</b>, stimulating the auditory nerve directly along its tonotopic map, so it needs a healthy nerve.");

  /* ---------------------------------------------- 15.12 Pediatric Ophthalmology */
  qb(PO, "#amblyopia", null,
    "A 4-year-old fails vision screening in her left eye. Her eyes are straight, the eye exam shows no disease, and the left eye is much more long-sighted than the right. What type of amblyopia is this?",
    ["Refractive (anisometropic)", "Strabismic from a hidden turn", "Form deprivation", "Occlusion from a droopy eyelid", "Bilateral refractive"],
    0,
    "Unequal refractive errors give the brain a clear image from one eye and a blurred one from the other, so the <b>blurrier eye</b> becomes amblyopic. Treatment: <b>glasses</b> plus patching the good eye.");

  qb(PO, "#amblyopia", null,
    "Why does patching the good eye treat amblyopia?",
    ["It makes the brain use the weak eye", "It rests the weak eye so it can heal", "It straightens a turned eye", "It corrects the refractive error in that eye", "It strengthens the weak eye's muscles"],
    0,
    "The weak eye is usually normal; the <b>visual cortex</b> never learned to use it. Covering the good eye makes the brain wire up the weak eye's pathway, which only works while vision is still developing, so early detection decides the outcome.");

  qb(PO, "#amblyopia", null,
    "A 70-year-old with a new sixth nerve palsy sees double, but a 3-year-old with a new inward turn does not. Why?",
    ["The young brain ignores that eye", "Children's eye muscles are more flexible and adapt", "Children can't describe double vision", "Sixth nerve palsy affects both eyes", "The child's other eye compensates"],
    0,
    "A developing brain <b>suppresses the turned eye's image</b>, which avoids double vision but causes amblyopia. A mature brain can no longer switch an eye off, so an adult with a new squint sees double.");

  qb(PO, "#strabismus", null,
    "A 65-year-old with diabetes has double vision worse on looking left. His eyes look straight ahead, but on left gaze the left eye can't move outward. Which nerve is affected?",
    ["Left abducens", "Right abducens", "Left oculomotor", "Right oculomotor", "Left trochlear"],
    0,
    "The angle changes with gaze, so this is <b>incomitant</b> (paralytic) strabismus. The left eye failing to abduct = left lateral rectus, <b>left sixth nerve</b>. Childhood (concomitant) strabismus has the same angle in every direction.");

  qb(PO, "#exam", null,
    "A child fixes on a distant toy. When you cover his left eye, his right eye moves outward to pick up the toy. What does this show?",
    ["The right eye was turned in", "The right eye was turned out", "The left eye was turned in", "The left eye was turned out", "Normal alignment"],
    0,
    "On the <b>cover test</b>, an eye that moves to pick up the target was not on it: the right eye moving <b>outward</b> means it was turned in, a right esotropia. Straight eyes don't move.");

  qb(PO, "#exam", null,
    "A 9-month-old's eyes look turned in. She has wide epicanthal folds, the corneal light reflexes are symmetric, and neither eye moves on the cover test. What do you tell the parents?",
    ["It's pseudostrabismus; no treatment", "It's esotropia; she needs surgery", "It's amblyopia; start patching", "It's a sixth nerve palsy; get an MRI", "It's normal until age 5; recheck then"],
    0,
    "Wide epicanthal folds hide the white on the nose side and fake an inward turn: <b>pseudostrabismus</b>. <b>Symmetric light reflexes</b> and a normal cover test show the eyes are straight.");

  qb(PO, "#management", null,
    "Which children should be referred to ophthalmology? (Select all that apply.)",
    ["A 6-month-old whose eye sometimes drifts in", "A 6-week-old with one eye turned in all the time", "A 2-year-old with nystagmus", "A 4-week-old whose eyes wander now and then", "A 1-year-old with symmetric light reflexes and wide epicanthal folds"],
    [0, 1, 2],
    "Refer an <b>occasional deviation past 3–4 months</b>, a <b>constant deviation at any age</b>, <b>any nystagmus</b> and any abnormal red reflex. Wandering eyes are normal for the first month or two.");

  qb(PO, "#management", null,
    "Parents of a child with amblyopia ask about a private clinic's eye-exercise program. Which treatment has no role?",
    ["Vision therapy", "Patching the good eye", "Glasses for refractive error", "Strabismus surgery", "Removing a cataract"],
    0,
    "Amblyopia and strabismus are treated with <b>patching</b>, <b>glasses</b>, surgery to straighten the eyes, and removing any block such as a cataract. <b>Eye exercises have no role</b>, and they are expensive.");

  qb(PO, "#red-reflex", null,
    "On a Brückner test, a 3-year-old's left red reflex is dimmer than the right. The eyes are straight and there are no dark spots in either reflex. What is the most likely cause?",
    ["Left refractive error", "A right esotropia", "Retinoblastoma in the left eye", "Normal variation that needs no follow-up", "A left corneal abrasion"],
    0,
    "A uniformly <b>dimmer</b> reflex usually means a <b>bigger refractive error</b> in that eye. A brighter reflex marks a turned eye, a dark spot an opacity, a white reflex leukocoria. Any unexplained asymmetry is referred.");

  qb(PO, "#red-reflex", null,
    "A child's red reflexes are equally bright, but in the right one there is a dark spot. What does this suggest?",
    ["An opacity in the visual axis", "A refractive error", "A turned right eye", "Normal variation in fundus pigment", "Optic nerve swelling from pressure"],
    0,
    "A <b>dark spot or haze</b> in an otherwise normal reflex is something in the light's path, front to back: corneal abrasion, hyphema, a cataract that isn't white, vitreous hemorrhage or retinal pigment.");

  qb(PO, "#leukocoria", null,
    "A mother shows you a flash photo where her 14-month-old's right pupil glows white. What do you do?",
    ["Refer to ophthalmology immediately", "Repeat the photo in a month", "Reassure her: a camera artefact", "Patch the left eye", "Review at the next well-baby visit"],
    0,
    "<b>Leukocoria</b> must be referred immediately to rule out <b>retinoblastoma</b>, urgently but without frightening the family. Even physiologic leukocoria (light hitting the optic nerve head) still needs a full eye exam.");

  qb(PO, "#retinoblastoma", null,
    "A 10-month-old has retinoblastoma in both eyes. Neither parent has had eye cancer. What does this most likely mean?",
    ["A new germline mutation", "Two somatic hits in one retinal cell", "A parent must carry the mutation", "Maternal mitochondrial inheritance", "No risk to his future children"],
    0,
    "<b>Bilateral = germline</b>: one bad RB1 copy in every cell, so a single extra hit in any retinal cell starts a tumour, often in both eyes. Most germline mutations are <b>new</b>, so most bilateral children have no family history.");

  qb(PO, "#retinoblastoma", null,
    "Why do survivors of bilateral retinoblastoma face a lifelong risk of other cancers?",
    ["Every cell carries one faulty RB1 copy", "Chemotherapy always causes leukemia later", "The tumour seeds cells around the body", "Both eyes were removed", "Retinoblastoma usually recurs in adults"],
    0,
    "Germline carriers have a faulty <b>RB1 tumour suppressor in every cell</b>, so one more hit anywhere can start a second primary cancer. They die more often of a second cancer than of the retinoblastoma.");

  /* ---------------------------------------------- 15.13 Red Eye and Ocular Trauma */
  qb(RE, "#approach", null,
    "A red eye shows a ring of deep redness hugging the edge of the cornea. Where is the problem most likely to be?",
    ["Cornea, iris or angle", "Conjunctiva only", "Under the conjunctiva (bleed)", "Eyelid margins", "Tear film (dry eye)"],
    0,
    "<b>Ciliary flush</b> is dilation of the deep vessels around the limbus, which supply the cornea's edge, iris and ciliary body: keratitis, uveitis or glaucoma, so refer. Conjunctivitis reddens surface vessels and often spares the limbus.");

  qb(RE, "#lids-conjunctiva", null,
    "A week after a cold, a 28-year-old's right eye became red and then the left. Both are watery, itchy and gritty, and she has a tender node in front of her ear. Vision is normal. What is the management?",
    ["Hygiene and cool compresses only", "Fluoroquinolone antibiotic drops", "Steroid drops to settle the swelling", "Same-day ophthalmology referral", "An oral antiviral such as acyclovir"],
    0,
    "<b>Viral (adenoviral) conjunctivitis</b>: after a cold, watery, spreads to the other eye, preauricular node. It's very contagious for about 10–12 days: handwashing, no shared towels, lubricating drops and cool compresses. Antibiotics don't help.");

  qb(RE, "#lids-conjunctiva", null,
    "A 40-year-old has one red eye with thick yellow-white discharge; his lids are glued shut each morning. No itch, vision normal. What is the diagnosis?",
    ["Bacterial conjunctivitis", "Viral conjunctivitis", "Allergic conjunctivitis", "Acute anterior uveitis", "Infected corneal abrasion"],
    0,
    "<b>Mucopurulent discharge</b> with lids crusted shut on waking = bacterial conjunctivitis (staph, then pneumococcus, H. influenzae). It's usually self-limited; fluoroquinolone drops speed it up.");

  qb(RE, "#lids-conjunctiva", null,
    "A 22-year-old develops a red eye with copious pus that built up over less than a day. What is the right management?",
    ["Refer and give systemic antibiotics", "Fluoroquinolone drops, review in a week", "Warm compresses and review in two days", "Antihistamine drops", "Reassure: it's viral"],
    0,
    "A <b>hyperacute</b> purulent conjunctivitis (within 12–24 hours) is <b>gonococcal</b> (or chlamydial) until proven otherwise: refer, start systemic antibiotics (IM ceftriaxone plus azithromycin) and treat sexual partners.");

  qb(RE, "#lids-conjunctiva", null,
    "Every June, a 15-year-old with asthma and eczema gets puffy, intensely itchy eyes in both eyes, with sneezing and an itchy palate. What helps most?",
    ["Antihistamine eye drops", "Fluoroquinolone drops", "Warm compresses each morning", "Steroid drops from his family doctor", "Artificial tears alone"],
    0,
    "Bilateral <b>itch</b>, seasonal, with atopy = <b>allergic conjunctivitis</b>: avoid allergens, use antihistamine or mast-cell-stabilizer drops (olopatadine), and oral second-generation antihistamines if worse. Only ophthalmologists start steroid drops.");

  qb(RE, "#lids-conjunctiva", null,
    "A 70-year-old on warfarin noticed a bright red patch on the white of her eye after lifting heavy boxes. It doesn't hurt, vision and pressure are normal, and the vessels around it look normal. What do you do?",
    ["Reassure her; it clears by itself", "Stop her warfarin until it clears", "Refer to ophthalmology today", "Start antibiotic drops", "Order a CT of the orbits"],
    0,
    "A flat, sharply bordered sheet of blood with no inflammation = <b>subconjunctival hemorrhage</b>, a broken vessel from Valsalva, anticoagulants or hypertension. It's benign and clears on its own.");

  qb(RE, "#lids-conjunctiva", null,
    "An 8-year-old has had a tender, red lump at the edge of her upper lid for 3 days. Vision is normal. What is first-line treatment?",
    ["Warm compresses, several a day", "Oral antibiotics", "Incision and drainage in clinic", "Steroid injection into the lump", "Urgent ophthalmology referral"],
    0,
    "A <b>hordeolum (stye)</b> is a blocked, inflamed oil gland, usually staphylococcal. <b>Warm compresses</b> drain it. Refer if it hasn't settled in 3–4 weeks or blocks the visual axis; a leftover painless nodule is a chalazion.");

  qb(RE, "#cornea", null,
    "A contact lens wearer scratched her eye. Fluorescein shows an epithelial defect and the cornea is otherwise clear. Which treatment is right?",
    ["Fluoroquinolone drops", "Topical anesthetic drops to use at home", "Steroid drops", "Antihistamine drops", "A firm patch and no drops"],
    0,
    "A <b>corneal abrasion</b> gets antibiotic drops, and a contact lens wearer needs <b>Pseudomonas cover</b> (a fluoroquinolone). <b>Never</b> send anyone home with anesthetic drops: they're toxic to the healing epithelium and hide worsening pain.");

  qb(RE, "#cornea", null,
    "Ten days later her pain is worse, light hurts and there is discharge. She has kept sleeping in her lenses. There is ciliary flush and a white spot in the cornea under the defect. What now?",
    ["Refer today", "Continue the same drops", "Add a topical steroid to the drops", "Patch the eye overnight", "Review again in a week"],
    0,
    "A <b>white corneal opacity</b> is an <b>infiltrate</b>: bacterial keratitis, which threatens vision. Stop contact lenses at once and refer; ophthalmology gives intensive antibiotics with close follow-up.");

  qb(RE, "#uveitis-angle-closure", null,
    "A 32-year-old man has a painful red right eye and can't bear light even in a dim room. There is ciliary flush and the slit lamp shows cells in the anterior chamber. He has low back pain and morning stiffness that improve with exercise. What is the diagnosis?",
    ["Anterior uveitis", "Acute angle-closure glaucoma", "Bacterial conjunctivitis", "Scleritis", "Subconjunctival hemorrhage"],
    0,
    "Photophobia, ciliary flush and <b>cells in the chamber</b> = anterior uveitis (iritis); with inflammatory back pain think <b>HLA-B27</b> and the PAIR diseases. Refer urgently to ophthalmology.");

  qb(RE, "#uveitis-angle-closure", null,
    "Why should a family doctor not start steroid drops for a red eye?",
    ["They risk glaucoma and herpes", "They are too weak to help an inflamed eye", "They cause conjunctivitis", "They make the pupil constrict", "They only work when injected around the eye"],
    0,
    "Only ophthalmologists start topical steroids: they can <b>raise eye pressure</b>, cause <b>cataracts</b> and make an infection such as <b>herpes</b> much worse, so the eye needs monitoring.");

  qb(RE, "#uveitis-angle-closure", null,
    "A 66-year-old long-sighted woman develops a painful left eye with haloes around lights, a brow ache and vomiting while at the movies. The pupil is mid-dilated and fixed, the cornea is hazy, and the pressure is 60 mmHg (normal 10–21). What is this?",
    ["Acute angle-closure glaucoma", "Anterior uveitis", "Migraine with aura", "Bacterial keratitis", "Central retinal artery occlusion"],
    0,
    "A <b>mid-dilated pupil</b>, a <b>rock-hard eye</b> with very high pressure, a hazy edematous cornea, haloes and vomiting = acute angle closure. Refer urgently; the pressure comes down with drops, then a laser iridotomy.");

  qb(RE, "#uveitis-angle-closure", null,
    "Why did her attack start in a dark cinema?",
    ["Her pupil dilated in the dark", "Darkness raises aqueous production", "The eye relaxed after close work", "Darkness constricts the outflow vessels", "Low light raises her blood pressure sharply"],
    0,
    "In a crowded eye (long-sighted, older, thick lens), a pupil <b>mid-dilated in the dark</b> presses on the lens, so aqueous builds up behind the iris and bows it forward until it <b>blocks the angle</b>.");

  qb(RE, "#trauma-exam", null,
    "A child poked in the eye with a stick has a teardrop-shaped pupil pointing at a corneal wound, and fluorescein streams bright green from it. What is the first step?",
    ["Shield and refer now", "A firm pressure patch until morning", "Antibiotic ointment and a patch", "Measure the eye pressure", "Irrigate the eye with saline"],
    0,
    "A <b>peaked pupil</b> and a <b>positive Seidel sign</b> mean an <b>open globe</b>. Touch it as little as possible: pressure can squeeze the contents out. A shield rests on bone, not the eye. Then tetanus, CT for a foreign body and nothing by mouth.");

  qb(RE, "#trauma-cases", null,
    "A man was hammering a steel chisel when something hit his eye. He has a foreign-body feeling and tearing. What must be done before he leaves?",
    ["X-ray or CT of the orbit", "Topical anesthetic drops for home", "Reassure him if vision is normal", "Patch the eye for 24 hours", "Start steroid drops"],
    0,
    "<b>Metal on metal</b> throws high-speed fragments that can enter the globe, so get an <b>x-ray or CT for an intraocular foreign body</b>. Normal vision doesn't rule it out.");

  qb(RE, "#orbit", null,
    "After a punch to the eye, a man has a numb cheek and upper lip and double vision when he looks up. What is the likely injury?",
    ["Orbital floor fracture", "Medial wall fracture", "Superior orbital rim fracture", "Ruptured globe", "Traumatic iritis"],
    0,
    "The thin <b>orbital floor</b> breaks; the <b>infraorbital nerve (V2)</b> runs in it, so the cheek goes numb, and a <b>trapped inferior rectus</b> limits movement, giving incomitant double vision.");

  qb(RE, "#trauma-cases", null,
    "A dog bite has torn the inner third of a toddler's lower lid. Which feature means it must go to oculoplastics?",
    ["Near the inner corner", "Any bleeding from the wound", "The child is under 5", "Bruising spreading across the eyelid", "Swelling of the lid"],
    0,
    "A laceration through the <b>lid margin</b> or near the <b>inner corner</b> can cut the <b>canaliculus</b>; poorly repaired, it leaves a notched lid or chronic tearing because tears can't drain to the nose.");

  /* ---------------------------------------------- 15.14 Monocular Vision Loss */
  qb(MVL, "#approach", null,
    "A patient has lost vision in her right eye only; with the right eye covered she sees normally. Where is the lesion?",
    ["Right eye or right optic nerve", "Optic chiasm", "Left optic tract", "Right occipital lobe", "Left lateral geniculate nucleus"],
    0,
    "Loss in <b>one eye = in front of the chiasm</b>: the eye or its optic nerve. Behind the chiasm, each side carries half the field of both eyes, so lesions there affect both eyes.");

  qb(MVL, "#approach", null,
    "On the swinging flashlight test, both pupils constrict when the light is on the left eye, but both dilate when the light swings to the right eye. What does this show?",
    ["Right retina or optic nerve damage", "Left retina or optic nerve damage", "Right third nerve palsy", "Left third nerve palsy", "A normal response to a bright light"],
    0,
    "Both pupils track the <b>total light signal</b> reaching the brainstem. Swinging to a damaged eye drops the signal, so both dilate: a <b>right relative afferent pupillary defect</b>. A third nerve palsy is an efferent problem in one pupil.");

  qb(MVL, "#approach", null,
    "Which of these does not cause a relative afferent pupillary defect?",
    ["A dense cataract", "Optic neuritis", "Central retinal artery occlusion", "Arteritic ischemic optic neuropathy", "A large retinal detachment"],
    0,
    "An RAPD needs significant <b>retina or optic nerve</b> damage. A cataract blocks light but the eye still signals; it doesn't cause an RAPD (if anything, a dense one can make a small one appear in the other eye).");

  qb(MVL, "#cases", null,
    "A 74-year-old with hypertension lost the vision in his right eye suddenly and painlessly an hour ago; he sees only hand motion. There is a right RAPD, and the retina is pale and white with a cherry-red spot at the macula. What is the diagnosis?",
    ["Central retinal artery occlusion", "Central retinal vein occlusion", "Branch retinal artery occlusion", "Retinal detachment", "Optic neuritis with a swollen disc"],
    0,
    "Sudden painless loss to hand motion, an RAPD and a <b>white retina with a cherry-red spot</b> = CRAO. A branch occlusion would spare part of the field; a vein occlusion gives a swollen, hemorrhagic retina.");

  qb(MVL, "#cases", null,
    "Why does the macula look cherry red in a central retinal artery occlusion?",
    ["The fovea is fed by the choroid", "Blood pools at the fovea", "The macula is bleeding", "The fovea has the thickest inner retina", "Light reflects off a swollen optic disc"],
    0,
    "The central retinal artery feeds the <b>inner retina</b>, which swells and turns white. The fovea has almost no inner retina and lives off the <b>choroid</b>, which still has flow, so it stays red against the pale surroundings.");

  qb(MVL, "#cases", null,
    "Beyond his eye, what does a central retinal artery occlusion mean for that man?",
    ["He has had a stroke", "He has a local eye problem only", "He needs a migraine preventer", "He has glaucoma", "He has a retinal infection"],
    0,
    "CRAO is a form of <b>acute ischemic stroke</b>: send him straight to emergency care and look for the embolic source (carotid atheroma, cardiac valves) and vascular risk factors.");

  qb(MVL, "#cases", null,
    "A 72-year-old suddenly loses vision in his left eye. For weeks he has had headaches, pain when chewing, a tender scalp and aching shoulders. ESR 92 mm/h (normal under 20). What is the next step?",
    ["High-dose steroids now", "Temporal artery biopsy first", "MRI brain first", "Aspirin and observation", "Wait for the CRP result"],
    0,
    "Jaw claudication, scalp tenderness, PMR symptoms and a high ESR = <b>giant cell arteritis</b>. With visual symptoms give <b>high-dose IV steroids now</b> to save the other eye; the biopsy is arranged but never delays treatment.");

  qb(MVL, "#cases", null,
    "A 27-year-old woman has 3 days of blurred vision in her right eye with pain on moving it. Acuity is 20/80 with a right RAPD; the front of the eye and the disc look normal. What is the most useful next test?",
    ["MRI of the brain", "ESR and CRP", "Temporal artery biopsy", "Carotid Doppler", "Eye pressure measurement"],
    0,
    "A young woman with painful monocular loss and an RAPD = <b>optic neuritis</b>; the disc is often normal (retrobulbar). <b>MRI</b> looks for multiple sclerosis, and neurology follows. ESR and biopsy are for GCA in older patients.");

  qb(MVL, "#cases", null,
    "A healthy 56-year-old sees flashing lights in his right eye, then a shower of black dots, then a dark curtain over part of his vision. It's painless and acuity is 20/20. What is the diagnosis?",
    ["Retinal detachment", "Migraine aura", "Central retinal artery occlusion", "Occipital lobe stroke", "Acute angle closure"],
    0,
    "<b>Flashes</b> (retina pulled or torn), <b>floaters</b> (blood from the tear) and a <b>curtain</b> (detached retina) = retinal detachment. Acuity stays normal while the macula is attached; refer promptly for surgery.");

  qb(MVL, "#cases", null,
    "A 74-year-old with 30 years of poorly controlled type 2 diabetes suddenly can only see hand motion in her left eye. It's painless, the red reflex is dull, and the pressure is normal. What is the most likely cause?",
    ["Vitreous hemorrhage", "Central retinal artery occlusion", "Wet macular degeneration", "Acute angle closure", "Optic neuritis"],
    0,
    "Proliferative diabetic retinopathy grows fragile new vessels that bleed into the vitreous, <b>dulling the red reflex</b> (the media aren't clear). A retina specialist treats it with panretinal laser.");

  qb(MVL, "#glaucoma", null,
    "At a routine check, a 60-year-old has eye pressures of 25 mmHg in both eyes (normal 10–21) and cup-to-disc ratios of 0.7 right and 0.4 left. He has no symptoms. What do you do?",
    ["Routine referral", "Same-day emergency referral", "Reassure him: pressure is near normal", "Recheck in 5 years", "Start oral acetazolamide yourself"],
    0,
    "A pressure <b>over 21</b> and cups that are <b>large or differ by more than 0.2</b> mean possible open-angle glaucoma: a <b>timely, non-urgent</b> referral. Same-day referral is for a pressure over 30.");

  qb(MVL, "#glaucoma", null,
    "Which statement about open-angle glaucoma is true?",
    ["Pressure can be normal", "A high pressure defines it", "Central vision is lost first", "Drops reverse the lost vision", "It usually makes the eye red and painful"],
    0,
    "Glaucoma is the <b>optic neuropathy</b> (cupping and arcuate field loss); pressure is the main and only treatable risk factor, but <b>normal-tension glaucoma</b> exists. Peripheral vision goes first, silently and permanently.");

  qb(MVL, "#cataract", null,
    "A 71-year-old has a year of gradually blurred vision, glare and starbursts from headlights at night; oddly, he can now read without his glasses. The red reflex is dull. What is the plan?",
    ["Routine referral for surgery", "Same-day referral to ophthalmology", "Drops to clear the clouded lens", "AREDS2 vitamins", "Pressure-lowering drops"],
    0,
    "<b>Cataract</b>: glare, haloes, night-driving trouble and “second sight” (the thickening lens makes the eye more near-sighted). It's the leading cause of reversible blindness, and <b>surgery is the only treatment</b>, a non-urgent referral.");

  qb(MVL, "#amd", null,
    "A 78-year-old notices over 2 days that door frames look wavy and there is a smudge in the centre of her left eye's vision. The macula shows drusen and a patch of blood. What treatment does she need?",
    ["Anti-VEGF injections", "AREDS2 vitamins only", "Cataract surgery", "Laser peripheral iridotomy", "Pressure-lowering drops"],
    0,
    "Sudden <b>central distortion</b> with macular blood = <b>wet</b> macular degeneration: leaky choroidal new vessels. It needs an ophthalmologist for <b>anti-VEGF injections</b> into the eye.");

  qb(MVL, "#amd", null,
    "Her sister has drusen and slowly worsening central vision with no blood or new vessels. She smokes. What helps slow her disease?",
    ["AREDS2; quit smoking", "Anti-VEGF injections now", "Cataract surgery", "Pressure-lowering drops", "Laser treatment to burn away the drusen"],
    0,
    "<b>Dry</b> macular degeneration (drusen, atrophy, about 80%) is slowed with <b>AREDS2 vitamins</b>, good nutrition and <b>no smoking</b>. She checks an Amsler grid at home: new wavy lines may mean it has turned wet.");

  /* ---------------------------------------------- 15.15 Autopsy and Cause of Death */
  qb(AUT, "#authorization", null,
    "A man dies in hospital of a natural illness and his family asks for an autopsy. His daughter held his power of attorney for personal care; his will names his son as estate trustee; his wife is alive. Who authorizes the hospital autopsy?",
    ["His son, the estate trustee", "His daughter, as his attorney", "His wife, as next of kin", "The attending physician", "The coroner"],
    0,
    "The <b>estate trustee</b> authorizes it; only if there isn't one does it pass to the next of kin in order. A <b>power of attorney ends at death</b>, so the daughter can't sign as attorney.");

  qb(AUT, "#types", null,
    "A healthy 40-year-old is found dead at home. His family doesn't want an autopsy. What happens?",
    ["The coroner can order it anyway", "No autopsy can be done without the family", "The next of kin must sign before any autopsy", "The family doctor decides", "Only a hospital pathologist can do it, with consent"],
    0,
    "A sudden, unexpected death goes to the coroner, and a <b>medicolegal autopsy</b> is done under the <b>Coroners Act</b>, so it needs no family authorization. Hospital autopsies need the estate trustee or next of kin.");

  qb(AUT, "#authorization", null,
    "When getting “informed” authorization for a hospital autopsy, what should the family be told? (Select all that apply.)",
    ["Organs such as the brain and heart may be kept for study", "They can restrict the exam or refuse organ retention", "An open-casket funeral is still possible", "Every tissue, including the eyes and spinal cord, is examined routinely", "The results won't be shared with them"],
    [0, 1, 2],
    "Treat it like consent from a living patient: what's examined, possible <b>organ retention</b> (most often brain and heart), the right to set <b>restrictions</b>, and that the incisions are hidden so an <b>open casket</b> is possible. Eyes and cord are examined only when the history points there.");

  qb(AUT, "#coroner", null,
    "Which deaths must be reported to the coroner? (Select all that apply.)",
    ["Pneumonia 3 weeks after a hip fracture from a fall", "A death on a psychiatry ward", "A death where the family questions the care given", "An expected death from metastatic cancer in palliative care", "An expected death from end-stage COPD at home"],
    [0, 1, 2],
    "Call the coroner for any <b>unnatural</b> death (including a late complication of an injury), a death on a <b>psychiatry ward</b>, <b>family concerns about care</b>, a sudden unexpected death, a maternal death, a seizure disorder, or Children's Aid involvement. Expected natural deaths are certified by the doctor.");

  qb(AUT, "#manner", null,
    "An 82-year-old fractures her hip in a fall at home, stays bedbound after surgery and dies of pneumonia three weeks later. What is the manner of death?",
    ["Accident", "Natural", "Undetermined", "Homicide", "Suicide"],
    0,
    "The <b>underlying cause</b> (the hip fracture from a fall) sets the manner, so this is an <b>accident</b>, not a natural death, even though pneumonia killed her. Report it to the coroner, who will complete the certificate if they take the case.");

  qb(AUT, "#mechanism", null,
    "Which entry in Part I of a death certificate will get it sent back?",
    ["Cardiac arrest", "Acute myocardial infarction", "Coronary atherosclerosis", "Pneumococcal pneumonia", "Hepatocellular carcinoma"],
    0,
    "<b>Cardiac arrest</b> is a <b>mechanism</b>: it only says the person died and fits every death. Mechanisms (arrhythmia, respiratory arrest, exsanguination, multiorgan failure, unexplained sepsis) are the commonest reason certificates are returned.");

  qb(AUT, "#causal-chain", null,
    "A man with chronic hepatitis C develops cirrhosis, then a hepatocellular carcinoma, and dies of it. What goes on line I(c), the underlying cause?",
    ["Chronic hepatitis C infection", "Hepatocellular carcinoma", "Liver cirrhosis", "End-stage liver failure from cancer", "Hepatic encephalopathy"],
    0,
    "Part I runs backwards: (a) <b>immediate</b> cause, (b) intermediate, (c) the <b>underlying</b> cause that started the chain. Here: (a) hepatocellular carcinoma, (b) cirrhosis, (c) chronic hepatitis C. The underlying cause is what gets coded.");

  qb(AUT, "#causal-chain", null,
    "A woman dies of metastatic squamous cell carcinoma of the lung. She smoked for 40 years. Where does tobacco smoking go?",
    ["Part II", "Part I(a)", "Part I(b)", "Part I(c)", "Nowhere on the certificate"],
    0,
    "<b>Part II</b> holds conditions that <b>contributed</b> to death but aren't links in the causal chain, often risk factors: smoking for lung cancer, diabetes for atherosclerosis.");

  qb(AUT, "#causal-chain", null,
    "Which cause-of-death entry is written specifically enough?",
    ["Streptococcus pneumoniae pneumonia", "Cardiorespiratory arrest after a long illness", "Multisystem organ failure from sepsis", "Severe chest infection", "Cancer"],
    0,
    "Name the <b>disease and organism and the site</b> for infections, and the <b>site of origin, metastatic site and type</b> for cancers. Arrests and organ failure are mechanisms; “cancer” and “chest infection” are too vague to code.");

  qb(AUT, "#steps", null,
    "Which statement about the autopsy is true?",
    ["Findings need the clinical history", "Every death leaves visible changes", "Eyes and spinal cord are always examined", "An open-casket funeral is impossible afterwards", "Histology is rarely needed"],
    0,
    "The autopsy is an <b>integration</b>, not a reveal: arrhythmias, seizures and toxic deaths can leave little to see, and the pathologist examines what the <b>clinical history</b> asks about. Histology is the workhorse of the additional tests.");

  qb(AUT, "#authorization", null,
    "An autopsy on a 24-year-old who died suddenly while jogging finds an inherited heart muscle disease. Why does this matter beyond the cause of death?",
    ["Relatives can be screened and treated", "It changes the manner to accidental", "It means the coroner must reopen the case", "It makes the death certificate invalid", "It allows the family to sue the hospital"],
    0,
    "Autopsies can find disease the <b>relatives may share</b> (inherited cardiomyopathies and rhythm disorders, familial cancers, chromosomal abnormalities). The report goes back to the family through their doctor so relatives can be screened before the same thing happens to them.");

  /* ---------------------------------------------- 15.16 The Dying Patient and MAiD */
  qb(MAID, "#capacity", null,
    "A 66-year-old can repeat back that his scan shows a tumour and that surgery could cure it, but insists the scan must belong to someone else and refuses. Is he capable of this decision?",
    ["No: he can't appreciate the consequences", "Yes: he understands the information", "Yes: he is simply making an unwise choice", "No: anyone with a brain tumour is incapable", "Only a psychiatrist can say"],
    0,
    "Capacity needs both: <b>understanding</b> the information and <b>appreciating</b> the foreseeable consequences for himself. He understands the facts but can't apply them to himself. The practitioner offering the treatment assesses it.");

  qb(MAID, "#capacity", null,
    "An 80-year-old understands that stopping dialysis will lead to her death within weeks and explains why she wants that. Her family thinks she is wrong. What do you do?",
    ["Respect her decision", "Treat her as incapable", "Ask her daughter to decide", "Apply to the Consent and Capacity Board", "Continue dialysis until she agrees"],
    0,
    "She understands and appreciates, so she is <b>capable</b>. Capacity is about the <b>ability to decide</b>, not whether others agree; a capable patient may make a choice you think is unwise.");

  qb(MAID, "#capacity", null,
    "Who assesses a patient's capacity to consent to a hip replacement?",
    ["The surgeon", "A psychiatrist", "The Consent and Capacity Board", "The family doctor", "The patient's substitute decision-maker"],
    0,
    "Capacity is assessed by the <b>health practitioner offering the treatment</b>, before giving it (it can be delegated). It is <b>specific to the decision</b> and can fluctuate, so it is reassessed.");

  qb(MAID, "#sdm", null,
    "A man is now incapable of a treatment decision. His son holds his power of attorney for property; he has a wife and an adult daughter. There is no guardian or attorney for personal care. Who gives consent?",
    ["His wife", "His son, the attorney for property", "His daughter", "The Public Guardian and Trustee", "The attending physician"],
    0,
    "An attorney for <b>property</b> has no say in treatment. With no guardian or attorney for personal care, the <b>spouse</b> (rank 4) outranks children (rank 5). The Public Guardian and Trustee is the last resort.");

  qb(MAID, "#sdm", null,
    "An incapable woman's power of attorney for personal care names her niece. Her husband disagrees with the niece's decision. Whose decision stands?",
    ["The niece's", "The husband's", "Whichever is more conservative", "The attending physician's", "The Public Guardian and Trustee's"],
    0,
    "An <b>attorney for personal care</b> (rank 2) outranks a spouse (rank 4); only a court-appointed guardian ranks higher. The SDM should decide as the patient would have wanted.");

  qb(MAID, "#code-status", null,
    "Years ago, a woman told her husband she would never want a feeding tube. She now has advanced dementia and can't decide. What role does that earlier wish play?",
    ["It guides her husband, who decides", "It is a binding refusal of consent", "It no longer counts once she is incapable", "It lets the physician decide alone", "It must first be confirmed by a court"],
    0,
    "<b>Advance care planning</b> records wishes, <b>not consent</b>: it can't know the actual illness and options. It prepares the <b>SDM</b>, who gives or refuses the real consent when the time comes.");

  qb(MAID, "#code-status", null,
    "Which of these needs informed consent from the patient or the substitute decision-maker?",
    ["Code status", "A goals-of-care discussion", "Advance care planning", "A palliative performance score", "Symptom screening"],
    0,
    "<b>Code status</b> (which resuscitation the team gives if the heart or breathing stops) is a consent decision. Goals of care and advance care planning are conversations that prepare for consent decisions; the scales are assessments.");

  qb(MAID, "#pathways", null,
    "A 58-year-old is still on chemotherapy for pancreatic cancer but his pain and nausea are hard to control. Can the palliative care team be involved?",
    ["Yes, alongside chemo", "Only once he stops chemotherapy", "Only in his last weeks of life", "Only if he agrees to a DNR order", "Only after he declines MAiD"],
    0,
    "Palliative care improves quality of life for anyone facing a life-threatening illness, and one of the pathways in is <b>alongside treatment</b> for symptoms that are hard to control. It isn't only for the last days.");

  qb(MAID, "#family", null,
    "Which is accurate to tell the family of a dying patient?",
    ["Comfort drugs don't hasten death", "Turning her will hasten death", "Stopping fluids causes painful thirst", "A brief improvement means the plan was wrong", "Comatose patients can't hear you"],
    0,
    "Medications for symptoms keep her comfortable without hastening death; turning relieves pressure and doesn't hurry things; the failing body doesn't feel hunger and thirst as a healthy one would; a <b>temporary improvement is common</b>. Speak to her even if she is comatose.");

  qb(MAID, "#maid-eligibility", null,
    "Which of these people is not eligible for MAiD?",
    ["A capable 17-year-old with terminal cancer", "A capable 80-year-old with advanced ALS", "A capable 45-year-old with severe pain after a spinal cord injury", "A capable 70-year-old with metastatic cancer", "A capable 60-year-old with end-stage heart failure"],
    0,
    "MAiD needs age <b>18 or over</b>, capacity, public health coverage, a <b>grievous and irremediable</b> condition, a voluntary request and informed consent. Death doesn't have to be foreseeable: the spinal cord injury case goes on the second track.");

  qb(MAID, "#maid-safeguards", null,
    "Which MAiD safeguard is available only when natural death is reasonably foreseeable?",
    ["A waiver of final consent", "Two independent assessors", "A written, witnessed request", "Informed consent including palliative options", "Being 18 or older"],
    0,
    "When death is near, the danger is losing capacity before the planned date, so a capable patient may sign a <b>waiver of final consent</b>. The other safeguards apply on both tracks.");

  qb(MAID, "#maid-safeguards", null,
    "Which apply only on the track where natural death is not reasonably foreseeable? (Select all that apply.)",
    ["An assessor with expertise in the condition", "At least 90 days of assessment", "No waiver of final consent", "One independent witness to the request", "Two independent assessors"],
    [0, 1, 2],
    "When death isn't near, the danger is choosing death while suffering could still be relieved, so the law adds <b>expertise</b>, a thorough look at all options, a <b>90-day</b> minimum, and <b>never waives final consent</b>. The witness and two assessors apply to both tracks.");

  qb(MAID, "#objection", null,
    "A physician has a conscientious objection to MAiD. A patient asks her about it. What must she do?",
    ["Make a timely, effective referral", "Provide MAiD regardless", "Say MAiD isn't clinically indicated", "Decline and take no further action", "Discharge him from her practice"],
    0,
    "An objecting physician isn't required to provide MAiD but must tell the patient the objection is <b>personal, not clinical</b>, must <b>not abandon</b> or impede him, and must make an <b>effective referral in a timely way</b>.");
})();
