/* Week 12 · Rheumatology (MSK) and Neurology (2026-11-26). Adapted from the class qbank (src = their id) unless null. */
(function () {
  const RT = "w12-rheum-treatment", RI = "w12-rheum-investigations", BP = "w12-body-pain";

  /* ---------------------------------------------------- 12.1 Rheumatology treatment */
  qb(RT, "#steroid-dose", ["hippo-neuro-Q1", "HippoNotes"],
    "Which of these patients needs HIGH-dose prednisone (about 1 mg/kg) rather than a medium dose?",
    ["A 72-year-old with new headache, jaw claudication and a tender temporal artery", "A 68-year-old with new shoulder and hip girdle stiffness, worst in the morning, and a high ESR", "A 55-year-old with an acute gout flare who can't take NSAIDs", "A 40-year-old with an RA flare waiting for methotrexate to work", "A 50-year-old with widespread pain and unrefreshing sleep"],
    0,
    "High-dose steroid is reserved for <b>organ- or life-threatening</b> disease: GCA (vision), ANCA vasculitis, lupus nephritis, myositis. PMR, gout and RA flares get medium doses; fibromyalgia gets none.");

  qb(RT, "#therapeutic-tap", ["hippo-neuro-Q2", "HippoNotes"],
    "A 64-year-old has a hot, swollen knee. You aspirate cloudy fluid and send it off. He asks for a cortisone shot in the same visit. Best response?",
    ["Not until the culture comes back negative", "Yes, it will settle the swelling faster", "Yes, if the fluid looked clear", "Yes, but only with a smaller dose", "No, steroid injections never help a red, hot joint"],
    0,
    "<b>Never inject steroid into a joint that might be septic.</b> Wait for a negative culture. Once infection is excluded, a hot joint from gout or pseudogout can do very well with an injection.");

  qb(RT, "#diagnostic-tap", null,
    "You aspirate a new acute monoarthritis. Which test on the synovial fluid is NOT worth sending?",
    ["Glucose", "Cell count with differential", "Crystal examination", "Culture", "Gram stain"],
    0,
    "Send <b>C3G</b>: cell count, crystals, culture and Gram stain. Synovial glucose doesn't change management.");

  qb(RT, "#diagnostic-tap", ["module-msk-Q174", "Case-based learning"],
    "While consenting a patient for a knee aspiration (no injection planned), which complication should you NOT list?",
    ["Post-injection flare", "Infection of the joint", "Bleeding into the joint", "Pain at the needle site", "Failure to obtain fluid"],
    0,
    "A <b>post-injection flare</b> is a reaction to injected steroid crystals, so it only belongs in the consent for an injection. Infection and bleeding come from the needle itself.");

  qb(RT, "#acetaminophen-opioids", ["hippo-neuro-Q3", "HippoNotes"],
    "Which statement about acetaminophen is correct?",
    ["It relieves pain but has no anti-inflammatory effect", "It is the preferred anti-inflammatory in kidney disease", "It slows joint damage in early rheumatoid arthritis", "It is safer than NSAIDs in advanced liver disease at any dose", "It works by selectively blocking COX-2 in joints"],
    0,
    "Acetaminophen is an <b>analgesic only</b>, not an anti-inflammatory, and the ceiling is lower in liver disease. It doesn't modify any rheumatic disease.");

  qb(RT, "#nsaid-side-effects", ["module-msk-Q176", "Case-based learning"],
    "A 65-year-old with gastritis has painful hand osteoarthritis despite therapy, topical NSAIDs and acetaminophen. If an oral NSAID is used, which carries the least GI toxicity?",
    ["Celecoxib", "Naproxen", "Ibuprofen", "Indomethacin", "Meloxicam"],
    0,
    "<b>Celecoxib</b> selectively blocks COX-2, so it spares the stomach more than non-selective NSAIDs. It still carries cardiac and kidney risk; add a PPI if the stomach is a worry.");

  qb(RT, "#nsaids", null,
    "A 48-year-old with newly diagnosed seropositive RA feels much better on naproxen and asks whether she still needs the methotrexate you recommended. Best answer?",
    ["Yes: NSAIDs ease symptoms but don't prevent joint damage", "No: if her symptoms are controlled the joints are protected", "No: methotrexate is only for patients who fail two NSAIDs", "Yes, but only once erosions appear on X-ray", "Yes, because NSAIDs and methotrexate can't be taken together"],
    0,
    "NSAIDs treat symptoms but are <b>not disease-modifying</b>. RA needs a DMARD early to stop erosions; waiting for X-ray damage misses the window.");

  qb(RT, "#ra-approach", ["new-msk-Q297", "Case-based learning"],
    "Pauline, 42, has 6 months of seropositive RA with active synovitis of the hands, wrists, MTPs and both knees. She's off work, taking only enteric-coated aspirin. Labs are otherwise normal. Best immediate plan?",
    ["Urgent referral, triple DMARD therapy and a short prednisone bridge", "Continue aspirin and reassess in 6 months, since many early cases burn out", "Start a TNF inhibitor as her first disease-modifying drug", "Long-term high-dose prednisone as the main treatment", "Hydroxychloroquine alone, since it needs no bloodwork"],
    0,
    "RA should be treated <b>early, aggressively and to target</b>: triple therapy beats a single drug, and prednisone bridges the 6–12 weeks DMARDs take. Biologics come after failed DMARDs.");

  qb(RT, "#ra-approach", ["hippo-neuro-Q4", "HippoNotes"],
    "Which statement about DMARDs and biologics in rheumatic disease is FALSE?",
    ["DMARDs are third-line, used only after steroids and NSAIDs fail", "Biologics are expensive but can drive some diseases into remission", "Methotrexate needs regular bloodwork for liver and marrow toxicity", "Hydroxychloroquine needs yearly eye exams", "Most DMARDs take weeks to start working"],
    0,
    "DMARDs should start <b>as early as possible</b>, ideally within 3 months of symptom onset, because they're slow and joint damage is early.");

  qb(RT, "#dmard-table", ["module-msk-Q177", "Case-based learning"],
    "A 45-year-old has taken hydroxychloroquine for lupus for twenty years and has never had an eye exam. Which retinal finding are you worried about?",
    ["Bull's eye maculopathy", "Cotton wool spots", "Papilledema", "Flame-shaped hemorrhages", "Retinal detachment"],
    0,
    "Hydroxychloroquine's key toxicity is <b>retinal</b> (bull's eye maculopathy), so it needs a yearly eye exam. It needs no blood monitoring and is safe in pregnancy.");

  qb(RT, "#dmard-table", ["module-msk-Q178", "Case-based learning"],
    "A man on sulfasalazine for psoriatic arthritis has a new itchy rash. Which of these is NOT a recognized sulfasalazine adverse effect?",
    ["Acute pneumonitis", "Skin rash", "Reversible oligospermia", "Hepatotoxicity", "Headache"],
    0,
    "<b>Pneumonitis</b> belongs to methotrexate (and less often leflunomide). Sulfasalazine's one-liners: sulfa allergy, G6PD, rash, oligospermia, plus the usual GI, liver and marrow effects.");

  qb(RT, "#tnf-safety", ["module-msk-Q179", "Case-based learning"],
    "A 45-year-old with psoriatic arthritis is about to start a TNF inhibitor. Which of these is NOT a reason to avoid it?",
    ["Stable coronary artery disease", "Recurrent serious infections", "Active malignancy", "Multiple sclerosis in his sister", "Class IV heart failure"],
    0,
    "Avoid TNF inhibitors with <b>active or recurrent infection, class III/IV heart failure, active cancer, or MS (or a family history of MS)</b>. Coronary disease alone isn't a contraindication.");

  qb(RT, "#tnf-safety", ["new-msk-Q320", "Case-based learning"],
    "A man with RA developed reactivation tuberculosis within months of starting infliximab. What should have been done before the biologic?",
    ["TB skin test or IGRA plus a chest X-ray, treating latent TB first", "No screening, since he had no history of tuberculosis", "A yearly chest X-ray once he was on the drug", "Choosing etanercept, which needs no screening at all", "A sputum culture for mycobacteria in every patient"],
    0,
    "TNF keeps granulomas walled off, so blocking it can <b>reactivate latent TB</b>, usually early. Screen before every biologic and treat latent infection first.");

  qb(RT, "#steroid-route", ["module-msk-Q173", "Case-based learning"],
    "A 75-year-old with end-stage renal disease, heart failure and poorly controlled diabetes has acute gout of one big toe, confirmed by crystals and a negative culture. Best treatment?",
    ["Intra-articular steroid injection", "Oral prednisone with a slow taper over weeks", "Indomethacin", "High-dose ibuprofen", "Start allopurinol today"],
    0,
    "An <b>injection</b> treats one joint with little systemic absorption. NSAIDs are out with kidney failure, and oral prednisone worsens heart failure and diabetes. Urate-lowering therapy isn't started for the acute flare.");

  /* ---------------------------------------------------- 12.2 Rheumatology investigations */
  qb(RI, "#ana", ["hippo-msk-Q50", "HippoNotes"],
    "In which patient is ordering an ANA appropriate?",
    ["Fever, pericarditis, hair loss, proteinuria and confusion", "Known lupus, to follow response to treatment", "Last year's ANA was negative and nothing has changed", "Knee pain and brief morning stiffness in a 60-year-old", "Widespread pain and fatigue with normal inflammatory markers"],
    0,
    "Order an ANA only when you <b>suspect a connective tissue disease</b>. Don't repeat a positive ANA, don't repeat a negative one without new symptoms, and don't use it to screen pain or fatigue.");

  qb(RI, "#ana-cases", null,
    "A 32-year-old woman with fatigue and vague aches has a weakly positive ANA. Her exam, CBC, creatinine and urinalysis are normal. What does the result mean?",
    ["Little: positive ANAs are common in healthy women", "She has early lupus and should start hydroxychloroquine", "She needs anti-dsDNA, ENA and complement now", "Repeat the ANA in 3 months to confirm", "She has drug-induced lupus"],
    0,
    "About <b>1 in 3 women</b> have a positive ANA, while lupus affects about 1 in 1,000. The ANA is sensitive, not specific: no rheumatic diagnosis is made by a blood test alone.");

  qb(RI, "#anti-dna", null,
    "A rheumatologist wants a blood test that tracks disease activity, and kidney involvement, in a patient with known lupus. Which?",
    ["Anti-dsDNA", "A repeat ANA", "Rheumatoid factor", "Anti-CCP", "c-ANCA"],
    0,
    "<b>Anti-dsDNA</b> is specific for SLE, rises with activity and with lupus nephritis. A repeat ANA adds nothing once it's positive.");

  qb(RI, "#rf-ccp", null,
    "Which statement about rheumatoid factor is correct?",
    ["It can be positive in hepatitis C and healthy older people", "It is an antibody against citrullinated peptides", "A positive result is enough to confirm rheumatoid arthritis", "It is more specific for RA than anti-CCP", "It is never positive in lupus or Sjögren's"],
    0,
    "RF is an antibody (often IgM) against the Fc portion of IgG, seen in RA, connective tissue diseases, <b>hepatitis C</b> and healthy older people. <b>Anti-CCP</b> is the more specific one; both mark severe, erosive RA.");

  qb(RI, "#anca", null,
    "A 30-year-old man has purpura on his ears and both c-ANCA and p-ANCA are positive. What should you ask about?",
    ["Cocaine use", "Recent strep throat", "Family history of lupus", "Long-distance running", "Raw seafood"],
    0,
    "Positivity for <b>both</b> ANCA types points to <b>levamisole-cut cocaine</b>. Order ANCA only when you really suspect vasculitis; p-ANCA has more false positives.");

  qb(RI, "#expected", null,
    "Which rheumatic diagnosis can be made from one laboratory finding, without other clinical criteria?",
    ["Gout, from urate crystals inside cells in joint fluid", "Lupus, from a high-titre ANA", "Rheumatoid arthritis, from a strongly positive anti-CCP", "Vasculitis, from a positive p-ANCA", "Polymyalgia rheumatica, from a high ESR"],
    0,
    "<b>Gout</b> is the one exception: intracellular monosodium urate crystals in synovial fluid make the diagnosis. Everything else needs clinical features.");

  qb(RI, "#expected", ["hippo-msk-Q63", "HippoNotes"],
    "Routine bloodwork in a 45-year-old shows a high uric acid. He has never had joint pain or swelling. Next step?",
    ["Reassure and don't treat", "Start allopurinol", "Start colchicine", "Aspirate his knee", "Order a dual-energy CT of his feet"],
    0,
    "<b>Hyperuricemia isn't gout.</b> Without symptoms there is nothing to treat or investigate; treating a number causes more harm than good.");

  qb(RI, "#ana", null,
    "You suspect lupus in a 22-year-old with a malar rash, arthritis and mouth ulcers. Which first-line test plan matches the lecture?",
    ["ANA first, and anti-dsDNA only if the ANA is positive", "Anti-dsDNA first, then ANA if it is negative", "Complement levels and an ENA panel before anything else", "RF and anti-CCP, since she has arthritis", "No serology: treat and see if she responds"],
    0,
    "The ANA is the <b>sensitive</b> screen: a negative result helps rule SLE out. Anti-dsDNA is specific but only positive in about half, so it follows a positive ANA; ENA and complement are best left to specialists.");

  /* ---------------------------------------------------- 12.5 Body pain: fibromyalgia and PMR */
  qb(BP, "#pmr-features", ["new-msk-Q157", "Case-based learning"],
    "Avery, 70, has 3 months of shoulder pain with profound morning stiffness, fatigue and weight loss. Strength is normal. Hemoglobin is low, platelets are high and the ESR and CRP are raised. Most likely diagnosis?",
    ["Polymyalgia rheumatica", "Polymyositis", "Fibromyalgia", "Elderly-onset rheumatoid arthritis", "Rotator cuff tendinopathy"],
    0,
    "<b>PMR</b>: over 50, shoulder and hip girdle pain and stiffness, raised markers, anemia and thrombocytosis, with <b>normal strength</b>. Weakness would suggest myositis; normal markers would suggest fibromyalgia.");

  qb(BP, "#pmr-features", ["new-msk-Q158", "Case-based learning"],
    "Avery's family doctor suspects PMR because of her raised ESR and CRP. Which statement about her investigations is correct?",
    ["The raised markers argue against fibromyalgia, but cancer must be excluded", "The raised markers alone are enough to start treatment without further tests", "A muscle biopsy is needed to confirm the diagnosis", "A normal CK is needed before diagnosing PMR", "Temporal artery biopsy is required in every PMR patient"],
    0,
    "Fibromyalgia has normal markers, but <b>never treat a raised ESR on its own</b>: other causes of inflammation, such as malignancy, need to be considered first.");

  qb(BP, "#pmr-treatment", ["module-msk-Q222", "Case-based learning"],
    "You start prednisone for suspected PMR in a 64-year-old. After a week he is only slightly better. What next?",
    ["Reconsider the diagnosis and look for another cause", "Double the prednisone dose", "Give it another month or two before judging the response", "Add methotrexate", "Switch to an NSAID"],
    0,
    "PMR responds <b>dramatically</b> to moderate-dose prednisone, often within a day or two. A poor response means it probably isn't PMR.");

  qb(BP, "#pmr-features", ["module-msk-Q223", "Case-based learning"],
    "Which finding does NOT fit polymyalgia rheumatica?",
    ["Low platelets", "Anemia", "Raised CRP", "Morning stiffness longer than an hour", "Weight loss"],
    0,
    "PMR causes a <b>reactive thrombocytosis</b> (high platelets), not thrombocytopenia.");

  qb(BP, "#pmr-treatment", null,
    "A woman on prednisone for PMR develops a new temporal headache and pain in her jaw when chewing. What now?",
    ["Increase to high-dose prednisone for giant cell arteritis", "Keep the dose and add acetaminophen", "Refer to dentistry for her jaw", "Taper the prednisone faster", "Order a fibromyalgia assessment"],
    0,
    "About 15% of PMR patients also have <b>GCA</b>. Headache and jaw claudication need <b>high-dose</b> steroid to protect vision.");

  qb(BP, "#pmr-treatment", ["new-msk-Q249", "Case-based learning"],
    "Mrs. Cadillac is much better a month into prednisone for PMR and will need it for well over a year. What should you add?",
    ["Calcium, vitamin D and a bisphosphonate", "Nothing; stop the prednisone now", "A faster taper to get her off steroids quickly", "Methotrexate in every patient", "An opioid for the residual stiffness"],
    0,
    "Prednisone above 7.5 mg for more than 3 months needs <b>bone protection</b>. The taper is slow, about 16–18 months, and relapses are common.");

  qb(BP, "#fm-clinic", ["new-msk-Q305", "Case-based learning"],
    "Mary, 48, has 11 months of widespread pain, unrefreshing sleep, brain fog, migraine and IBS. Her hands feel swollen but there's no synovitis, and her inflammatory markers are normal. Most likely diagnosis?",
    ["Fibromyalgia", "Polymyalgia rheumatica", "Early rheumatoid arthritis", "Polymyositis", "Seronegative spondyloarthritis"],
    0,
    "<b>Fibromyalgia</b>: widespread pain over 3 months plus somatic symptoms (fatigue, unrefreshing sleep, fog), often with migraine and IBS, and <b>normal markers</b>. Subjective swelling without synovitis is typical.");

  qb(BP, "#fm-criteria", ["module-msk-Q219", "Case-based learning"],
    "Jeannette, 34, meets fibromyalgia criteria but also has dry eyes and mouth, and her ANA and anti-Ro are positive. Which conclusion is best?",
    ["She has fibromyalgia and an autoimmune disease to investigate", "The autoimmune disease rules out fibromyalgia", "Her pain must be purely inflammatory", "She has lupus and nothing else", "Fibromyalgia can only be diagnosed after excluding all other disease"],
    0,
    "Fibromyalgia is <b>not a diagnosis of exclusion</b>: it commonly coexists with RA, lupus, Sjögren's or IBD. Investigate the autoimmune disease and treat both.");

  qb(BP, "#fm-pathophys", ["module-msk-Q220", "Case-based learning"],
    "Five years after injuring both legs in a crash, Maria has spreading whole-body pain and pain from light touch, without numbness. Which describes her pain?",
    ["Altered pain processing in the central nervous system", "Ongoing damage to peripheral nerves", "Tissue inflammation in the injured legs", "A pain that responds well to opioids", "A psychological pain with no physiological basis at all"],
    0,
    "This is <b>central sensitization</b>: the nervous system amplifies pain without ongoing tissue damage. It responds poorly to opioids and better to drugs acting on central pain pathways.");

  qb(BP, "#fm-treatment", ["new-msk-Q307", "Case-based learning"],
    "Mary has just been told she has fibromyalgia. She worries the pain means joint damage, her walks make it worse and she sleeps poorly. Best first management?",
    ["Education, graded exercise with pacing, sleep work and CBT", "A scheduled opioid for three months, then reassess her function", "A prednisone trial for her morning stiffness", "Rest until the pain settles to protect her joints", "Start duloxetine, pregabalin and amitriptyline together"],
    0,
    "Fibromyalgia is treated <b>multimodally, starting without drugs</b>: reassurance that it isn't damage, graded exercise, pacing, sleep and mood. Drugs are added one at a time at low doses.");

  qb(BP, "#fm-treatment", ["module-msk-Q218", "Case-based learning"],
    "Which option should you NOT offer a patient with fibromyalgia?",
    ["Acetaminophen with codeine", "Duloxetine", "Pregabalin at bedtime", "Low-dose amitriptyline at night", "Tai chi"],
    0,
    "<b>Opioids have no role</b> in fibromyalgia. Duloxetine has the best evidence; pregabalin and amitriptyline also help sleep; tai chi and yoga are good exercise options.");
})();

/* Week 12 · Neurology */
(function () {
  const NA = "w12-intro-neuroanatomy", NL = "w12-intro-neurology", NP = "w12-intro-neurophysiology",
        CN = "w12-cranial-nerves", FA = "w12-facial-anatomy", CX = "w12-cortex",
        CC = "w12-cranial-cavity", OR = "w12-orbit", VI = "w12-vision";

  /* ---------------------------------------------------- 12.3 Introduction to neuroanatomy */
  qb(NA, "#divisions", ["workbook-neuro-Q2", "Workbook · Neurology"],
    "Multiple sclerosis attacks the cells that myelinate axons in the brain and spinal cord. Which cells?",
    ["Oligodendrocytes", "Schwann cells", "Astrocytes", "Satellite glial cells", "Ependymal cells"],
    0,
    "<b>Oligodendrocytes</b> myelinate CNS axons, which is why MS is a central disease. Schwann cells myelinate peripheral nerves.");

  qb(NA, "#lobes", ["workbook-neuro-Q3", "Workbook · Neurology"],
    "Which part of the brain moves the right hand?",
    ["Left precentral gyrus", "Right precentral gyrus", "Left postcentral gyrus", "Right postcentral gyrus", "Left insula"],
    0,
    "The <b>precentral</b> gyrus is primary motor cortex (the postcentral is sensory), and each hemisphere controls the <b>opposite</b> side.");

  qb(NA, "#lobes", ["workbook-neuro-Q4", "Workbook · Neurology"],
    "Which region of cortex processes taste?",
    ["Insula", "Cingulate gyrus", "Precentral gyrus", "Occipital pole", "Corpus callosum"],
    0,
    "The <b>insula</b>, hidden inside the lateral sulcus, handles taste and visceral sensation.");

  qb(NA, "#ventricles", null,
    "A tumour blocks the cerebral aqueduct. Which ventricles enlarge?",
    ["Both lateral ventricles and the third ventricle", "The fourth ventricle only", "One lateral ventricle only", "All four ventricles equally", "None; the subarachnoid space enlarges instead"],
    0,
    "CSF flows lateral ventricles → interventricular foramen → third → <b>cerebral aqueduct</b> → fourth. A block backs up everything <b>upstream</b>: hydrocephalus of the lateral and third ventricles.");

  qb(NA, "#cranial-nerves", null,
    "Which cranial nerve is the only one to leave the back of the brainstem?",
    ["Trochlear (IV)", "Abducens (VI)", "Oculomotor (III)", "Hypoglossal (XII)", "Facial (VII)"],
    0,
    "<b>IV</b> leaves the dorsal midbrain. By the rule of 4: III–IV midbrain, V–VIII pons, IX–XII medulla; VI leaves at the pontomedullary junction, XII between pyramid and olive.");

  qb(NA, "#imaging", null,
    "You're looking for multiple sclerosis plaques in the white matter. Which MRI sequence shows them best?",
    ["FLAIR", "T1", "CT without contrast", "Plain skull X-ray", "Diffusion-weighted imaging"],
    0,
    "<b>FLAIR</b> is T2 with the CSF signal nulled, so bright white matter lesions next to the ventricles stand out. T1 is for anatomy.");

  qb(NA, "#vessels", ["reviews-neuro-Q2", "Review practice question"],
    "A 52-year-old has a complete right internal carotid occlusion but no stroke. Which vessels most likely keep blood reaching her right hemisphere?",
    ["The anterior and posterior communicating arteries", "The right middle and anterior cerebral arteries", "The right posterior cerebral artery alone", "The middle meningeal artery", "The right vertebral artery alone"],
    0,
    "The <b>circle of Willis</b> lets flow cross from the left carotid (via the anterior communicating artery) and come forward from the vertebrobasilar system (via the posterior communicating artery).");

  /* ---------------------------------------------------- 12.4 Introduction to neurology */
  qb(NL, "#localize", null,
    "A 50-year-old has weak legs, brisk knee and ankle reflexes, upgoing toes, urinary urgency and normal arms. Where is the lesion?",
    ["Thoracic spinal cord", "Cervical spinal cord", "Lumbar nerve roots", "Right frontal lobe", "Neuromuscular junction"],
    0,
    "Upper motor neuron signs in <b>both legs</b>, sparing the arms, with bladder involvement = <b>thoracic cord</b>. A cervical lesion would also catch the arms.");

  qb(NL, "#localize", null,
    "A 35-year-old has drooping eyelids, double vision and trouble swallowing by evening. Sensation and reflexes are normal. Where is the problem?",
    ["Neuromuscular junction", "Muscle", "Brainstem", "Anterior horn cells", "Peripheral nerves (neuropathy)"],
    0,
    "<b>Eyes and swallowing</b>, fatigable, with normal sensation = <b>neuromuscular junction</b> (myasthenia gravis). Muscle disease gives proximal symmetric weakness instead.");

  qb(NL, "#motor", null,
    "Which finding points to a LOWER motor neuron lesion?",
    ["Fasciculations", "An upgoing plantar response", "Spasticity", "Brisk reflexes", "No muscle wasting"],
    0,
    "Lower motor neuron: <b>wasting, fasciculations</b>, low reflexes, normal tone. The others are upper motor neuron signs.");

  qb(NL, "#motor", null,
    "A man has slurred speech, clumsy hands and a wide-based staggering gait. Strength and reflexes are normal. Where is the lesion?",
    ["Cerebellum", "Basal ganglia", "Motor cortex", "Spinal cord", "Peripheral nerves"],
    0,
    "The <b>cerebellum</b> causes incoordination (think drunk), not weakness. Basal ganglia disease gives slowness and rigidity or extra movements.");

  qb(NL, "#ddx", null,
    "Which time course most strongly suggests a stroke?",
    ["Seconds to minutes", "Days to weeks", "Months to years", "Steady worsening over a decade", "Hours, after a viral illness"],
    0,
    "Onset in <b>seconds to minutes</b> = vascular (or migraine aura, trauma). Days to weeks suggests tumour, infection or inflammation; months to years, degenerative or hereditary.");

  qb(NL, "#homunculus", ["hippo-neuro-Q24", "HippoNotes"],
    "A 69-year-old with hypertension and diabetes has right hemiparesis, right hemisensory loss, a right homonymous hemianopia and aphasia. Which artery is blocked?",
    ["Left middle cerebral artery", "Right middle cerebral artery", "Left posterior cerebral artery", "Right anterior cerebral artery", "Left anterior cerebral artery"],
    0,
    "Right-sided deficits put the lesion on the <b>left</b>, and aphasia puts it in the dominant hemisphere. Face, arm, sensation, the optic radiation and language all fit the <b>middle cerebral artery</b>.");

  qb(NL, "#ddx", ["hippo-neuro-Q10", "HippoNotes"],
    "Besides stroke, which could cause sudden-onset aphasia? Select all that apply.",
    ["Migraine", "Post-ictal (Todd's) deficit after a seizure", "Metabolic derangement such as hypoglycemia", "A psychogenic cause", "Parkinson's disease"],
    [0, 1, 2, 3],
    "Sudden aphasia has <b>stroke mimics</b>: migraine, post-ictal Todd's, metabolic upset and psychogenic causes. Parkinson's is a slow degenerative disease.");

  qb(NL, "#localize", null,
    "A disc herniation compresses nerves at the L4–L5 level. What kind of signs will it cause?",
    ["Lower motor neuron signs, because the cord has already ended", "Upper motor neuron signs, because it compresses the spinal cord", "Mixed signs, because both are compressed", "No motor signs, only pain", "Bladder signs only"],
    0,
    "The cord <b>ends at L1</b>; below that there are only roots (cauda equina), so lesions there give <b>lower motor neuron</b> signs.");

  /* ---------------------------------------------------- 12.6 Introduction to neurophysiology */
  qb(NP, "#coding", null,
    "Every action potential is the same size. How does a sensory neuron signal that a stimulus is stronger?",
    ["It fires more often, and more axons fire", "It fires bigger action potentials", "It switches to a different neurotransmitter", "It slows its conduction velocity", "It stops firing to save energy"],
    0,
    "Action potentials are <b>all-or-none</b>, so intensity is coded by <b>firing frequency</b> and the number of axons recruited.");

  qb(NP, "#myelin", null,
    "Why does demyelination in multiple sclerosis slow or block nerve conduction?",
    ["The impulse can no longer jump from node to node", "Sodium channels stop opening at the axon hillock", "The resting potential becomes positive", "Neurotransmitter release stops", "The axon is cut in two"],
    0,
    "Myelin is an insulator that allows <b>saltatory conduction</b> between nodes of Ranvier. Strip it and the signal slows or fails.");

  qb(NP, "#coding", null,
    "Why does a hard blow to the back of the head make someone \"see stars\"?",
    ["Any visual pathway activity is seen as light", "Blood in the vitreous scatters light", "The pupils dilate suddenly", "The optic nerve is cut", "Pressure on the cornea creates images on the retina"],
    0,
    "This is the <b>labelled line</b> principle: what a signal means depends on which pathway carries it, not on how it was triggered.");

  qb(NP, "#synapse", ["workbook-neuro-Q121", "Workbook · Neurology"],
    "Which is the main inhibitory neurotransmitter in the brain?",
    ["GABA", "Glutamate", "Acetylcholine", "Norepinephrine", "Dopamine"],
    0,
    "<b>GABA</b> is the brain's main inhibitory transmitter; <b>glycine</b> plays that role in the spinal cord. Glutamate is the main excitatory one.");

  qb(NP, "#pharmacology", null,
    "A patient on a benzodiazepine drinks heavily and becomes dangerously sedated. Why do the two interact?",
    ["Both enhance the same GABA-A receptor", "Alcohol blocks benzodiazepine metabolism completely", "Both block glutamate release", "Alcohol activates NMDA receptors", "Both act on glycine receptors only"],
    0,
    "The <b>GABA-A</b> receptor has separate binding sites for benzodiazepines, barbiturates, ethanol and neurosteroids, so their effects add up.");

  qb(NP, "#synapse", null,
    "Compared with ionotropic receptors, metabotropic receptors are best described as:",
    ["Slower, longer-lasting and more widespread", "Faster and more precisely localized in space", "Ion channels that open directly", "Found only at the neuromuscular junction", "Unable to change gene expression"],
    0,
    "<b>Ionotropic</b> receptors are ion channels: fast and local. <b>Metabotropic</b> receptors act through second messengers: slower, broader and longer-lasting.");

  qb(NP, "#synapse", null,
    "Which receptor is most closely linked to synaptic plasticity and learning?",
    ["The NMDA glutamate receptor", "The nicotinic acetylcholine receptor", "The glycine receptor", "The GABA-A receptor", "The beta-adrenergic receptor"],
    0,
    "<b>NMDA</b> receptors (glutamate) underlie plasticity and learning. Nicotinic acetylcholine receptors drive the neuromuscular junction.");

  /* ---------------------------------------------------- 12.7 Cranial nerves */
  qb(CN, "#cn3-4-6", ["reviews-neuro-Q1", "Review practice question"],
    "A 32-year-old man sees his family doctor for double vision. He is alert, his right eyelid droops and his right pupil is larger. Most likely cause?",
    ["Posterior communicating artery aneurysm", "Microvascular third nerve palsy from diabetes", "Uncal herniation", "Horner syndrome", "Childhood strabismus"],
    0,
    "A third nerve palsy that takes the <b>pupil</b> means compression from outside, classically a <b>posterior communicating artery aneurysm</b>. Diabetic palsies usually spare the pupil; herniation happens in a comatose patient.");

  qb(CN, "#cn7", ["workbook-neuro-Q125", "Workbook · Neurology"],
    "A patient has left facial weakness but can wrinkle her forehead on both sides. Where is the lesion?",
    ["Right upper motor neuron (motor cortex or its tract)", "Left upper motor neuron", "Left facial nerve", "Right facial nerve", "Left facial nucleus in the pons"],
    0,
    "The forehead gets input from <b>both</b> motor cortices, so an upper motor neuron lesion spares it. Left face weakness = right-sided lesion.");

  qb(CN, "#cn7", ["reviews-neuro-Q9", "Review practice question"],
    "A 45-year-old has sudden right facial droop after a cold, including the forehead, and can't close the right eye. No rash. Most likely diagnosis?",
    ["Bell's palsy", "Ramsay Hunt syndrome", "Left middle cerebral artery stroke", "Parotid gland tumour", "Right pontine stroke"],
    0,
    "Whole-face weakness including the forehead = <b>lower motor neuron</b> facial nerve palsy; after a viral illness with no vesicles, <b>Bell's palsy</b>. Ramsay Hunt has ear vesicles.");

  qb(CN, "#cn7", ["workbook-neuro-Q77", "Workbook · Neurology"],
    "Which is NOT a function of the facial nerve?",
    ["Taste from the back third of the tongue", "Taste from the front two-thirds of the tongue", "Tear secretion", "Saliva from the submandibular gland", "Movement of the muscles of facial expression"],
    0,
    "Taste from the <b>back third</b> is glossopharyngeal (IX). VII carries front-two-thirds taste, tears and submandibular/sublingual saliva, and moves the face.");

  qb(CN, "#reflexes", null,
    "Touching the right cornea makes neither eye blink, but touching the left cornea makes both blink. Which nerve is damaged?",
    ["Right ophthalmic nerve (V1)", "Right facial nerve", "Left facial nerve", "Left ophthalmic nerve (V1)", "Right oculomotor nerve (III)"],
    0,
    "Corneal reflex: <b>V1 in, VII out</b>, to both eyes. If neither eye blinks from one side but both blink from the other, the input (V1) on the first side is cut.");

  qb(CN, "#cn8-12", null,
    "A patient's tongue deviates to the left when protruded, and the left side is wasted with fasciculations. Lesion?",
    ["Left hypoglossal nerve", "Right hypoglossal nerve", "Right motor cortex", "Left glossopharyngeal nerve", "Left vagus nerve"],
    0,
    "The tongue deviates <b>toward the weak side</b>; wasting and fasciculations make it a <b>lower motor neuron</b> lesion of XII on that side.");

  qb(CN, "#eye-movements", null,
    "Which lesion could NOT cause double vision?",
    ["A right occipital lobe stroke", "A brainstem stroke", "A sixth nerve palsy", "Myasthenia gravis", "Thyroid eye disease with muscle swelling"],
    0,
    "Diplopia comes from the <b>brainstem, a cranial nerve, an eye muscle or the neuromuscular junction</b>, never from a lesion above the brainstem.");

  qb(CN, "#cn8-12", null,
    "Which bedside tests examine the vestibulocochlear nerve? Select all that apply.",
    ["Hearing (finger rub or whisper)", "Looking for nystagmus", "Romberg test", "Gag reflex", "Corneal reflex"],
    [0, 1, 2],
    "VIII carries <b>hearing and balance</b>: test hearing, look for nystagmus and do a Romberg. The gag reflex is IX/X and the corneal reflex V1/VII.");

  /* ---------------------------------------------------- 12.8 Facial anatomy */
  qb(FA, "#nerves", ["module-neuro-Q282", "Case-based learning"],
    "You need to anesthetize the skin to stitch a cut just above the eyebrow. Which nerve's branches do you block?",
    ["Ophthalmic (V1)", "Maxillary (V2)", "Mandibular (V3)", "Facial (VII)", "Great auricular"],
    0,
    "<b>V1</b> supplies the forehead, upper eyelid and most of the nose (supraorbital foramen). VII is motor only to the face.");

  qb(FA, "#nerves", ["hippo-neuro-Q20", "HippoNotes"],
    "Which nerve supplies the skin over the angle of the mandible?",
    ["Great auricular nerve", "Mandibular nerve (V3)", "Maxillary nerve (V2)", "Facial nerve", "Mental nerve"],
    0,
    "The angle of the jaw is the one patch of the face <b>not</b> supplied by the trigeminal: it gets the <b>great auricular nerve (C2–C3)</b>.");

  qb(FA, "#mastication", ["module-neuro-Q285", "Case-based learning"],
    "A 63-year-old has numbness along her jaw and new difficulty chewing. Which nerve is affected?",
    ["Mandibular (V3)", "Maxillary (V2)", "Ophthalmic (V1)", "Facial (VII)", "Hypoglossal (XII)"],
    0,
    "<b>V3</b> carries sensation from the skin over the mandible and motor supply to the <b>muscles of mastication</b>.");

  qb(FA, "#parotid", ["module-neuro-Q286", "Case-based learning"],
    "A 7-year-old with mumps has a swollen right parotid gland and new right-sided facial weakness. Which structure is compressed?",
    ["Facial nerve", "Facial artery", "External jugular vein", "A branch of V3", "Buccinator muscle"],
    0,
    "The <b>facial nerve</b> runs through the parotid, and the gland's tight investing fascia means swelling compresses it.");

  qb(FA, "#expression", ["hippo-neuro-Q21", "HippoNotes"],
    "Which muscle-action pairing is INCORRECT?",
    ["Orbicularis oris closes the eye", "Frontalis raises the eyebrows", "Zygomaticus major pulls the corner of the mouth up", "Platysma helps depress the mandible", "Buccinator keeps the cheek against the teeth"],
    0,
    "<b>Orbicularis oris</b> closes the <b>mouth</b>; orbicularis oculi closes the eye. All are facial nerve muscles.");

  qb(FA, "#expression", ["module-neuro-Q284", "Case-based learning"],
    "Botox is injected at the outer corners of the eyes to smooth \"crow's feet\". Which muscle is it weakening?",
    ["Orbicularis oculi", "Frontalis", "Orbicularis oris", "Zygomaticus major", "Temporalis"],
    0,
    "Crow's feet are creases from <b>orbicularis oculi</b>, the sphincter around the eye.");

  qb(FA, "#parotid", null,
    "Where does the parotid duct open into the mouth?",
    ["Beside the upper second molar, through the buccinator", "Under the tongue, beside the frenulum", "Beside the lower first molar, after piercing the masseter", "Into the floor of the mouth", "Behind the last molar"],
    0,
    "The duct crosses the <b>masseter</b>, pierces the <b>buccinator</b> and opens next to the <b>upper second molar</b>.");

  /* ---------------------------------------------------- 12.9 Cortex */
  qb(CX, "#somatosensory", ["hippo-neuro-Q11", "HippoNotes"],
    "Which body parts take up the most cortex on the sensory homunculus?",
    ["Face and hands", "Trunk and back", "Legs and feet", "Arms and shoulders", "Abdomen and pelvis"],
    0,
    "Cortex is given by <b>receptor density</b>, not size: the hands, lips and tongue are huge on the homunculus.");

  qb(CX, "#language", ["hippo-neuro-Q13", "HippoNotes"],
    "A week after a stroke, Lou speaks slowly and effortfully, can't repeat or name well, but follows commands and is frustrated by his speech. Where was the stroke?",
    ["Left frontal lobe", "Left temporal lobe", "Right frontal lobe", "Right parietal lobe", "Left occipital lobe"],
    0,
    "Non-fluent speech with <b>intact comprehension</b> and awareness = <b>Broca's</b> aphasia, the dominant (usually left) frontal lobe.");

  qb(CX, "#white-matter", null,
    "A patient understands speech and speaks fluently but can't repeat a phrase. Which structure is damaged?",
    ["Arcuate fasciculus", "Corpus callosum", "Internal capsule", "Fornix", "Cingulate gyrus"],
    0,
    "The <b>arcuate fasciculus</b> joins Wernicke's and Broca's areas; damage gives <b>conduction aphasia</b>, with repetition failing.");

  qb(CX, "#white-matter", null,
    "The corpus callosum is an example of which type of white matter fibre?",
    ["Commissural", "Association", "Projection", "Arcuate", "Limbic"],
    0,
    "<b>Commissural</b> fibres join the two hemispheres. Association fibres stay within one hemisphere; projection fibres link cortex with brainstem and cord.");

  qb(CX, "#papez", null,
    "After bilateral hippocampal damage, a patient remembers his childhood but can't form any new memories. What is this called?",
    ["Anterograde amnesia", "Retrograde amnesia", "Prosopagnosia", "Wernicke's aphasia", "Hemineglect"],
    0,
    "The hippocampus lays down <b>new</b> memories, so losing both gives <b>anterograde amnesia</b>.");

  qb(CX, "#disorders", null,
    "A malnourished man with long-standing alcohol use is confused and ataxic with abnormal eye movements, and later invents stories to fill memory gaps. Which structures are destroyed?",
    ["Mammillary bodies", "Hippocampi only", "Basal ganglia", "Occipital lobes", "Cerebellar vermis only"],
    0,
    "<b>Wernicke–Korsakoff</b> (thiamine deficiency) destroys the <b>mammillary bodies</b> in the Papez circuit: ataxia, eye movement problems and confusion, then amnesia with confabulation.");

  /* ---------------------------------------------------- 12.10 Cranial cavity */
  qb(CC, "#bleeds", null,
    "A teenager is knocked out by a baseball to the side of the head, wakes and talks normally, then becomes drowsy an hour later. CT shows a lens-shaped bleed. Which vessel?",
    ["Middle meningeal artery", "Bridging veins", "A berry aneurysm", "The superior sagittal sinus", "The middle cerebral artery"],
    0,
    "A pterion fracture tears the <b>middle meningeal artery</b>: an <b>epidural</b> hematoma with a lucid interval, lens-shaped on CT.");

  qb(CC, "#bleeds", null,
    "An 82-year-old who falls often has had weeks of slowly worsening confusion. CT shows a crescent-shaped collection over one hemisphere. What tore?",
    ["Bridging veins", "Middle meningeal artery", "A berry aneurysm", "The internal carotid artery", "The choroid plexus"],
    0,
    "A <b>subdural</b> hematoma comes from torn <b>bridging veins</b>, often in older people; venous bleeding is slow, so symptoms can take weeks. It is crescent-shaped.");

  qb(CC, "#bleeds", null,
    "A 45-year-old has the worst headache of her life, instantly, with a stiff neck. Which bleed is most likely?",
    ["Subarachnoid hemorrhage from a berry aneurysm", "Epidural hematoma", "Chronic subdural hematoma", "Hypertensive bleed in the basal ganglia", "Cavernous sinus thrombosis"],
    0,
    "A <b>thunderclap</b> headache with meningism = <b>subarachnoid hemorrhage</b>, classically a ruptured berry aneurysm, with blood in the CSF.");

  qb(CC, "#sinuses", ["workbook-neuro-Q19", "Workbook · Neurology"],
    "A clot in the left cavernous sinus causes numbness of the left upper eyelid, eyebrow and forehead. Which nerve is compressed?",
    ["Ophthalmic nerve (V1)", "Maxillary nerve (V2)", "Abducens nerve (VI)", "Optic nerve (II)", "Mandibular nerve (V3)"],
    0,
    "Forehead and upper eyelid = <b>V1</b>, which runs in the lateral wall of the cavernous sinus with III, IV and V2.");

  qb(CC, "#sinuses", ["hippo-neuro-Q43", "HippoNotes"],
    "Which structures run through or in the wall of the cavernous sinus? Select all that apply.",
    ["Oculomotor nerve (III)", "Abducens nerve (VI)", "Maxillary nerve (V2)", "Internal carotid artery", "Mandibular nerve (V3)", "Vestibulocochlear nerve (VIII)"],
    [0, 1, 2, 3],
    "The <b>internal carotid</b> and <b>VI</b> run through the sinus; <b>III, IV, V1 and V2</b> run in its lateral wall. V3 leaves through foramen ovale and VIII through the internal acoustic meatus.");

  qb(CC, "#fossae", ["workbook-neuro-Q20", "Workbook · Neurology"],
    "A driver hits his face on the steering wheel and fractures his cribriform plate. Which deficit follows?",
    ["Loss of smell", "Loss of vision", "Loss of taste", "Loss of hearing", "Vertigo"],
    0,
    "Olfactory nerve fibres pass through the <b>cribriform plate</b> of the ethmoid.");

  qb(CC, "#fossae", null,
    "Which cranial nerves leave the skull through the jugular foramen?",
    ["IX, X and XI", "VII and VIII", "XII alone", "V2 and V3", "III, IV and VI"],
    0,
    "<b>Jugular foramen</b>: IX, X, XI and the internal jugular vein. VII and VIII use the internal acoustic meatus; XII the hypoglossal canal.");

  qb(CC, "#sinuses", null,
    "Why can a squeezed pimple beside the nose lead to cavernous sinus thrombosis?",
    ["Facial veins join the cavernous sinus without valves", "The facial artery feeds the cavernous sinus directly", "Lymph from the face drains into the sinus", "The skin of the nose is supplied by the abducens nerve", "The maxillary sinus opens into the cavernous sinus"],
    0,
    "Facial and ophthalmic veins link to the <b>cavernous sinus</b> without valves, so infection can travel backwards into it.");

  qb(CC, "#meninges", ["reviews-neuro-Q11", "Review practice question"],
    "After bacterial meningitis, a child develops hydrocephalus. Which space has been scarred?",
    ["Subarachnoid space", "Subdural space", "Epidural space", "Fourth ventricle", "Central canal of the cord"],
    0,
    "CSF circulates in the <b>subarachnoid</b> space and drains through arachnoid granulations; scarring there after meningitis blocks absorption.");

  /* ---------------------------------------------------- 12.11 Orbit */
  qb(OR, "#bony-orbit", null,
    "A squash ball hits a player in the eye. X-ray shows a soft-tissue \"teardrop\" hanging into the maxillary sinus. What happened?",
    ["Blowout fracture of the orbital floor", "Fracture of the lateral orbital wall", "Fracture of the orbital roof", "Optic canal fracture", "Fracture of the zygomatic arch"],
    0,
    "The thin <b>floor</b> (maxilla) gives way and orbital fat herniates into the maxillary sinus. The lateral wall is the strongest.");

  qb(OR, "#nerves", ["workbook-neuro-Q21", "Workbook · Neurology"],
    "Narrowing of which opening could reduce vision in the left eye by compressing its optic nerve?",
    ["Left optic canal", "Left superior orbital fissure", "Left foramen rotundum", "Left foramen ovale", "Right supraorbital foramen"],
    0,
    "The optic nerve (and ophthalmic artery) leave the orbit through the <b>optic canal</b>.");

  qb(OR, "#vessels", ["hippo-neuro-Q42", "HippoNotes"],
    "A 70-year-old suddenly loses all vision in one eye, painlessly. Which artery, running in the optic nerve, is most likely blocked?",
    ["Central retinal artery", "Middle meningeal artery", "Supratrochlear artery", "Posterior cerebral artery", "Facial artery"],
    0,
    "The <b>central retinal artery</b> (from the ophthalmic artery) runs inside the optic nerve; blocking it blinds the eye instantly.");

  qb(OR, "#muscles", null,
    "A patient's right eye drifts up and in, and he has most trouble going down stairs. Which nerve is affected?",
    ["Right trochlear (IV)", "Right oculomotor (III)", "Right abducens (VI)", "Left trochlear (IV)", "Right facial (VII)"],
    0,
    "The <b>superior oblique (IV)</b> moves the eye <b>down and out</b>; without it the eye rides up and looking down, as on stairs, is hardest.");

  qb(OR, "#muscles", null,
    "Why do the superior and inferior rectus muscles also pull the eye medially?",
    ["The orbit points outward, so they pull at an angle", "They attach to the medial wall of the eyeball", "They are supplied by the abducens nerve", "They work only when the eye is already looking inward", "They insert behind the equator of the eye"],
    0,
    "The orbit points about <b>23° outward</b>, so the recti pull partly inward. The obliques do the opposite: superior oblique down and out, inferior oblique up and out.");

  /* ---------------------------------------------------- 12.12 Vision */
  qb(VI, "#eye", ["workbook-neuro-Q103", "Workbook · Neurology"],
    "A 15-year-old can only read a book held at arm's length. Which description fits?",
    ["Short eyeball, hyperopia, convex lenses", "Long eyeball, myopia, concave lenses", "Long eyeball, hyperopia, convex lenses", "Short eyeball, myopia, concave lenses", "Normal eyeball, presbyopia, bifocal lenses"],
    0,
    "He sees far but not near: <b>hyperopia</b>. The eye is too short (or the lens too flat), so light focuses behind the retina; a <b>convex</b> lens brings it forward.");

  qb(VI, "#eye", ["hippo-neuro-Q46", "HippoNotes"],
    "Which structures produce accommodation for near vision?",
    ["The ciliary muscle and lens", "The iris and pupil", "The cornea and pupil", "The retina and fovea", "The vitreous and optic disc"],
    0,
    "The <b>ciliary muscle</b> contracts, the suspensory ligaments slacken and the <b>lens</b> rounds up for near focus.");

  qb(VI, "#retina", ["workbook-neuro-Q10", "Workbook · Neurology"],
    "Which statement about rods is true?",
    ["They are more light-sensitive than cones", "They give colour vision", "They are packed most densely in the fovea", "They give the sharpest acuity", "They are tested with a Snellen chart"],
    0,
    "Rods are <b>light-sensitive</b> (night vision) but colour-blind and blurry. The fovea has only cones for colour and sharp vision.");

  qb(VI, "#retina", null,
    "Which retinal cells fire action potentials?",
    ["Ganglion cells", "Rods", "Cones", "Bipolar cells", "Horizontal cells"],
    0,
    "Photoreceptors and bipolar cells use graded potentials; only <b>ganglion cells</b> fire action potentials, and their axons form the optic nerve.");

  qb(VI, "#pathways", ["hippo-neuro-Q39", "HippoNotes"],
    "A patient has lost the outer half of the visual field in both eyes. Most likely cause?",
    ["Pituitary tumour pressing on the chiasm", "Left middle cerebral artery stroke", "Right optic nerve injury", "Left occipital lobe stroke", "Glaucoma"],
    0,
    "<b>Bitemporal hemianopia</b> = the chiasm, where the crossing nasal fibres carry each eye's temporal field. Pituitary tumours press on it from below.");

  qb(VI, "#pathways", ["workbook-neuro-Q11", "Workbook · Neurology"],
    "A patient can't see the lower right part of the visual field with either eye. What is this called?",
    ["Right inferior homonymous quadrantanopia", "Right homonymous hemianopia", "Left superior homonymous quadrantanopia", "Bitemporal hemianopia", "Right monocular blindness"],
    0,
    "Same side in both eyes = <b>homonymous</b>; a quarter of the field = <b>quadrantanopia</b>; name it by side and position.");

  qb(VI, "#streams", null,
    "After a stroke in the inferior temporal lobe, a man can see his wife's face clearly but can't recognize her until she speaks. Which visual stream is damaged?",
    ["Ventral \"what\" stream", "Dorsal \"where\" stream", "The pupillary reflex pathway", "The superior colliculus pathway", "The optic radiation to V1"],
    0,
    "The <b>ventral stream</b> to the inferior temporal lobe recognizes objects and faces; damage gives visual agnosia and <b>prosopagnosia</b>. Dorsal damage affects motion and reaching.");

  qb(VI, "#pathways", null,
    "About 10% of optic tract fibres skip the lateral geniculate nucleus. Where do they go, and why?",
    ["To the midbrain, for orienting and the pupil reflex", "To the hypothalamus, for hunger", "To the cerebellum, for balance", "Straight to V1, for colour vision", "To the frontal eye fields, for reading"],
    0,
    "Most fibres go to the <b>lateral geniculate</b> and on to V1. About 10% go to the <b>midbrain</b>: the superior colliculus for orienting and the pretectal/Edinger–Westphal path for the pupil reflex.");
})();
