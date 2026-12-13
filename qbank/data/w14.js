/* Week 14 · Neurology (2026-12-01). Adapted from the class qbank (src = their id) unless null. */
(function () {
  const STK = "w14-stroke", MS = "w14-multiple-sclerosis", HI = "w14-head-injuries",
        HA = "w14-headache", NP = "w14-neuropathic-pain", SS = "w14-sensory-symptoms",
        NI = "w14-neuroinfections", SZ = "w14-seizures", LOC = "w14-consciousness";

  /* ---------------------------------------------------- 14.1 Approach to Stroke */
  qb(STK, "#tpa", ["workbook-neuro-Q102", "Workbook · Neurology"],
    "A 66-year-old arrives 2 hours after sudden right-sided weakness and aphasia. Which finding rules out tPA?",
    ["Blood in the ventricles on CT", "Daily aspirin for heart disease", "BP 180/95 on arrival", "Aphasia as the only deficit", "Being over 65 years old"],
    0,
    "<b>Any intracranial hemorrhage</b>, intraventricular included, rules out tPA. Aspirin, a BP under 185/110 and age are not exclusions, and isolated aphasia counts as a severe deficit that is treated.");

  qb(STK, "#tpa", ["hippo-neuro-Q74", "HippoNotes"],
    "A 72-year-old is found on the kitchen floor at 7 am with a left facial droop and left arm and leg weakness. He was last seen well at 10 pm. BP 140/80, glucose normal, no medications. What is the problem with giving tPA?",
    ["Unknown onset, possibly past 4.5 hours", "His age makes the bleeding risk too high", "His blood pressure is too high for tPA", "Left-sided strokes don't respond to tPA", "Nothing; he should get tPA now"],
    0,
    "Onset is timed from when he was <b>last seen well</b>, so an unwitnessed stroke may be outside the 4.5-hour window. Age and a BP of 140/80 are no barrier, and he can still be imaged for thrombectomy.");

  qb(STK, "#imaging", ["new-neuro-Q18", "Case-based learning"],
    "A 57-year-old with a left hemiplegia and left neglect is seen 40 minutes after onset. The non-contrast CT shows no bleed, only a hyperdense right MCA. What comes next?",
    ["CT angiogram, then CT perfusion", "MRI brain before any treatment", "Carotid Dopplers and an echo", "Repeat the plain CT in 24 hours", "Lumbar puncture to exclude SAH"],
    0,
    "The plain CT rules out a bleed. The <b>CTA</b> looks for a large vessel occlusion (the clot behind the dot sign) and <b>CT perfusion</b> shows salvageable penumbra. Dopplers and echo are later cause-finding tests.");

  qb(STK, "#arrival", ["new-neuro-Q17", "Case-based learning"],
    "A 57-year-old slumps at breakfast. He looks only to the right, can't move his left arm or leg, has a left lower facial droop and a left hemianopia, and doesn't recognize his own left arm. Where is the stroke?",
    ["Whole right MCA territory", "Whole left MCA territory", "Right ACA territory", "Right internal capsule (lacunar)", "Right PCA territory"],
    0,
    "Left weakness plus <b>neglect and not recognizing his own arm</b> means cortex is involved, so the full right MCA. The eyes deviate toward the lesion. A lacune gives no cortical signs, ACA is leg-predominant and PCA gives a field cut without weakness.");

  qb(STK, "#thrombectomy", ["new-neuro-Q19", "Case-based learning"],
    "The same man has started tPA. His CTA shows a proximal right MCA occlusion and CT perfusion shows a large mismatch. What next?",
    ["Angiography and clot extraction", "Finish tPA and admit to the stroke unit", "Stop tPA: a large mismatch means a large infarct", "Start heparin to stop the clot growing", "Repeat CT perfusion in 24 hours"],
    0,
    "A <b>large vessel occlusion with salvageable tissue</b> on perfusion is the indication for thrombectomy, on top of tPA. A mismatch is penumbra that can still be saved, not dead core.");

  qb(STK, "#territories", ["module-neuro-Q94", "Case-based learning"],
    "A 72-year-old with hypertension has sudden left face, arm and leg weakness, equal in all three. He is alert, with normal language, gaze and fields, no sensory loss and no neglect. Where is the lesion?",
    ["Right subcortical (lacunar)", "Right MCA cortex (superior division)", "Right ACA territory", "Left internal capsule", "Right pons and cerebellum"],
    0,
    "<b>Pure motor, face = arm = leg, no cortical signs</b> is a lacunar stroke: the motor fibres are bunched together deep in the hemisphere, so one small infarct catches all three. Cortical MCA strokes bring neglect or aphasia and relatively spare the leg.");

  qb(STK, "#thrombectomy", ["module-neuro-Q97", "Case-based learning"],
    "The same man is 45 minutes from onset and his CT head is normal. Which plan fits best?",
    ["tPA if no contraindication; not a thrombectomy candidate", "Thrombectomy only, because tPA is unsafe in lacunar stroke", "Both tPA and thrombectomy", "Neither, because a pure motor stroke is too mild", "MRI first, then decide on treatment"],
    0,
    "Within 4.5 h with a clean CT he can have <b>tPA/TNK</b>, once recent surgery, trauma and prior bleeding are excluded. Lacunes are small-arteriole occlusions with no large vessel clot to pull out, so no thrombectomy.");

  qb(STK, "#arrival", ["module-neuro-Q95", "Case-based learning"],
    "A patient with a suspected acute stroke arrives on the stroke protocol. Which tests belong in the ER workup? (Select all that apply.)",
    ["Non-contrast CT head", "Capillary glucose", "CBC (platelets)", "INR", "MRI brain", "EEG"],
    [0, 1, 2, 3],
    "CT rules out a bleed, <b>glucose</b> excludes a hypoglycemic mimic, and platelets and INR screen for tPA contraindications. MRI and EEG slow the door-to-needle time and change nothing acutely.");

  qb(STK, "#tia", ["module-neuro-Q98", "Case-based learning"],
    "A 69-year-old smoker had 10 minutes of trouble speaking and using her right hand yesterday, now resolved. Her exam is normal but her pulse is irregularly irregular. What should her family doctor do? (Select all that apply.)",
    ["Refer to the TIA clinic", "Start aspirin", "Order an ECG", "Order a CTA head and neck", "Start a DOAC today", "Reassure her that it was hunger"],
    [0, 1, 2, 3],
    "A classic TIA: <b>TIA clinic, aspirin meanwhile</b>, a CT/CTA to exclude a subdural or tumour, and an ECG to see whether the irregular pulse is atrial fibrillation. No DOAC until AF is confirmed.");

  qb(STK, "#secondary", ["module-neuro-Q99", "Case-based learning"],
    "Her CTA shows severe left ICA stenosis and moderately severe right ICA stenosis; echo and Holter are normal. Which belong in her secondary prevention? (Select all that apply.)",
    ["Left carotid endarterectomy or stent", "Aspirin", "High-dose statin", "Smoking cessation", "Right carotid endarterectomy", "A DOAC"],
    [0, 1, 2, 3],
    "Her speech and right-hand symptoms came from the <b>left</b> hemisphere, so the left ICA is the symptomatic side to fix. The right stenosis isn't the culprit, and without AF she gets an antiplatelet, not an anticoagulant.");

  qb(STK, "#ich", ["new-neuro-Q24", "Case-based learning"],
    "A healthy 57-year-old has sudden right-sided tingling and right leg weakness. BP 185/90. CT shows a hemorrhage in the left basal ganglia. What is the most likely cause?",
    ["Hypertensive arteriopathy", "Cerebral amyloid angiopathy", "Arteriovenous malformation", "A bleeding metastasis", "Ruptured berry aneurysm"],
    0,
    "<b>Deep</b> bleeds (basal ganglia, thalamus, pons, cerebellum) are the hypertensive pattern, the commonest cause. Amyloid angiopathy causes <b>lobar</b> bleeds just under the cortex.");

  qb(STK, "#ich", ["module-neuro-Q103", "Case-based learning"],
    "An 81-year-old who had a brain hemorrhage 2 years ago now speaks fluent nonsense. CT shows a lobar hemorrhage in the left temporal lobe, just under the cortex. What is the most likely cause?",
    ["Cerebral amyloid angiopathy", "Hypertensive arteriopathy", "Arteriovenous malformation", "A bleeding metastasis", "Ruptured berry aneurysm"],
    0,
    "<b>Lobar</b> plus a previous bleed in an elderly patient = amyloid angiopathy: amyloid weakens the vessel walls and bleeds recur. Hypertensive bleeds sit deep.");

  qb(STK, "#ich", ["reviews-neuro-Q24", "Written from review slides"],
    "A 68-year-old on warfarin has a deep intracerebral hemorrhage and a BP of 190/100. Which belongs in his first-day management?",
    ["Lower BP, hold warfarin, mechanical DVT prophylaxis", "Keep BP high to perfuse the brain; continue warfarin", "Give tPA if within 4.5 h of onset", "Switch warfarin to low-molecular-weight heparin today", "Urgent surgical evacuation, as in every ICH"],
    0,
    "In ICH, <b>lower the BP</b> (high pressure enlarges the bleed), <b>hold all antithrombotics</b>, and use mechanical DVT prophylaxis until a 24-h CT shows no growth. Letting the BP run high is for ischemic stroke; surgery is rare.");

  qb(STK, "#sah", ["new-neuro-Q26", "Case-based learning"],
    "A 41-year-old has a sudden, explosive \"worst headache of my life\", then vomits. CT shows blood in the basal cisterns. What is the next step?",
    ["Urgent CTA to find an aneurysm", "Lumbar puncture to confirm the blood", "IV tPA within the 4.5-hour window", "A triptan and outpatient follow-up", "Aspirin and a statin for prevention"],
    0,
    "Thunderclap headache with cisternal blood = <b>subarachnoid hemorrhage</b>, usually a ruptured aneurysm: admit to neurosurgery, find it with CTA or MRA, then coil or clip. The CT already shows the blood, so no LP is needed.");

  qb(STK, "#territories", ["reviews-neuro-Q20", "Written from review slides"],
    "A 66-year-old has sudden weakness of the right leg, much worse than the right arm, with normal speech. Which artery is blocked?",
    ["Left ACA", "Left MCA", "Right ACA", "Left PCA", "Basilar artery"],
    0,
    "Leg-predominant weakness is the <b>ACA</b>, on the opposite side. The MCA gives face and arm > leg; the PCA gives a hemianopia.");

  qb(STK, "#secondary", ["workbook-neuro-Q134", "Workbook · Neurology"],
    "A 65-year-old with hypertension has a small-vessel ischemic stroke. ECG, Holter and echo are normal. What is the best long-term antithrombotic?",
    ["Aspirin", "A DOAC", "Warfarin", "No antithrombotic", "Aspirin plus a DOAC"],
    0,
    "A non-cardioembolic stroke gets an <b>antiplatelet</b>: aspirin for most, clopidogrel after an aspirin failure. Anticoagulation is for a cardioembolic source such as atrial fibrillation.");

  qb(STK, "#tia", ["new-neuro-Q23", "Case-based learning"],
    "A 65-year-old smoker had 10 minutes of right facial droop and right hand weakness that fully resolved. He takes no medications and his exam in the ER is normal. What is the best immediate management?",
    ["CT head, start aspirin, refer to a TIA clinic", "Reassure him and see his family doctor in a month", "IV tPA, since symptoms began under 4.5 h ago", "Start a DOAC and arrange an MRI in 6 weeks", "Admit to the stroke unit for thrombectomy"],
    0,
    "TIA: <b>CT head</b> (a subdural or tumour can mimic it), <b>an antiplatelet</b>, and the <b>TIA clinic</b> for echo, Holter, carotid imaging and risk factors. tPA treats an ongoing deficit, and there is nothing left to treat.");

  /* POM2 originals */
  qb(STK, "#secondary", null,
    "A 74-year-old has an ischemic stroke; telemetry on the stroke unit shows atrial fibrillation. What is the best long-term antithrombotic?",
    ["A DOAC", "Aspirin", "Clopidogrel", "No antithrombotic", "Aspirin plus clopidogrel"],
    0,
    "<b>Cardioembolic</b> (atrial fibrillation, significant valve disease) → anticoagulate, usually about 2 weeks after the stroke. Antiplatelets are for every other cause.");

  qb(STK, "#mimics", null,
    "A 70-year-old on insulin, with an old left MCA stroke, is found confused with new right arm weakness. What is the first test?",
    ["Fingerstick glucose", "CT angiogram head and neck", "Urgent EEG", "MRI with diffusion", "Lumbar puncture"],
    0,
    "Hypoglycemia can cause focal deficits, <b>especially on top of an old stroke</b>, and takes seconds to check and fix. Then the stroke imaging.");

  qb(STK, "#admission", null,
    "Why is blood pressure usually left alone for the first 48 hours after an ischemic stroke, unless it is very high?",
    ["It keeps blood flowing to the penumbra", "Antihypertensives interact with tPA", "High BP protects against hemorrhage", "BP drugs raise intracranial pressure", "It falls on its own once the clot lyses"],
    0,
    "The raised BP is the brain's way of <b>perfusing the penumbra</b>. After tPA or thrombectomy, though, BP is watched closely for 24 h, because a spike raises the bleeding risk.");

  qb(STK, "#tia", null,
    "A 70-year-old has had three separate episodes of left arm weakness today, each lasting 10 minutes and fully resolving. What should you do?",
    ["Refer to neurology for admission", "Book the TIA clinic within the week", "Start aspirin and see him in a month", "Give tPA now", "Order an outpatient MRI"],
    0,
    "<b>Crescendo TIAs</b> carry a very high short-term stroke risk, so they are admitted rather than sent to clinic. A single resolved TIA gets a CT, aspirin and the TIA clinic.");

  qb(STK, "#secondary", null,
    "Imaging after a left-hemisphere stroke shows 80% stenosis of the left ICA and 75% stenosis of the right ICA. How is the right ICA managed?",
    ["Maximal medical management", "Right carotid endarterectomy now", "Right carotid stenting now", "Anticoagulation with a DOAC", "Endarterectomy once it passes 90%"],
    0,
    "Surgery is for a <b>symptomatic</b> stenosis over 70%, on the side that caused the stroke (here the left). An <b>asymptomatic</b> stenosis is managed medically.");

  qb(STK, "#territories", null,
    "A 60-year-old has sudden vertigo, double vision with abnormal eye movements, numbness of the left face and numbness of the right body. Which vessel is involved?",
    ["Basilar artery", "Left MCA", "Right ACA", "Right PCA", "A lenticulostriate branch"],
    0,
    "<b>Eye movement problems, crossed sensory findings and vertigo</b> = basilar territory. A suspected basilar clot needs a CTA, because a plain CT can miss it and the patient can end up locked-in.");

  qb(STK, "#cases", ["module-neuro-Q100", "Case-based learning"],
    "An 81-year-old suddenly can't name objects or follow commands and speaks fluent nonsense. She has a right superior quadrantanopia, a right lower facial droop and only a slight right drift. Where is the lesion?",
    ["Left temporal lobe", "Left frontal lobe", "Left parietal lobe", "Right temporal lobe", "Left internal capsule"],
    0,
    "Receptive aphasia + a <b>superior</b> quadrantanopia (Meyer's loop) with little weakness = left temporal lobe, the inferior MCA territory. A frontal lesion gives non-fluent speech and more weakness.");

  /* ---------------------------------------------------- 14.2 Multiple Sclerosis */
  qb(MS, "#types", ["workbook-neuro-Q1", "Workbook · Neurology"],
    "Which statement about multiple sclerosis is NOT true?",
    ["Most patients are progressive from onset", "It targets oligodendrocytes and their myelin", "It is about three times commoner in women", "Epstein–Barr virus infection raises the risk", "It can cause both sensory and motor symptoms"],
    0,
    "<b>85% start relapsing-remitting</b>, with attacks and recovery; primary progressive disease is the minority.");

  qb(MS, "#diagnosis", ["reviews-neuro-Q34", "Written from review slides"],
    "A 28-year-old woman had optic neuritis last year and now has numbness in both legs. What does a diagnosis of MS rest on?",
    ["Dissemination in space and time", "Oligoclonal bands in the CSF", "A first-degree relative with MS", "A single enhancing lesion on MRI", "A low serum vitamin D level"],
    0,
    "MS needs <b>dissemination in space</b> (2 or more typical regions) <b>and time</b> (new lesions, or enhancing plus non-enhancing), with mimics excluded. Oligoclonal bands can stand in for time but don't make the diagnosis alone.");

  qb(MS, "#types", ["module-neuro-Q86", "Case-based learning"],
    "A 55-year-old man has had MS for 5 years. He has never had an attack, but his walking and balance have slowly worsened. Which type of MS is this?",
    ["Primary progressive", "Relapsing-remitting", "Secondary progressive", "Clinically isolated syndrome"],
    0,
    "<b>Steady worsening from the start, without attacks</b> = primary progressive. Secondary progressive follows years of relapsing-remitting disease.");

  qb(MS, "#relapses", ["new-neuro-Q16", "Case-based learning"],
    "A man in his 20s has had vertigo, nausea and double vision for two days. If this is an MS relapse, which typical relapse is it?",
    ["Brainstem/cerebellar", "Optic neuritis", "Myelitis", "A periventricular lesion", "A pseudo-relapse"],
    0,
    "<b>Diplopia, vertigo, ataxia, dysarthria</b> = a brainstem/cerebellar relapse (about 15% of first attacks). Optic neuritis is monocular vision loss; myelitis gives sensory loss, weakness and bladder problems.");

  qb(MS, "#epidemiology", ["hippo-neuro-Q64", "HippoNotes"],
    "Which statement about MS is true?",
    ["Low sunlight and vitamin D raise the risk", "Peak onset is between 40 and 60", "It is commonest near the equator", "Genes explain most of the risk", "Moving countries as an adult resets the risk"],
    0,
    "Risk rises with <b>latitude (less sun, less vitamin D)</b>. Onset is usually 20–40, genes explain only 20–30%, and only people who move before about age 11 take on the new country's risk.");

  /* POM2 originals */
  qb(MS, "#relapses", null,
    "A woman with relapsing-remitting MS finds her old leg numbness comes back during a hot shower and while she has a UTI, then fades. What is this?",
    ["A pseudo-relapse", "A new relapse", "Secondary progression", "Lhermitte's sign", "A clinically isolated syndrome"],
    0,
    "Old symptoms flaring with <b>heat (Uhthoff's phenomenon) or infection</b> are a pseudo-relapse. A true relapse is new symptoms lasting 24 h or more, not explained by something else.");

  qb(MS, "#relapses", null,
    "A 26-year-old woman has blurred vision in her right eye over 3 days, pain when she moves the eye and washed-out colours. The fundus looks normal. What is the most likely diagnosis?",
    ["Optic neuritis", "Papilledema", "Acute angle-closure glaucoma", "Migraine aura", "Retinal detachment"],
    0,
    "<b>Pain on eye movement and reduced colour vision</b>, with a normal-looking fundus, is optic neuritis, the first MS attack in about a quarter of patients. Papilledema is bilateral and visible on fundoscopy.");

  qb(MS, "#treatment", null,
    "A patient with MS is started on natalizumab. Which complication must be watched for?",
    ["Progressive multifocal leukoencephalopathy", "Drug-induced systemic lupus erythematosus", "Idiopathic pulmonary fibrosis", "Chronic inflammatory demyelinating neuropathy", "Retinal toxicity with visual loss"],
    0,
    "<b>Natalizumab → PML</b>, an opportunistic brain infection. The B-cell drugs (ocrelizumab, ofatumumab, rituximab) mainly raise infection risk.");

  qb(MS, "#treatment", null,
    "A 24-year-old has just been diagnosed with relapsing-remitting MS. What is the current approach to disease-modifying therapy?",
    ["Start a high-efficacy drug early", "Wait for a second relapse before treating", "Start an injectable and escalate after relapses", "Treat relapses with steroids only", "Start treatment once disability appears"],
    0,
    "<b>Inverting the pyramid:</b> relapses can leave permanent damage, so most MS neurologists now start high-efficacy therapy (such as a B-cell drug) early instead of escalating from mild drugs.");

  qb(MS, "#symptoms", null,
    "A woman with MS has stiff, spastic legs that make walking hard. Which drug treats this symptom?",
    ["Baclofen", "Amantadine", "Solifenacin", "Modafinil", "Sildenafil"],
    0,
    "<b>Spasticity → baclofen or tizanidine</b>, plus stretching and physio. Amantadine and modafinil treat fatigue, solifenacin the bladder, sildenafil erectile dysfunction.");

  qb(MS, "#diagnosis", null,
    "Which MRI finding is typical of MS?",
    ["Ovoid lesions perpendicular to the ventricles", "A ring-enhancing lesion with surrounding edema", "Long lesions spanning many cord segments", "Symmetric lesions of the basal ganglia", "A crescent of blood over the convexity"],
    0,
    "<b>Dawson's fingers</b>: ovoid periventricular lesions perpendicular to the ventricles, often touching the corpus callosum. MS cord lesions are short and partial.");

  /* ---------------------------------------------------- 14.3 Approach to Head Injuries */
  qb(HI, "#epidural", ["new-neuro-Q7", "Case-based learning"],
    "An 18-year-old is briefly knocked out in a car crash, talks normally for a few hours, then becomes obtunded with a dilated right pupil and left-sided weakness. Which lesion?",
    ["Epidural hematoma", "Acute subdural hematoma", "Diffuse axonal injury", "Cerebral contusion", "Traumatic subarachnoid hemorrhage"],
    0,
    "The <b>lucid interval</b> followed by decline is the epidural: a fracture tears a dural vessel and blood slowly builds up between skull and dura. A blown pupil on the same side with opposite weakness is uncal herniation.");

  qb(HI, "#epidural", ["workbook-neuro-Q15", "Workbook · Neurology"],
    "A 26-year-old was hit on the side of the head with a bottle. CT shows a bright, lens-shaped (biconvex) collection next to a skull fracture. Which vessel most likely bled?",
    ["Middle meningeal artery", "Bridging veins", "Pial vessels", "Lenticulostriate arteries", "A berry aneurysm"],
    0,
    "A <b>biconvex</b> collection with a fracture = epidural hematoma, classically a torn middle meningeal artery. Bridging veins give the crescent-shaped subdural; pial vessels give traumatic SAH.");

  qb(HI, "#subdural", ["new-neuro-Q8", "Case-based learning"],
    "A 75-year-old slips on ice, strikes her head and is comatose at the scene, with a fixed dilated right pupil and decerebrate posturing. What is the most likely lesion?",
    ["Acute subdural hematoma", "Epidural hematoma", "Diffuse axonal injury", "Traumatic subarachnoid hemorrhage", "Cerebral contusion"],
    0,
    "<b>Acceleration–deceleration</b> in an elderly fall tears bridging veins → acute subdural (a crescent on CT), comatose from the scene with no lucid interval. Surgery within 4 hours lowers mortality.");

  qb(HI, "#diffuse", ["new-neuro-Q9", "Case-based learning"],
    "A 43-year-old in a high-speed crash has a GCS of 4 at the scene and stays comatose. CT shows only small petechial hemorrhages at the grey–white junction and in the corpus callosum. What is the diagnosis?",
    ["Diffuse axonal injury", "Acute subdural hematoma", "Epidural hematoma", "Cerebral contusion", "Second-impact syndrome"],
    0,
    "<b>Coma from the scene with a near-normal CT</b> and petechial hemorrhages (grey–white junction, corpus callosum, dorsolateral pons) = diffuse axonal injury from acceleration of the brain.");

  qb(HI, "#ich-contusion", ["new-neuro-Q12", "Case-based learning"],
    "A 43-year-old falls off his bike onto the back of his head. Over the next days he is confused, his personality has changed and he has lost his sense of smell. Which injury explains this?",
    ["Frontal contrecoup contusions", "Occipital coup contusion", "Epidural hematoma", "Diffuse axonal injury", "Traumatic subarachnoid hemorrhage"],
    0,
    "<b>Contusions</b> form under the impact (coup) and opposite it (contrecoup). Confusion, personality change and lost smell point to the frontal lobes, opposite an occipital blow. Contusions evolve, so the CT is repeated at 24–48 h.");

  qb(HI, "#herniation", ["reviews-neuro-Q14", "Written from review slides"],
    "After a head injury, a man's GCS is falling. His right pupil is now fixed and dilated and his left side is weak. Which herniation is this?",
    ["Uncal", "Subfalcine", "Tonsillar", "Central", "Transcalvarial"],
    0,
    "<b>Uncal</b> herniation squeezes the same-side CN III (blown pupil) and cerebral peduncle (opposite weakness). Tonsillar herniation compresses the medulla; subfalcine herniation can trap the ACA.");

  qb(HI, "#severity", ["module-neuro-Q80", "Case-based learning"],
    "A 76-year-old fell 17 feet onto his occiput. He is intubated, his eyes don't open to voice or pain, and both arms flex abnormally to pain. What is his GCS?",
    ["E1 V1 M3: 5, severe", "E1 V0 M3: 4, severe", "E1 V1 M4: 6, severe", "E2 V1 M3: 6, severe", "E1 V1 M3: 5, moderate"],
    0,
    "No eye opening = <b>E1</b>; intubated, so verbal scores <b>1</b>; abnormal flexion = <b>M3</b>. Each part's lowest score is 1, never 0, and a GCS of 3–8 is severe.");

  qb(HI, "#initial", ["hippo-neuro-Q61", "HippoNotes"],
    "A 25-year-old arrives after a high-speed crash with a GCS of 7. Which does NOT belong in his immediate management?",
    ["MRI of the brain and C-spine", "Intubation with C-spine precautions", "Large-bore IVs and bloodwork", "Head of bed up and IV mannitol", "STAT CT head"],
    0,
    "ABCDE under C-spine precautions, then a <b>STAT CT</b>, which is fast enough to find a hematoma that needs surgery. MRI takes too long during the crisis.");

  qb(HI, "#epidural", ["new-neuro-Q6", "Case-based learning"],
    "A 19-year-old was lucid after a crash, then declined fast. He is herniating; he has been intubated and given mannitol, and the CT shows an acute epidural hematoma. What next?",
    ["Emergency craniotomy and evacuation", "Repeat the CT in 24–48 hours to watch it", "Admit and observe; it may resorb", "Lumbar puncture to lower the pressure", "High-dose dexamethasone"],
    0,
    "Any <b>symptomatic epidural</b> goes to the OR, and recovery can be excellent if it's evacuated in time. Conservative care is only for a very small one; serial CTs are how contusions are followed.");

  qb(HI, "#diagnosis", ["module-neuro-Q85", "Case-based learning"],
    "A helmeted hockey player hits the boards. He doesn't lose consciousness but has a headache, dizziness and is \"seeing stars\", with no deficits. As team physician, what do you do? (Select all that apply.)",
    ["Remove him from play and check him often", "Send him to the ER if he becomes drowsy", "Send him to the ER if his arms or legs tingle", "Send him to the ER if he has severe neck pain", "Send him for a head CT right away", "Let him rest alone in the dressing room", "No concussion: he wore a helmet and stayed awake"],
    [0, 1, 2, 3],
    "<b>Recognize and remove</b>, then watch for deterioration: drowsiness, limb tingling or neck pain (a spine injury) send him to the ER. No CT without deterioration, and a helmet with no loss of consciousness doesn't rule concussion out.");

  qb(HI, "#diagnosis", ["hippo-neuro-Q63", "HippoNotes"],
    "Which statement about concussion is true?",
    ["A GCS under 15 means sending them to the ER", "Diagnosis needs at least three of the listed symptoms", "A normal CT is needed to make the diagnosis", "Two weeks of strict rest is recommended", "Loss of consciousness is required"],
    0,
    "ER for a <b>GCS under 15</b>, deteriorating mental status, worsening symptoms or a possible spine injury. One symptom is enough, it's a clinical diagnosis, rest is only 24–48 h, and most patients never lose consciousness.");

  qb(HI, "#management", ["new-neuro-Q14", "Case-based learning"],
    "A 17-year-old soccer player's concussion headache settled after 48 hours of rest. She wants to get back to school and soccer. What is the plan?",
    ["Return to learn first, then a stepwise return to play", "Back to soccer now, since she has been symptom-free for 48 h", "Stay home from school and sport for 2 weeks", "Full-time school and full-contact soccer this week", "Back to soccer first, since exercise helps recovery"],
    0,
    "<b>Return to learn comes before return to play</b>, each in stages: part-time school with accommodations, then light aerobic → sport-specific → non-contact drills → full contact after medical clearance → games.");

  qb(HI, "#consequences", ["reviews-neuro-Q16", "Written from review slides"],
    "A 15-year-old hockey player still has headaches and poor concentration 5 weeks after a concussion. What is this?",
    ["Post-concussion syndrome", "Second-impact syndrome", "Chronic traumatic encephalopathy", "Post-traumatic epilepsy", "Diffuse axonal injury"],
    0,
    "<b>Post-concussion syndrome</b> = symptoms past 2 weeks (adults) or 4 weeks (youth). Second-impact syndrome is swelling after a second hit before recovery; CTE is degeneration years after repeated concussions.");

  qb(HI, "#ich-contusion", ["hippo-neuro-Q62", "HippoNotes"],
    "Which statement about traumatic brain injury is FALSE?",
    ["Traumatic intracerebral bleeds look mixed bright and dark", "Subdurals look crescent-shaped because they cross suture lines", "Contusions can form on the side opposite the impact", "Diffuse axonal injury can look nearly normal on CT", "Contusions evolve, so the CT is repeated at 24–48 h"],
    0,
    "<b>Contusions</b> are the mixed lesions: bright blood with dark edema and necrosis. A traumatic intracerebral hemorrhage is well-defined, homogeneous bright blood.");

  /* POM2 originals */
  qb(HI, "#herniation", null,
    "The same 76-year-old now has a BP of 200/110, a pulse of 50 and irregular breathing. What does this combination mean?",
    ["The medulla is being compressed", "He is in hypovolemic shock", "He has a high spinal cord injury", "The uncus is compressing CN III", "He is having a seizure"],
    0,
    "<b>Cushing's triad</b> (hypertension, bradycardia, irregular breathing) = medullary compression from tonsillar herniation, a pre-terminal sign of raised ICP.");

  qb(HI, "#initial", null,
    "Which treatment has no role in raised intracranial pressure after traumatic brain injury?",
    ["Corticosteroids", "Raising the head of the bed", "IV mannitol", "Hypertonic (3%) saline", "Intubation and ventilation"],
    0,
    "Steroids treat <b>vasogenic</b> edema (as around tumours), not the swelling of TBI. Head up (about 30°, lowers venous pressure) and osmotic agents (mannitol, 3% saline) do lower ICP.");

  qb(HI, "#types", null,
    "After a fall, a man has bruising behind his ear and clear fluid dripping from his nose. Which injury is this, and what is the risk?",
    ["Basilar skull fracture; meningitis", "Epidural hematoma; herniation", "Depressed skull fracture; seizures", "Frontal contusion; anosmia", "Concussion; post-concussion syndrome"],
    0,
    "<b>Battle sign</b>, raccoon eyes, CSF rhinorrhea or otorrhea and hemotympanum = basilar skull fracture, which may not show on CT. The CSF leak is a route for <b>meningitis</b>.");

  /* ---------------------------------------------------- 14.4 Approach to Headache */
  qb(HA, "#investigations", ["reviews-neuro-Q23", "Written from review slides"],
    "A 45-year-old has a sudden \"worst headache of my life\". A non-contrast CT head done 14 hours after onset is normal. What is the next step?",
    ["Lumbar puncture for xanthochromia", "MRI brain with gadolinium contrast", "Repeat the CT head in 24 hours", "Discharge home with a triptan", "Reassure; a normal CT rules it out"],
    0,
    "Thunderclap = subarachnoid hemorrhage until proven otherwise. CT sensitivity <b>falls with time</b>, so a negative CT with ongoing suspicion needs an <b>LP for xanthochromia</b>.");

  qb(HA, "#snoop", ["new-neuro-Q27", "Case-based learning"],
    "A 52-year-old woman with no headache history gets the worst headache of her life while lifting groceries, with nausea, photophobia, neck stiffness and a BP of 185/100. Which feature is most concerning?",
    ["Peak intensity within seconds", "Nausea and vomiting with it", "Sensitivity to light", "Onset during physical exertion", "A blood pressure of 185/100"],
    0,
    "<b>Thunderclap onset</b>, maximal within seconds, is the SNOOP red flag for a bleed. Nausea and photophobia happen in migraine too.");

  qb(HA, "#tension", ["reviews-neuro-Q25", "Written from review slides"],
    "A 30-year-old has bilateral, pressing headaches of mild intensity lasting a few hours. They aren't worse when she climbs stairs, and she has no nausea. Which diagnosis fits best?",
    ["Tension-type headache", "Migraine without aura", "Cluster headache", "Medication overuse headache", "Idiopathic intracranial hypertension"],
    0,
    "Bilateral, pressing, mild–moderate, not worse with activity and no nausea = <b>tension-type</b>, the commonest primary headache. Migraine is usually one-sided, pulsating, worse with activity and comes with nausea.");

  qb(HA, "#tension", ["module-neuro-Q120", "Case-based learning"],
    "John has headaches 3–4 times a month, each lasting about 4 hours and worse with stress. He has photophobia and sometimes nausea, and ibuprofen partly helps. Which feature favours migraine over tension-type headache?",
    ["Occasional nausea", "Photophobia with attacks", "Attacks lasting 4 hours", "Partial relief with ibuprofen", "Triggering by stress"],
    0,
    "Tension-type allows <b>no nausea</b> and no more than one of photophobia or phonophobia, so nausea separates them; photophobia alone doesn't. Four hours and partial relief fit both.");

  qb(HA, "#migraine", ["workbook-neuro-Q98", "Workbook · Neurology"],
    "A 40-year-old woman sees zigzag lines spread across her vision over 15 minutes, clearing within the hour. A one-sided throbbing headache with vomiting and light and sound sensitivity follows and lasts a day. What is this?",
    ["Migraine with aura", "Migraine without aura", "Tension-type headache", "Cluster headache", "Transient ischemic attack"],
    0,
    "An <b>aura</b> spreads gradually over 5 minutes or more, is fully reversible, lasts up to an hour and is usually followed by the headache within an hour. A TIA starts suddenly and doesn't spread.");

  qb(HA, "#acute", ["reviews-neuro-Q26", "Written from review slides"],
    "A 25-year-old with typical migraine and no vascular disease asks what to take for an attack. What is the best acute plan?",
    ["A triptan plus an NSAID, taken early", "An opioid once the pain peaks, plus rest", "Amitriptyline at the onset", "Verapamil at the onset", "A daily codeine combination"],
    0,
    "Treat <b>early</b> and <b>combine</b> (triptan + NSAID ± anti-emetic), on fewer than 2–3 days a week. Amitriptyline is a preventive, verapamil prevents cluster headache, and daily analgesics cause medication overuse headache.");

  qb(HA, "#overuse", ["workbook-neuro-Q99", "Workbook · Neurology"],
    "A 35-year-old has taken over-the-counter painkillers almost daily for 4 months. She now wakes every morning with a dull, diffuse headache unlike her original migraines. What is the key step?",
    ["Stop the overused painkillers", "Switch to a different analgesic", "Add a daily codeine tablet", "Start oral sumatriptan daily", "Drink coffee each morning"],
    0,
    "Near-daily acute medication for over 3 months → <b>medication overuse headache</b>, which settles once the overuse stops. Anyone using acute drugs this often also needs a preventive.");

  qb(HA, "#secondary-cases", ["reviews-neuro-Q28", "Written from review slides"],
    "A 74-year-old has a new left temporal headache, scalp tenderness, jaw pain when chewing and two episodes of transient vision loss. The ESR is pending. What now?",
    ["High-dose steroids today", "Steroids once the biopsy confirms it", "Temporal artery biopsy before treatment", "An NSAID and review in a week", "Oral sumatriptan"],
    0,
    "<b>Giant cell arteritis</b> can cause permanent vision loss, so steroids start <b>before</b> confirmation. The ESR and biopsy can even be normal, because the disease is patchy.");

  qb(HA, "#secondary-cases", ["new-neuro-Q34", "Case-based learning"],
    "Which test is used to confirm giant cell arteritis?",
    ["Temporal artery biopsy", "Lumbar puncture", "ANA titre", "Creatine kinase", "MRI of the brain"],
    0,
    "ESR and CRP support it; a <b>temporal artery biopsy or ultrasound</b> confirms it. A normal biopsy doesn't rule it out, because the disease is patchy.");

  qb(HA, "#secondary-cases", ["new-neuro-Q32", "Case-based learning"],
    "A 21-year-old student has a temperature of 39.4°C, headache, neck stiffness and photophobia, and is drowsy. What should happen first?",
    ["IV antibiotics now, before CT or LP", "CT head, then antibiotics if it's normal", "LP, then antibiotics once the Gram stain is back", "Oral amoxicillin and review tomorrow", "High-dose steroids alone"],
    0,
    "Suspected bacterial meningitis: blood cultures and <b>empiric IV antibiotics at once</b> (ceftriaxone + vancomycin), never delayed for imaging or the LP. Image before the LP only if there are signs of raised pressure.");

  qb(HA, "#secondary-cases", ["new-neuro-Q36", "Case-based learning"],
    "A 58-year-old has 2 months of progressive headaches, worse on waking, with vomiting, personality change, a first seizure, a left pronator drift and bilateral papilledema. What is the most important next step?",
    ["Urgent MRI brain with contrast", "Lumbar puncture to measure pressure", "EEG, then an MRI in 3 months", "Start a migraine preventive", "ESR and a temporal artery biopsy"],
    0,
    "Progressive morning headache, a new seizure, a focal deficit and papilledema = <b>tumour</b> until proven otherwise: urgent MRI with contrast (CT if MRI isn't available), plus CT chest/abdomen/pelvis for a primary. No LP with a possible mass.");

  qb(HA, "#secondary-cases", ["new-neuro-Q39", "Case-based learning"],
    "A 27-year-old woman with obesity and recent weight gain has a daily headache that is worse lying down, a whooshing sound in both ears, brief episodes of her vision going dark and bilateral papilledema. The rest of her exam is normal. What is the diagnosis?",
    ["Idiopathic intracranial hypertension", "Migraine with aura", "Brain tumour", "Normal pressure hydrocephalus", "Pituitary apoplexy"],
    0,
    "Young obese woman + <b>pulsatile tinnitus, transient visual obscurations and papilledema</b> with an otherwise normal exam = idiopathic intracranial hypertension.");

  qb(HA, "#secondary-cases", ["new-neuro-Q40", "Case-based learning"],
    "Before her lumbar puncture, which scan is needed?",
    ["MRI with MR venography", "Non-contrast CT alone", "Carotid Doppler", "Electroencephalogram", "No scan; papilledema is enough"],
    0,
    "Image first to exclude a <b>mass</b> or <b>cerebral venous sinus thrombosis</b>, which can mimic it. The LP then shows a high opening pressure; treatment is weight loss and acetazolamide with close eye follow-up.");

  qb(HA, "#cluster-treatment", ["workbook-neuro-Q101", "Workbook · Neurology"],
    "A 45-year-old smoker has attacks of severe right-sided pain around the eye, with tearing and a runny nose, lasting 45 minutes at 2 am most nights for a month. He paces during attacks. What aborts an attack?",
    ["High-flow oxygen", "Oral naproxen", "Oral propranolol", "Verapamil", "Acetazolamide"],
    0,
    "Cluster attacks are aborted with <b>100% oxygen</b> by non-rebreather mask or <b>subcutaneous sumatriptan</b>. Verapamil prevents the next attacks but doesn't stop this one.");

  qb(HA, "#cluster-treatment", ["reviews-neuro-Q27", "Written from review slides"],
    "Which drug is the usual preventive for his cluster headaches?",
    ["Verapamil", "Propranolol", "Amitriptyline", "Sumatriptan", "Candesartan"],
    0,
    "<b>Verapamil</b> is the cluster preventive (lithium and topiramate are alternatives); prednisone or a nerve block can bridge while it takes effect. Propranolol, amitriptyline and candesartan are migraine preventives.");

  qb(HA, "#prevention", ["module-neuro-Q121", "Case-based learning"],
    "A 50-year-old mechanic's migraines have risen to 15 headache days a month. He has asthma, type 2 diabetes and obesity, and no drug coverage. Which preventive is best?",
    ["Topiramate", "Propranolol", "Amitriptyline", "OnabotulinumtoxinA", "A CGRP antibody"],
    0,
    "<b>Topiramate</b> is fine with asthma and diabetes, and it causes weight loss. Propranolol is relatively contraindicated in asthma and diabetes, amitriptyline causes weight gain, CGRP antibodies aren't covered, and Botox needs chronic migraine for over 3 months.");

  /* POM2 originals */
  qb(HA, "#acute", null,
    "A 55-year-old with migraine had a heart attack last year. Which acute migraine drug should she avoid?",
    ["Sumatriptan", "Metoclopramide", "Acetaminophen", "Prochlorperazine", "Ondansetron"],
    0,
    "Triptans are 5-HT1B/1D agonists that <b>constrict blood vessels</b>, so every contraindication is vascular: coronary or cerebrovascular disease, uncontrolled hypertension, peripheral vascular disease.");

  qb(HA, "#prevention", null,
    "A 40-year-old with hypertension has 6 disabling migraines a month. Which preventive suits her best?",
    ["Propranolol", "Topiramate", "Amitriptyline", "Venlafaxine", "Daily sumatriptan"],
    0,
    "Prevent when attacks are disabling or more than 4 a month, and <b>match the drug to the patient</b>: a beta-blocker (or candesartan) treats the BP too. Topiramate suits a high BMI, venlafaxine depression or anxiety.");

  qb(HA, "#snoop", null,
    "A patient's headache is worse when she stands and settles within minutes of lying down. What does this point to?",
    ["Intracranial hypotension", "Raised intracranial pressure", "Migraine", "Cluster headache", "Giant cell arteritis"],
    0,
    "<b>Worse upright</b> = low CSF pressure from a leak (for example after an LP). <b>Worse lying down</b> or with Valsalva = raised pressure from a mass or idiopathic intracranial hypertension.");

  qb(HA, "#snoop", null,
    "Which features of a headache are red flags for a secondary cause? (Select all that apply.)",
    ["New headache after age 50", "Worse with coughing or straining", "Fever and weight loss", "Papilledema on fundoscopy", "Throbbing quality", "Nausea with the attacks", "A family history of migraine"],
    [0, 1, 2, 3],
    "SNOOP4: <b>S</b>ystemic symptoms, <b>N</b>eurological deficit, <b>O</b>lder onset, <b>O</b>nset sudden, <b>P</b>apilledema, <b>P</b>ositional, <b>P</b>recipitated by Valsalva, <b>P</b>rogressive. Throbbing pain and nausea are migraine features.");

  /* ---------------------------------------------------- 14.5 Neuropathic Pain */
  qb(NP, "#treatment", ["hippo-neuro-Q65", "HippoNotes"],
    "Which is NOT a usual treatment for neuropathic pain?",
    ["NSAIDs", "Amitriptyline", "Gabapentin", "Capsaicin cream", "Duloxetine"],
    0,
    "NSAIDs treat <b>nociceptive</b> (tissue) pain; simple analgesics rarely help neuropathic pain. Tricyclics, SNRIs, gabapentinoids and topicals are the neuropathic options.");

  qb(NP, "#terms", ["reviews-neuro-Q37", "Written from review slides"],
    "A patient with post-herpetic neuralgia says even the touch of her bedsheets on the area is painful. What is this called?",
    ["Allodynia", "Hyperpathia", "Dysesthesia", "Paresthesia", "Anesthesia"],
    0,
    "<b>Allodynia</b> = pain from a touch that shouldn't hurt. Hyperpathia is a painful stimulus hurting far too much; dysesthesia is a spontaneous unpleasant sensation such as burning.");

  qb(NP, "#evaluate", ["reviews-neuro-Q38", "Written from review slides"],
    "A 60-year-old has brief electric-shock pains in the right cheek, set off by chewing and touching the face. Which drug is first choice?",
    ["Carbamazepine", "Gabapentin", "Duloxetine", "Oxycodone", "Capsaicin cream"],
    0,
    "<b>Trigeminal neuralgia → carbamazepine</b>, a sodium channel blocker that calms the hyperexcitable nerve. Gabapentin or pregabalin come first for post-herpetic neuralgia; opioids are last.");

  qb(NP, "#treatment", ["reviews-neuro-Q39", "Written from review slides"],
    "A patient with painful diabetic neuropathy also has major depression. Which drug is the best choice to treat both?",
    ["Duloxetine", "Pregabalin", "Gabapentin", "Lidocaine patch", "Carbamazepine"],
    0,
    "<b>Duloxetine</b>, an SNRI, treats neuropathic pain and depression; boosting serotonin and norepinephrine strengthens the descending pain-inhibiting pathways. Amitriptyline is the pick for poor sleep or cost.");

  qb(NP, "#cases", ["module-neuro-Q117", "Case-based learning"],
    "A 65-year-old can't fall asleep because her toes feel \"on fire\" at night. She has no drug coverage. Which drug is the best first choice?",
    ["Amitriptyline", "Duloxetine", "Acetaminophen", "Hydromorphone", "Naproxen"],
    0,
    "<b>Amitriptyline</b> works for neuropathic pain, its sedation helps her sleep, and it's the cheapest. Duloxetine would suit depression; simple analgesics rarely help and opioids are last.");

  qb(NP, "#cases", ["module-neuro-Q115", "Case-based learning"],
    "She has reduced pinprick from the toes to the midfoot on both feet, top and sole, with normal vibration, reflexes and power. Where is the lesion?",
    ["Length-dependent small fibre neuropathy", "Length-dependent large fibre neuropathy", "Bilateral S1 radiculopathies", "Bilateral L5 radiculopathies", "Bilateral tibial neuropathies"],
    0,
    "<b>Stocking</b> loss = length-dependent. Pinprick (pain and temperature) travels in <b>small fibres</b>; vibration and the reflex arc use large fibres, and both are normal. S1 radiculopathy would drop the ankle reflex, and tibial lesions spare the top of the foot.");

  qb(NP, "#cases", ["module-neuro-Q116", "Case-based learning"],
    "What is the most common cause of a small fibre peripheral neuropathy?",
    ["Diabetes", "Vitamin B12 deficiency", "Hypothyroidism", "Chemotherapy", "Lyme disease"],
    0,
    "<b>Diabetes</b>. Without diabetes, most cases are idiopathic, and some are genetic.");

  qb(NP, "#causes", ["module-neuro-Q119", "Case-based learning"],
    "A 58-year-old had a painful rash in a band from his left upper chest round to his back. It cleared in 2 weeks, but severe jabbing pain stays where it was. Which are appropriate first treatments? (Select all that apply.)",
    ["Amitriptyline", "Pregabalin", "Gabapentin", "Acetaminophen", "An NSAID", "Hydromorphone"],
    [0, 1, 2],
    "<b>Post-herpetic neuralgia</b>: zoster reactivated in one dorsal root ganglion, so the pain follows its dermatome. Pregabalin, gabapentin or amitriptyline; simple analgesics rarely work and opioids are a last resort.");

  qb(NP, "#crps", ["reviews-neuro-Q40", "Written from review slides"],
    "Six weeks after a wrist fracture, a woman has burning hand pain far worse than the injury explains, with swelling and changes in colour and temperature. What is the most likely diagnosis?",
    ["Complex regional pain syndrome", "Post-herpetic neuralgia", "Cervical radiculopathy", "Small fibre neuropathy", "Carpal tunnel syndrome"],
    0,
    "<b>CRPS</b>: after a focal injury, pain out of proportion that outlasts healing, with inflammatory and autonomic features (swelling, colour and temperature change, skin, hair and nail changes). It needs a multidisciplinary pain team.");

  /* POM2 originals */
  qb(NP, "#terms", null,
    "A light pinprick on a patient's foot makes him cry out in pain, far more than it should. What is this?",
    ["Hyperpathia", "Allodynia", "Dysesthesia", "Paresthesia", "Anesthesia"],
    0,
    "A pin <b>should</b> hurt a little; hurting far too much is <b>hyperpathia</b>. If the stimulus shouldn't hurt at all (light touch) and does, that's allodynia.");

  qb(NP, "#causes", null,
    "Three months after a thalamic stroke, a man has burning pain over the opposite side of his body. What kind of pain is this?",
    ["Central neuropathic pain", "Peripheral neuropathic pain", "Visceral nociceptive pain", "Somatic nociceptive pain", "Complex regional pain syndrome"],
    0,
    "Neuropathic pain can be <b>central</b>, from lesions of the thalamus, brainstem or spinal cord. Nociceptive pain comes from tissue injury, somatic or visceral.");

  qb(NP, "#treatment", null,
    "A patient on gabapentin for neuropathic pain has had no benefit after a month at the highest tolerated dose. What next?",
    ["Switch to another drug class", "Add oxycodone on top of it", "Add duloxetine and keep both", "Push the dose past the maximum", "Stop treating; it won't respond"],
    0,
    "One drug at a time, titrated slowly: <b>switch, don't add</b>, if there's no effect after a month at the top dose or side effects come first. Opioids are a last resort.");

  qb(NP, "#evaluate", null,
    "Nerve conduction studies confirm carpal tunnel syndrome in a woman with burning, tingling fingers that wake her at night. What is the best first treatment for her pain?",
    ["A night wrist splint", "Amitriptyline at bedtime", "Oxycodone as needed", "Topical capsaicin", "Carbamazepine"],
    0,
    "<b>Treat a reversible cause</b> before reaching for pain drugs: a splint or a steroid injection can relieve carpal tunnel pain.");

  /* ---------------------------------------------------- 14.6 Approach to Sensory Symptoms */
  qb(SS, "#cases", ["module-neuro-Q105", "Case-based learning"],
    "A 29-year-old office worker has 6 months of numb, tingling hands that come on at night and ease when she shakes them. Her cousin has MS and she is worried. Her exam is normal. What is the best action?",
    ["Reassure; try night wrist splints, no imaging", "Order an MRI of the brain and spine for MS", "Refer for lumbar puncture and oligoclonal bands", "Reassure; a normal exam means no nerve problem", "Offer an MRI only if she wants reassurance"],
    0,
    "Intermittent, nocturnal and shaken off = <b>carpal tunnel syndrome</b>, the commonest cause of tingling hands. MS symptoms stay fairly constant during a flare, and her exam has no central signs. It is still a nerve problem, just not MS.");

  qb(SS, "#gbs", ["module-neuro-Q106", "Case-based learning"],
    "A 26-year-old had a cold 3 weeks ago. Over 3 days, tingling spread from her toes to her knees and fingertips, and today her legs gave out. She has weakness of all four limbs, absent reflexes and downgoing toes. What is the diagnosis?",
    ["Guillain–Barré syndrome", "Multiple sclerosis relapse", "Cervical cord compression", "Myasthenia gravis", "Diabetic polyneuropathy"],
    0,
    "Post-infectious, <b>ascending weakness over days with areflexia</b> = Guillain–Barré syndrome (AIDP). There are no upper motor neuron signs, so it isn't the cord or MS.");

  qb(SS, "#cord-vs-nerve", ["module-neuro-Q107", "Case-based learning"],
    "Which finding best separates an acute spinal cord lesion from an acute peripheral nerve lesion?",
    ["A truncal sensory level", "Urgency to pass urine", "Dull, aching mid-back pain", "Loss of the reflexes", "Weakness on both sides"],
    0,
    "A <b>truncal sensory level</b> is very specific for a cord lesion. Bladder urgency also occurs with cauda equina, back pain is too common, and spinal shock can remove reflexes for up to a week after an acute cord injury.");

  qb(SS, "#length-dependent", ["module-neuro-Q108", "Case-based learning"],
    "A 78-year-old with type 2 diabetes has years of burning feet, light-headedness on standing, urinary hesitancy and constipation, plus shooting pain down the back of his right leg. Which symptom does diabetic neuropathy NOT explain?",
    ["The shooting leg pain", "The burning feet", "Light-headedness on standing", "Urinary hesitancy", "Constipation"],
    0,
    "Shooting pain down one leg is <b>radicular</b> (he has degenerative disc disease). Burning feet are the length-dependent neuropathy; light-headedness, hesitancy and constipation are its autonomic side.");

  qb(SS, "#length-dependent", ["module-neuro-Q109", "Case-based learning"],
    "What would help his burning feet most?",
    ["Duloxetine or pregabalin", "Tighter glucose control with insulin", "A sleeping pill", "Orthotics and exercise", "Acetaminophen"],
    0,
    "A <b>neuropathic pain drug</b>: a tricyclic, duloxetine, gabapentin or pregabalin. Tighter glucose control stops the neuropathy getting worse but doesn't reverse it.");

  qb(SS, "#cases", ["module-neuro-Q110", "Case-based learning"],
    "A 41-year-old has 3 weeks of tingling from mid-chest down, now improving, with mild urinary urgency. Two years ago her left arm and face were numb for 2 months. Which exam finding would be most surprising?",
    ["Stocking sensory loss and low ankle reflexes", "Brisk reflexes with bilateral Babinski signs", "A sensory level to pinprick at T6", "Swaying with eyes closed (Romberg)", "A normal exam now she is improving"],
    0,
    "Her story is a <b>thoracic cord</b> lesion: expect upper motor neuron signs, a sensory level, possibly a positive Romberg (dorsal columns), or a normal exam as she recovers. Stocking loss with low reflexes is a neuropathy.");

  qb(SS, "#cases", ["module-neuro-Q111", "Case-based learning"],
    "She has a T6 sensory level and brisk leg reflexes. What is the best investigation?",
    ["MRI brain and cord within 6 weeks", "MRI of the spinal cord, done today", "MRI of the brain alone, within 6 weeks", "Urgent lumbar puncture for oligoclonal bands", "Nerve conduction studies of the legs"],
    0,
    "Two episodes in different places = suspected <b>MS</b>, so image the brain as well as the cord (dissemination in space). She's improving, so it isn't urgent; worsening would be. Oligoclonal bands help mainly when the MRI isn't classic.");

  qb(SS, "#cases", ["module-neuro-Q112", "Case-based learning"],
    "A 78-year-old has a hemorrhage in his left thalamus. What will he most likely have to deal with as he recovers?",
    ["Right hand clumsiness and right-sided pain", "Neglect of his right side that slows rehab", "Wasting of the muscles of his right arm and leg", "Crossed loss: left face and right arm and leg", "Apathy and impaired judgement from day one"],
    0,
    "The thalamus relays the whole opposite side: <b>contralateral sensory loss, incoordination and a central pain syndrome</b>. Neglect is a non-dominant (right) hemisphere sign, wasting is lower motor neuron, crossed loss is brainstem, and apathy is frontal.");

  qb(SS, "#cases", ["module-neuro-Q113", "Case-based learning"],
    "A 52-year-old nurse has low back pain shooting down his left leg after lifting a patient, with lost pinprick over the little toe and sole. What else is likely?",
    ["An absent ankle reflex", "An absent knee reflex", "Weak big-toe extension", "Trouble standing on his heels", "A positive Romberg test"],
    0,
    "Little toe and sole = <b>S1</b>, and the S1 reflex is the ankle (Achilles). The knee reflex is L2–L4, big-toe extension is L5, and Romberg needs a bilateral loss of position sense.");

  qb(SS, "#localize", ["module-neuro-Q296", "Case-based learning"],
    "A 56-year-old has had odd sensations in her feet for months. Which symptom best fits a large-fibre neuropathy or a dorsal column problem?",
    ["Loss of balance", "Burning feet", "Fasciculations", "Orthostatic hypotension", "Early satiety"],
    0,
    "Large myelinated fibres carry <b>position sense</b>, vibration and the reflex arc, so their loss shows up as imbalance. Burning is small fibre; orthostatic hypotension and early satiety are autonomic.");

  qb(SS, "#localize", ["module-neuro-Q300", "Case-based learning"],
    "A 73-year-old has fallen 3 times. He stands steadily with his feet together and eyes open, but sways and nearly falls when he closes them. Where is the problem?",
    ["Dorsal columns (gracile tract)", "Cerebellum", "Spinothalamic tracts", "Small unmyelinated nerve fibres", "Corticospinal tract"],
    0,
    "A <b>positive Romberg</b> means lost position sense: the dorsal columns, a large-fibre neuropathy or bilateral S1. A cerebellar patient is unsteady even with the eyes open.");

  qb(SS, "#checks", ["module-neuro-Q298", "Case-based learning"],
    "A 51-year-old has sudden painful tingling of the right face, arm and leg, and pinprick there feels far too painful. Power is normal. MRI shows a small cavernous hemangioma that has bled. Where is it?",
    ["Left thalamus", "Right lateral medulla", "Left somatosensory cortex", "Right internal capsule", "Left cervicomedullary junction"],
    0,
    "One <b>small</b> lesion covering the whole opposite side, with hyperpathia = the <b>thalamus</b>. A cortical lesion would have to be large, and a lateral medullary lesion gives crossed loss (same-side face, opposite body).");

  qb(SS, "#pathophysiology", ["hippo-neuro-Q69", "HippoNotes"],
    "What happens in a \"distal dying back\" axonopathy such as diabetic neuropathy?",
    ["The longest axons die back from their tips", "The axon degenerates distal to a focal injury", "Ion channels stop working briefly without damage", "The cell body in the dorsal root ganglion dies", "Myelin is stripped from the internodes"],
    0,
    "The cell body can't supply the far end, so the <b>tips of the longest axons go first</b> and it creeps proximally. Distal to a focal injury = Wallerian degeneration; brief channel failure = functional block; cell body death = neuronopathy.");

  /* POM2 originals */
  qb(SS, "#gbs", null,
    "A patient with Guillain–Barré syndrome is getting weaker each day. What is the main danger, and what shortens the illness?",
    ["Respiratory failure; IVIG", "Seizures; levetiracetam", "Stroke; aspirin", "Respiratory failure; high-dose steroids", "Bladder retention; a catheter only"],
    0,
    "GBS can climb to the cranial nerves and the <b>breathing muscles</b>, sometimes needing intubation. <b>IVIG</b> shortens the course; recovery takes weeks to months.");

  qb(SS, "#pathophysiology", null,
    "Which kind of nerve damage usually recovers within weeks, rather than months to years?",
    ["Demyelination", "Wallerian degeneration", "Distal dying back", "Sensory neuronopathy", "Neurotmesis"],
    0,
    "Schwann cells <b>remyelinate within about 12 weeks</b>. Lost axons regrow only 1–2 mm a day, and a dead cell body (neuronopathy) or a cut nerve (neurotmesis) may not recover at all.");

  qb(SS, "#length-dependent", null,
    "A man with diabetic neuropathy has numbness only in his toes, but now has tingling in his fingers. What should you think?",
    ["A second cause, such as carpal tunnel", "The neuropathy has spread as expected", "A cervical cord lesion is certain", "Guillain–Barré syndrome", "Nothing; diabetes affects all nerves equally"],
    0,
    "The hands start only once a length-dependent neuropathy <b>reaches the knees</b> (stocking-glove). A toes-only neuropathy can't explain hand symptoms, so look for something else.");

  qb(SS, "#trauma", null,
    "A crush injury destroys a nerve's axons but leaves the Schwann cells and endoneurial tubes intact. What is this, and what is the outlook?",
    ["Axonotmesis; regrows over months", "Neurapraxia; recovers within hours", "Neurotmesis; needs surgical repair", "Axonotmesis; never recovers", "Neurapraxia; needs surgical repair"],
    0,
    "<b>Axonotmesis</b>: the axon is lost but the tube is preserved, so it regrows down it over 3–12 months. Neurapraxia is a block with the axon intact; neurotmesis cuts the connective tissue too and needs repair.");

  /* ---------------------------------------------------- 14.7 Neuroinfections */
  qb(NI, "#treatment", ["module-neuro-Q138", "Case-based learning"],
    "A healthy 24-year-old woman has headache, fever and reduced awareness. Which drugs do you start empirically? (Select all that apply.)",
    ["Ceftriaxone", "Vancomycin", "Acyclovir", "Dexamethasone", "Ampicillin", "Gentamicin"],
    [0, 1, 2, 3],
    "The adult cocktail: <b>ceftriaxone + vancomycin + acyclovir</b> (herpes can't be excluded yet) <b>+ dexamethasone</b> with or before the first dose. Ampicillin is added only if she were over 50 or immunocompromised (Listeria).");

  qb(NI, "#organisms", ["reviews-neuro-Q31", "Written from review slides"],
    "A 78-year-old with fever, neck stiffness and confusion is started on empiric treatment for bacterial meningitis. Ampicillin is added because of her age. Which organism does it cover?",
    ["Listeria monocytogenes", "Streptococcus pneumoniae", "Neisseria meningitidis", "Haemophilus influenzae", "Staphylococcus aureus"],
    0,
    "Over 50 or immunocompromised → add <b>ampicillin for Listeria</b>. Ceftriaxone covers pneumococcus, meningococcus and H. influenzae; vancomycin covers resistant pneumococcus and MRSA.");

  qb(NI, "#csf", ["workbook-neuro-Q96", "Workbook · Neurology"],
    "What is the classic CSF picture of acute bacterial meningitis?",
    ["High protein, low glucose, neutrophils", "High protein, low glucose, lymphocytes", "High protein, high glucose, neutrophils", "Normal protein, normal glucose, lymphocytes", "Low protein, low glucose, neutrophils"],
    0,
    "Bacterial: <b>neutrophils, low glucose, high protein</b>, cloudy, high pressure, usually a positive Gram stain. Aseptic (viral): lymphocytes, a normal glucose and only a mild protein rise.");

  qb(NI, "#csf", ["reviews-neuro-Q32", "Written from review slides"],
    "A febrile patient's CSF glucose is 1.0 mmol/L with a serum glucose of 5.0 (normal CSF:serum ratio about 0.6), and the CSF cells are mostly neutrophils. What is the most likely diagnosis?",
    ["Bacterial meningitis", "Aseptic (viral) meningitis", "Herpes simplex encephalitis", "Subarachnoid hemorrhage", "A normal CSF"],
    0,
    "The ratio is 1.0/5.0 = <b>0.2</b>; under 0.3 points strongly to bacterial meningitis. CSF glucose follows blood glucose, which is why a serum glucose is drawn at the time of the tap.");

  qb(NI, "#hsv", ["reviews-neuro-Q33", "Written from review slides"],
    "A 55-year-old has fever, confusion, word-finding difficulty and a focal seizure. The CT head is unremarkable. Which test confirms the most likely diagnosis?",
    ["CSF HSV PCR", "CSF Gram stain", "Blood cultures", "Serum ESR", "Electroencephalogram"],
    0,
    "Fever with <b>aphasia, memory loss or focal seizures</b> = encephalitis, usually herpes simplex. <b>CSF HSV PCR</b> confirms it; MRI and EEG point to the temporal lobes. Acyclovir starts before the result.");

  qb(NI, "#workup", ["new-neuro-Q62", "Case-based learning"],
    "In a remote clinic with no scanner, a 48-year-old has headache, fever and a stiff neck. He is stuporous, with right-sided weakness, and has a seizure. What next?",
    ["Treat now, then transfer for a CT or MRI", "Lumbar puncture now, then treat by the CSF", "Transfer for a scan, then start antibiotics", "Treat the seizure and observe overnight", "Oral antibiotics and review tomorrow"],
    0,
    "Treatment never waits for a scan. Reduced consciousness, a <b>focal deficit and a seizure</b> are PUNISH flags, so imaging must come before any LP.");

  qb(NI, "#aseptic", ["new-neuro-Q63", "Case-based learning"],
    "A 20-year-old student has aches, a temperature of 37.8°C, headache and mild neck stiffness, with a normal neuro exam. CSF: clear, 50 lymphocytes (normal 0–5), Gram stain negative, glucose 3.5 with serum 5.0, protein 450 mg/L (normal 250–450). What is the diagnosis?",
    ["Aseptic (viral) meningitis", "Acute bacterial meningitis", "Herpes simplex encephalitis", "Listeria meningitis", "A normal CSF"],
    0,
    "Clear CSF, a modest <b>lymphocytic</b> count, a normal glucose ratio (0.7) and a negative stain = <b>aseptic</b> meningitis. Treat as bacterial until the stain and CSF are reassuring, then stop the antibiotics.");

  qb(NI, "#hsv", ["new-neuro-Q64", "Case-based learning"],
    "A 47-year-old has 3 days of fever, headache and confusion; he drove the wrong way on the highway. He speaks nonsense and can't follow commands. CSF shows lymphocytes, some red cells, a normal glucose and a high protein. What is the diagnosis?",
    ["Herpes simplex encephalitis", "Acute bacterial meningitis", "Aseptic (viral) meningitis", "Neurocysticercosis", "Ischemic stroke"],
    0,
    "Fever + confusion + <b>language disturbance</b> = encephalitis; lymphocytic CSF with red cells fits <b>herpes simplex</b>, which bleeds into the temporal lobes. Treat with IV acyclovir on suspicion.");

  qb(NI, "#treatment", ["workbook-neuro-Q139", "Workbook · Neurology"],
    "Which drug is NOT part of the empiric treatment of meningitis in adults?",
    ["Amoxicillin", "Ceftriaxone", "Vancomycin", "Ampicillin", "Acyclovir"],
    0,
    "The empiric order is ceftriaxone + vancomycin (+ ampicillin for Listeria if over 50 or immunocompromised) + acyclovir + dexamethasone, all IV. Amoxicillin has no place.");

  /* POM2 originals */
  qb(NI, "#organisms", null,
    "A 19-year-old in a university residence has fever, headache, a stiff neck and a purple rash. The CSF Gram stain shows gram-negative diplococci. Which organism?",
    ["Neisseria meningitidis", "Streptococcus pneumoniae", "Listeria monocytogenes", "Haemophilus influenzae", "Escherichia coli"],
    0,
    "<b>Gram-negative diplococci</b> + rash + a dormitory = meningococcus. Pneumococcus is gram-positive diplococci, Listeria gram-positive rods, E. coli gram-negative rods.");

  qb(NI, "#treatment", null,
    "When should dexamethasone be given in suspected bacterial meningitis?",
    ["With or before the first antibiotic", "Only once pneumococcus is confirmed", "After 48 hours if the patient is worsening", "Only if the CT shows edema", "Never; steroids worsen infection"],
    0,
    "Much of the damage comes from the <b>inflammatory burst</b> when antibiotics kill bacteria, and dexamethasone given first blunts it. The organism isn't known yet, so everyone suspected gets it; the benefit is clearest in S. pneumoniae.");

  qb(NI, "#workup", null,
    "A 55-year-old is found unresponsive with a fever and a stiff neck. What is the right order of events?",
    ["Blood cultures → treatment → CT → LP", "CT → LP → blood cultures → treatment", "LP → treatment → CT → blood cultures", "Blood cultures → CT → LP → treatment", "Treatment → LP → CT → blood cultures"],
    0,
    "<b>Cultures, treat, scan, tap.</b> He is unconscious (a PUNISH flag), so the CT comes before the LP, but treatment never waits for either.");

  qb(NI, "#workup", null,
    "Which findings mean a CT head is needed before the lumbar puncture? (Select all that apply.)",
    ["Papilledema, or fundi you can't see", "Reduced level of consciousness", "A new focal neurological deficit", "A seizure", "Headache", "Photophobia", "Fever over 39°C"],
    [0, 1, 2, 3],
    "<b>PUNISH</b>: Papilledema (or poorly seen fundi), Unconscious, Neurologic deficit, Immunocompromised, Seizure, History of CNS disease. Draining CSF from below a mass can make the brain herniate.");

  qb(NI, "#lp", null,
    "A lumbar puncture shows 400 red cells in tube 1 and 10 in tube 4. What does this mean?",
    ["A traumatic tap", "Subarachnoid hemorrhage", "Herpes simplex encephalitis", "Bacterial meningitis", "Raised intracranial pressure"],
    0,
    "Blood that <b>clears</b> from the first tube to the last came from the needle. Blood that stays is really in the CSF, as in subarachnoid hemorrhage or the small bleeds of herpes encephalitis.");

  qb(NI, "#complications", null,
    "Which are recognized complications of bacterial meningitis? (Select all that apply.)",
    ["Hearing loss", "Hydrocephalus", "Stroke from vasculitis", "Brain abscess", "Peripheral neuropathy", "Myasthenia gravis"],
    [0, 1, 2, 3],
    "Meningitis can block CSF flow (<b>hydrocephalus</b>), damage cranial nerves (CN VIII → <b>deafness</b>), inflame vessels (<b>stroke</b>) and spread into the brain (cerebritis → <b>abscess</b>), on top of sepsis and seizures.");

  /* ---------------------------------------------------- 14.8 Approach to Seizures */
  qb(SZ, "#cases", ["new-neuro-Q45", "Case-based learning"],
    "Co-workers find a 25-year-old woman on the breakroom floor, already in a generalized tonic-clonic seizure. Nobody saw it start. How is it classified?",
    ["Unknown onset", "Generalized onset", "Focal to bilateral tonic-clonic", "Focal impaired awareness", "Focal aware"],
    0,
    "Nobody saw the start, so it may have begun focally and spread. A seizure whose onset wasn't seen is <b>unknown onset</b>, however generalized it looked once it was witnessed.");

  qb(SZ, "#provoked", ["reviews-neuro-Q36", "Written from review slides"],
    "A 50-year-old with a sodium of 118 mmol/L (normal 135–145) has a generalized tonic-clonic seizure. His brain MRI is normal. How is the seizure classified?",
    ["Provoked seizure", "Unprovoked seizure", "Epilepsy", "Status epilepticus", "Reflex seizure"],
    0,
    "A <b>transient</b> factor (sodium, glucose, fever, alcohol withdrawal, acute head injury) acting on a normal brain = a provoked seizure. Fix the sodium; anti-seizure drugs usually aren't needed.");

  qb(SZ, "#provoked", ["module-neuro-Q134", "Case-based learning"],
    "Which of these are NOT consistent with a provoked seizure? (Select all that apply.)",
    ["Remote stroke", "Neurocysticercosis", "Alcohol withdrawal", "Hypoglycemia", "Acute brain trauma"],
    [0, 1],
    "Remote stroke and neurocysticercosis are <b>lasting structural lesions</b>, so their seizures are unprovoked. Alcohol withdrawal and hypoglycemia are reversible, and an acute brain injury doesn't predict epilepsy.");

  qb(SZ, "#definition", ["hippo-neuro-Q72", "HippoNotes"],
    "Which of these does NOT meet the definition of epilepsy?",
    ["Two unprovoked seizures on the same day", "Two unprovoked seizures a week apart", "One unprovoked seizure plus an epileptiform EEG", "One unprovoked seizure plus a matching MRI lesion", "A recognized epilepsy syndrome"],
    0,
    "Two seizures must be <b>more than 24 h apart</b>, so a cluster on one day doesn't count. One unprovoked seizure with a recurrence risk of 60% or more (an epileptiform EEG or a structural lesion) does.");

  qb(SZ, "#treat", ["new-neuro-Q47", "Case-based learning"],
    "A 25-year-old has a first, apparently unprovoked seizure. Her labs and CT head are normal. Should she start an anti-seizure drug?",
    ["No; observe and arrange an MRI and EEG", "Yes; any tonic-clonic seizure needs a drug", "Yes; start it as an emergency today", "No; this is a provoked seizure", "Yes; a normal CT means epilepsy"],
    0,
    "One probably unprovoked seizure with normal tests so far has a recurrence risk <b>under 60%</b>, so the side effects outweigh the benefit. The outpatient MRI and EEG decide the rest.");

  qb(SZ, "#definition", ["new-neuro-Q48", "Case-based learning"],
    "She stays seizure-free, but her MRI shows an arteriovenous malformation in the left temporal lobe and her EEG shows an epileptiform discharge from the same region. Does she have epilepsy?",
    ["Yes: one seizure plus a ≥60% recurrence risk", "No: she needs a second seizure over 24 h apart", "No: a seizure from a malformation is provoked", "Not unless the seizure lasted over 5 minutes", "Only if she has a family history"],
    0,
    "A matching <b>MRI lesion and epileptiform EEG</b> push her recurrence risk over 60%, the second arm of the definition, so she has epilepsy and should be treated. A remote structural lesion makes a seizure unprovoked, not provoked.");

  qb(SZ, "#drugs", ["new-neuro-Q49", "Case-based learning"],
    "You are choosing her first anti-seizure medication. Which of these shape the choice? (Select all that apply.)",
    ["Pregnancy plans and teratogenicity", "Interactions with her other medications", "Cost and drug coverage", "Comorbid headache or mood problems", "Her GCS on arrival", "Who witnessed the seizure"],
    [0, 1, 2, 3],
    "Choose by <b>comorbidities, side effects, interactions, cost and coverage, adherence, blood levels and special populations</b>, above all a woman who could become pregnant.");

  qb(SZ, "#drug-resistant", ["new-neuro-Q50", "Case-based learning"],
    "Despite two different anti-seizure drugs at therapeutic doses for long enough, she keeps having seizures. What next?",
    ["Epilepsy centre referral, plus a third drug", "Keep adding drugs; surgery is a last resort", "Arrange vagus nerve stimulation now", "Stop all medication and observe", "Double the dose of the second drug"],
    0,
    "Two well-chosen, tolerated drugs failing = <b>drug-resistant epilepsy</b>. A third drug is much less likely to work, so refer to a comprehensive epilepsy centre (video-EEG, surgical workup) while trying one. Vagus nerve stimulation is the centre's call.");

  qb(SZ, "#investigations", ["reviews-neuro-Q8", "Review practice question"],
    "An 81-year-old had 5 minutes of right face and arm jerking, fully aware throughout, now resolved. What do you order in the ER?",
    ["CT head, CBC, electrolytes, glucose", "MRI head and EEG before he leaves", "CT head, EEG, INR and PTT today", "MRI head, electrolytes, glucose", "Lumbar puncture, EEG and a CBC"],
    0,
    "In the ER: <b>labs with electrolytes and glucose</b> (provoking causes) and a <b>CT head</b> for a structural cause such as a bleed or tumour. The epilepsy-protocol MRI and the EEG follow.");

  qb(SZ, "#first-seizure", ["new-neuro-Q46", "Case-based learning"],
    "Which are risk factors for epilepsy to ask about after a first seizure? (Select all that apply.)",
    ["Febrile seizures as a child", "Significant head trauma", "Past meningitis or encephalitis", "A family history of epilepsy", "Migraine", "Recent alcohol withdrawal"],
    [0, 1, 2, 3],
    "The four: <b>febrile seizures or childhood epilepsy, significant head trauma, CNS infection, family history</b>. The middle two look for brain scarring, the last for a genetic cause. Alcohol withdrawal provokes a seizure; migraine is a comorbidity.");

  qb(SZ, "#syndromes", ["hippo-neuro-Q73", "HippoNotes"],
    "What distinguishes a psychogenic non-epileptic event from an epileptic seizure?",
    ["No EEG change during the event", "It has no motor component", "It never recurs", "It never causes injury", "It only happens in sleep"],
    0,
    "Non-epileptic events have <b>no EEG change</b> during the episode, which is why video-EEG is used to capture them. They can look motor, recur, and coexist with real epilepsy.");

  /* POM2 originals */
  qb(SZ, "#classification", null,
    "At dinner a woman suddenly stops talking and stares, picks at her clothes with her right hand and chews. Then her head turns left, both arms stiffen, and a 2-minute tonic-clonic seizure follows. How is it classified?",
    ["Focal impaired awareness → bilateral tonic-clonic", "Focal aware → bilateral tonic-clonic", "Generalized onset tonic-clonic", "Generalized absence evolving to tonic-clonic", "Focal aware motor seizure → bilateral tonic-clonic"],
    0,
    "One-handed automatisms and a head turn before both sides join in = <b>focal</b> onset; she lost contact = <b>impaired awareness</b>; then it spread to <b>bilateral tonic-clonic</b>.");

  qb(SZ, "#eeg", null,
    "A 7-year-old has many brief staring spells a day with eyelid fluttering. The EEG shows 3 Hz spike-and-wave in every channel at once. What is this?",
    ["Childhood absence epilepsy", "Focal impaired-awareness seizures", "Juvenile myoclonic epilepsy", "Psychogenic non-epileptic events", "Benign rolandic epilepsy"],
    0,
    "Brief staring + <b>generalized 3 Hz spike-and-wave</b> = childhood absence epilepsy (generalized, non-motor). A spike in one region would point to focal epilepsy.");

  qb(SZ, "#drugs", null,
    "Phenytoin, carbamazepine and lamotrigine share which mechanism?",
    ["Voltage-gated sodium channel block", "GABA-A receptor enhancement", "SV2A vesicle protein binding", "T-type calcium channel block", "AMPA glutamate receptor block"],
    0,
    "Sodium channel blockers <b>ease off the gas</b> and are the biggest group. Benzodiazepines press the GABA brake, levetiracetam binds SV2A, ethosuximide blocks T-type calcium channels and perampanel blocks AMPA receptors.");

  qb(SZ, "#drug-resistant", null,
    "In a patient with drug-resistant epilepsy, MRI, EEG and video-EEG all point to the left hippocampus. What offers the best chance of seizure freedom?",
    ["Temporal lobe resection", "A third or fourth drug", "Vagus nerve stimulation", "Responsive neurostimulation"],
    0,
    "When all the findings agree on <b>one focus</b>, resect it; a randomized trial at Western showed temporal lobe surgery beats continuing drugs. Neurostimulation is for when resection is too risky or there is more than one focus.");

  /* ---------------------------------------------------- 14.9 Approach to Altered Consciousness */
  qb(LOC, "#scales", ["workbook-neuro-Q122", "Workbook · Neurology"],
    "A man has fallen while rock climbing. When you give a deep sternal rub, he extends his arms and legs and shows no other response. What is his GCS?",
    ["4", "3", "5", "6", "8"],
    0,
    "No eye opening (<b>E1</b>), no voice (<b>V1</b>), extension to pain (<b>M2</b>) = 4. Abnormal flexion would be M3, withdrawal M4.");

  qb(LOC, "#scales", ["workbook-neuro-Q60", "Workbook · Neurology"],
    "A comatose patient's eyes open spontaneously. You can't get any verbal response, and he flexes his arms abnormally (decorticate) to pain. What is his GCS?",
    ["8", "5", "6", "7", "9"],
    0,
    "Spontaneous eyes <b>E4</b> + no verbal <b>V1</b> + abnormal flexion <b>M3</b> = 8: a severe brain injury, and the airway question comes up.");

  qb(LOC, "#motor", ["hippo-neuro-Q71", "HippoNotes"],
    "An unconscious patient lies with straight legs but flexed elbows and wrists. Where is the lesion most likely to be?",
    ["Midbrain or higher", "Lower pons or medulla", "Cervical spinal cord", "Peripheral nerves", "Cerebellum"],
    0,
    "<b>Decorticate</b> posturing (arms flexed) = a lesion above the red nucleus, in the midbrain or higher. <b>Decerebrate</b> (arms extended) = below it, lower and worse.");

  qb(LOC, "#motor", ["reviews-neuro-Q15", "Written from review slides"],
    "A comatose patient responds to a sternal rub by stiffly extending both arms and legs, with the arms internally rotated alongside the body. What is this response?",
    ["Decerebrate posturing", "Decorticate posturing", "Flexion withdrawal", "Localizing to pain", "Triple flexion"],
    0,
    "<b>Decerebrate</b> = arms and legs extended (lesion below the red nucleus). Decorticate = arms flexed toward the chest. Triple flexion of hip, knee and ankle is a spinal reflex.");

  qb(LOC, "#causes", ["new-neuro-Q43", "Case-based learning"],
    "A 67-year-old has a witnessed cardiac arrest; it takes 15 minutes to restore a useful rhythm. Two days later he is ventilated, poorly responsive, and extends his right arm to pain. Why is he in coma?",
    ["Hypoxic-ischemic brain injury", "Bilateral thalamic stroke", "Uncal herniation from a hematoma", "Locked-in syndrome", "Hypertensive encephalopathy"],
    0,
    "Fifteen minutes without useful circulation → <b>hypoxic-ischemic injury</b> from global hypoperfusion, a very common cause of coma. Extending the arm to pain (M2) points low in the brainstem and is a bad sign.");

  qb(LOC, "#doc", ["new-neuro-Q44", "Case-based learning"],
    "Two years after a severe head injury, a 26-year-old remains unresponsive in a complex care facility. He opens his eyes spontaneously, yawns now and then, and has sleep–wake cycles. What state is he in?",
    ["Vegetative state", "Coma", "Locked-in syndrome", "Minimally conscious minus", "Minimally conscious plus"],
    0,
    "Eyes open, sleep–wake cycles and yawning = <b>awake but not aware</b>: the vegetative state (unresponsive wakefulness syndrome). Coma has no sleep–wake cycles; a minimally conscious state needs some sign of awareness.");

  qb(LOC, "#components", ["workbook-neuro-Q59", "Workbook · Neurology"],
    "Which are needed for full consciousness? (Select all that apply.)",
    ["A working ascending reticular activating system", "Thalamic relay to the cortex", "Widespread cortical activity", "An intact cerebellum", "Intact peripheral nerves"],
    [0, 1, 2],
    "Arousal runs from the <b>reticular activating system</b> (upper pons and midbrain) through the <b>thalamus</b> to the <b>cortex</b>, which supplies awareness. The cerebellum and peripheral nerves aren't part of it.");

  /* POM2 originals */
  qb(LOC, "#doc", null,
    "After a severe brain injury, a patient follows his family with his eyes and smiles when they visit, but can't follow commands. Which state is this?",
    ["Minimally conscious minus", "Minimally conscious plus", "Vegetative state", "Coma", "Locked-in syndrome"],
    0,
    "Discernible awareness (visual pursuit, smiling to stimuli) = <b>minimally conscious</b>; no command following = <b>minus</b>. Following commands would make it plus.");

  qb(LOC, "#anatomy", null,
    "Why does a large stroke in one hemisphere usually not cause coma, when a small lesion in both thalami can?",
    ["Coma needs bilateral or deep midline damage","The thalamus has a bigger blood supply", "Thalamic lesions always bleed into the ventricles", "Coma always means brainstem death", "One hemisphere controls all of awareness"],
    0,
    "The cortex is <b>bilateral and huge</b>, so awareness goes only with widespread or bilateral damage. The thalami and upper brainstem are small and central, so a small lesion there can switch arousal off. A one-sided mass causes coma only by herniating.");

  qb(LOC, "#reflexes", null,
    "Cold water is put into the right ear of a comatose patient whose brainstem is intact. What do the eyes do?",
    ["Slow drift toward the right ear only", "Fast beats toward the left (COWS)", "Fast beats toward the right", "Nothing; the eyes stay midline", "Slow drift toward the left ear"],
    0,
    "With the brainstem intact, cold water drives a <b>slow deviation toward the cold ear</b>; the corrective fast phase needs the cortex, so it's missing in coma. COWS describes the fast phase in awake patients. No movement at all means the reflex is absent.");

  qb(LOC, "#reflexes", null,
    "Which cranial nerves carry the corneal reflex?",
    ["V in, VII out", "II in, III out", "VIII in, III/IV/VI out", "IX in, X out", "V in, V out"],
    0,
    "Corneal: <b>V in, VII out</b>. Pupil: II in, III out. Doll's eyes and calorics: VIII in, III/IV/VI out. Gag and cough: IX in, X out.");

  qb(LOC, "#mimics", null,
    "After a pontine stroke, a man can't move his face or limbs and doesn't speak, but he blinks and looks up when asked. What is this?",
    ["Locked-in syndrome", "Vegetative state", "Coma", "Minimally conscious minus", "Akinetic mutism"],
    0,
    "Pontine damage can leave cognition intact with only <b>vertical eye movements and blinking</b>: locked-in syndrome, which is not a disorder of consciousness. Ask an apparently unresponsive patient to look up or blink.");

  qb(LOC, "#brain-death", null,
    "Which are required to declare brain death under the Canadian guidelines? (Select all that apply.)",
    ["A known cause that can cause neurological death", "Absent brainstem reflexes", "No breathing on the apnea test", "No confounders such as sedating drugs", "No spinal reflexes", "A flat EEG in every case"],
    [0, 1, 2, 3],
    "A known cause with no mimics, <b>deep coma, absent brainstem reflexes, a positive apnea test and no confounders</b>. Spinal reflexes are allowed, because they don't need the brainstem.");

  qb(LOC, "#mimics", null,
    "An 84-year-old inpatient with a urinary tract infection is drowsy by day and agitated at night, inattentive and disoriented, and pulls at her IV lines. What is this?",
    ["Delirium", "Dementia", "Vegetative state", "Psychogenic unresponsiveness", "Post-ictal state"],
    0,
    "Awake but <b>inattentive, fluctuating and disoriented</b>, with a disrupted sleep–wake cycle = delirium (encephalopathy), common in elderly inpatients. Look for medications and metabolic or infectious causes to correct.");
})();

/* Week 14 Friday · Neurology (2026-12-11). POM2 originals written from the 14.10 and 14.11 pages. */
(function () {
  const NSE = "w14-neurosurgical-emergencies", REC = "w14-nerve-regeneration";

  /* ---------------------------------------------- 14.10 Neurosurgical Emergencies */
  qb(NSE, "#pressure", null,
    "After a fall, a 60-year-old's GCS drops from 14 to 9. His left pupil is 6 mm and sluggish, the right is 3 mm, and his right arm and leg are weaker. Where is the mass?",
    ["Left hemisphere", "Right hemisphere", "Left cerebellum", "Right cerebellum", "Midbrain, in the midline"],
    0,
    "The uncus presses on the third nerve on the <b>same side as the mass</b> (left pupil), while the motor pathways compressed on that side cross lower down, so the weakness is on the <b>opposite</b> side (right). A falling GCS comes from midline shift.");

  qb(NSE, "#pressure", null,
    "Why does an expanding temporal clot dilate the pupil on its own side first?",
    ["The uncus squeezes the third nerve", "Blood irritates the sympathetic chain", "The clot presses on the optic chiasm", "Midline shift stretches the Edinger–Westphal nucleus", "Raised pressure swells the optic disc"],
    0,
    "The medial temporal lobe (<b>uncus</b>) herniates onto the <b>oculomotor nerve</b>, whose outer fibres carry the pupil-constricting parasympathetics, so the pupil blows before the eye movements fail. Papilledema doesn't change pupil size.");

  qb(NSE, "#edh", null,
    "A 19-year-old is hit on the left temple by a hockey puck, is dazed for a minute, then talks normally. Three hours later he is hard to rouse, with a large left pupil. What will the CT most likely show?",
    ["A lens-shaped bright clot against the skull", "A thin crescent of blood over the hemisphere", "Blood in the basal cisterns", "Hugely dilated ventricles", "A ring-enhancing mass with surrounding edema"],
    0,
    "Blow to the temple, brief stun, <b>lucid interval</b>, then decline = an <b>epidural hematoma</b>: a fracture tears the middle meningeal artery and the clot strips the dura off the skull in a biconvex lens. A crescent is a subdural.");

  qb(NSE, "#edh", null,
    "The same young man's CT shows a large left epidural hematoma with midline shift. What is the treatment?",
    ["Emergency craniotomy to remove the clot", "A single burr hole to let the clot drain", "Dexamethasone and a repeat CT in 6 hours", "An external ventricular drain", "Mannitol and observation in the ICU"],
    0,
    "An acute clot has the consistency of <b>jam</b>, so a burr hole won't drain it: the bone flap comes off and the clot is removed by hand and suction. Mannitol only buys time, and steroids don't treat a clot.");

  qb(NSE, "#sdh", null,
    "Both an epidural and an acute subdural hematoma are removed promptly. Why is recovery after the subdural much less predictable?",
    ["The brain under the clot is injured", "Subdural clots re-form after surgery", "Subdurals are too thin to remove fully", "Subdurals come from an arterial tear", "Subdurals occur in younger patients"],
    0,
    "An acute subdural comes from <b>damaged brain underneath</b> (torn bridging veins, sheared axons), so removing the pressure doesn't undo the injury. An epidural usually sits on healthy brain, so early decompression gives a predictably good result.");

  qb(NSE, "#edh", null,
    "Why are epidural hematomas rare in people in their eighties?",
    ["The dura sticks to the skull", "The middle meningeal artery has calcified", "Older skulls rarely fracture", "Brain atrophy leaves room for blood", "Bridging veins tear first instead"],
    0,
    "Blood can only collect in the epidural space by <b>stripping the dura off the bone</b>, which is easy in teenagers and young adults and hard once the dura is stuck down. Older patients with head injuries get subdurals instead.");

  qb(NSE, "#exam", null,
    "An intubated, unsedated trauma patient doesn't open his eyes to pain, and his best arm response is abnormal flexion. How is his GCS recorded?",
    ["E1 VT M3", "E1 V1 M4", "E2 VT M3", "E1 VT M4", "E1 V1 M2"],
    0,
    "No eye opening = <b>E1</b>; intubated = <b>VT</b> (verbal can't be tested); abnormal (decorticate) flexion = <b>M3</b>. Withdrawal would be M4 and extension M2. Reporting E, V and M separately is more useful than the total.");

  qb(NSE, "#sah", null,
    "A 43-year-old with migraines has a sudden explosive headache “like being hit with a bat”, unlike any before. She vomits and has a stiff neck; GCS 15, no focal signs. What next?",
    ["Non-contrast CT head", "Triptan and a dark room", "MRI brain with gadolinium", "Migraine follow-up in clinic", "Lumbar puncture before imaging"],
    0,
    "The <b>worst headache of her life</b>, sudden, with meningismus, is a <b>subarachnoid hemorrhage</b> until proven otherwise, whatever her migraine history. CT first: blood shows white in the basal cisterns. Then angiography to find the aneurysm.");

  qb(NSE, "#sah", null,
    "Her CT shows subarachnoid blood and the angiogram an aneurysm. She is alert with a normal exam. Why must the aneurysm be secured early?",
    ["To prevent a second bleed", "To reverse the damage already done", "To drain the subarachnoid blood", "To lower her blood pressure", "To prevent hydrocephalus"],
    0,
    "Re-rupture is common in the first weeks, and each bleed carries the same risk of death and disability, so a patient doing well is worth protecting with a <b>clip or coil</b>. Repair does nothing for the first bleed: outcome follows the presenting neurological state.");

  qb(NSE, "#tumour", null,
    "A 69-year-old with 4 weeks of word-finding trouble and a clumsy right hand becomes drowsy over 12 hours. GCS 7: E1 V2 M4. What is the first step?",
    ["Intubate to secure her airway", "MRI brain with contrast", "Give dexamethasone", "Give a mannitol bolus", "Book urgent resection of the tumour"],
    0,
    "<b>GCS under 9</b> means she can't protect her airway, so it's <b>ABC before D</b>: intubate, then scan. Dexamethasone and mannitol came next for this glioblastoma, and surgery once she was stable.");

  qb(NSE, "#tumour", null,
    "Which patient should be given dexamethasone?",
    ["Glioblastoma with surrounding edema", "Diffuse brain swelling after a car crash", "Acute subdural with midline shift", "Epidural hematoma awaiting surgery", "Hydrocephalus from bacterial meningitis"],
    0,
    "Dexamethasone restores the leaky blood–brain barrier of tumour vessels and shrinks <b>vasogenic edema</b>. It does nothing for a clot, and in traumatic brain injury steroids increased deaths (the CRASH trial).");

  qb(NSE, "#tumour", null,
    "Mannitol is given to a patient with raised intracranial pressure. It shrinks brain tissue only where…",
    ["The blood–brain barrier is intact", "The tumour's new vessels are leaky", "The ventricles are dilated", "CSF flow out of the ventricles is blocked", "The edema is vasogenic"],
    0,
    "Mannitol stays in the blood and <b>draws water out of the brain osmotically</b>, which only works where the barrier holds it inside the vessels. Where the barrier is leaky, the mannitol leaks out with the water.");

  qb(NSE, "#hydrocephalus", null,
    "A 14-year-old, febrile and unwell for 2 days, can't be woken. GCS 12; the CT shows massively dilated ventricles. What does the emergency department do now?",
    ["Insert an external ventricular drain", "Insert a ventriculoperitoneal shunt", "Perform a craniotomy", "Drill a burr hole over the convexity", "Give dexamethasone and observe"],
    0,
    "Acute hydrocephalus can kill, so <b>divert the CSF</b> now with an <b>external ventricular drain</b> into the lateral ventricle. A shunt to the peritoneum is the long-term answer if the hydrocephalus persists; here the CSF was cloudy and it settled once the meningitis was treated.");

  qb(NSE, "#meningioma", null,
    "A 45-year-old has 6 months of worsening morning headaches with nausea that ease through the day, mild papilledema and left-sided hyperreflexia with an upgoing toe. MRI shows a brightly enhancing mass attached to the dura over the right hemisphere. What is it?",
    ["Meningioma", "Glioblastoma", "Brain abscess", "Chronic subdural hematoma", "Brain metastasis"],
    0,
    "A slow-growing, <b>dura-based</b>, brightly enhancing mass that pushes on the brain rather than invading it = a <b>meningioma</b>, benign and often cured by surgery. The morning headache and papilledema are raised pressure.");

  /* ---------------------------------------------- 14.11 Potential for Recovery */
  qb(REC, "#axotomy", null,
    "A glass cut severs the median nerve at the wrist. Over the next days, what happens to the axon segment beyond the cut?",
    ["It degenerates and is cleared", "It regrows toward the cell body", "It survives on Schwann cell support", "It fuses back onto the proximal stump", "It loses myelin but the axon survives"],
    0,
    "Cut off from its nucleus, the distal segment can't be maintained: <b>Wallerian degeneration</b>. The myelin breaks into ovoids, the debris is cleared and the muscle it supplied atrophies. Regrowth comes from the proximal stump.");

  qb(REC, "#axotomy", null,
    "Days after a peripheral nerve is cut, the neuron's cell body is swollen and pale, with its Nissl substance dispersed. What does this mean?",
    ["It is ramping up protein production", "It is dying from loss of trophic support", "It is being demyelinated by macrophages", "It is forming a neuroma", "It has been infected from the wound"],
    0,
    "<b>Central chromatolysis</b>: the Nissl substance (RNA) disperses as the cell body upregulates its machinery to make the parts it will ship to the cut end. It is a sign of rebuilding, not of death.");

  qb(REC, "#pns", null,
    "Which peripheral nerve injury has the best chance of regrowing?",
    ["A clean, sutured cut", "A crush that mangles the nerve", "A cut with a long segment missing", "A cut in an infected, ischemic wound", "A cut whose two ends have retracted far apart"],
    0,
    "Regrowth works best with a <b>clean cut</b>, <b>stumps close together</b> and an intact Schwann tube to grow down. Crush and maceration distort the architecture, a wide gap is hard to cross, and ischemia and infection hold growth back.");

  qb(REC, "#pns", null,
    "Which help a cut peripheral axon regrow to its target? (Select all that apply.)",
    ["Nerve growth factor", "Laminin in the extracellular matrix", "An empty Schwann cell tube", "Mature CNS myelin proteins", "A crushed, macerated nerve", "Infection at the injury site"],
    [0, 1, 2],
    "Sprouts are guided by <b>trophic factors</b> (nerve growth factor), <b>matrix molecules</b> (laminin) and the <b>empty Schwann tube</b> they grow down. Mature CNS myelin proteins inhibit growth, and crush and infection are barriers.");

  qb(REC, "#pns", null,
    "A nerve at the elbow is compressed so badly that its axons are cut, but the Schwann cell tubes stay intact. What is expected?",
    ["Slow recovery without surgery", "Full recovery within a few days", "No recovery without surgical repair", "Recovery only with a nerve graft", "Permanent loss of the muscle's nerve supply"],
    0,
    "With the tube intact (axonotmesis) the sprouts follow it back to the target, growing about <b>1–2 mm a day</b>, so recovery takes months. A full transection (neurotmesis) needs the ends brought together surgically.");

  qb(REC, "#awry", null,
    "Months after Bell's palsy, a man's eye closes whenever he smiles, and his eye waters when he eats. What explains this?",
    ["Regrown axons reached the wrong targets", "The facial nerve never regenerated", "A traumatic neuroma formed on the nerve", "The herpes infection has come back", "The facial nucleus was rewired"],
    0,
    "<b>Synkinesis</b>: axons regenerated successfully but went down the <b>wrong Schwann tubes</b>, so mouth fibres reach orbicularis oculi. It is proof that regeneration happened, just to the wrong address.");

  qb(REC, "#awry", null,
    "Which misrouted fibres cause “crocodile tears” after a facial nerve injury?",
    ["Salivary parasympathetics reaching the lacrimal gland", "Lacrimal parasympathetics reaching the salivary glands", "Sympathetics reaching the lacrimal gland", "Sympathetics reaching the salivary glands", "Taste fibres reaching the lacrimal nucleus"],
    0,
    "Fibres meant to make you <b>salivate</b> grow down the tube to the <b>lacrimal gland</b>, so eating brings tears on the same side (gustatory lacrimation).");

  qb(REC, "#awry", null,
    "A woman who wears tight high-heeled shoes has burning pain and a tender spot between her 3rd and 4th metatarsal heads. What is the lesion?",
    ["A traumatic digital-nerve neuroma", "Synkinesis of the plantar nerves", "Wallerian degeneration of the tibial nerve", "Segmental demyelination", "A Schwann cell tumour"],
    0,
    "<b>Morton's neuroma</b> is a traumatic neuroma: the digital nerve is squeezed nutcracker-style between the metatarsal heads, and its sprouts grow haphazardly into scar, a lump that causes chronic pain.");

  qb(REC, "#cns", null,
    "A lesion is made in the CNS and a peripheral nerve graft plugged in; central axons grow into the graft. What does this show?",
    ["The CNS environment blocks regrowth", "CNS neurons can't regrow axons at all", "Schwann cells become oligodendrocytes", "The graft makes new neurons", "Regrowth needs the cell body nearby"],
    0,
    "Aguayo's experiment: CNS neurons <b>can</b> regrow axons when given a peripheral environment, so it is the CNS surroundings (mature myelin proteins, among others) that stop them, not the neurons themselves.");

  qb(REC, "#cns", null,
    "Six months after a stroke, a patient has regained much of his hand use. What mostly explains the recovery?",
    ["Plasticity of surviving networks", "Long axons regrowing to their old targets", "Schwann cells invading the infarct", "New neurons filling in the infarct", "Wallerian degeneration reversing"],
    0,
    "The CNS barely regrows long axons, but it is built for <b>plasticity</b>: dendrites, filopodia and spines remodel constantly, so surviving networks take over. Schwann cells belong to the peripheral nervous system.");
})();
