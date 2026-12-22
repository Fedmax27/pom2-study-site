/* Clinical disease set: Neurology. POM2 originals (2026-12): diagnosis, localization, next step and treatment. */
(function () {
  const id = (n) => "clin-neuro-" + n;
  const sba = (n, lec, ref, q, options, why) => Q2.sba({ id: id(n), lec, ref, set: "clinical", q, options, a: 0, why });
  const CN = "w12-cranial-nerves", NO = "w13-neuro-ophthalmology", SC = "w13-spinal-cord", WK = "w13-weakness", HA = "w14-headache", MS = "w14-multiple-sclerosis", SS = "w14-sensory-symptoms", SZ = "w14-seizures", ST = "w14-stroke", NI = "w14-neuroinfections", NP = "w14-neuropathic-pain";
  const MV = "w15-movement-disorders", BT = "w15-brain-tumours", VT = "w15-vertigo", VL = "w15-monocular-vision-loss", HY = "w15-infant-hypotonia", EC = "w15-epilepsy-cases", HL = "w15-hearing-loss", CS = "w15-child-seizures";

  /* ---------------- face */
  Q2.case({ id: id("01"), lec: CN, ref: "#cn7", set: "clinical",
    stem: "<p>Anita, 41, woke yesterday with the right side of her face drooping. It was fully weak by evening. She has pain behind the right ear, and sounds seem loud on that side. She has no other symptoms or past illness.</p>",
    parts: [
      { type: "sata", q: "Which findings support a diagnosis of Bell's palsy? Select all that apply.", options: ["Onset over less than 72 hours", "Weakness of the forehead and lower face", "No other cause found on history and exam", "Forehead movement that is spared", "Weakness of the same-side arm", "Slow progression over several months"], a: [0, 1, 2], why: "Bell's palsy is a clinical diagnosis: <b>acute (within 72 hours), one-sided, lower motor neuron</b> facial weakness with <b>no other cause</b>. A spared forehead or arm weakness means a central lesion such as stroke. Slow progression suggests a tumour." },
      { type: "sba", add: "<p>Her exam confirms Bell's palsy. She can't fully close her right eye.</p>", q: "What is the best treatment?", options: ["Prednisone now, plus eye protection", "Acyclovir alone", "Aspirin and a stroke admission", "Surgical decompression of the nerve", "Wait 2 weeks and then decide"], a: 0, why: "<b>Prednisone within 72 hours</b> improves the chance of full recovery. An antiviral may be added in severe cases, but doesn't work alone. Lubricating drops, and taping the eye shut at night, prevent <b>corneal damage</b>. No routine blood tests or imaging are needed in a typical case." },
      { type: "sba", add: "<p>Four months later, her face hasn't moved at all.</p>", q: "What should be done?", options: ["MRI of the facial nerve and parotid", "A second course of prednisone", "Reassure her that this is typical", "Long-term valacyclovir", "Nerve conduction studies of her arms"], a: 0, why: "Most people start to recover within weeks, and nearly all show some return by <b>3–4 months</b>. No recovery, slow progression, a second episode on the same side or other nerve signs call for imaging to find a <b>tumour</b>." }
    ], wrap: "Bell's palsy: fast, whole half of the face, nothing else. Steroid within 72 hours, protect the eye, and image if it doesn't recover." });

  Q2.match({ id: id("02"), lec: CN, ref: "#central-peripheral", set: "clinical",
    q: "<p><b>Facial weakness that may not be Bell's palsy.</b> Choose the most likely cause for each patient.</p>",
    options: ["Bell's palsy", "Ramsay Hunt syndrome", "Hemispheric stroke", "Parotid gland tumour", "Guillain-Barré syndrome", "Lyme disease", "Vestibular schwannoma"],
    items: [
      { q: "Frank, 66, has right facial weakness, severe ear pain, vertigo, and blisters in his ear canal.", a: 1, why: "<b>Zoster</b> of the facial nerve. It recovers less well than Bell's; give prednisone plus an antiviral early." },
      { q: "Edith, 72, suddenly has a left lower facial droop and a weak left hand. She can wrinkle her whole forehead.", a: 2, why: "A <b>spared forehead</b> means an upper motor neuron lesion. Activate the stroke pathway." },
      { q: "Raj, 59, has had facial weakness creeping up over 5 months, and a firm lump in front of his ear.", a: 3, why: "<b>Slow onset with a mass</b> is malignancy invading the nerve until proven otherwise." },
      { q: "Holly, 24, camps in a tick area. She has weakness on both sides of her face, 5 weeks after an expanding ring-shaped rash. Limb strength and reflexes are normal.", a: 5, why: "Weakness on both sides is rarely Bell's. After erythema migrans, think <b>Lyme</b>; absent reflexes would point to Guillain-Barré." }
    ], why: "Check the forehead, the ear, the parotid, the speed of onset and the other side of the face." });

  sba("03", CN, "#cn5",
    "<p>Danielle, 29, has electric-shock pains in her cheek and jaw, set off by brushing her teeth. Between attacks, that side of her face feels numb. Last year she had 2 weeks of blurred, painful vision in one eye.</p><p>What is the most important next step?</p>",
    ["MRI of the brain", "Carbamazepine without imaging", "Temporal artery biopsy", "Referral for a dental extraction", "Acyclovir for early shingles"],
    "The pain is trigeminal neuralgia, but it is typically a disease of <b>older</b> adults with a normal exam between attacks. Young age, numbness or pain on both sides suggests a secondary cause; with probable past optic neuritis, that is <b>multiple sclerosis</b>. Carbamazepine does treat the pain and can be started while she waits, but not <b>instead</b> of the scan.");

  /* ---------------- vision */
  Q2.match({ id: id("04"), lec: NO, ref: "#fields", set: "clinical",
    q: "<p><b>Where is the lesion?</b> Match each patient's field loss to the site.</p>",
    options: ["Right optic nerve", "Optic chiasm", "Left temporal lobe (Meyer's loop)", "Left parietal lobe", "Right temporal lobe (Meyer's loop)", "Left occipital lobe", "Right occipital lobe"],
    items: [
      { q: "Peter, 38, can't see the upper right quarter in either eye after epilepsy surgery.", a: 2, why: "Loss on the right means a <b>left</b> lesion. Upper loss means the lower fibres, which loop through the temporal lobe: \"pie in the sky\"." },
      { q: "Wendy, 70, has lost the lower right quarter in both eyes, and can't name her fingers or do simple sums.", a: 3, why: "Lower field fibres run through the <b>parietal</b> lobe. Finger agnosia and acalculia place it on the dominant (left) side." },
      { q: "Craig, 44, keeps clipping doorframes on both sides. He has lost the outer half of each eye's field.", a: 1, why: "Crossing nasal fibres carry the outer fields. Think <b>pituitary tumour</b> and check hormones, prolactin included." },
      { q: "Nora, 75, with atrial fibrillation, suddenly lost the left half of vision in both eyes. Central vision is spared and strength is normal.", a: 6, why: "An isolated hemianopia with <b>macular sparing</b> is a posterior cerebral artery stroke, opposite the lost side." }
    ], why: "One eye: in front of the chiasm. Outer halves: chiasm. Same side in both eyes: behind it, on the opposite side." });

  Q2.match({ id: id("05"), lec: VL, ref: "#cases", set: "clinical",
    q: "<p><b>Sudden vision loss in one eye.</b> For each patient, choose the most likely diagnosis.</p>",
    options: ["Central retinal artery occlusion", "Central retinal vein occlusion", "Optic neuritis", "Arteritic ischemic optic neuropathy", "Retinal detachment", "Vitreous hemorrhage", "Acute angle-closure glaucoma"],
    items: [
      { q: "Harold, 68, with hypertension, lost vision over hours without pain. The retina has widespread flame hemorrhages and tortuous veins.", a: 1, why: "\"<b>Blood and thunder</b>\" retina. Treat swelling of the macula with anti-VEGF, and control BP, diabetes and glaucoma." },
      { q: "Sally, 27, has 3 days of blurred vision with pain on moving the eye. Red looks washed out.", a: 2, why: "<b>Pain with eye movement and loss of colour</b>. MRI shows her risk of multiple sclerosis." },
      { q: "Wilma, 64, has a red, painful eye with haloes, vomiting, a hazy cornea and a fixed, mid-dilated pupil.", a: 6, why: "An emergency: lower the <b>pressure</b> now, then laser iridotomy. It can be mistaken for migraine or a gut problem." },
      { q: "Abel, 53, has long-standing proliferative diabetic retinopathy. He saw a shower of floaters, then haze. The red reflex is dull and the retina can't be seen.", a: 5, why: "Fragile new vessels bled into the vitreous. Use <b>ultrasound</b> to check for a detachment behind the blood." }
    ], why: "Sort by pain first, then by what you see: red reflex, retina, disc and pupil." });

  /* ---------------- headache */
  sba("06", HA, "#tension",
    "<p>Greg, 34, has had headaches twice a month since a new job. They feel like a tight band on both sides, last a few hours and are mild. He has no nausea or light sensitivity and keeps working. His exam is normal.</p><p>Which treatment is best for an attack?</p>",
    ["Ibuprofen", "Sumatriptan", "Acetaminophen with codeine", "Propranolol", "High-flow oxygen"],
    "Mild, <b>two-sided, pressing</b> pain without nausea that activity doesn't worsen is tension-type headache: use a simple analgesic. Triptans are for <b>migraine</b>. Codeine leads to overuse headache and dependence. Propranolol prevents migraine, and oxygen treats cluster headache. If attacks became frequent, amitriptyline would be the preventive. Ask how many days a month he takes painkillers: simple analgesics on 15 or more days a month can cause medication overuse headache.");

  sba("07", HA, "#acute",
    "<p>Monika, 36, has throbbing, one-sided headaches with nausea and light sensitivity that send her to bed for a day, twice a month. Naproxen taken early no longer works. She is healthy, with normal BP.</p><p>What should be added for attacks?</p>",
    ["A triptan taken early", "Daily amitriptyline", "Oxycodone as needed", "Prednisone with each attack", "Butalbital with caffeine"],
    "Disabling migraine that an NSAID doesn't control needs a <b>triptan, taken early</b>; it can be combined with the NSAID and an anti-emetic. Limit triptans to fewer than 10 days a month. Amitriptyline is a <b>preventive</b>, considered when attacks are more frequent or disabling despite good acute treatment. Opioids and butalbital cause overuse headache. Prednisone is sometimes used for an attack that lasts days, not routinely.");

  sba("08", HA, "#acute",
    "<p>Stuart, 57, has had migraine since his teens, with nausea and light sensitivity. He has angina, and an ulcer bled last year. Acetaminophen alone doesn't help.</p><p>Which drug is safest to add for attacks?</p>",
    ["Metoclopramide", "Sumatriptan", "Naproxen", "Ergotamine", "Zolmitriptan nasal spray"],
    "Triptans and ergots <b>constrict arteries</b>, so coronary, cerebral or peripheral vascular disease rules them out by any route. NSAIDs are unsafe after a recent <b>ulcer bleed</b> and raise cardiac risk. Metoclopramide, a dopamine blocker, treats both the headache and the nausea. The gepants are another option because they don't constrict vessels. The nasal spray is a trap: any route of triptan reaches the coronary arteries. Warn him about restlessness and muscle spasms with metoclopramide.");

  sba("09", ST, "#sah",
    "<p>Lorraine, 52, had a ruptured aneurysm clipped after a subarachnoid hemorrhage. She is recovering well on day 2.</p><p>Which drug should she take to lower the risk of a delayed ischemic deficit?</p>",
    ["Nimodipine", "Mannitol", "Alteplase", "Prednisone", "Warfarin"],
    "Between about days 3 and 14, irritated arteries can narrow and cause <b>delayed cerebral ischemia</b>. Oral <b>nimodipine</b> improves outcomes. New confusion or weakness in that window needs urgent imaging for vasospasm, hydrocephalus or rebleeding. Thrombolysis and anticoagulation risk bleeding, and steroids don't help. Mannitol lowers raised pressure for a short time but doesn't prevent spasm.");

  /* ---------------- weakness */
  Q2.case({ id: id("10"), lec: WK, ref: "#patterns", set: "clinical",
    stem: "<p>Camille, 32, has 3 months of drooping eyelids and double vision that are worse in the evening. Her voice fades during long calls. Reflexes, sensation and pupils are normal. Her lid droops further as she keeps looking up.</p>",
    parts: [
      { type: "sba", q: "Which test is most likely to confirm the diagnosis?", options: ["Acetylcholine receptor antibodies", "Creatine kinase", "CSF oligoclonal bands", "Anti-GQ1b antibodies", "MRI of the brain and cervical spine"], a: 0, why: "<b>Fatigable</b> eye, bulbar and limb weakness with normal reflexes, sensation and pupils is myasthenia gravis. If the antibody is negative, test for anti-MuSK and use repetitive nerve stimulation or single-fibre EMG." },
      { type: "sba", add: "<p>The antibody is positive.</p>", q: "Which imaging does she need?", options: ["CT of the chest", "MRI of the pituitary", "CT of the abdomen", "Pelvic ultrasound", "Thyroid uptake scan"], a: 0, why: "Look for a <b>thymoma</b>, found in about 10–15% of patients. Removing the thymus also helps many younger antibody-positive patients without one. <b>Pyridostigmine</b> treats symptoms, and steroids or steroid-sparing drugs treat the disease." },
      { type: "sba", add: "<p>A year later she takes ciprofloxacin for a urinary infection. She now can't swallow, speaks in short breaths and can't lift her head. Oxygen saturation is 97%.</p>", q: "What is the priority?", options: ["ICU care with serial vital capacity", "Reassurance, as her saturation is normal", "A doubled pyridostigmine dose at home", "An outpatient swallowing study", "A change of antibiotic and discharge"], a: 0, why: "This is <b>myasthenic crisis</b>. Saturation falls <b>late</b>, so follow vital capacity and intubate early if it drops. Treat with IVIG or plasma exchange. Triggers include infection, surgery, and drugs such as fluoroquinolones, macrolides, aminoglycosides, magnesium and beta-blockers." }
    ], wrap: "Myasthenia: fatigable weakness with normal reflexes. Scan the chest, know the unsafe drugs, and trust vital capacity over saturation." });

  sba("11", BT, "#paraneoplastic",
    "<p>Terry, 64, smokes. He has trouble climbing stairs, a dry mouth and erectile dysfunction. Knee reflexes are absent but appear after he strains his thighs for 10 seconds. His eye movements are normal.</p><p>What should be looked for?</p>",
    ["Small cell lung cancer", "Thymoma", "Prostate adenocarcinoma", "Pituitary adenoma", "Hodgkin lymphoma"],
    "Proximal weakness, <b>autonomic symptoms</b> and reflexes that <b>improve after effort</b> are Lambert-Eaton syndrome: antibodies block presynaptic calcium channels. About half have small cell lung cancer. Myasthenia (thymoma) starts in the eyes, <b>worsens</b> with use and spares reflexes and autonomic function. The autonomic symptoms can be missed unless you ask. The weakness may come before the cancer is found, so repeat the chest imaging if the first scan is clear.");

  Q2.match({ id: id("12"), lec: WK, ref: "#mimics", set: "clinical",
    q: "<p><b>Rapidly progressive weakness.</b> For each patient, choose the most likely diagnosis.</p>",
    options: ["Guillain-Barré syndrome", "Miller Fisher syndrome", "Botulism", "Transverse myelitis", "Hypokalemic paralysis", "Myasthenic crisis", "Amyotrophic lateral sclerosis"],
    items: [
      { q: "Ken, 45, ate home-canned beans. He has blurred vision, dilated pupils and dry mouth, then weakness that began in his face and has reached his arms.", a: 2, why: "<b>Descending</b> weakness with big pupils: toxin blocks acetylcholine release. Give antitoxin early and support breathing." },
      { q: "Lina, 28, has numb, weak legs over 2 days, can't pass urine and has a sensory level at T6 with upgoing toes.", a: 3, why: "A <b>sensory level and bladder</b> involvement place it in the cord. MRI urgently to exclude compression." },
      { q: "Ash, 37, has double vision and staggering 2 weeks after a cold. Eye movements are limited, reflexes are absent and strength is normal.", a: 1, why: "<b>Eye paralysis, ataxia and areflexia</b>, with anti-GQ1b: a variant of Guillain-Barré." },
      { q: "Brandon, 26, wakes unable to move his limbs after a large pasta dinner. He has lost weight and has a tremor. Potassium is 1.9 mmol/L (3.5–5.0).", a: 4, why: "Think of <b>thyrotoxic periodic paralysis</b>, so check TSH. Replace potassium cautiously, because it rebounds." }
    ], why: "Direction of spread, pupils, reflexes, a sensory level and potassium separate these. In all of them, watch breathing." });

  sba("13", SS, "#gbs",
    "<p>Harriet, 55, has weakness and numbness in all four limbs that has crept up over 4 months. Hips and shoulders are as weak as her hands and feet, and reflexes are absent. CSF protein is high with normal cells, and nerve studies show demyelination. HbA1c and B12 are normal.</p><p>What is the most likely diagnosis?</p>",
    ["CIDP", "Guillain-Barré syndrome", "Amyotrophic lateral sclerosis", "Diabetic polyneuropathy", "Myasthenia gravis"],
    "<b>Chronic inflammatory demyelinating polyneuropathy</b> looks like Guillain-Barré syndrome on tests, but it keeps progressing <b>beyond 8 weeks</b>, while Guillain-Barré peaks within 4. The difference changes treatment: CIDP responds to <b>steroids</b>, IVIG or plasma exchange, and steroids don't help Guillain-Barré. Diabetic neuropathy starts at the toes and spares the hips. ALS and myasthenia spare sensation.");

  sba("14", SS, "#length-dependent",
    "<p>Kyle, 19, has always been clumsy. He has high arches, hammer toes, thin lower legs, foot drop on both sides and reduced vibration sense. His father wears ankle braces.</p><p>What is the most likely diagnosis?</p>",
    ["Charcot-Marie-Tooth disease", "Duchenne muscular dystrophy", "Diabetic neuropathy", "Guillain-Barré syndrome", "Friedreich ataxia"],
    "A lifelong, slowly progressive neuropathy with <b>high arches and an affected parent</b> is Charcot-Marie-Tooth disease, often from PMP22 duplication (autosomal dominant). Care is bracing, physiotherapy and genetic counselling, and the chemotherapy drug vincristine can make the neuropathy much worse. Friedreich ataxia is recessive, with ataxia and heart disease. Duchenne affects proximal muscles with normal sensation. Diabetic neuropathy at 19 wouldn't cause lifelong clumsiness or high arches, and Guillain-Barré develops over days.");

  sba("15", HY, "#workup",
    "<p>Ollie, 4, was late to walk. He climbs up his own legs to stand, has large calves and falls often. His maternal uncle died at 22.</p><p>Which test should be done first?</p>",
    ["Serum creatine kinase", "Muscle biopsy", "MRI of the spine", "Nerve conduction studies", "Lumbar puncture"],
    "A Gower sign, bulky calves and an affected maternal uncle suggest <b>Duchenne muscular dystrophy</b> (X-linked). <b>CK</b> will be very high; then confirm with dystrophin gene testing, so biopsy is rarely needed. Steroids prolong walking. Follow the heart and breathing, and offer his mother carrier testing. CK belongs in the work-up of any boy who walks late.");

  /* ---------------- cord and demyelination */
  sba("16", SC, "#syndromes",
    "<p>Rhonda, 35, keeps burning her hands without noticing. She has lost pain and temperature sense across both shoulders and arms like a cape. Light touch is normal, and her hand muscles are wasting.</p><p>What is the most likely cause?</p>",
    ["Syringomyelia", "Vitamin B12 deficiency", "Multiple sclerosis", "Carpal tunnel syndrome on both sides", "Anterior spinal artery infarct"],
    "A cavity in the <b>centre</b> of the cord cuts the crossing pain fibres at those levels, sparing the dorsal columns: a cape-like, dissociated loss. As it grows, it reaches the anterior horns (wasting). Look for a <b>Chiari I malformation</b> on MRI of the brain and spine. B12 deficiency does the reverse, taking vibration and position sense.");

  sba("17", SC, "#causes",
    "<p>Ivy, 48, a long-time vegan who uses nitrous oxide at parties, has tingling feet and an unsteady walk that is worse in the dark. Vibration sense is lost, toes are upgoing and ankle reflexes are absent. Hemoglobin is normal.</p><p>What is the most important test?</p>",
    ["B12 and methylmalonic acid", "Ferritin", "Acetylcholine receptor antibodies", "Hemoglobin A1c", "Creatine kinase"],
    "Dorsal column loss plus upper motor neuron signs plus neuropathy is <b>subacute combined degeneration</b>. Nitrous oxide inactivates B12, so the level can look normal while <b>methylmalonic acid</b> is high. A normal hemoglobin doesn't exclude it. Replace B12 by injection promptly, as delay makes the damage permanent. Copper deficiency looks similar. Hemoglobin A1c would look for diabetic neuropathy, which doesn't cause upgoing toes.");

  sba("18", MS, "#diagnosis",
    "<p>Celine, 39, lost vision in both eyes within a week. Two months later she can't walk, and has days of uncontrollable hiccups and vomiting. MRI shows a cord lesion spanning 5 vertebral levels, and the brain is nearly normal.</p><p>Which antibody is most likely to be positive?</p>",
    ["Anti-aquaporin-4", "Anti-NMDA receptor", "Anti-GQ1b", "Anti-acetylcholine receptor", "Anti-Hu"],
    "Severe optic neuritis on both sides, a <b>long</b> cord lesion (3 or more segments) and hiccups or vomiting from the area postrema are <b>neuromyelitis optica spectrum disorder</b>. MS causes short, partial cord lesions. The difference matters, because some MS drugs make NMOSD <b>worse</b>. Treat attacks with IV steroids and early plasma exchange, then long-term immunosuppression.");

  sba("19", MS, "#treatment",
    "<p>Priya, 28, has 4 days of vision loss in one eye to 20/200, with pain on eye movement and a relative afferent pupillary defect. MRI shows an enhancing optic nerve.</p><p>What will high-dose IV methylprednisolone do for her?</p>",
    ["Speed recovery, not change final vision", "Prevent her from ever developing MS", "Greatly improve how well she finally sees", "Help only if given within 4.5 hours", "Make a brain MRI unnecessary at this stage"],
    "Steroids make optic neuritis recover <b>faster</b>, but vision at 6–12 months is about the same without them. Most people recover well either way. The <b>brain MRI</b> matters most, because lesions there predict MS and guide early disease-modifying therapy. The 4.5-hour window belongs to stroke thrombolysis. Oral prednisone at a standard dose isn't used, because it was linked to more relapses.");

  /* ---------------- seizures */
  Q2.match({ id: id("20"), lec: SZ, ref: "#syndromes", set: "clinical",
    q: "<p><b>Epilepsy syndromes.</b> For each child, choose the most likely syndrome.</p>",
    options: ["Childhood absence epilepsy", "Juvenile myoclonic epilepsy", "Benign rolandic epilepsy", "West syndrome", "Lennox-Gastaut syndrome", "Dravet syndrome", "Febrile seizures"],
    items: [
      { q: "Millie, 7, stops mid-sentence many times a day, stares for 10 seconds, then carries on. EEG shows 3 Hz spike-and-wave.", a: 0, why: "Brief, frequent, with <b>no confusion afterwards</b>. Ethosuximide is first-line. Overbreathing brings an attack on in clinic." },
      { q: "Jake, 16, throws his toothbrush with sudden arm jerks in the morning. After a night without sleep, he had a convulsion.", a: 1, why: "<b>Morning jerks</b> with triggers of sleep loss and alcohol. Treatment is usually long-term. Avoid carbamazepine, which can worsen it." },
      { q: "Baby Mia, 6 months, folds forward in clusters on waking, and has stopped smiling. EEG shows chaotic high-voltage waves.", a: 3, why: "<b>Infantile spasms with hypsarrhythmia</b>: treat within days (hormone therapy or vigabatrin), and look for tuberous sclerosis." },
      { q: "Noah, 8, wakes at night with one side of his face twitching, drooling and unable to speak, but aware.", a: 2, why: "Sleep-related <b>face and mouth</b> seizures with centrotemporal spikes. Children outgrow it by the mid-teens." }
    ], why: "Age, time of day and what the seizure looks like identify the syndrome, and the syndrome picks the drug." });

  sba("21", SZ, "#drugs",
    "<p>Renata, 22, has juvenile myoclonic epilepsy and wants to have children in the next few years. She needs to start daily treatment.</p><p>Which drug is the best choice?</p>",
    ["Levetiracetam", "Valproate", "Carbamazepine", "Phenytoin", "Ethosuximide"],
    "Valproate works very well here, but carries the highest risk of <b>birth defects and lower IQ</b>, so avoid it when pregnancy is possible. Carbamazepine and phenytoin can <b>worsen</b> myoclonic and absence seizures. Ethosuximide treats absence only. Levetiracetam is effective and among the safest in pregnancy; watch for irritability and low mood. Add folic acid.");

  sba("22", EC, "#review",
    "<p>Kelsey, 25, has had weekly attacks for a year despite three drugs. Her eyes are shut tight, her head moves side to side, her limbs thrash out of phase and it waxes and wanes for 15 minutes. She recalls some of it.</p><p>What will best confirm the diagnosis?</p>",
    ["Video-EEG during an attack", "A routine EEG between attacks", "A CT of the head", "A prolactin level the next day", "An MRI of the brain"],
    "<b>Closed eyes, side-to-side movements, a long waxing and waning course and some awareness</b> suggest functional (psychogenic non-epileptic) seizures. A normal EEG <b>during</b> a typical attack on video confirms it; between attacks, the EEG can be normal in epilepsy too. The attacks are real and not faked. Explain kindly, stop unneeded drugs, and offer cognitive behavioural therapy. A prolactin level is useful only within about 20 minutes and can mislead.");

  Q2.match({ id: id("23"), lec: CS, ref: "#causes", set: "clinical",
    q: "<p><b>Skin and brain.</b> For each patient, choose the neurocutaneous syndrome.</p>",
    options: ["Neurofibromatosis type 1", "NF2-related schwannomatosis", "Tuberous sclerosis", "Sturge-Weber syndrome", "Von Hippel-Lindau disease", "Ataxia-telangiectasia"],
    items: [
      { q: "Toby, 5, has 8 café-au-lait spots, armpit freckling and iris nodules. One eye is losing vision.", a: 0, why: "Suspect an <b>optic pathway glioma</b>. Also check BP (pheochromocytoma, renal artery stenosis) and the spine." },
      { q: "Mila, 9 months, has infantile spasms and pale, leaf-shaped skin patches. She had heart tumours before birth.", a: 2, why: "Ash-leaf spots, cardiac <b>rhabdomyomas</b> and spasms. Kidney and brain tumours need surveillance." },
      { q: "Rory, 2, has a port-wine stain over his forehead and eyelid, with seizures on the opposite side of his body.", a: 3, why: "Abnormal vessels lie over the brain beneath the V1 stain. Screen early for <b>glaucoma</b>." },
      { q: "Gina, 23, has hearing loss in both ears and tinnitus. MRI shows a tumour on each eighth nerve.", a: 1, why: "<b>Bilateral vestibular schwannomas</b> make the diagnosis. Look for meningiomas and spinal tumours." }
    ], why: "Look at the skin and eyes of every child with seizures." });

  /* ---------------- movement, gait, cognition */
  sba("24", MV, "#vs-parkinsonism",
    "<p>Ralph, 74, has a year of shuffling \"magnetic\" steps, then forgetfulness, and lately he can't reach the toilet in time. He has no rest tremor, and levodopa didn't help. CT shows large ventricles out of proportion to his sulci.</p><p>What would best predict benefit from surgery?</p>",
    ["Better walking after a lumbar tap", "A high CSF opening pressure", "A response to donepezil", "A positive amyloid scan", "Marked hippocampal atrophy"],
    "<b>Gait trouble first, then urinary urgency and cognitive slowing</b>, with big ventricles, is normal pressure hydrocephalus. If walking improves after removing 30–50 mL of CSF, a <b>shunt</b> is likely to help. By definition the pressure isn't high. Gait responds best, and memory least. A positive amyloid scan or hippocampal atrophy points to Alzheimer disease. Donepezil helps Alzheimer disease, where memory loss comes first and walking stays normal until late.");

  sba("25", MV, "#vs-parkinsonism",
    "<p>Audrey, 76, sees children in her living room most evenings. Her alertness varies hour to hour, she acts out her dreams, and she has become stiff and slow. In hospital, one dose of haloperidol left her rigid and drowsy.</p><p>What is the most likely diagnosis?</p>",
    ["Dementia with Lewy bodies", "Alzheimer disease", "Schizophrenia", "Vascular dementia", "Progressive supranuclear palsy"],
    "<b>Visual hallucinations, fluctuating alertness, dream enactment and parkinsonism</b> are the core features. Cognitive problems come before, or within a year of, the movement signs; in Parkinson disease dementia they come much later. <b>Avoid dopamine-blocking antipsychotics</b>, which can be fatal. A cholinesterase inhibitor helps both thinking and hallucinations. In Alzheimer disease memory fails first, and hallucinations come late. Progressive supranuclear palsy brings early falls and trouble looking down.");

  sba("26", MV, "#vs-et",
    "<p>Felix, 21, has a new coarse \"wing-beating\" tremor, slurred speech and personality change. His liver enzymes are raised, and a slit lamp shows golden-brown rings at the edge of each cornea.</p><p>Which test best supports the diagnosis?</p>",
    ["Low serum ceruloplasmin", "High serum ferritin", "CAG repeat testing", "High TSH", "Dopamine transporter scan"],
    "Tremor or parkinsonism <b>under 40</b> with liver disease and Kayser-Fleischer rings is <b>Wilson disease</b>: copper overload from ATP7B variants. Ceruloplasmin is low and 24-hour urine copper is high. Chelation (penicillamine or trientine) and zinc treat it, so don't miss it, and screen his siblings. Ferritin points to hemochromatosis, which doesn't cause this tremor. CAG repeat testing looks for Huntington disease, which causes chorea and spares the liver.");

  sba("27", MV, "#vs-et",
    "<p>Jill, 58, has a tremor of both hands when she pours tea or writes. It improves with a glass of wine, and her mother had it. She has severe asthma. It now affects her work as a jeweller.</p><p>Which drug is most suitable?</p>",
    ["Primidone", "Propranolol", "Levodopa-carbidopa", "Haloperidol", "Benztropine"],
    "An action tremor on both sides with a <b>family history</b> that eases with alcohol is essential tremor. First-line drugs are propranolol and <b>primidone</b>, and asthma rules out propranolol. Levodopa and benztropine treat parkinsonism. Exclude thyrotoxicosis and drug causes such as salbutamol, valproate and lithium. Severe cases may need focused ultrasound or deep brain stimulation. Tremor from thyrotoxicosis is fine and fast, with weight loss and palpitations.");

  sba("28", MV, "#treatment",
    "<p>Lena, 20, was given metoclopramide for a migraine in the ED. Two hours later her neck is twisted to one side, her eyes are forced upward and her jaw is clenched. She is alert and afebrile.</p><p>What is the treatment?</p>",
    ["Benztropine", "Lorazepam and an urgent EEG", "Dantrolene", "Haloperidol", "Tetanus immune globulin"],
    "This is an <b>acute dystonic reaction</b>: dopamine blockade leaves acetylcholine unopposed, most often in young people. An anticholinergic such as <b>benztropine</b>, or diphenhydramine, by injection usually works within 30 minutes. She is alert, so it isn't a seizure. Haloperidol blocks dopamine and would make it worse. Dantrolene is for neuroleptic malignant syndrome, with fever, rigidity and confusion. Record the reaction in her chart.");

  sba("29", MV, "#classes",
    "<p>Dolores, 44, has an unpleasant crawling feeling in her legs each evening that eases when she walks. It keeps her awake. She has heavy periods.</p><p>What should be checked first?</p>",
    ["Ferritin", "EEG", "MRI of the lumbar spine", "Nerve conduction studies", "Ceruloplasmin"],
    "<b>An urge to move, worse at rest and in the evening, and better with movement</b> is restless legs syndrome. Low iron stores are a common, treatable cause: replace iron when ferritin is low (under about 75 µg/L), even with a normal hemoglobin. Kidney disease and pregnancy also cause it. Gabapentin or pregabalin is preferred over dopamine agonists, which can worsen it over time.");

  /* ---------------- vertigo, hearing, infection, stroke */
  Q2.match({ id: id("30"), lec: VT, ref: "#approach", set: "clinical",
    q: "<p><b>\"The room is spinning.\"</b> For each patient, choose the most likely diagnosis.</p>",
    options: ["Benign paroxysmal positional vertigo", "Vestibular neuritis", "Labyrinthitis", "Ménière disease", "Vestibular migraine", "Cerebellar or brainstem stroke", "Superior canal dehiscence"],
    items: [
      { q: "Joan, 67, spins for 20 seconds when she rolls over in bed. Between spells she is fine.", a: 0, why: "Seconds long and <b>positional</b>. Confirm with Dix-Hallpike and treat with a particle repositioning manoeuvre." },
      { q: "Simon, 40, has had constant vertigo and vomiting for 2 days after a cold. Hearing is normal and a quick head turn makes his eyes slip off the target.", a: 1, why: "An <b>abnormal head impulse</b> with one-way nystagmus is peripheral. Labyrinthitis would add hearing loss." },
      { q: "Lucy, 49, has attacks lasting 2 hours, with roaring and fullness in one ear and hearing that comes and goes.", a: 3, why: "<b>Vertigo lasting hours plus ear symptoms</b>. Hearing tests show low-frequency sensorineural loss." },
      { q: "Arthur, 71, with hypertension, has had constant vertigo for 6 hours and can't sit up. The head impulse is normal, and the nystagmus changes direction.", a: 5, why: "In constant vertigo, a <b>normal head impulse</b> is a bad sign. With direction-changing nystagmus and inability to sit, treat as a stroke; an early MRI can miss it." }
    ], why: "Sort by duration (seconds, hours, days) and trigger. The head impulse test only helps while vertigo is constant." });

  sba("31", HL, "#snhl",
    "<p>Yvonne, 46, woke this morning deaf in her left ear with ringing. The ear canal and drum look normal. The Weber test is louder on the right.</p><p>What is the best management?</p>",
    ["Steroids and an urgent audiogram", "Antibiotic ear drops for a week", "A decongestant and review in a month", "Ear syringing", "A hearing aid fitting"],
    "Weber moving <b>away</b> from the deaf ear, with a normal exam, means <b>sudden sensorineural hearing loss</b>, an ear emergency. Steroids work best within 2 weeks, so don't assume fluid or wax. Arrange an audiogram and later an MRI to exclude a <b>vestibular schwannoma</b>. In conductive loss, Weber would be louder in the bad ear. Wax or fluid causes a <b>conductive</b> loss that a tuning fork can tell apart in seconds.");

  sba("32", NI, "#lp",
    "<p>Dev, 33, has had sinusitis for 3 weeks. He now has a worsening headache, fever, a right arm drift and swollen optic discs. MRI shows a ring-enhancing frontal lesion with restricted diffusion.</p><p>What is the best management?</p>",
    ["Neurosurgical aspiration and IV antibiotics", "Lumbar puncture, then antibiotics for the organism", "Oral antibiotics for sinusitis and a repeat MRI", "Dexamethasone and radiotherapy", "IV acyclovir while a viral PCR is pending"],
    "This is a <b>brain abscess</b>. With a mass and raised pressure, a lumbar puncture risks <b>herniation</b> and adds little. Drain it for diagnosis and treatment, and give weeks of IV antibiotics covering streptococci and anaerobes. Pus restricts diffusion, which helps separate it from a tumour. Look for the source: sinuses, ears, teeth, heart or lungs.");

  sba("33", ST, "#ich",
    "<p>Milton, 69, has sudden headache, vomiting and can't walk. CT shows a 4 cm cerebellar hemorrhage pressing on the fourth ventricle. Over an hour he becomes drowsy.</p><p>What is the most appropriate treatment?</p>",
    ["Urgent surgical evacuation", "IV alteplase", "Lumbar drain", "Dexamethasone and observation", "Lower his BP and rescan tomorrow"],
    "The posterior fossa has little room. A <b>large cerebellar bleed</b> with brainstem compression or hydrocephalus can kill within hours, but recovery after evacuation can be good. An external ventricular drain may be added. A <b>lumbar</b> drain could cause herniation. BP control and reversing anticoagulants matter too, but not instead of surgery. Dexamethasone doesn't help swelling around a hemorrhage, and alteplase would be fatal.");
})();
