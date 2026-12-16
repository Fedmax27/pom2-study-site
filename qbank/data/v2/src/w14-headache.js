/* 14.4 Approach to Headache · Neuro · engine v2 (2026-12-12). Spec: qbank/WRITING.md */
(function () {
  const L = "w14-headache";

  /* ---------- History ---------- */
  Q2.sba({ id: "n14-headache-01", lec: L, ref: "#history",
    q: "<p>Lena, 41, a bank teller, has had migraine since her teens: about two one-sided, throbbing attacks a month. For the past 4 months she has also had a dull, pressing headache on most days, often already there when she wakes. Her neurological exam and fundi are normal. So far you have asked about the nature, intensity, location, duration and onset of the pain.</p><p>Which question from the rest of the pain history is most likely to reveal why her pattern changed?</p>",
    options: ["How often she takes something for the pain", "What she thinks is causing the headaches", "Which activities make the pain worse", "Whether bright light or noise bothers her during the pain", "How much work she has missed because of them"],
    a: 0,
    why: "The <b>Treatment</b> letter of the pain history (what has she tried, and how often) is the one that explains this change. A long-standing migraine sufferer whose headaches turn into a near-daily, dull headache present on waking is the classic story of <b>medication overuse headache</b>, and only a count of medication days will show it. Her own attribution, aggravating factors and light or sound sensitivity describe the pain but don't explain why it changed. Impact (missed work) matters for planning prevention, not for finding the cause. Take the whole NILDOCAAFIAT history: the last letter often holds the answer." });

  /* ---------- SNOOP4: twin pair on the positional flag ---------- */
  Q2.sba({ id: "n14-headache-02", lec: L, ref: "#snoop",
    q: "<p>Hannah, 36, a paralegal, has had a daily headache for 3 weeks, unlike any she has had before. It builds within an hour of getting up, is worst by late afternoon, and eases within 20 minutes of lying flat. Her neurological exam is normal.</p><p>Which mechanism best explains her headache?</p>",
    options: ["Low CSF pressure from a spinal CSF leak", "Raised intracranial pressure", "Rebound from overused pain medication", "Inflammation of the temporal arteries", "Activation of the trigeminal–autonomic reflex"],
    a: 0,
    why: "A headache that is <b>worse upright</b> and relieved within minutes of lying flat is <b>orthostatic</b>: with low CSF pressure the brain sags when she stands and pulls on pain-sensitive structures. Think <b>intracranial hypotension</b> from a CSF leak (after a lumbar puncture, or a spontaneous spinal leak). Raised pressure gives the opposite pattern: worse lying down and on waking. Medication overuse needs a primary headache and frequent acute drugs, and arteritis isn't positional. Trigeminal–autonomic activation gives short one-sided attacks with tearing. A <b>positional</b> headache is a SNOOP4 red flag in either direction." });

  Q2.sba({ id: "n14-headache-03", lec: L, ref: "#snoop",
    q: "<p>Hannah, 36, a paralegal, has had a daily headache for 3 weeks, unlike any she has had before. It is at its worst when she wakes after a night lying flat, and eases within an hour of getting up. Her neurological exam is normal.</p><p>Which mechanism best explains her headache?</p>",
    options: ["Low CSF pressure from a spinal CSF leak", "Raised intracranial pressure", "Rebound from overused pain medication", "Inflammation of the temporal arteries", "Activation of the trigeminal–autonomic reflex"],
    a: 1,
    why: "A new headache that is <b>worst on waking after lying flat</b> and better once upright fits <b>raised intracranial pressure</b>: CSF pressure is higher lying down (and rises with the carbon dioxide retained during sleep). SNOOP4 lists worse lying down as a sign of a mass lesion or raised pressure, so she needs imaging. The opposite pattern, worse upright and relieved by lying down, is <b>low pressure</b> from a CSF leak. Medication overuse headache can also be there on waking, but it needs an underlying primary headache and frequent acute drugs, and she has neither." });

  /* ---------- SNOOP4: red flags (SATA) ---------- */
  Q2.sata({ id: "n14-headache-04", lec: L, ref: "#snoop", src: ["hippo-neuro-Q110"],
    q: "<p>Margaret, 63, a retired teacher, has had headaches for 6 weeks; she rarely had headaches before. The pain came on gradually over a few days, is pressing and on both sides, and acetaminophen takes the edge off. It is worse once she has been up and about and eases when she lies flat. She has had night sweats and has lost 5 kg without trying.</p><p>Which features of her story are red flags for a secondary headache? Select all that apply.</p>",
    options: ["Onset of this headache at age 63", "Worse when upright, eased by lying flat", "Night sweats and unplanned weight loss", "Onset spread over a few days rather than seconds", "Pressing quality on both sides of the head", "Partial relief from acetaminophen"],
    a: [0, 1, 2],
    why: "Three SNOOP4 flags: <b>Older age at onset</b> (over 50: giant cell arteritis, glaucoma, a mass), a <b>Positional</b> headache (worse upright suggests low CSF pressure; worse lying down suggests raised pressure) and <b>Systemic</b> symptoms (night sweats and weight loss: metastasis or infection). A gradual onset is <b>not</b> a flag; the onset flag is a sudden, thunderclap onset. A pressing bilateral quality and partial relief from a simple analgesic don't separate primary from secondary headache, and a response to treatment never excludes a dangerous cause. She needs ESR, CRP and imaging." });

  /* ---------- SNOOP4 secondary causes: dissection ---------- */
  Q2.sba({ id: "n14-headache-05", lec: L, ref: "#snoop", src: ["reviews-neuro-Q29"],
    q: "<p>Tomas, 43, a recreational hockey player, was checked hard into the boards 4 days ago and jarred his neck. Since then he has had a constant ache in the right side of his neck that spreads up behind his right eye and into his face. His wife noticed his right eyelid droops. In dim light the right pupil is 2 mm and the left 4 mm; both react to light. Eye movements, strength and sensation are normal, and he has no tearing or nasal stuffiness.</p><p>What is the most likely diagnosis?</p>",
    options: ["Right carotid artery dissection", "Right-sided cluster headache", "Right posterior communicating artery aneurysm", "Giant cell arteritis", "Subarachnoid hemorrhage"],
    a: 0,
    why: "Neck and face pain after neck trauma with a <b>same-side Horner syndrome</b> (ptosis and a small pupil) is <b>carotid artery dissection</b>: the sympathetic fibres to the eye climb along the wall of the internal carotid, and a tear in the wall stretches them. Cluster headache also gives ptosis and miosis, but in attacks of 15–180 minutes with tearing and restlessness, not a constant ache after an injury. A posterior communicating aneurysm presses on the third nerve and gives a <b>large</b> pupil with eye-movement weakness. Dissection is a vascular secondary headache and can cause a stroke, so he needs urgent vessel imaging." });

  /* ---------- Exam ---------- */
  Q2.sba({ id: "n14-headache-06", lec: L, ref: "#exam",
    q: "<p>Gord, 44, a long-haul truck driver, has had headaches for a year. They are there most mornings when he wakes, dull and on both sides, and fade within an hour of getting up. The pattern hasn't changed. He feels sleepy at red lights, and his partner has moved to the spare room because of his snoring. He rarely takes painkillers. BP 146/90, BMI 39 kg/m², neck circumference 47 cm. Fundi and the neurological exam are normal.</p><p>Which diagnosis best explains his headaches?</p>",
    options: ["Obstructive sleep apnea", "Idiopathic intracranial hypertension", "A slow-growing brain tumour", "Medication overuse headache", "Chronic tension-type headache"],
    a: 0,
    why: "<b>Body habitus</b> is part of the headache exam: obesity with a <b>large neck</b> points to <b>obstructive sleep apnea</b>, which causes dull morning headaches that clear soon after waking, with snoring and daytime sleepiness. A tumour also causes morning headache, but it is <b>progressive</b> and brings vomiting, deficits or papilledema; his pattern is stable and his exam normal. Idiopathic intracranial hypertension needs papilledema. He rarely takes analgesics, so it isn't medication overuse, and tension-type headache doesn't explain the snoring and sleepiness. A sleep study is the next step." });

  /* ---------- Meningitis: twin pair on CT before LP ---------- */
  Q2.sba({ id: "n14-headache-07", lec: L, ref: "#secondary-cases", src: ["new-neuro-Q30", "new-neuro-Q31"],
    q: "<p>Jordan, 21, a university student, is brought to the ED by his roommate. Since yesterday he has had a worsening headache, fever and neck pain, and light hurts his eyes. Today he is confused and hard to wake. T 39.4°C, HR 124, BP 104/62. His neck is stiff. He opens his eyes to voice and follows only one-step commands; he moves all four limbs. Blood cultures are drawn and IV ceftriaxone and vancomycin are given at once.</p><p>What is the most appropriate next step?</p>",
    options: ["CT head, then lumbar puncture if there is no mass effect", "Lumbar puncture now, before any imaging", "MRI with MR venography before deciding on a lumbar puncture", "No lumbar puncture until he has had 48 hours of antibiotics", "EEG to look for nonconvulsive seizures"],
    a: 0,
    why: "Fever, headache, a stiff neck, photophobia and <b>reduced consciousness</b> are <b>bacterial meningitis</b> until proven otherwise, and the antibiotics were rightly given first: they are never delayed for a scan or a tap. A drowsy patient needs a <b>CT head before the LP</b>, because with a mass or raised pressure, removing CSF from below can cause <b>herniation</b>. Going straight to LP is right only when he is alert with normal fundi and no focal deficit. MR venography is for venous sinus thrombosis, and waiting 48 hours would sterilize the cultures without making the tap any safer." });

  Q2.sba({ id: "n14-headache-08", lec: L, ref: "#investigations",
    q: "<p>Jordan, 21, a university student, walks into the ED with his roommate. Since yesterday he has had a worsening headache, fever and neck pain, and light hurts his eyes. T 39.4°C, HR 124, BP 104/62. His neck is stiff. He is fully alert and oriented, his fundi are normal, he has had no seizure, and the neurological exam shows no focal deficit. He takes no medications. Blood cultures are drawn and IV ceftriaxone and vancomycin are given at once.</p><p>What is the most appropriate next step?</p>",
    options: ["CT head, then lumbar puncture if there is no mass effect", "Lumbar puncture now, before any imaging", "MRI with MR venography before deciding on a lumbar puncture", "No lumbar puncture until he has had 48 hours of antibiotics", "EEG to look for nonconvulsive seizures"],
    a: 1,
    why: "This is <b>bacterial meningitis</b> until proven otherwise, and antibiotics went in first, as they should. He is <b>alert</b>, his fundi are normal and he has <b>no focal deficit</b>, so nothing suggests a mass or raised pressure: the <b>lumbar puncture can go ahead now</b> without a CT. Imaging first would only delay the CSF result. The image-first rule applies with papilledema, a focal deficit or reduced consciousness, because taking CSF from below a mass can cause herniation. An alert patient with no papilledema, focal deficit, new seizure or immunocompromise can go <b>straight to LP</b>; a CT is acceptable only if it doesn't delay the antibiotics. MR venography looks for venous thrombosis, and an EEG doesn't diagnose meningitis." });


  /* ---------- Investigations: thunderclap with a normal CT ---------- */
  Q2.sba({ id: "n14-headache-09", lec: L, ref: "#investigations", src: ["reviews-neuro-Q23"],
    q: "<p>Yusuf, 45, an electrician, had a sudden, explosive headache at the back of his head 14 hours ago while carrying a ladder. It peaked within seconds and is still 7/10. He has vomited twice. He is alert, with normal fundi and no focal deficit. A non-contrast CT head done on arrival is reported as normal.</p><p>What is the most appropriate next step?</p>",
    options: ["Lumbar puncture for xanthochromia", "Repeat the CT head the next morning", "MRI brain with gadolinium", "Sumatriptan and review in clinic", "Discharge: a normal CT rules out a bleed"],
    a: 0,
    why: "A <b>thunderclap</b> headache is subarachnoid hemorrhage until proven otherwise. CT is most sensitive on the day of the bleed and loses sensitivity with each passing day, so a normal CT 14 hours out does not exclude it. The next step is a <b>lumbar puncture for xanthochromia</b> (yellow CSF from the breakdown of red cells), done now that the CT shows no mass. A repeat CT tomorrow is <b>less</b> sensitive, not more. Contrast MRI isn't the test for a small bleed, and treating it as migraine risks missing an aneurysm that can rebleed within the first day." });

  /* ---------- Case: subarachnoid hemorrhage ---------- */
  Q2.case({ id: "n14-headache-10", lec: L, ref: "#secondary-cases", src: ["new-neuro-Q27", "new-neuro-Q28", "new-neuro-Q29"],
    stem: "<p>Diane, 52, a librarian with no history of headaches, was lifting a box of books when she felt a sudden, violent pain at the back of her head, “like being hit with a bat”. It was at full strength within seconds. She has vomited twice and light hurts her eyes. In the ED 2 hours later: BP 186/102, HR 92, T 36.9°C. She is alert and oriented, her neck is stiff, and she has no focal deficit.</p>",
    parts: [
      { type: "sba", ref: "#secondary-cases",
        q: "Which single feature of her story makes a bleed the diagnosis to exclude first?",
        options: ["Peak pain within seconds", "Onset while lifting a heavy box", "Vomiting twice since onset", "Light hurting her eyes", "Blood pressure of 186/102"],
        a: 0,
        why: "Pain at <b>maximal intensity within seconds</b> is a <b>thunderclap</b> headache, the sudden-onset “O” of SNOOP4, and it means a <b>bleed</b> until proven otherwise. Onset while lifting (a Valsalva) is a red flag too and fits, but exertion also triggers benign headaches. Vomiting and photophobia occur in migraine. The high blood pressure is common after a subarachnoid bleed (pain and a sympathetic surge) and is a consequence, not the cause." },
      { type: "sba", ref: "#investigations",
        q: "What is the first investigation?",
        options: ["Non-contrast CT head", "Lumbar puncture", "MRI brain with gadolinium", "Catheter cerebral angiography", "ESR and CRP"],
        a: 0,
        why: "Suspected subarachnoid hemorrhage needs an <b>urgent non-contrast CT head</b>: fresh blood is bright on CT, and on the day of the bleed CT finds nearly all of them. If the CT is negative and suspicion stays high, the next step is an <b>LP for xanthochromia</b>, never the LP first. MRI is slower and less available in the ED and adds nothing at this stage. Catheter angiography comes after the bleed is confirmed, to find the aneurysm. ESR and CRP are the giant cell arteritis work-up." },
      { type: "sba", ref: "#secondary-cases", add: "<p>Her CT head is shown.</p>",
        img: "assets/images/week-14/headache/sah-ct.jpg", alt: "Axial non-contrast CT head at the level of the midbrain.",
        q: "Which diagnosis does the CT show?",
        options: ["Aneurysmal subarachnoid hemorrhage", "Hypertensive intracerebral hemorrhage", "Acute subdural hematoma", "Cerebral venous sinus thrombosis", "Normal CT head"],
        a: 0,
        why: "<b>Bright (hyperdense) blood</b> fills the <b>basal cisterns</b> around the midbrain and runs out along both <b>Sylvian fissures</b>: the pattern of <b>aneurysmal subarachnoid hemorrhage</b>, because the circle of Willis sits in those cisterns. A hypertensive bleed is a rounded clot inside the brain (basal ganglia, thalamus), and a subdural is a crescent against the inner skull. Venous thrombosis needs venography. She now needs angiography to find the aneurysm, blood pressure control and neurosurgery, because an untreated aneurysm can rebleed within the first day." },
    ],
    wrap: "Thunderclap headache is subarachnoid hemorrhage until proven otherwise: non-contrast CT first, and an LP for xanthochromia only if the CT is negative." });

  /* ---------- Case: giant cell arteritis ---------- */
  Q2.case({ id: "n14-headache-11", lec: L, ref: "#secondary-cases", src: ["new-neuro-Q33", "new-neuro-Q34", "new-neuro-Q35", "reviews-neuro-Q28"],
    stem: "<p>Rosalind, 74, a retired seamstress, has had a new left temple headache for 2 weeks. Brushing her hair hurts, and her jaw aches after a few minutes of chewing and settles when she stops. Twice this week the vision in her left eye went dark for about a minute and came back. For several months she has been tired, with stiff, aching shoulders every morning. Her left temporal artery is thick, tender and hard to feel pulsing. Visual acuity is 20/30 on the left and 20/20 on the right.</p>",
    parts: [
      { type: "sba", ref: "#secondary-cases",
        q: "Bloods have been sent. What is the most appropriate next step?",
        options: ["Start high-dose prednisone at once", "Start prednisone once a temporal artery biopsy is positive", "Start prednisone if the ESR comes back raised", "Arrange an urgent MRI brain before any treatment", "Start naproxen and review her in a week"],
        a: 0,
        why: "A new temporal headache after 50 with <b>scalp tenderness</b>, <b>jaw claudication</b>, <b>transient vision loss</b>, polymyalgia symptoms and a thickened, tender artery is <b>giant cell arteritis</b>. The blackouts in her left eye mean the eye's blood supply is already threatened, and the loss can become <b>permanent</b>. So <b>high-dose steroids start today</b>, before any result; the biopsy or ultrasound is still arranged, and a few days of steroids don't make it negative. Waiting for the ESR or the biopsy risks blindness. Brain imaging doesn't change management, and an NSAID doesn't treat a vasculitis." },
      { type: "sba", ref: "#secondary-cases",
        add: "<p>She started prednisone the same day. Her ESR is 22 mm/h (0–30) and her CRP is 12 mg/L (under 10).</p>",
        q: "What is the best next step?",
        options: ["Continue prednisone and get a temporal artery biopsy", "Stop prednisone, since a normal ESR rules out the diagnosis", "Stop prednisone and recheck the ESR and CRP in two weeks", "Continue prednisone and treat clinically, with no biopsy", "Switch to methotrexate alone"],
        a: 0,
        why: "<b>A normal ESR does not exclude giant cell arteritis</b>: some patients have near-normal markers, and the biopsy can also be falsely negative because the disease is <b>patchy</b>. With a classic story and threatened vision, steroids continue and the diagnosis is confirmed with a <b>temporal artery biopsy</b> (or ultrasound). Confirmation matters because treatment means months of high-dose glucocorticoids with a slow taper. Stopping prednisone risks permanent blindness, and methotrexate is only a steroid-sparing add-on, never the sole treatment." },
    ],
    wrap: "A new headache after 50 with jaw claudication or visual symptoms is giant cell arteritis: steroids today, then confirm with biopsy or ultrasound; normal markers don't exclude it." });

  Q2.sba({ id: "n14-headache-12", lec: L, ref: "#secondary-cases", src: ["workbook-neuro-Q100"],
    q: "<p>Beatrice, 76, has had 2 weeks of a constant headache over her temples and forehead. Her jaw starts to ache after a minute of chewing steak and settles when she stops. Combing her hair hurts. Aspirin and ibuprofen haven't helped. Her teeth and temporomandibular joints are not tender, and her mouth opens fully.</p><p>Which process best explains her jaw pain?</p>",
    options: ["Inflammation of the arteries supplying the chewing muscles", "Atherosclerotic plaque in the arteries supplying the chewing muscles", "Vasospasm of the arteries supplying the chewing muscles", "Wear-and-tear arthritis of the temporomandibular joint", "Irritation of the mandibular branch of the trigeminal nerve"],
    a: 0,
    why: "<b>Jaw claudication</b> (pain that comes on with chewing and settles with rest) in someone over 50 with a new temporal headache and scalp tenderness is <b>giant cell arteritis</b>. It is a <b>vasculitis</b>: granulomatous inflammation thickens the walls of branches of the external carotid, so the chewing muscles run short of blood when they work, like calf muscles in peripheral arterial disease. It is not atherosclerosis or spasm, which is why it responds to <b>high-dose steroids</b>, started today. A normal joint exam and pain tied to how long she chews, not to jaw position, argue against arthritis or a nerve cause." });

  /* ---------- Case: brain tumour ---------- */
  Q2.case({ id: "n14-headache-13", lec: L, ref: "#secondary-cases", src: ["new-neuro-Q36", "new-neuro-Q37", "new-neuro-Q38"],
    stem: "<p>Victor, 58, an engineer, has had headaches for 2 months that are steadily getting worse. They are worst when he wakes, sometimes with vomiting, and coughing makes them worse. His wife says he has become irritable and forgetful, and last week he had his first-ever seizure. He has smoked for 40 years. When he holds both arms out with eyes closed, the left arm drifts down and turns palm-down. Both optic discs are swollen.</p>",
    parts: [
      { type: "pick", ref: "#secondary-cases",
        q: "Choose the 2 findings that most specifically point to raised intracranial pressure.",
        options: ["Swollen optic discs", "Headache made worse by coughing", "Left arm drifting down and turning in", "First-ever seizure", "Irritability and forgetfulness", "Steady worsening over 2 months", "Long smoking history"],
        a: [0, 1],
        why: "<b>Papilledema</b> is the exam sign of <b>raised intracranial pressure</b>, and a headache made <b>worse by coughing</b> (a Valsalva, which pushes the pressure higher) is its history marker; SNOOP4 ties both to raised pressure. Pronator drift and a new seizure are <b>focal</b> signs of a lesion in the cortex or its pathways, and personality change suggests frontal involvement: they localize a mass but don't measure pressure. A progressive pattern is a red flag for any secondary cause, and smoking raises the chance of metastasis." },
      { type: "sba", ref: "#secondary-cases",
        add: "<p>An urgent MRI brain with contrast shows three ring-enhancing lesions at the junction of grey and white matter in both hemispheres, each with surrounding swelling.</p>",
        q: "Which investigation should come before any brain biopsy?",
        options: ["CT chest, abdomen and pelvis", "Lumbar puncture for CSF cytology", "MR spectroscopy of the largest lesion", "EEG to guide seizure treatment", "Repeat MRI in 3 months to watch growth"],
        a: 0,
        why: "Several <b>ring-enhancing lesions at the grey–white junction</b> in a long-term smoker are <b>metastases</b> until proven otherwise: tumour cells carried in the blood lodge where vessels narrow at that junction. The next step is a <b>CT of the chest, abdomen and pelvis</b> to find the primary (lung is the most likely), It is the <b>least invasive route to a primary</b> and may offer a <b>safer site to biopsy</b> than the brain. A lumbar puncture is unsafe with masses and papilledema. <b>Brain biopsy</b> is done only if no primary is found. Waiting 3 months ignores a progressive, seizure-causing process." },
    ],
    wrap: "Progressive morning headache with vomiting, a first seizure, a focal sign and papilledema means a tumour: urgent MRI with contrast, then CT chest, abdomen and pelvis for a primary." });

  /* ---------- Case: idiopathic intracranial hypertension ---------- */
  Q2.case({ id: "n14-headache-14", lec: L, ref: "#secondary-cases", src: ["new-neuro-Q39", "new-neuro-Q40", "new-neuro-Q41", "reviews-neuro-Q30"],
    stem: "<p>Kayla, 27, a daycare worker, has had a daily headache for 6 weeks. It is all over her head and worse when she lies flat and when she coughs. She hears a “whooshing” in both ears in time with her pulse, and several times a day her vision greys out for a few seconds when she stands up. She has gained 15 kg this year; BMI 37 kg/m². She takes no medications. BP 122/78, T 36.8°C. Both optic discs are swollen with blurred margins. Visual acuity is 20/20 in each eye, and the rest of her neurological exam is normal.</p>",
    parts: [
      { type: "sba", ref: "#secondary-cases",
        q: "What is the most likely diagnosis?",
        options: ["Idiopathic intracranial hypertension", "Thrombosis of the cerebral venous sinuses", "Chronic migraine with visual aura", "Bilateral optic neuritis", "Normal pressure hydrocephalus"],
        a: 0,
        why: "A daily headache <b>worse lying flat and with coughing</b>, <b>pulsatile tinnitus</b>, <b>transient visual obscurations</b> on standing and <b>papilledema</b> with an otherwise normal exam, in a young woman with obesity and recent weight gain, is <b>idiopathic intracranial hypertension</b>. Venous sinus thrombosis can look identical, but she has no clotting risk; it still has to be excluded with imaging. Optic neuritis lowers acuity. Normal pressure hydrocephalus is a disease of older adults (gait, memory, continence) without papilledema, and migraine doesn't swell the discs." },
      { type: "sba", ref: "#investigations",
        q: "Which investigation is needed before a lumbar puncture?",
        options: ["MRI brain with MR venography", "Non-contrast CT head alone", "EEG to look for seizures behind the visual episodes", "Carotid Doppler ultrasound", "No imaging: go straight to lumbar puncture"],
        a: 0,
        why: "Papilledema means <b>raised pressure</b>. Before any LP she needs imaging to exclude a <b>mass</b> (herniation risk) and <b>venous sinus thrombosis</b>, which mimics this picture exactly; that takes an <b>MRI with MR venography</b>, since a plain CT can miss both. Her visual greying on standing is a transient obscuration from swollen discs, not a seizure, and carotid disease doesn't cause papilledema." },
      { type: "sba", ref: "#secondary-cases",
        add: "<p>The MRI shows no mass and the venogram shows no clot. An axial T2 image of her orbits is shown.</p>",
        img: "assets/images/week-14/headache/iih-mri.jpg", alt: "Axial T2 MRI through both orbits, with red and yellow arrows.",
        q: "What do the findings marked by the arrows indicate?",
        options: ["Raised CSF pressure transmitted along the optic nerve sheaths", "Inflammation of both optic nerves", "Tumours behind both globes", "Enlarged eye muscles from thyroid eye disease", "A normal appearance for her age"],
        a: 0,
        why: "The red arrows show <b>flattening of the back of both globes</b> and the yellow arrows <b>widened fluid spaces around both optic nerves</b>: high CSF pressure travels along the optic nerve sheaths and pushes on the back of the eye. These are imaging signs of <b>raised intracranial pressure</b>, part of the IIH picture along with an empty sella and narrowed venous sinuses. Optic neuritis changes the nerve itself, not the fluid around it; thyroid eye disease enlarges the muscles; no mass is seen. With no mass and no clot, the LP can now be done safely." },
      { type: "sba", ref: "#secondary-cases",
        add: "<p>Lumbar puncture: opening pressure 340 mm H₂O (normal under 250); CSF cells, protein and glucose are normal. Her acuity is still 20/20 in each eye.</p>",
        q: "What is the most appropriate first-line management?",
        options: ["Weight loss plus acetazolamide", "Optic nerve sheath fenestration this week", "High-dose oral prednisone", "Sumatriptan when headaches start", "Repeated lumbar punctures as the main treatment"],
        a: 0,
        why: "First-line treatment of <b>idiopathic intracranial hypertension</b> is <b>weight loss</b> and <b>acetazolamide</b> (a carbonic anhydrase inhibitor that lowers CSF production), with <b>close eye follow-up</b>, because the real danger is permanent vision loss. Topiramate is an alternative. Surgery (optic nerve sheath fenestration or shunting) is kept for failing or threatened vision, and her acuity is normal. Steroids are a <b>cause</b> of IIH, not a treatment; repeated taps give only brief relief; a triptan treats migraine, not raised pressure." },
    ],
    wrap: "Obesity, papilledema, pulsatile tinnitus and visual obscurations are IIH: MRI with MR venography before the LP, then weight loss and acetazolamide with eye follow-up." });

  /* ---------- Migraine ---------- */
  Q2.sba({ id: "n14-headache-15", lec: L, ref: "#migraine",
    q: "<p>Sofia, 27, a pharmacy student, has had 7 headaches in the past 6 months. Each starts on one side, throbs, makes her stop studying, and lasts 8–20 hours. Light bothers her during them; she hasn't noticed whether noise does, and she has never been nauseated. Her exam is normal.</p><p>Which additional feature, if present in her attacks, would complete the criteria for migraine without aura?</p>",
    options: ["Sound sensitivity during attacks", "Pain that worsens when she climbs stairs", "Zigzag lines in her vision before the pain", "A mother who also has migraine", "Relief from a triptan taken early"],
    a: 0,
    why: "Think <b>54321</b>: at least 5 attacks (she has 7), lasting 4–72 hours (8–20 h), with at least 2 of 4 pain features (she has three: one-sided, throbbing, disabling), and at least 1 of <b>nausea or vomiting</b>, or <b>photophobia and phonophobia together</b>. Light sensitivity alone doesn't count, so she is missing either nausea or sound sensitivity. Pain worse on stairs adds a fourth pain feature she doesn't need. Zigzag lines would be an aura, a different diagnosis. Family history and a triptan response support migraine but aren't criteria." });

  Q2.sata({ id: "n14-headache-16", lec: L, ref: "#migraine", src: ["hippo-neuro-Q111", "hippo-neuro-Q29"],
    q: "<p>Chloe, 23, a dental student, has migraine. She asks which warning symptoms before an attack are part of her migraine and which should send her to the ED.</p><p>Which of these would fit a typical migraine aura? Select all that apply.</p>",
    options: ["Shimmering zigzag lines that spread across her vision over 10 minutes", "Tingling that creeps from her fingers up to her lips over 15 minutes, then fades", "Trouble finding words that clears completely within 30 minutes", "Fever and confusion along with the headache", "Loss of vision in one eye, complete within a second", "Weakness of one arm that is still there 3 days later"],
    a: [0, 1, 2],
    why: "A migraine aura is a <b>fully reversible</b> neurological symptom that <b>spreads gradually</b> over 5 minutes or more, with each symptom lasting up to 60 minutes. It is most often <b>visual</b> (spreading zigzags), then <b>sensory</b> (tingling that marches up the limb to the face), then <b>language</b>. Symptoms that start in seconds, last beyond an hour, or come with fever or reduced consciousness don't fit an aura: they point to a stroke, a seizure or an infection and need urgent assessment." });

  Q2.order({ id: "n14-headache-17", lec: L, ref: "#migraine",
    q: "<p>Ruth, 31, keeps a diary of one typical migraine attack. Put her notes in the order they occurred.</p>",
    options: ["Yawning, chocolate cravings and a stiff neck", "Shimmering zigzag lines spreading across her vision for 20 minutes", "Throbbing right-sided pain with vomiting, worse climbing stairs", "A drained, foggy feeling with a sore scalp and neck"],
    why: "A migraine attack runs through four phases. The <b>prodrome</b> comes hours to a day or two before: yawning, cravings, neck stiffness, mood change. The <b>aura</b>, when present, is gradually spreading, fully reversible visual or sensory symptoms, each up to an hour. The <b>headache</b> lasts 4–72 hours untreated: one-sided, pulsating, worse with activity, with nausea and light and sound sensitivity. The <b>postdrome</b>, the “migraine hangover”, brings fatigue, brain fog and residual head and neck pain for a day or two." });

  /* ---------- Tension-type ---------- */
  Q2.sba({ id: "n14-headache-18", lec: L, ref: "#tension", src: ["module-neuro-Q120"],
    q: "<p>Marcus, 34, an accountant, has headaches 3–4 times a month, more often at tax time. Each lasts about 4 hours. The pain is across both sides of his forehead, and he can keep working through it. During most attacks bright light bothers him, and about half the time he also feels sick to his stomach. Ibuprofen takes the edge off.</p><p>Which feature most favours migraine over tension-type headache?</p>",
    options: ["Nausea during attacks", "Photophobia during attacks", "Attacks lasting about 4 hours", "Partial relief with ibuprofen", "Attacks brought on by stress"],
    a: 0,
    why: "Tension-type headache allows <b>no nausea or vomiting</b> and <b>no more than one</b> of photophobia or phonophobia. So photophobia alone fits both disorders, but <b>nausea</b> rules tension-type out and pushes toward migraine. Four hours falls inside both duration windows (migraine 4–72 h, tension-type 30 minutes to 7 days). Partial relief from ibuprofen and stress as a trigger are common to both. His bilateral pain and ability to keep working are tension-type features, which is why the nausea is the deciding clue." });

  /* ---------- Matching: recurring headache diagnosis ---------- */
  Q2.match({ id: "n14-headache-19", lec: L, ref: "#tension", src: ["workbook-neuro-Q97", "workbook-neuro-Q98", "reviews-neuro-Q25"],
    q: "<p><b>Recurring headaches.</b> For each patient, choose the most likely diagnosis.</p>",
    options: ["Tension-type headache", "Migraine without aura", "Migraine with aura", "Cluster headache", "Medication overuse headache", "Idiopathic intracranial hypertension", "Giant cell arteritis"],
    items: [
      { q: "Mei, 21, a nursing student, has had a headache on about 12 days a month for 3 months, each lasting about 5 hours, like a tight band around both sides of her head. Climbing stairs doesn't change it. Light sometimes bothers her, sound never does, she has no nausea, and she rarely takes anything for it.", a: 0, ref: "#tension",
        why: "Bilateral, pressing, not worse with activity, no nausea and only one of photophobia or phonophobia is <b>tension-type headache</b>. She rarely uses analgesics, so it isn't medication overuse." },
      { q: "Ingrid, 40, has about 7 attacks a year. Each starts with a shimmering zigzag that spreads across the left half of her vision over 15 minutes and clears within the hour; a one-sided throbbing headache with vomiting follows, and she lies still in a dark, quiet room for most of a day.", a: 2, ref: "#migraine",
        why: "A gradually spreading, fully reversible visual disturbance lasting under an hour, followed by a typical migraine headache, is <b>migraine with aura</b>." },
      { q: "Ann, 34, an HR officer, gets a pounding frontal “sinus” pressure, worse on the right and 6/10, lasting 1–3 days with nausea; it has risen to 8 days a month and is set off by screens and poor sleep. She has no visual or sensory symptoms beforehand and no fever or nasal discharge.", a: 1, ref: "#inperson",
        why: "Pounding, moderate, hours to days, with nausea and clear triggers is <b>migraine without aura</b>; a “sinus headache” with these features is usually migraine." },
      { q: "Donald, 45, smokes and drinks daily. For a month, pain around his left eye has woken him at about 2 am most nights, lasting about 2 hours, with a watering left eye; he paces the hallway until it passes.", a: 3, ref: "#cluster",
        why: "Strictly one-sided orbital pain lasting under 3 hours, at the same time each night, with same-side tearing and restlessness, in a male smoker, is <b>cluster headache</b>." },
    ],
    why: "Side, length, severity, behaviour and the extras (nausea, light and sound sensitivity, aura, autonomic signs) separate the primary headaches." });

  /* ---------- Cluster ---------- */
  Q2.sba({ id: "n14-headache-20", lec: L, ref: "#cluster",
    q: "<p>Rajiv, 31, a line cook who smokes, is in a 5-week bout of attacks of severe pain around his right eye. They wake him at almost exactly 1:30 every night and come with a red, watering right eye and a blocked right nostril. Last spring he had an identical bout that lasted 6 weeks.</p><p>Which structure best explains the clock-like timing of his attacks?</p>",
    options: ["Hypothalamus", "Trigeminal ganglion", "Pterygopalatine ganglion", "Occipital cortex", "Superior cervical ganglion"],
    a: 0,
    why: "This is <b>cluster headache</b>: strictly one-sided orbital pain with same-side tearing and nasal blockage, in nightly attacks during seasonal bouts. Attacks that recur at the same time of night and the same time of year (<b>circadian and circannual</b>) point to the <b>hypothalamus</b>, the body's clock. It switches on the trigeminovascular system (the pain) and the trigeminal–autonomic reflex, whose parasympathetic outflow through the pterygopalatine ganglion causes the tearing and blocked nose. So the trigeminal and pterygopalatine ganglia carry the attack but don't set its timing. The superior cervical ganglion is the sympathetic relay behind a Horner syndrome." });

  Q2.sata({ id: "n14-headache-21", lec: L, ref: "#cluster",
    q: "<p>Dmitri, 38, a welder who smokes a pack a day, has had 3 weeks of attacks of severe left-sided head pain, mostly at night. His sister has migraine and is sure he does too.</p><p>Which features, if present, would favour cluster headache over migraine? Select all that apply.</p>",
    options: ["He paces the room or rocks during an attack", "His left eye waters and his left nostril runs during an attack", "Each attack lasts 45–90 minutes", "He feels sick and wants to lie still in a dark room", "Each attack lasts most of a day", "Zigzag lines in his vision come before the pain"],
    a: [0, 1, 2],
    why: "Both are one-sided and severe; <b>behaviour</b>, <b>duration</b> and <b>autonomic signs</b> separate them. Cluster patients are <b>restless and pace</b>; migraine patients want to lie still in the dark. Cluster attacks last <b>15–180 minutes</b> (up to 8 a day), while migraine lasts 4–72 hours. Cluster brings <b>same-side</b> tearing, red eye, runny or blocked nose, ptosis and miosis. Nausea with light sensitivity and a visual aura are migraine features. His sex and smoking also fit cluster." });

  /* ---------- Medication overuse ---------- */
  Q2.sba({ id: "n14-headache-22", lec: L, ref: "#overuse", src: ["workbook-neuro-Q99"],
    q: "<p>Natasha, 35, a call-centre supervisor, has had migraine for 10 years. For the past 5 months she has woken almost every day with a dull, diffuse headache that feels different from her migraines. She takes an acetaminophen–ibuprofen combination tablet on about 25 days a month, and it barely helps. Her exam, including fundoscopy, is normal.</p><p>What is the most appropriate management?</p>",
    options: ["Stop the daily analgesics and start a migraine preventive", "Switch from the combination tablet to a triptan as needed", "Add codeine to the combination for the worst days", "Take a dose at bedtime so she wakes up pain-free", "Add a morning coffee to clear the waking headache"],
    a: 0,
    why: "A daily, dull headache on waking in someone with migraine who takes simple analgesics on <b>15 or more days a month</b> for more than 3 months is <b>medication overuse headache</b>. It usually settles once the overuse stops, and because she clearly needs more than acute treatment, she should <b>start a preventive</b> at the same time. Switching to a triptan swaps one overused drug for another (triptans cause it from 10 days a month). Codeine, a bedtime dose and caffeine all feed the cycle. Her exam is normal and the overuse explains the change in pattern." });


  /* ---------- Acute migraine treatment ---------- */
  Q2.sba({ id: "n14-headache-23", lec: L, ref: "#acute", src: ["reviews-neuro-Q26"],
    q: "<p>Priya, 25, a nursing student, has typical migraine without aura about twice a month. She waits until she is sure a headache is “a real migraine”, usually 2–3 hours in, then takes ibuprofen; it barely works and she often vomits. She has no heart, vascular, kidney or stomach disease and isn't pregnant.</p><p>What is the best plan for her attacks?</p>",
    options: ["Triptan, NSAID and anti-emetic at onset", "Ibuprofen every 4 hours until the pain settles", "Codeine with acetaminophen once the pain is severe", "Nightly amitriptyline to prevent the attacks", "Verapamil taken at the start of each attack"],
    a: 0,
    why: "Acute migraine treatment works best <b>early</b> in the attack and <b>combined</b>: a triptan with an NSAID, plus an <b>anti-emetic</b> because she vomits (vomiting also stops oral drugs being absorbed). Waiting hours to be sure is why her ibuprofen fails. With no vascular disease, a triptan is safe. Two attacks a month don't call for a preventive such as amitriptyline, and verapamil is the cluster preventive, not an acute drug. Opioid combinations work poorly for migraine and drive medication overuse; acute drugs should be used on fewer than 2–3 days a week." });

  Q2.pick({ id: "n14-headache-24", lec: L, ref: "#acute",
    q: "<p>Doreen, 49, an office manager, has migraine attacks that acetaminophen no longer controls. Her history: Raynaud's phenomenon, a transient ischemic attack 2 years ago, a bleeding peptic ulcer 3 years ago, chronic kidney disease (eGFR 45 mL/min/1.73 m², normal over 60), asthma, and hypertension controlled on ramipril (BP 124/76 today). BMI 33 kg/m².</p><p>Choose the 2 conditions that make a triptan unsafe for her.</p>",
    options: ["Raynaud's phenomenon", "The transient ischemic attack", "The bleeding peptic ulcer", "Chronic kidney disease", "Asthma", "Hypertension controlled on ramipril", "Obesity"],
    a: [0, 1],
    why: "Triptans are <b>5-HT1B/1D agonists</b>, and the 5-HT1B receptors on blood vessels make them <b>vasoconstrictors</b>, so every contraindication is a <b>vascular disease</b>: coronary or cerebrovascular disease (her <b>TIA</b>), <b>Raynaud's</b>, peripheral vascular disease and <b>uncontrolled</b> hypertension. Her blood pressure is controlled, so it isn't a bar. The peptic ulcer and kidney disease are reasons to avoid <b>NSAIDs</b>, not triptans, and asthma and obesity matter for neither. With both classes limited, an anti-emetic and a gepant are worth discussing." });

  /* ---------- Prevention ---------- */
  Q2.sata({ id: "n14-headache-25", lec: L, ref: "#prevention",
    q: "<p>Anika, 36, a project manager, has migraine without aura. Attacks have risen to 6 a month, and she has missed 9 days of work in 3 months despite taking naproxen with sumatriptan early. She now uses one or the other on 3–4 days most weeks. Her father had a stroke at 72, and her attacks usually last about 30 hours.</p><p>Which features of her history are reasons to start a migraine preventive? Select all that apply.</p>",
    options: ["More than 4 attacks a month", "Missing work despite early acute treatment", "Using acute medication on 3–4 days most weeks", "Her father's stroke", "Attacks lasting more than a day", "Her age over 35"],
    a: [0, 1, 2],
    why: "Start prevention when migraine is <b>recurring and disabling despite acute treatment</b> (missed work), when there are <b>more than 4 attacks a month</b>, when acute drugs fail, are contraindicated or cause side effects, and when there is a <b>risk of medication overuse</b>: acute drugs on 3–4 days a week will soon cross the overuse threshold. A family history of stroke, long attacks and her age are not on the list. Choose the drug by side effects, comorbidities and contraindications, and add the SEEDS lifestyle measures." });

  Q2.sba({ id: "n14-headache-26", lec: L, ref: "#prevention", src: ["module-neuro-Q121"],
    q: "<p>Andre, 51, a welder with no drug plan, has migraine that has climbed from 4 to 8 headache days a month over 3 months; rizatriptan helps each attack. He has asthma that needs his puffer most days, type 2 diabetes on metformin, and a BMI of 36 kg/m². BP 128/78.</p><p>Which preventive is the best choice?</p>",
    options: ["Topiramate", "Propranolol", "Amitriptyline", "OnabotulinumtoxinA injections", "Erenumab injections"],
    a: 0,
    why: "He qualifies for prevention (more than 4 attacks a month and rising). Choose by <b>comorbidities and contraindications</b>: <b>topiramate</b> causes weight loss, a bonus at his BMI, and has no problem with asthma or diabetes. Propranolol is relatively contraindicated in <b>asthma</b> (bronchospasm) and in diabetes (it masks hypoglycemia). Amitriptyline causes <b>weight gain</b>. OnabotulinumtoxinA is approved only for chronic migraine (15 or more headache days a month), and CGRP antibodies such as erenumab are costly without drug coverage." });

  /* ---------- Matching: choosing the drug ---------- */
  Q2.match({ id: "n14-headache-27", lec: L, ref: "#prevention", src: ["reviews-neuro-Q27"],
    q: "<p><b>Choosing the drug.</b> For each patient, choose the single best treatment.</p>",
    options: ["Acetazolamide", "Amitriptyline", "High-flow oxygen by non-rebreather mask", "Prednisone", "Propranolol", "Subcutaneous sumatriptan", "Venlafaxine", "Verapamil"],
    items: [
      { q: "Kenji, 36, is in the second week of a cluster bout like the three before it, with nightly attacks of right orbital pain and tearing. He wants a daily medication that will suppress the attacks for the rest of the bout; his ECG is normal.", a: 7, ref: "#cluster-treatment",
        why: "<b>Verapamil</b> is the most used cluster preventive; an ECG is checked because it can slow conduction. Prednisone is only a short bridge." },
      { q: "Frank, 61, has cluster headache and had a coronary stent placed 2 years ago. An attack of left orbital pain with tearing has just started in the ED.", a: 2, ref: "#cluster-treatment",
        why: "Coronary disease rules out every triptan, so the attack is treated with <b>high-flow 100% oxygen</b> by non-rebreather mask." },
      { q: "Lucy, 42, has 6 migraine attacks a month and needs a preventive. She also has untreated moderate depression and anxiety, and she had urinary retention after a short course of amitriptyline for back pain; her blood pressure and weight are normal.", a: 6, ref: "#prevention",
        why: "With depression or anxiety, <b>venlafaxine</b> treats both; tricyclics such as amitriptyline don't treat mood at migraine doses, and hers caused urinary retention." },
      { q: "Omar, 50, has 5 disabling migraine attacks a month and needs a preventive. His blood pressure has been 152/96 at three visits; he takes no other medication and has no asthma or depression.", a: 4, ref: "#prevention",
        why: "With hypertension, a beta-blocker such as <b>propranolol</b> treats both; it is also a first-choice migraine preventive." },
    ],
    why: "Match the drug to the patient: cluster prevention is verapamil, cluster attacks are oxygen or subcutaneous sumatriptan, and migraine prevention follows the comorbidity." });

  /* ---------- Newer treatments ---------- */
  Q2.sba({ id: "n14-headache-28", lec: L, ref: "#new",
    q: "<p>Helen, 58, has migraine without aura, about 3 attacks a month. Twelve months ago she had a heart attack and a coronary stent, and her cardiologist has told her to stop sumatriptan. Naproxen once caused a bleeding stomach ulcer. She wants a tablet she can take at the start of an attack.</p><p>Which acute treatment is the best choice?</p>",
    options: ["Ubrogepant", "Zolmitriptan nasal spray", "Erenumab", "Ketorolac injection", "OnabotulinumtoxinA"],
    a: 0,
    why: "Her two usual acute classes are out. <b>Triptans</b> constrict vessels through 5-HT1B receptors, so <b>coronary disease</b> rules out every triptan by any route, including nasal zolmitriptan. <b>NSAIDs</b> such as ketorolac are avoided after a GI bleed. A <b>gepant</b> (an oral CGRP receptor antagonist) such as <b>ubrogepant</b> is taken as needed, works within hours and doesn't act on vessel serotonin receptors. Erenumab is a CGRP monoclonal antibody for <b>prevention</b>, injected monthly and working over weeks, and onabotulinumtoxinA is prevention for chronic migraine only." });

  Q2.sba({ id: "n14-headache-29", lec: L, ref: "#new",
    q: "<p>Grace, 44, has migraine on 10 headache days a month, 6 of them with migraine features, for over a year. Topiramate, propranolol and amitriptyline have each failed or caused side effects. Her sister's migraines improved with onabotulinumtoxinA, and Grace asks for it.</p><p>Why is onabotulinumtoxinA not an option for her at present?</p>",
    options: ["She has fewer than 15 headache days a month", "She has already tried three oral preventives", "Her migraines come without aura", "She hasn't yet tried a CGRP monoclonal antibody", "It is approved only for cluster headache"],
    a: 0,
    why: "OnabotulinumtoxinA is approved in Canada only to prevent <b>chronic migraine</b>: headache on <b>15 or more days a month</b> for more than 3 months, at least 8 of them migrainous. At 10 headache days a month she has high-frequency <b>episodic</b> migraine, however many oral drugs have failed. Failed preventives, aura and prior CGRP antibodies don't decide eligibility. If she reaches chronic migraine, injections are given every 12 weeks and the response judged over them. For now, a CGRP monoclonal antibody is a reasonable next preventive." });

  /* ---------- Cluster treatment ---------- */
  Q2.sba({ id: "n14-headache-30", lec: L, ref: "#cluster-treatment", src: ["workbook-neuro-Q101"],
    q: "<p>Walter, 52, a retired firefighter, has had a month of right-sided headaches up to five times a day, each lasting about 30 minutes. During them his right eyelid swells and only the right half of his forehead sweats. He has no heart or vascular disease. An attack starts while he is in your office, which has no oxygen supply.</p><p>Which treatment will end this attack fastest?</p>",
    options: ["Subcutaneous sumatriptan", "Oral verapamil", "Oral prednisone", "Oral naproxen with metoclopramide", "Oral sodium valproate"],
    a: 0,
    why: "Strictly one-sided attacks of about 30 minutes, several a day, with <b>same-side autonomic signs</b> (eyelid swelling, forehead sweating) are <b>cluster headache</b>. An attack peaks within minutes, so the treatment must act within minutes: <b>subcutaneous sumatriptan</b> is the most effective option (high-flow oxygen is the other, but there is none here). He has no vascular disease, so a triptan is safe. Verapamil is the preventive and takes weeks; prednisone is a bridge while it takes effect. Oral analgesics and anti-emetics are migraine tools and far too slow for cluster." });

  Q2.sata({ id: "n14-headache-31", lec: L, ref: "#cluster-treatment",
    q: "<p>Rohan, 33, a paramedic, is 1 week into his third cluster bout; the last two lasted about 8 weeks. He has 2–3 attacks a day, each about an hour, mostly at night. His ECG and blood pressure are normal.</p><p>Which belong in his plan now? Select all that apply.</p>",
    options: ["High-flow 100% oxygen by non-rebreather mask for attacks", "Verapamil started now to suppress the bout", "A short course of prednisone while verapamil takes effect", "Oral naproxen at the start of each attack", "Propranolol to suppress the bout", "Amitriptyline at night to suppress the bout"],
    a: [0, 1, 2],
    why: "A cluster plan has three layers. <b>Acute</b>: high-flow 100% oxygen by non-rebreather mask (or subcutaneous sumatriptan), because attacks peak in minutes. <b>Preventive</b>: <b>verapamil</b>, started at the start of a bout (with an ECG, since it can slow conduction). <b>Bridging</b>: prednisone or a nerve block for quick relief early in the bout while verapamil takes weeks to work. Oral NSAIDs are too slow for an attack, and propranolol and amitriptyline are migraine preventives, not cluster ones." });

  /* ---------- Summary ---------- */
  Q2.order({ id: "n14-headache-32", lec: L, ref: "#summary",
    q: "<p>Paula, 45, comes to a headache clinic with years of recurring headaches. Put the steps of the lecture's headache approach in order.</p>",
    options: ["Exclude a secondary headache", "Confirm that it is a primary headache", "Diagnose the specific disorder within that group", "Recognize comorbidities and aggravating factors", "Review past treatment, unmet needs and goals", "Make the treatment plan"],
    why: "The approach runs from danger to plan. First <b>exclude a secondary headache</b> (SNOOP4 and the exam), because that one can kill. Then confirm a <b>primary headache</b> and name the <b>specific disorder</b> (migraine, tension-type, cluster). Then look for <b>comorbidities and aggravating factors</b> (depression, obesity, hypertension, medication overuse), which steer the drug choice. Then assess disability and review what has been tried, what is unmet and her goals; only then make the plan." });

  /* ---------- In-person cases ---------- */
  Q2.sba({ id: "n14-headache-33", lec: L, ref: "#inperson",
    img: "assets/images/week-14/headache/rcvs.jpg", alt: "Two images with arrows: A, an axial non-contrast CT head; B, a lateral catheter cerebral angiogram.",
    q: "<p>Leah, 39, has had four sudden, explosive headaches over 10 days, each peaking within a minute; one came during sex and another while straining. After the first, her CT, CT angiogram and lumbar puncture were all normal. She recently started a decongestant for a cold. Two weeks after the first headache, a repeat CT (A) and a catheter angiogram (B) are done.</p><p>What is the most likely diagnosis?</p>",
    options: ["Reversible cerebral vasoconstriction syndrome", "Aneurysmal subarachnoid hemorrhage", "Cerebral venous sinus thrombosis", "Primary vasculitis of the central nervous system", "Posterior reversible encephalopathy syndrome"],
    a: 0,
    why: "Recurrent <b>thunderclap</b> headaches over days after a normal first work-up, then <b>small convexity (sulcal) bleeds</b> high over the brain on CT (A) and segments of narrowing and widening, a <b>“string of beads”</b>, along several arteries (B), are <b>reversible cerebral vasoconstriction syndrome</b>. The angiogram can be normal at first. An aneurysmal bleed fills the basal cisterns and doesn't recur four times over days. Primary vasculitis builds over weeks to months, not in thunderclaps. Venous thrombosis needs venography, and PRES needs severe hypertension with confusion and visual loss." });

  Q2.sba({ id: "n14-headache-34", lec: L, ref: "#inperson",
    q: "<p>Amira, 29, a flight attendant, has 3 days of a severe, constant headache with vomiting. Today her vision is blurred and she sees double, worse when she looks to the left. Two weeks ago she flew home from Australia, and since then she has been on bed rest with a cast after an ankle fracture. She takes the combined oral contraceptive pill. T 37.1°C. She has bilateral papilledema, and her left eye cannot move fully outward.</p><p>Which investigation will best establish the diagnosis?</p>",
    options: ["CT or MR venography of the head", "Lumbar puncture with opening pressure", "CT angiography of the neck arteries", "Non-contrast CT head alone", "MRI of the orbits"],
    a: 0,
    why: "Headache with <b>raised-pressure signs</b> (vomiting, papilledema, a <b>sixth nerve palsy</b> giving horizontal double vision) in a young woman with <b>clotting risks</b> (a long flight, immobility, the combined pill) is <b>cerebral venous sinus thrombosis</b>: a clot in a sinus blocks venous outflow and CSF absorption, so pressure rises. The diagnosis needs imaging of the veins, <b>CT or MR venography</b>; a plain CT is often normal. An LP would show high pressure but not why, and comes only after imaging. Neck CTA looks for dissection." });


  Q2.sba({ id: "n14-headache-35", lec: L, ref: "#inperson", src: ["new-neuro-Q32"],
    q: "<p>Joseph, 35, has 3 days of fever and headache. His wife says that since yesterday he has been acting strangely, accusing her of hiding things and smelling odours that aren't there. This morning he couldn't find his words and had a generalized seizure; on exam he still has word-finding difficulty. CT head is normal. CSF: glucose 1.2 mmol/L (2.2–3.9), white cells 850/µL (0–5) with 90% neutrophils, protein 2.1 g/L (0.15–0.45). Blood glucose is 6.0 mmol/L.</p><p>Which treatment plan is most appropriate?</p>",
    options: ["Ceftriaxone, vancomycin and acyclovir", "Acyclovir alone", "Ceftriaxone and vancomycin alone", "Ampicillin and gentamicin", "Antibiotics only once the Gram stain is back"],
    a: 0,
    why: "A <b>very low CSF glucose</b> (well under the blood level), hundreds of white cells that are mostly <b>neutrophils</b> and a high protein are <b>bacterial meningitis</b>, so ceftriaxone and vancomycin are needed. But <b>behaviour change, aphasia and a seizure</b> are signs that the <b>brain itself</b> is involved, not just the meninges. Brain-parenchyma signs mean <b>adding acyclovir until herpes simplex encephalitis is excluded</b>, alongside the antibiotics. Acyclovir alone would leave the bacterial infection untreated. Ampicillin covers Listeria in the elderly or immunocompromised, and antibiotics are never held for the Gram stain." });

  /* Review practice questions added by the classmates after 2026-12-13 (reviews-neuro-Q53 to Q66). */
  Q2.sba({ id: "n14-headache-36", lec: L, ref: "#secondary-cases", src: ["reviews-neuro-Q55"],
    q: "<p>A 69-year-old woman has 2 weeks of new right temporal headache, jaw pain when chewing and episodes of blurred vision in the right eye. ESR is 24 mm/h (normal under 30) and CRP is 4 mg/L (normal under 5).</p><p>What is the most appropriate next step?</p>",
    options: ["Temporal artery biopsy and eye review now; treat without waiting", "Reassure her: a normal ESR and CRP rule out giant cell arteritis", "Treat as tension-type headache, since arteritis needs an ESR over 100", "Order an MRI brain and decide about steroids once it is back"],
    a: 0, why: "New temporal headache with jaw claudication and visual symptoms after 50 is <b>giant cell arteritis</b> until shown otherwise. Normal inflammatory markers make it less likely but do not exclude it, and the transient visual symptoms mean permanent vision loss is the risk. So urgent evaluation (temporal artery biopsy, ophthalmology) goes ahead, and treatment is not held back while waiting. There is no ESR cut-off of 100. An MRI delays a time-critical decision and does not answer it." });

  Q2.sba({ id: "n14-headache-37", lec: L, ref: "#acute", src: ["reviews-neuro-Q56"],
    q: "<p>A 52-year-old man has migraines in which he starts vomiting within 20 minutes, so tablets do not stay down. He has had a peptic ulcer bleed and has chronic kidney disease (eGFR 28; normal over 90). He has no known vascular disease.</p><p>Which acute plan fits him best?</p>",
    options: ["Subcutaneous sumatriptan with an antiemetic, and no NSAIDs", "Oral ibuprofen early in the attack, as NSAIDs are first line", "Oral naproxen together with an oral triptan for a stronger effect", "A codeine combination tablet as his routine rescue medicine"],
    a: 0, why: "Vomiting early in the attack makes anything oral unreliable, so a <b>non-oral triptan</b> such as subcutaneous sumatriptan, with an antiemetic such as metoclopramide, is the fit. His past ulcer bleed and an eGFR of 28 rule out NSAIDs, and with no vascular disease a triptan is safe. Ibuprofen and naproxen are oral NSAIDs, wrong on both counts. Codeine combinations are fourth line and not for routine use." });
})();
