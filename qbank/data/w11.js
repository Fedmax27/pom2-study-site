/* Week 11 · Musculoskeletal: rheumatology (2026-11-12). Adapted from the class qbank (src = their id) unless null. */
(function () {
  const IN = "w11-msk-infections", AM = "w11-acute-monoarthritis", PY = "w11-polyarthritis", JI = "w11-jia",
        SN = "w11-seronegative", OA = "w11-osteoarthritis", VA = "w11-vasculitis", CT = "w11-ctd", RA = "w11-rheum-approach";

  /* ---------------------------------------------------- 11.1 MSK infections */
  qb(IN, "#cellulitis-vs-abscess", ["hippo-msk-Q61", "HippoNotes"],
    "Which feature does NOT fit cellulitis of the hand?",
    ["Infection centred on the palm", "A superficial skin infection", "Irregular margins", "Treated with antibiotics, rest and elevation", "Spreading over the dorsum from wrist to knuckles"],
    0,
    "Hand <b>cellulitis</b> is superficial and <b>dorsal</b> with irregular margins, and gets antibiotics. Palmar swelling makes you think of a deep space infection that needs drainage.");

  qb(IN, "#hand-deep", null,
    "A gardener's index finger is swollen along its whole length, held slightly bent, tender along the flexor sheath, and agonising when you straighten it. Management?",
    ["Incision and drainage plus IV antibiotics", "Oral antibiotics alone and review in a week", "Warm soaks alone", "Splint in extension and NSAIDs", "Steroid injection into the sheath"],
    0,
    "<b>Kanavel's four signs</b> = flexor tenosynovitis, a deep hand infection. Deep infections (septic joint, felon, paronychia, tenosynovitis) need <b>drainage</b> as well as antibiotics.");

  qb(IN, "#hand-deep", null,
    "A man has a small wound over his fourth knuckle from punching someone in the mouth two days ago; the joint is now red and swollen. Which organism do you specifically cover?",
    ["Eikenella corrodens", "Pasteurella multocida", "Pseudomonas aeruginosa", "Neisseria gonorrhoeae", "Clostridium perfringens"],
    0,
    "A <b>fight bite</b> over the MCP brings mouth flora, classically <b>Eikenella</b>. A cat bite = <b>Pasteurella</b>.");

  qb(IN, "#septic-treatment", ["reviews-msk-Q32", "Written from review slides"],
    "A 70-year-old has a hot, red, swollen knee and fever. The aspirate is cloudy with gram-positive cocci in clusters. No MRSA risk factors. With blood cultures, what is the management?",
    ["IV cefazolin plus irrigation and debridement", "Oral cephalexin and repeat aspiration in a week", "Intra-articular steroid", "Colchicine and indomethacin", "IV antibiotics alone without drainage"],
    0,
    "Septic arthritis is an emergency: <b>cefazolin 2 g IV q8h</b> (S. aureus and strep) and an orthopaedic <b>washout</b>. Vancomycin if MRSA risk.");

  qb(IN, "#septic-treatment", ["module-msk-Q125", "Case-based learning"],
    "A 65-year-old with diabetes has a hot, red, swollen knee, chills and can't bear weight. Which empiric IV antibiotic?",
    ["Cefazolin", "Vancomycin", "Imipenem", "Levofloxacin", "Penicillin"],
    0,
    "<b>Cefazolin</b> covers the usual organisms (S. aureus, streptococci) and is narrowed or broadened once cultures return. Vancomycin is for MRSA risk.");

  qb(IN, "#septic-other", ["reviews-msk-Q36", "Written from review slides"],
    "A 34-year-old daycare worker has symmetric swelling of the small joints of both hands a week after a febrile illness, with a new anemia. Most likely cause?",
    ["Parvovirus B19", "Neisseria gonorrhoeae", "Borrelia burgdorferi", "Mycobacterium tuberculosis", "Staphylococcus aureus"],
    0,
    "<b>Viral</b> arthritis is polyarticular and usually self-limited. Parvovirus (children's exposure, anemia), hepatitis B/C and HIV are the ones to think of; bacterial arthritis is usually a monoarthritis.");

  qb(IN, "#septic-other", ["new-msk-Q30", "Case-based learning"],
    "A 28-year-old has an acutely hot, swollen knee (aspirate 21,500 cells, 90% neutrophils), plus a pustule on his palm and a necrotic pustule on a toe. Most likely?",
    ["Disseminated gonococcal infection", "Lyme arthritis after a tick bite", "Reactive arthritis after enteritis", "Acute gouty arthritis of the knee", "Psoriatic arthritis with pustules"],
    0,
    "<b>Disseminated gonococcal infection</b>: tenosynovitis, a pustular rash and migratory polyarthralgia or a large-joint arthritis in a sexually active young adult.");

  qb(IN, "#vertebral-om", ["new-msk-Q31", "Case-based learning"],
    "A 55-year-old has 5 days of severe low back pain with a normal neuro exam. His CRP is high. Next steps?",
    ["Blood cultures and an MRI of the spine", "Lumbar x-ray and reassurance", "CT and oral analgesia", "A tagged white cell scan alone, with no blood tests", "Physiotherapy referral"],
    0,
    "Suspected <b>vertebral osteomyelitis</b>: blood cultures and <b>MRI</b> (the most sensitive test), sometimes biopsy. Treatment is about 6 weeks of IV antibiotics; watch for epidural abscess.");

  qb(IN, "#vertebral-om", ["module-msk-Q126", "Case-based learning"],
    "A 45-year-old who injects drugs has new 10/10 lumbar pain and had fever and chills yesterday. No neuro deficit. Which tests help diagnose infection? <i>(Select all that apply.)</i>",
    ["CBC", "CRP", "Blood cultures", "CK", "Urine culture"],
    [0, 1, 2],
    "CBC, CRP and <b>blood cultures</b> (hematogenous seeding) find the infection and the organism, and CRP tracks response. Then MRI.");

  qb(IN, "#om-acute-chronic", null,
    "A man has had a draining sinus over his tibia for months after an open fracture. Imaging shows a fragment of dead bone. Why won't antibiotics alone cure him?",
    ["Dead bone with biofilm has no blood supply", "The organism is always multidrug resistant", "Oral antibiotics don't reach the leg", "Chronic osteomyelitis is viral", "Antibiotics are contraindicated after fractures"],
    0,
    "Chronic osteomyelitis leaves a <b>sequestrum</b> coated in <b>biofilm</b> that antibiotics can't reach: it needs surgical debridement.");

  qb(IN, "#dfi-treatment", ["reviews-msk-Q30", "Written from review slides"],
    "A 68-year-old with diabetes has a chronic foot ulcer that is now red and purulent, without systemic features. Which antibiotic fits a likely polymicrobial infection?",
    ["Amoxicillin–clavulanate", "Cefazolin", "Doxycycline", "Piperacillin–tazobactam", "No antibiotic, swab only"],
    0,
    "Mild, acute infections are S. aureus and strep (cefazolin-class). <b>Chronic</b> ulcers are polymicrobial including gram-negatives: <b>amoxicillin–clavulanate</b>. Pip-tazo is for severe infection.");

  qb(IN, "#dfi-treatment", ["new-msk-Q33", "Case-based learning"],
    "A man with diabetes has a large necrotic wound on the top of his foot, spreading redness, fever and tachycardia. Initial management?",
    ["Rule out necrotising fasciitis; IV piperacillin–tazobactam", "Superficial swab and oral cephalexin", "Oral amoxicillin–clavulanate at home, without surgical review", "Wait for an MRI before antibiotics", "Topical antibiotics and dressings"],
    0,
    "<b>Severe</b> diabetic foot infection: rule out necrotising fasciitis, blood cultures, call surgery, and start <b>piperacillin–tazobactam</b> (± vancomycin if MRSA risk).");

  qb(IN, "#dfi-assessment", ["new-msk-Q32", "Case-based learning"],
    "What matters most for healing a chronic plantar forefoot ulcer in a patient with diabetes?",
    ["Offloading and debridement", "A superficial swab to pick an antibiotic", "A long course of oral antibiotics", "MRI every two weeks", "Keeping the wound dry and uncovered"],
    0,
    "<b>Antibiotics alone will not save you.</b> Offloading, debridement, blood supply and patient engagement heal ulcers. A wound isn't automatically infected.");

  qb(IN, "#dfi-investigations", null,
    "In a patient with diabetes and an infected toe ulcer, a sterile probe touches bone. What does that suggest?",
    ["Likely osteomyelitis", "Superficial cellulitis only", "Anaerobic infection", "Gout", "A healing ulcer"],
    0,
    "<b>Probe to bone</b> = likely osteomyelitis (MRI if needed). A foul smell suggests anaerobes.");

  qb(IN, "#dfi-why", ["module-msk-Q127", "Case-based learning"],
    "Moishe, 62, with poorly controlled diabetes, now stands 8 hours a shift. Which steps help prevent foot ulcers? <i>(Select all that apply.)</i>",
    ["Inspecting his feet daily", "Seeing a podiatrist or foot care professional", "Appropriate orthotics", "Tying his shoes very tightly", "Walking barefoot at home"],
    [0, 1, 2],
    "Neuropathy hides injury, so <b>daily inspection</b>, regular professional foot care and protective footwear or orthotics prevent ulcers.");

  /* ---------------------------------------------------- 11.2 Acute monoarthritis */
  qb(AM, "#approach", ["new-msk-Q24", "Case-based learning"],
    "Mr. Williams, 62, with diabetes and a knee replacement, has a hot, red, exquisitely tender ankle after a pedicure, and a temperature of 38.6 °C. First step?",
    ["Aspirate it: cell count, Gram stain, culture, crystals", "Check a serum urate first and wait for the result to come back", "Start allopurinol for presumed gout", "Inject a corticosteroid into the ankle joint", "Start colchicine and review in 2 days"],
    0,
    "<b>If the joint is red, aspirate it</b> for the 3 C's. The differential is 'infection, infection, infection, gout, pseudogout'.");

  qb(AM, "#septic", ["new-msk-Q26", "Case-based learning"],
    "His aspirate shows gram-positive cocci in clusters. Management?",
    ["Admit, urgent incision and drainage, IV antibiotics", "Oral antibiotics at home until the culture result returns", "Steroid injection and discharge", "Colchicine and clinic review", "Splint and NSAIDs"],
    0,
    "An infected joint is <b>an abscess in a closed space</b>: drain it (often repeatedly) and give IV antibiotics.");

  qb(AM, "#gout-diagnosis", ["new-msk-Q27", "Case-based learning"],
    "Mike, 48, a brewery worker on hydrochlorothiazide, has a red, swollen first MTP two days after surgery, like an attack in Mexico 2 years ago. The aspirate shows needle-shaped, negatively birefringent crystals. Diagnosis?",
    ["Acute gout", "Pseudogout", "Septic arthritis", "Cellulitis", "Reactive arthritis"],
    0,
    "<b>Needles, negative, first MTP</b>, with triggers (surgery, diuretic, alcohol). Gram stain and culture still matter, since infection can coexist.");

  qb(AM, "#gout-treatment", ["new-msk-Q28", "Case-based learning"],
    "Which drug should NOT be started during Mike's acute gout attack?",
    ["Allopurinol", "Indomethacin", "Colchicine", "Prednisone", "Intra-articular steroid"],
    0,
    "<b>Don't start allopurinol in an attack</b>: mop up with NSAID, colchicine or steroid first. Urate lowering comes later, covered by an NSAID or colchicine.");

  qb(AM, "#gout-workup", ["reviews-msk-Q33", "Written from review slides"],
    "A 52-year-old with crystal-proven gout of the first MTP has a normal serum urate today. What do you do about the urate?",
    ["Repeat it after the attack settles", "Nothing; a normal level excludes gout", "Start allopurinol today", "Repeat it daily until it rises", "Order a 24-hour urine urate"],
    0,
    "Urate can be <b>normal during an attack</b>. The diagnosis rests on crystals; recheck urate once it settles.");

  qb(AM, "#pseudogout", ["reviews-msk-Q34", "Written from review slides"],
    "A 78-year-old with knee osteoarthritis develops a hot, swollen knee over a day with low-grade fever. The aspirate shows rhomboid crystals, positively birefringent, and a negative Gram stain. Diagnosis?",
    ["Pseudogout", "Gout", "Septic arthritis", "Osteoarthritis flare", "Rheumatoid arthritis"],
    0,
    "<b>Rhomboids, positive, knee, older</b>, often with chondrocalcinosis. Less intense than gout but lasts longer, and can cause fever.");

  qb(AM, "#pseudogout", ["hippo-msk-Q65", "HippoNotes"],
    "Which is NOT part of managing calcium pyrophosphate disease?",
    ["Allopurinol", "Intra-articular steroid", "An NSAID", "Oral prednisone", "Colchicine"],
    0,
    "An acute pseudogout attack is treated like gout (NSAIDs, colchicine, steroids), but <b>urate lowering</b> has no role: the crystal isn't urate.");

  qb(AM, "#gout-treatment", null,
    "Two months after his attack, Mike has had three flares this year and a tophus on his ear. Which plan is right?",
    ["Start allopurinol, with colchicine cover", "Nothing more until the next attack happens", "Allopurinol only during the acute attacks", "Long-term low-dose prednisone instead", "Stop his diuretic and do nothing else"],
    0,
    "Recurrent attacks or <b>tophi</b> → start <b>allopurinol</b> between attacks ('turning off the tap'), with NSAID or colchicine cover because starting it can trigger a flare.");

  qb(AM, "#gout-diagnosis", null,
    "Which is a recognised gout trigger?",
    ["Starting or stopping allopurinol", "Regular exercise", "Low-purine diet", "A short course of acetaminophen", "Cold weather alone"],
    0,
    "<b>SMARTS</b>: surgery, mechanical injury, alcohol, recent illness, travel, starting or stopping allopurinol. Diuretics raise urate too.");

  /* ---------------------------------------------------- 11.3 Polyarthritis */
  qb(PY, "#distribution", ["hippo-msk-Q70", "HippoNotes"],
    "Which arthritis favours the small joints of the hands and feet and spares the distal interphalangeal joints?",
    ["Rheumatoid arthritis", "Osteoarthritis", "Psoriatic arthritis", "Infectious arthritis", "Reactive arthritis"],
    0,
    "<b>RA</b>: symmetric small and large joints, MCPs, <b>DIPs spared</b>. OA and psoriatic arthritis both hit the DIPs.");

  qb(PY, "#distribution", ["hippo-msk-Q69", "HippoNotes"],
    "Sacroiliac joint involvement should make you think of which group?",
    ["Seronegative spondyloarthritis", "Rheumatoid arthritis", "Connective tissue disease arthritis", "Osteoarthritis", "Crystal arthritis"],
    0,
    "<b>SI joints → spondyloarthritis</b> (ankylosing spondylitis, psoriatic, IBD-associated, reactive): axial plus asymmetric large peripheral joints.");

  qb(PY, "#extra-articular", ["reviews-msk-Q37", "Written from review slides"],
    "A 40-year-old has swelling of several DIP joints, one 'sausage' toe and pitted fingernails. Diagnosis?",
    ["Psoriatic arthritis", "Rheumatoid arthritis", "Lupus", "Polyarticular gout", "Osteoarthritis"],
    0,
    "DIPs + <b>dactylitis</b> + <b>nail pitting</b> = psoriatic arthritis, a clinical diagnosis. RA spares the DIPs.");

  qb(PY, "#temporal", ["module-msk-Q135", "Case-based learning"],
    "A patient's right wrist swells; 3 weeks later the right MCPs join in, and 6 weeks after that the left wrist and left knee. How is the course described?",
    ["Chronic, additive", "Acute, episodic", "Acute, migratory", "Chronic, migratory", "Acute, additive"],
    0,
    "Over 6 weeks = <b>chronic</b>; new joints joining while old ones stay = <b>additive</b>, the RA and CTD pattern. Episodic = crystals; migratory = rheumatic fever, gonococcal.");

  qb(PY, "#classification", ["workbook-msk-Q49", "Workbook · MSK"],
    "A 16-year-old pianist has 3 months of warm, tender swelling in more than six hand joints. Which three diagnoses top the differential?",
    ["Rheumatoid arthritis, lupus, juvenile arthritis", "Gout, septic arthritis, osteoarthritis", "Ankylosing spondylitis, gout, lupus", "Septic arthritis, juvenile arthritis, chondrosarcoma", "Osteoarthritis, reactive arthritis, gout"],
    0,
    "<b>Chronic inflammatory polyarthritis</b> of small hand joints in a young woman: RA, a CTD such as lupus, and (under 16) JIA.");

  qb(PY, "#serology", null,
    "A 50-year-old with fatigue and aching joints but no swelling has a positive ANA at 1:80. What does this mean?",
    ["Little: many healthy people are ANA positive", "She has lupus until proven otherwise", "She has early rheumatoid arthritis", "Start hydroxychloroquine to be safe", "Repeat the ANA every 3 months to watch it"],
    0,
    "ANA is positive in up to <b>30% of normal people</b>. A negative ANA rules lupus out; a positive one doesn't rule it in. Don't order ANA and RF reflexively for joint pain.");

  qb(PY, "#serology", null,
    "Which test is most specific for rheumatoid arthritis?",
    ["Anti-CCP", "Rheumatoid factor", "ANA", "ESR", "HLA-B27"],
    0,
    "<b>Anti-CCP</b> is about 95% specific. RF turns up in healthy people, hepatitis C, TB, endocarditis, Sjögren's and lymphoma. Order each <b>once</b>, never to monitor.");

  qb(PY, "#synovial-fluid", null,
    "A knee aspirate has 35,000 white cells/µL, 85% neutrophils, no crystals and a positive Gram stain. How is it classified?",
    ["Infectious", "Normal", "Non-inflammatory", "Inflammatory, non-infectious", "Hemorrhagic"],
    0,
    "WBC < 200 normal, < 2,000 non-inflammatory, > 2,000 inflammatory; <b>infectious</b> is usually much higher with > 75% neutrophils and a positive Gram stain or culture.");

  qb(PY, "#xrays", null,
    "Which x-ray features point to an inflammatory rather than degenerative arthritis?",
    ["Osteopenia, symmetric narrowing, erosions", "Osteophytes and subchondral sclerosis", "Asymmetric narrowing and subchondral cysts", "Loose bodies and osteophytes", "Normal joint space with sclerosis"],
    0,
    "Inflammatory: <b>osteopenia, symmetric narrowing, erosions</b>. Degenerative: osteophytes, subchondral sclerosis and cysts, asymmetric narrowing.");

  qb(PY, "#labs", null,
    "A patient with lupus is flaring. Which pattern of tests supports active disease?",
    ["Rising anti-dsDNA with falling C3 and C4", "Falling anti-dsDNA with rising complement", "A rising rheumatoid factor", "A newly positive HLA-B27", "A rising ANA titre"],
    0,
    "In a lupus flare <b>anti-dsDNA rises and complement (C3, C4) falls</b> as it's consumed. ANA titre doesn't track activity.");

  /* ---------------------------------------------------- 11.4 JIA */
  qb(JI, "#diagnosis", ["new-msk-Q39", "Case-based learning"],
    "Case 1: a 5-year-old with 3 months of swollen knees, wrist and hand joints. Case 2: a 3-year-old with 3 months of fevers and 2 months of knee and ankle swelling. Which could be JIA?",
    ["Both, once other causes are excluded", "Only case 1; fevers rule out JIA", "Only case 2; case 1 has too many joints", "Neither; both are too short", "Neither; JIA needs a positive ANA"],
    0,
    "JIA criteria: onset <b>under 16</b>, arthritis in one or more joints, lasting <b>over 6 weeks</b>, other causes excluded. Both qualify.");

  qb(JI, "#subtypes", ["new-msk-Q40", "Case-based learning"],
    "Case 1, the 5-year-old with both knees, a wrist and many small hand joints involved, is otherwise well. Most likely subtype?",
    ["Polyarticular JIA", "Oligoarticular JIA", "Systemic JIA", "Enthesitis-related arthritis", "Psoriatic JIA"],
    0,
    "<b>Five or more joints</b> in the first 6 months = polyarticular. Oligo is four or fewer.");

  qb(JI, "#systemic", ["new-msk-Q42", "Case-based learning"],
    "Case 2, the 3-year-old with daily fevers, an evanescent rash, splenomegaly and swollen knees and ankles. Most likely subtype?",
    ["Systemic JIA", "Oligoarticular JIA", "Polyarticular JIA", "Psoriatic JIA", "Enthesitis-related arthritis"],
    0,
    "<b>Quotidian spiking fever + salmon rash + organomegaly + arthritis</b> = systemic JIA, the most serious subtype.");

  qb(JI, "#systemic", ["new-msk-Q43", "Case-based learning"],
    "Which serious complication is particular to systemic JIA?",
    ["Macrophage activation syndrome", "Silent anterior uveitis", "Progression to ankylosing spondylitis", "Micrognathia", "Leg length discrepancy"],
    0,
    "<b>Macrophage activation syndrome</b> is the life-threatening complication of systemic JIA. Silent uveitis is the oligoarticular, ANA-positive risk.");

  qb(JI, "#treatment", ["new-msk-Q41", "Case-based learning"],
    "As the primary care provider for the 5-year-old with polyarticular arthritis, what do you do?",
    ["Bloods, NSAID, rheumatology and eye referrals", "Order an ANA and refer only if positive", "Start prednisone and book an eye exam in a year", "Start methotrexate and refer if it fails", "Reassure and review in 6 months"],
    0,
    "<b>Preliminary investigations, NSAID, and referral to rheumatology and ophthalmology/optometry.</b> The ANA predicts uveitis risk; it doesn't decide the referral.");

  qb(JI, "#subtypes", ["module-msk-Q142", "Case-based learning"],
    "Sarah, 3, has 3 months of pain and swelling in her right knee and left ankle. Most likely subtype?",
    ["Oligoarticular JIA", "Polyarticular JIA", "Systemic JIA", "Psoriatic JIA", "Enthesitis-related arthritis"],
    0,
    "A young girl with a few <b>large joints</b> (often a painless limp) is the typical <b>oligoarticular</b> picture.");

  qb(JI, "#uveitis", ["module-msk-Q143", "Case-based learning"],
    "While Sarah waits for rheumatology, what is the most important step besides an ANA?",
    ["Refer for slit-lamp eye exams", "Send a rheumatoid factor", "Send an ESR", "Send a CRP", "Book an ultrasound of the hip"],
    0,
    "Oligoarticular JIA carries <b>silent anterior uveitis</b> (no red eye, no pain) that can cost vision. Only regular <b>slit-lamp</b> screening finds it.");

  qb(JI, "#treatment", ["module-msk-Q144", "Case-based learning"],
    "Which first-line medication is most used for Sarah's arthritis?",
    ["Naproxen", "Ibuprofen", "Acetaminophen", "Aspirin", "Prednisone"],
    0,
    "<b>Naproxen</b>: twice daily and available as a liquid. Joint injections help a few joints; methotrexate is next.");

  qb(JI, "#treatment", ["module-msk-Q145", "Case-based learning"],
    "Over two years Sarah's arthritis spreads to both knees, ankles and wrists. Which second-line agent is most used?",
    ["Methotrexate", "Prednisone", "Sulfasalazine", "Hydroxychloroquine", "An IL-1 blocker"],
    0,
    "<b>Methotrexate</b> is the first DMARD for extended oligo or polyarticular JIA; biologics follow. IL-1 and IL-6 blockade is for systemic JIA.");

  qb(JI, "#complications", ["module-msk-Q146", "Case-based learning"],
    "Which are known complications of childhood arthritis? <i>(Select all that apply.)</i>",
    ["Leg length discrepancy", "Micrognathia", "Vision impairment", "Hearing loss"],
    [0, 1, 2],
    "Inflamed growing joints: a hyperaemic knee overgrows (<b>leg length</b>), the TMJ stunts the jaw (<b>micrognathia</b>), and uveitis threatens <b>vision</b>.");

  qb(JI, "#cases", ["module-msk-Q147", "Case-based learning"],
    "Sarah's mother asks if she'll outgrow her oligoarthritis. What do you say?",
    ["About half still need treatment as adults", "It never continues into adulthood", "Over 80% resolve completely before adulthood", "It always continues into adulthood", "It resolves at puberty in everyone"],
    0,
    "Even in the mildest subtype, at least <b>50%</b> need care for arthritis as adults.");

  qb(JI, "#investigations", null,
    "In a child with possible JIA, what does a positive ANA mainly tell you?",
    ["A higher risk of uveitis", "The diagnosis is confirmed", "Lupus rather than JIA", "The arthritis will be polyarticular", "Methotrexate will fail"],
    0,
    "ANA doesn't diagnose JIA; it marks <b>uveitis risk</b> and sets how often the eyes are screened.");

  /* ---------------------------------------------------- 11.5 Seronegative */
  qb(SN, "#as", ["reviews-msk-Q38", "Written from review slides"],
    "A 24-year-old has 6 months of low back and buttock pain waking him late at night, over an hour of morning stiffness that eases with exercise, past anterior uveitis and reduced chest expansion. Most useful next test?",
    ["X-ray of the sacroiliac joints", "Anti-CCP", "ANA with ENA", "Serum urate", "Nerve conduction studies of the legs"],
    0,
    "<b>Inflammatory back pain + uveitis</b> = ankylosing spondylitis until proven otherwise. Pelvic x-ray for sacroiliitis, CRP, HLA-B27; MRI if the x-ray is negative.");

  qb(SN, "#reactive", ["reviews-msk-Q39", "Written from review slides"],
    "Three weeks after urethritis, a 26-year-old has a swollen knee and ankle, red eyes and dysuria. The joint aspirate culture is negative. Diagnosis?",
    ["Reactive arthritis", "Septic arthritis", "Rheumatoid arthritis", "Ankylosing spondylitis", "Gout"],
    0,
    "<b>1–3 weeks after a GI or GU infection</b>: can't see (conjunctivitis), can't pee (urethritis), can't climb a tree (large-joint oligoarthritis). The joint itself is sterile.");

  qb(SN, "#ibp", null,
    "Which feature favours inflammatory over mechanical back pain?",
    ["Better with exercise, worse with rest", "Onset after lifting", "Morning stiffness under 30 minutes", "First onset at 55", "Worse with activity"],
    0,
    "Inflammatory: onset <b>under 40</b>, insidious, > 3 months, stiffness <b>> 60 min</b>, night pain, <b>better with activity</b>.");

  qb(SN, "#imaging", null,
    "A 28-year-old has classic inflammatory back pain and is HLA-B27 positive. Pelvic x-ray is normal; MRI shows active sacroiliitis. Diagnosis?",
    ["Non-radiographic axial spondyloarthritis", "Mechanical back pain", "Ankylosing spondylitis has been excluded", "Osteoarthritis of the SI joints", "Reactive arthritis"],
    0,
    "<b>X-ray negative + MRI positive</b> = non-radiographic axial SpA, on the same spectrum as AS.");

  qb(SN, "#as", null,
    "Which statement about HLA-B27 is true?",
    ["Healthy people carry it, so it can't diagnose AS alone", "It's found only in patients with ankylosing spondylitis", "A negative test rules out any spondyloarthritis", "It's repeated to monitor disease activity over time", "It predicts which patients will develop RA"],
    0,
    "HLA-B27 is in over 90% of white patients with AS but also in about <b>8% of the population</b>: supportive, not diagnostic.");

  qb(SN, "#treatment", null,
    "A man with ankylosing spondylitis has persistent axial pain despite physio and two full-dose NSAIDs. Next step?",
    ["A TNF or IL-17 inhibitor", "Methotrexate for the spine", "Hydroxychloroquine", "Long-term prednisone", "Sulfasalazine for the spine"],
    0,
    "Conventional DMARDs <b>don't work on the spine</b> (peripheral joints only). After physio and NSAIDs, the axial options are <b>TNF or IL-17 inhibitors</b>.");

  qb(SN, "#psa", null,
    "A patient with psoriatic arthritis needs a DMARD for skin and peripheral joints. Which drug should be avoided?",
    ["Hydroxychloroquine", "Methotrexate", "A TNF inhibitor", "An IL-17 inhibitor", "An NSAID"],
    0,
    "<b>Hydroxychloroquine can flare psoriasis.</b> Methotrexate treats skin and joints.");

  qb(SN, "#psa", null,
    "Which x-ray finding is characteristic of psoriatic arthritis?",
    ["Pencil-in-cup deformity at the DIPs", "Marginal erosions at the MCPs with DIPs spared", "Chondrocalcinosis of the knee", "Symmetric narrowing of the wrists", "Heberden's nodes alone"],
    0,
    "<b>Pencil-in-cup</b> erosions, bulky 'jug-handle' syndesmophytes and new bone formation mark PsA. Thin syndesmophytes and a bamboo spine are AS.");

  /* ---------------------------------------------------- 11.6 Osteoarthritis */
  qb(OA, "#presentation", ["new-msk-Q34", "Case-based learning"],
    "Mrs. Tran, 52, has had worsening knee pain since 45, limiting walks and stairs, with 5 minutes of morning stiffness. The knee has a cool effusion and crepitus. Diagnosis?",
    ["Knee osteoarthritis", "Septic arthritis", "Rheumatoid arthritis", "Chronic gout", "Patellofemoral pain"],
    0,
    "Activity pain, stiffness <b>under 30 minutes</b>, a cool effusion and crepitus: a <b>clinical diagnosis</b> of OA, no MRI needed.");

  qb(OA, "#risk", ["new-msk-Q35", "Case-based learning"],
    "Ms. Markus, 36, a soccer player who tore her ACL at 23, has 5 years of knee pain with running and now swelling. Does she have OA?",
    ["Yes, post-traumatic (secondary) OA", "No, she's too young", "No, she needs x-ray changes first", "No, her pain is intermittent", "No, it must be a new ligament tear"],
    0,
    "<b>Post-traumatic OA</b> after ACL or meniscal injury is secondary OA; most symptomatic knee OA starts between 35 and 55.");

  qb(OA, "#staging", ["new-msk-Q36", "Case-based learning"],
    "Mr. Liebowitz, 68, has chronic knee pain and stiffness with occasional flares; x-ray shows joint-space narrowing and osteophytes but not bone-on-bone. Stage?",
    ["Late-stage OA", "Early OA", "End-stage OA", "Inflammatory arthritis", "Normal for age"],
    0,
    "Early, late, end-stage. <b>End-stage</b> is bone-on-bone with symptoms uncontrolled despite every non-surgical treatment.");

  qb(OA, "#treatment", ["new-msk-Q37", "Case-based learning"],
    "Mr. Liebowitz has late-stage knee OA and chronic renal failure. Best plan?",
    ["Physio, OT education and a topical NSAID", "Regular oral naproxen with tramadol as needed", "Arthroscopic debridement", "Ultrasound, TENS and acupuncture", "Knee replacement now"],
    0,
    "<b>Exercise therapy</b> is the core, with education and weight loss. Use <b>topical</b> NSAIDs (oral NSAIDs harm kidneys); steroid injection or duloxetine if refractory.");

  qb(OA, "#treatment", ["new-msk-Q38", "Case-based learning"],
    "Two years later Mr. Liebowitz uses a cane, x-rays are bone-on-bone, and nothing non-surgical controls his symptoms. Next?",
    ["Referral for knee arthroplasty", "Referral for arthroscopy", "Monthly steroid injections into the knee", "A long-acting opioid", "More physio alone"],
    0,
    "<b>Arthroplasty</b> is the salvage for end-stage disease. <b>Arthroscopy doesn't work for OA.</b>");

  qb(OA, "#treatment", ["hippo-msk-Q68", "HippoNotes"],
    "Which drug should generally be avoided for early to mid-stage OA?",
    ["Tramadol", "Topical NSAIDs", "Intra-articular steroid", "Duloxetine", "Acetaminophen"],
    0,
    "OA drugs: topical or oral NSAIDs, injections, duloxetine. <b>Opioids, tramadol included, are generally avoided.</b>");

  qb(OA, "#treatment", ["hippo-msk-Q67", "HippoNotes"],
    "A 65-year-old with early knee OA wants a joint replacement. What do you say?",
    ["Not yet: replacement is for end-stage disease", "Yes, let's refer you to a surgeon now", "No, an arthroscopic clean-out would be better", "No, early OA needs no treatment at all", "Yes, if an MRI shows cartilage damage"],
    0,
    "Treatment is <b>staged</b>: exercise, education and weight loss first, then drugs and injections, and arthroplasty only for end-stage disease.");

  qb(OA, "#differential", ["workbook-msk-Q56", "Workbook · MSK"],
    "A 50-year-old has daily knee and foot aching that builds with walking through the day, without systemic symptoms. Which x-ray findings would you expect?",
    ["Sclerosis, cysts, osteophytes, uneven narrowing", "Osteopenia, erosions and soft tissue swelling", "Symmetric joint-space narrowing", "Chondrocalcinosis only", "Normal alignment and joint space"],
    0,
    "The OA film: <b>narrowing (uneven), sclerosis, cysts, osteophytes</b>. Osteopenia, erosions and symmetric narrowing are inflammatory.");

  qb(OA, "#approach", null,
    "A 60-year-old with knee OA asks for an MRI to 'see how bad it is'. What do you say?",
    ["OA is clinical; MRI won't change care", "MRI is needed before starting physio", "MRI decides whether she needs a replacement", "Only an MRI can confirm OA", "MRI is better than x-ray for staging"],
    0,
    "OA is diagnosed clinically, and staging uses x-ray (Kellgren–Lawrence). <b>MRI isn't needed</b> and finds incidental damage.");

  /* ---------------------------------------------------- 11.7 Vasculitis */
  qb(VA, "#gca", ["new-msk-Q52", "Case-based learning"],
    "A 75-year-old has a week of new right temporal headache, pain brushing her hair, jaw pain when eating, morning shoulder and hip stiffness and weight loss. Most likely diagnosis?",
    ["Giant cell arteritis", "Migraine", "Temporomandibular joint arthritis", "Sinusitis", "Cluster headache"],
    0,
    "Over 50 + <b>new headache, scalp tenderness, jaw claudication</b>, often with polymyalgia rheumatica. The feared complication is painless, permanent vision loss.");

  qb(VA, "#gca-treatment", ["new-msk-Q53", "Case-based learning"],
    "Her ESR is 70 and CRP 50. Next step?",
    ["Start prednisone today, then refer to rheumatology", "Book a biopsy and start prednisone only if it's positive", "Repeat ESR and CRP in 2 weeks", "Prednisone 15 mg and review in 2 weeks", "Refer to neurology"],
    0,
    "Draw ESR and CRP, then <b>prednisone 1 mg/kg (max 60 mg) immediately</b>. Biopsy or ultrasound within 1–2 weeks; don't wait for it.");

  qb(VA, "#gca-diagnosis", null,
    "A patient on prednisone for suspected GCA has a negative temporal artery biopsy. Does that exclude GCA?",
    ["No: skip lesions make biopsy negative in many patients", "Yes; stop the prednisone", "Yes, if the ESR has fallen", "No, but a repeat biopsy is always required before treating", "Yes, if the headache has gone"],
    0,
    "GCA has <b>skip lesions</b>, so biopsy is negative in 50–70%. Ultrasound (the <b>halo sign</b>) and the clinical picture still count.");

  qb(VA, "#suspect", ["new-msk-Q51", "Case-based learning"],
    "A 45-year-old has 6 weeks of painful, non-blanching purpura on his legs, fatigue and swollen ankles. Most likely?",
    ["Cutaneous leukocytoclastic vasculitis", "Granulomatosis with polyangiitis (Wegener's)", "Polyarteritis nodosa", "Henoch–Schönlein purpura", "Thrombocytopenia"],
    0,
    "Palpable, non-blanching <b>purpura</b> = small vessel vasculitis (or a coagulopathy). Cutaneous leukocytoclastic vasculitis can stand alone or accompany other types.");

  qb(VA, "#suspect", ["module-msk-Q162", "Case-based learning"],
    "His workup shows a raised ALT and a positive hepatitis C antibody. Why does finding the cause matter before treating the vasculitis?",
    ["Immunosuppression would worsen the underlying infection", "Hepatitis C never causes vasculitis, so it's incidental", "It means a skin biopsy is all he needs to confirm it", "It rules out vasculitis as the cause of his rash", "It means high-dose steroids alone will always be enough"],
    0,
    "<b>Always rule out a secondary cause first</b>, especially hepatitis B/C, HIV and endocarditis: treat the infection, because immunosuppression alone would make it worse.");

  qb(VA, "#suspect", ["module-msk-Q161", "Case-based learning"],
    "For a patient with suspected vasculitis, which tests are part of the baseline workup? <i>(Select all that apply.)</i>",
    ["Urinalysis", "Chest x-ray", "Hepatitis B and C serology", "Creatinine", "HLA-B27"],
    [0, 1, 2, 3],
    "Everyone: CBC, <b>creatinine, urinalysis</b> and <b>chest x-ray</b> (kidney and lung disease can be silent), liver enzymes, ESR/CRP, an infection screen and cancer screening.");

  qb(VA, "#anca-features", ["module-msk-Q166", "Case-based learning"],
    "A 55-year-old with months of non-resolving sinusitis now has arthritis, cavitating lung lesions and blood and protein in her urine. Which vasculitis fits best?",
    ["Granulomatosis with polyangiitis", "Giant cell arteritis", "Microscopic polyangiitis", "Polyarteritis nodosa", "Cutaneous leukocytoclastic vasculitis"],
    0,
    "<b>Sinuses + lung nodules/cavities + glomerulonephritis</b> = GPA, c-ANCA/PR3. MPA spares the ENT tract and is p-ANCA/MPO. TB and fungal infection must be excluded.");

  qb(VA, "#anca-workup", ["module-msk-Q167", "Case-based learning"],
    "She is stable, with normal creatinine but an active urine sediment. What does primary care do next?",
    ["Urgent nephrology referral and expedite ENT", "Admit to hospital immediately", "Start high-dose prednisone yourself", "Wait for the routine ENT appointment next month", "Repeat the urinalysis in 3 months"],
    0,
    "Unstable or pulmonary-renal → admit. Stable with an <b>active sediment → urgent nephrology</b>, and push for tissue (sinus biopsy).");

  qb(VA, "#types", null,
    "Which antibody pattern goes with microscopic polyangiitis?",
    ["p-ANCA (MPO)", "c-ANCA (PR3)", "Anti-dsDNA", "Anti-centromere", "Anti-Jo-1"],
    0,
    "<b>c-ANCA/PR3 = GPA</b>; <b>p-ANCA/MPO = MPA and EGPA</b>. EGPA adds asthma and eosinophils.");

  qb(VA, "#what", ["hippo-msk-Q52", "HippoNotes"],
    "Which statement about vasculitis is FALSE?",
    ["Bleeding, like intracranial haemorrhage, is its typical manifestation", "Infection must be excluded before diagnosing a primary vasculitis in anyone", "Patients are often systemically unwell", "Inflamed vessels can narrow and cause ischaemia", "Weakened vessels can form aneurysms"],
    0,
    "Vasculitis mostly causes <b>ischaemia</b> (narrowing, clots) and aneurysms, with purpura and B symptoms. Bleeding is not the usual picture.");

  /* ---------------------------------------------------- 11.8 CTD */
  qb(CT, "#sle-case", ["new-msk-Q45", "Case-based learning"],
    "A 22-year-old has a new malar rash, a rash in the sun, Raynaud's, hair loss, fatigue, weight loss and stiff, swollen knuckles in the morning. Most likely?",
    ["Systemic lupus erythematosus", "Sjögren's syndrome", "Dermatomyositis", "Systemic sclerosis", "Early rheumatoid arthritis"],
    0,
    "Malar rash, <b>photosensitivity</b>, alopecia, Raynaud's and inflammatory arthritis in a young woman: <b>lupus</b>.");

  qb(CT, "#sle-criteria", ["new-msk-Q46", "Case-based learning"],
    "Her labs: low white cells and platelets, ANA 1:320, anti-Smith positive, low C3 and C4, negative anti-dsDNA, normal urine. Does she have SLE?",
    ["Yes: she meets enough criteria", "No: anti-dsDNA is negative", "No: her kidneys are normal", "Not without a kidney biopsy", "No: ANA titre is too low"],
    0,
    "She scores on ANA, cytopenias, <b>anti-Smith</b>, low complement, malar rash, photosensitivity and arthritis. A negative anti-dsDNA doesn't exclude lupus.");

  qb(CT, "#sle-epi-tx", null,
    "Which medication should almost every patient with lupus take?",
    ["Hydroxychloroquine", "Methotrexate", "Long-term high-dose prednisone", "A TNF inhibitor", "Allopurinol"],
    0,
    "<b>Hydroxychloroquine for all</b>: it reduces flares and damage. Other agents are added for organ involvement.");

  qb(CT, "#match", ["new-msk-Q48", "Case-based learning"],
    "A woman has dry eyes, a dry mouth with repeated cavities, recurrent parotid swelling, anti-Ro and anti-La, and purpura on her shins. Diagnosis?",
    ["Sjögren's syndrome", "Lupus", "Systemic sclerosis", "Dermatomyositis", "Sarcoidosis"],
    0,
    "<b>Sicca</b> + parotid swelling + <b>anti-Ro/La</b> = Sjögren's. Watch for MALT lymphoma.");

  qb(CT, "#ssc", ["reviews-msk-Q41", "Written from review slides"],
    "A 55-year-old has Raynaud's, tight skin of the fingers only, telangiectasias, fingertip calcinosis and heartburn. Which antibody fits?",
    ["Anti-centromere", "Anti-topoisomerase I (Scl-70)", "Anti-dsDNA", "Anti-Ro", "Anti-Jo-1"],
    0,
    "<b>Limited</b> systemic sclerosis (CREST, skin distal to elbows and knees) = <b>anti-centromere</b>, with pulmonary hypertension late. Diffuse = anti-Scl-70, ILD and renal crisis early.");

  qb(CT, "#match", ["new-msk-Q49", "Case-based learning"],
    "A woman has severe dysphagia, tight skin on her hands, arms and face, basal crackles, a nucleolar ANA and anti-Scl-70. Diagnosis?",
    ["Diffuse systemic sclerosis", "Limited systemic sclerosis", "Dermatomyositis", "Sjögren's syndrome", "Lupus"],
    0,
    "Skin <b>proximal</b> to the elbows and face + <b>anti-Scl-70</b> (linked to pulmonary fibrosis) = diffuse SSc.");

  qb(CT, "#ssc", null,
    "A patient with diffuse systemic sclerosis develops a headache, BP 210/120 and a rising creatinine. What is this and what is the treatment?",
    ["Scleroderma renal crisis; an ACE inhibitor", "Lupus nephritis; high-dose steroids", "Malignant hypertension; a beta-blocker alone", "Pre-renal injury; IV fluids", "GCA; prednisone"],
    0,
    "<b>Renal crisis</b> is an early complication of diffuse SSc. <b>ACE inhibitors</b> are the treatment.");

  qb(CT, "#myositis", ["reviews-msk-Q42", "Written from review slides"],
    "A 62-year-old has 2 months of difficulty climbing stairs and lifting her arms, a violaceous eyelid rash and red papules over her knuckles. CK is very high. What must you look for?",
    ["An underlying malignancy", "Inflammatory bowel disease", "Recent chlamydia", "Hyperuricaemia", "HLA-B27"],
    0,
    "<b>Dermatomyositis</b> (heliotrope rash, Gottron's papules, proximal weakness, high CK) in older adults is associated with <b>cancer</b>: screen.");

  qb(CT, "#myositis", ["new-msk-Q50", "Case-based learning"],
    "A patient has proximal weakness, trouble getting out of bed, new Raynaud's and a high CK, but no rash. Which diagnosis fits?",
    ["Polymyositis", "Dermatomyositis", "Lupus", "Systemic sclerosis", "Polymyalgia rheumatica"],
    0,
    "Same weakness and CK as dermatomyositis, but <b>no rash</b> = polymyositis. PMR causes stiffness with a normal CK.");

  qb(CT, "#ssc", ["hippo-msk-Q54", "HippoNotes"],
    "By the '15% rule' in systemic sclerosis, which features affect only about 15% of patients? <i>(Select all that apply.)</i>",
    ["Overlapping Sjögren's", "Current digital ulcers", "Pulmonary arterial hypertension", "Raynaud's phenomenon", "Reflux"],
    [0, 1, 2],
    "Nearly everyone has <b>Raynaud's and reflux</b>; the 15% rule covers features like digital ulcers, pulmonary hypertension and overlap syndromes.");

  qb(CT, "#aps", null,
    "A 30-year-old with lupus has had two unexplained DVTs and a second-trimester pregnancy loss. Which antibody syndrome should you test for?",
    ["Antiphospholipid syndrome", "Sjögren's syndrome", "Mixed connective tissue disease", "Anti-Jo-1 syndrome", "Scleroderma overlap"],
    0,
    "<b>Antiphospholipid syndrome</b>: venous or arterial clots and pregnancy loss with antiphospholipid antibodies, alone or with lupus.");

  qb(CT, "#match", ["hippo-msk-Q53", "HippoNotes"],
    "Which complication is matched to the right disease?",
    ["Sjögren's – MALT lymphoma", "Lupus – scleroderma renal crisis", "Myositis – MALT lymphoma", "Systemic sclerosis – aspiration from pharyngeal weakness", "Sjögren's – renal crisis"],
    0,
    "<b>Sjögren's → MALT lymphoma</b>; systemic sclerosis → renal crisis and ILD; myositis → aspiration, arrhythmia and cancer; lupus → accelerated atherosclerosis and ILD.");

  /* ---------------------------------------------------- 11.R Rheum approach */
  qb(RA, "#twins", null,
    "Which single feature reliably separates septic arthritis from gout?",
    ["The joint aspirate", "Fever", "Redness of the joint", "A raised white count", "Serum urate"],
    0,
    "Fever, redness and leukocytosis happen in both, and urate can be normal in an attack. <b>Only the aspirate</b> (Gram stain, culture, crystals) splits them, and they can coexist.");

  qb(RA, "#twins", null,
    "Both patients are over 50 with an ESR of 80. Ann has shoulder and hip girdle stiffness only; Bea has the same plus a new headache and jaw pain on chewing. How do you treat them?",
    ["Ann: low dose; Bea: 60 mg today", "Both: 60 mg today", "Both: low dose", "Ann: 60 mg; Bea: low dose", "Both: NSAIDs and review in a week"],
    0,
    "<b>Girdle stiffness alone = PMR</b> (low dose). <b>Headache, jaw, scalp or vision = GCA</b> (high dose, now) to protect sight.");

  qb(RA, "#twins", null,
    "Which feature separates lupus arthritis from rheumatoid arthritis?",
    ["Lupus is non-erosive, with reducible deformities", "Lupus spares the small hand joints", "RA causes photosensitive rashes", "Lupus is asymmetric", "RA is ANA positive, while lupus is RF positive"],
    0,
    "Both are symmetric small-joint arthritis, but lupus is <b>non-erosive</b> (deformities correct passively) and comes with skin, kidney, blood and ANA/dsDNA.");

  qb(RA, "#twins", null,
    "A 4-year-old has a limp after a cold. He's afebrile, well, and bears weight with a slight limp. His twin case is febrile, unwell, won't bear weight and has a high CRP. Which one needs a hip aspirate?",
    ["The febrile child who won't bear weight", "The well, afebrile child", "Both", "Neither; both have transient synovitis", "Neither; both need antibiotics only"],
    0,
    "Transient synovitis: well, afebrile, after a viral illness, bears weight. <b>Fever, refusal to bear weight and high CRP</b> mean possible septic hip: aspirate.");

  qb(RA, "#ra", null,
    "A 41-year-old woman has 4 months of symmetric swelling of the MCPs and wrists with 2 hours of morning stiffness; DIPs are spared. What is the plan?",
    ["RF, anti-CCP, CRP, hand/foot x-rays, refer for methotrexate", "Reassess in 6 months to see whether it settles alone", "NSAIDs alone, indefinitely, with no rheumatology referral", "MRI of both hands and feet before any blood tests", "Long-term prednisone from primary care, without referral"],
    0,
    "Chronic, inflammatory, symmetric small-joint polyarthritis = <b>RA</b>. Test (once), image for erosions, and <b>treat early</b>: methotrexate is the anchor.");

  qb(RA, "#ra", null,
    "Before starting a biologic for rheumatoid arthritis, which screening is needed?",
    ["Hepatitis B/C and tuberculosis", "HLA-B27 and an ANA", "Anti-dsDNA and complement", "Serum urate and creatine kinase", "Muscle enzymes and an EMG"],
    0,
    "Immunosuppression can reactivate <b>TB and hepatitis B</b>, so screen before treatment.");

  qb(RA, "#tests", null,
    "A 70-year-old has knee pain and is positive for rheumatoid factor at a low titre, with no synovitis. What do you conclude?",
    ["Probably a false positive: not RA", "She has RA and needs methotrexate", "She needs an anti-dsDNA", "Repeat RF monthly", "Refer to rheumatology urgently"],
    0,
    "RF is positive in some healthy (especially older) people and in chronic infections. Without synovitis, <b>a positive test isn't a disease</b>.");

  qb(RA, "#flowchart", null,
    "What is the first question when a patient says 'my joints hurt'?",
    ["Is this an emergency?", "Is the ANA positive?", "Is the RF positive?", "Is there a family history?", "Which joints are on x-ray?"],
    0,
    "First rule out the emergencies (<b>septic arthritis, GCA, systemic vasculitis</b>), then: joint or not, inflammatory or mechanical, how many joints, and the pattern.");
})();
