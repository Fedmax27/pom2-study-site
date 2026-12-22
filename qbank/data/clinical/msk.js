/* Clinical disease set: Musculoskeletal. POM2 originals (2026-12): diagnosis, next step and treatment. */
(function () {
  const id = (n) => "clin-msk-" + n;
  const sba = (n, lec, ref, q, options, why) => Q2.sba({ id: id(n), lec, ref, set: "clinical", q, options, a: 0, why });
  const PO = "w10-peds-ortho", RT = "w12-rheum-treatment", VA = "w11-vasculitis", CT = "w11-ctd", SN = "w11-seronegative", PA = "w11-polyarthritis", MO = "w11-acute-monoarthritis", IN = "w11-msk-infections";
  const BK = "w7-non-mechanical-back-neck-pain", ON = "w10-msk-oncology", FX = "w10-fracture-management", BP = "w12-body-pain", JA = "w11-jia";

  /* ---------------- children */
  sba("01", PO, "#salter-harris",
    "<p>Leah, 10, fell on her outstretched hand at soccer. Her wrist is swollen and tender over the end of the radius. X-ray shows that the growth plate there is slightly widened, with no break in the bone itself. Her parents ask whether the arm will stop growing.</p><p>What is the best answer?</p>",
    ["Growth problems are unlikely, but follow her up", "It is only a sprain, so growth can't be affected", "The arm will probably end up short", "She needs surgery now to protect growth", "Growth stops until the fracture has healed"],
    "A <b>widened growth plate</b> with no break in the bone is a <b>Salter-Harris type I</b> fracture. The break crosses only the growth plate's cartilage and usually leaves the growing cells and their blood supply intact, so the outlook is excellent. Immobilize it and follow her, because any growth plate injury can occasionally stop growth. Take care at the ankle: when a child's X-ray is normal there, MRI shows that most have a sprain.");

  sba("02", PO, "#salter-harris",
    "<p>Marcus, 11, landed hard on his heels from a roof 14 months ago. His ankle X-ray was read as normal. Now that ankle is tilting, and the leg is 2 cm shorter.</p><p>Which injury did he most likely have?</p>",
    ["A crush injury of the physis (type V)", "A slip through the physis only (type I)", "A break through the metaphysis (type II)", "A lateral ankle ligament sprain", "A stress fracture of the calcaneus"],
    "An <b>axial load</b> can crush the growing cells with a normal first X-ray. Type V is usually recognized only <b>later</b>, when growth stops and the limb angulates or shortens. Types I and II usually heal without trouble. Types III and IV also cross the joint surface and need exact reduction. A sprain or a calcaneal stress fracture wouldn't change the way the leg grows.");

  sba("03", PO, "#limp",
    "<p>Trevor, 9, has 3 weeks of knee pain and a limp. His knee exam is normal, but his hip turns outward as it is flexed. X-ray shows a slipped capital femoral epiphysis. He is short for his family and is always cold.</p><p>Besides urgent surgery, what does he need?</p>",
    ["Thyroid function tests", "HLA-B27 testing", "Rheumatoid factor and ANA", "Testing for osteogenesis imperfecta", "Blood cultures and CRP"],
    "SCFE usually affects heavier adolescents. In a child who is much younger or older than that, <b>short</b>, or light for age, look for a cause: <b>hypothyroidism</b>, growth hormone deficiency or kidney disease. Stop weight-bearing at once and pin the hip in place; don't force a reduction, which risks avascular necrosis. Watch the other hip. Always examine the hip when a child has knee pain.");

  sba("04", PO, "#elbow",
    "<p>Sofia, 6, fell off the monkey bars onto her outstretched hand. X-ray shows a displaced supracondylar humerus fracture. Her hand is pale and cool with no radial pulse.</p><p>What is the priority?</p>",
    ["Emergency reduction and pinning in the OR", "A CT angiogram, then admission", "A full cast and clinic in a week", "Elevation and hourly pulse checks overnight", "MRI of the elbow"],
    "A pale, pulseless hand means the <b>brachial artery</b> is kinked or trapped. Reducing the fracture usually restores flow, so don't delay for imaging; explore the vessel if it doesn't. Missed ischemia leads to compartment syndrome and Volkmann contracture. Also check the anterior interosseous nerve by asking for an \"OK\" sign. A CT angiogram feels thorough, but the site of injury is already known, and it costs time the hand doesn't have.");

  sba("05", PO, "#different",
    "<p>Baby Theo, 4 months, is brought in for a \"swollen leg after rolling off a couch\". X-ray shows a corner fracture of the distal femoral metaphysis and healing posterior rib fractures.</p><p>What is the most important next step?</p>",
    ["Admit him and notify child protection", "Cast the leg and review in a week", "Start vitamin D and send him home", "Send genetic tests and wait for results", "Discharge him with an outpatient skeletal survey"],
    "Metaphyseal corner fractures, <b>posterior rib fractures</b>, injuries of different ages and a story that doesn't fit his development strongly suggest abuse. Keep him <b>safe in hospital</b>, report it (reasonable suspicion is enough), and arrange a skeletal survey, head imaging and eye exam. Bone disease is considered in parallel and never delays protection. An outpatient work-up sends him back to the place where he was hurt.");

  sba("06", PO, "#limp",
    "<p>Ava, 5, has had 4 weeks of leg pain that wakes her at night, and now limps. She is pale, with bruises on her trunk and an enlarged spleen. Her joints move freely. Hemoglobin is 84 g/L (110–140) and platelets are 48 × 10⁹/L (150–400).</p><p>What is the most important next test?</p>",
    ["Peripheral blood smear", "Hip ultrasound for an effusion", "ANA and rheumatoid factor", "Frog-leg X-rays of the hips", "Vitamin D level"],
    "Night-time <b>bone</b> pain with pallor, bruising and a big spleen suggests <b>acute leukemia</b>, which often presents as a limp. A smear looks for blasts, and a bone marrow test confirms it. Juvenile arthritis causes morning stiffness and usually <b>raises</b> platelets. Don't give steroids for presumed arthritis before leukemia is excluded, because they can hide it. Perthes disease and transient synovitis leave the blood count normal, and \"growing pains\" don't cause a limp.");

  Q2.case({ id: id("07"), lec: VA, ref: "#types", set: "clinical",
    stem: "<p>Kenji, 3, has had a fever of 39.5 °C for 6 days despite antibiotics. He has red eyes without discharge, cracked red lips, a rash, swollen hands and one 2 cm neck node.</p>",
    parts: [
      { type: "sba", q: "What is the most likely diagnosis?", options: ["Kawasaki disease", "Scarlet fever", "Measles", "Systemic juvenile arthritis", "IgA vasculitis"], a: 0, why: "Five or more days of fever plus <b>conjunctivitis, mouth changes, rash, hand or foot changes and a neck node</b>. Scarlet fever responds to antibiotics and spares the eyes. Measles brings cough, runny nose and Koplik spots." },
      { type: "sba", q: "Which treatment most reduces the risk of long-term harm?", options: ["IV immunoglobulin with aspirin", "Ibuprofen until the fever settles", "Oral amoxicillin for 10 days", "Vitamin A and supportive care", "Methotrexate"], a: 0, why: "Given within 10 days, IVIG sharply lowers the risk of <b>coronary artery aneurysms</b>. This is one of the few reasons to give a child aspirin. Everyone needs an <b>echocardiogram</b>, and live vaccines are delayed after IVIG." }
    ], wrap: "Fever for 5 days with red eyes, lips, hands and a rash: think Kawasaki and protect the coronaries." });

  /* ---------------- steroids and vasculitis */
  Q2.pick({ id: id("08"), lec: RT, ref: "#steroid-dose", set: "clinical",
    q: "<p>Six patients are waiting to hear about steroids. Choose the 3 who need high-dose prednisone (or IV methylprednisolone).</p>",
    options: ["Temporal headache with fleeting vision loss, age 76", "Lupus with new proteinuria and red cell casts", "Coughing blood, with rising creatinine and positive c-ANCA", "Shoulder and hip girdle stiffness only, age 70", "Acute gout in one toe", "Rheumatoid flare in both wrists"],
    a: [0, 1, 2], why: "High dose is for <b>organ or life threat</b>: giant cell arteritis, lupus nephritis, ANCA vasculitis and inflammatory myositis. Polymyalgia rheumatica alone responds to a <b>moderate</b> dose, a rheumatoid flare to a low or moderate bridge while the DMARD works, and gout to a short course. Never wait for a biopsy when vision is at risk." });

  sba("09", BP, "#pmr-treatment",
    "<p>Elspeth, 73, takes moderate-dose prednisone for polymyalgia rheumatica and her shoulders are much better. This week her jaw aches when she chews, her scalp hurts when she brushes her hair, and she saw double yesterday.</p><p>What should be done today?</p>",
    ["Raise prednisone to a high dose now", "Taper prednisone, as her shoulders are better", "Add methotrexate and review in a month", "Wait for the temporal artery biopsy", "Order a carotid ultrasound first"],
    "Jaw claudication, scalp tenderness and double vision mean <b>giant cell arteritis</b>, which occurs in about 15% of people with polymyalgia. The dose that controls polymyalgia <b>doesn't protect the eyes</b>. Treat now, then biopsy within about 2 weeks; the changes persist despite steroids. Start bone protection as well. Lowering the dose now is the dangerous error, because her shoulders can feel fine while the arteries are inflamed.");

  Q2.match({ id: id("10"), lec: VA, ref: "#anca", set: "clinical",
    q: "<p><b>Vasculitis.</b> For each patient, choose the most likely diagnosis.</p>",
    options: ["Granulomatosis with polyangiitis", "Microscopic polyangiitis", "Eosinophilic granulomatosis with polyangiitis", "Polyarteritis nodosa", "Takayasu arteritis", "IgA vasculitis", "Giant cell arteritis"],
    items: [
      { q: "Rob, 48, has bloody nasal crusting, cavitating lung nodules, blood in his urine and antibodies to PR3.", a: 0, why: "<b>Nose, lungs and kidneys</b> with c-ANCA (PR3). A negative ANCA wouldn't rule it out." },
      { q: "Celia, 44, has adult-onset asthma that keeps worsening, a foot drop, and an eosinophil count of 4.2 × 10⁹/L (under 0.5).", a: 2, why: "<b>Asthma, eosinophilia and nerve damage</b> (mononeuritis multiplex)." },
      { q: "Mei, 26, has fevers, arm fatigue when washing her hair, a weak left radial pulse and a bruit over the clavicle.", a: 4, why: "\"Pulseless disease\": inflammation of the <b>aorta and its branches</b> in young women." },
      { q: "Dylan, 7, has raised purple spots on his legs, belly pain, sore ankles and blood in his urine after a cold.", a: 5, why: "Usually settles by itself, but follow the <b>urine and BP</b> for months for kidney disease." }
    ], why: "Start with vessel size, then look for the signature: asthma, sinuses, absent pulses or palpable purpura." });

  /* ---------------- connective tissue disease */
  sba("11", CT, "#ssc",
    "<p>Paula, 54, has diffuse systemic sclerosis with rapidly thickening skin. She takes prednisone. She now has headache, BP 214/126 (usually 120/70), creatinine up from 80 to 260 µmol/L (45–90) and fragmented red cells.</p><p>Which drug should be started now?</p>",
    ["Captopril", "Higher-dose prednisone", "Metoprolol", "Cyclophosphamide", "Furosemide"],
    "This is <b>scleroderma renal crisis</b>. Narrowed renal vessels drive renin, so an <b>ACE inhibitor</b> is lifesaving; continue it even as creatinine rises. Prednisone is a <b>trigger</b> for the crisis, so avoid high doses. The risk is highest in early diffuse disease with anti-RNA polymerase III. It isn't an inflammatory nephritis, so cyclophosphamide doesn't help.");

  sba("12", CT, "#ssc",
    "<p>Helen, 66, has had limited systemic sclerosis for 15 years, with calcium deposits, telangiectasia and anti-centromere antibodies. She is now breathless on one flight of stairs. Her lungs are clear and high-resolution CT is normal.</p><p>Which complication is most likely?</p>",
    ["Pulmonary arterial hypertension", "Interstitial lung disease", "Recurrent aspiration", "Late-onset asthma", "Respiratory muscle myositis"],
    "Long-standing <b>limited</b> disease with breathlessness and <b>clear lungs</b> suggests pulmonary arterial hypertension. Order an echocardiogram and lung function (low diffusing capacity), and confirm with right heart catheterization. Interstitial disease would show on CT and goes with anti-Scl-70. These two are the leading causes of death in scleroderma. Aspiration is common in scleroderma, but it causes crackles and changes on CT.");

  sba("13", CT, "#aps",
    "<p>Nicole, 35, has had two miscarriages and now has an unprovoked leg DVT. Her PTT is prolonged and doesn't correct when mixed with normal plasma. Lupus anticoagulant is positive twice, 12 weeks apart.</p><p>Which long-term treatment is best?</p>",
    ["Long-term warfarin", "Long-term rivaroxaban", "Long-term aspirin alone", "Warfarin for 3 months only", "Hydroxychloroquine alone"],
    "This is <b>antiphospholipid syndrome</b>. The antibody prolongs PTT in the tube but causes <b>clots</b> in the patient. After a venous clot, treat with long-term <b>warfarin</b>; direct oral anticoagulants work less well, especially with several positive antibodies. Aspirin alone suits people with antibodies but no clot. Switch warfarin to heparin before or very early in pregnancy.");

  sba("14", CT, "#sle-features",
    "<p>Imani, 27, has lupus with joint pain and a malar rash on hydroxychloroquine. She feels well, but her urine now has protein 2+, red cell casts, and creatinine has risen. Anti-dsDNA is up and complement is down.</p><p>What is the next step?</p>",
    ["Kidney biopsy", "Repeat the urinalysis in 6 months", "Antibiotics for a urinary infection", "Stop hydroxychloroquine", "CT of the kidneys with contrast"],
    "Red cell casts, proteinuria, falling complement and rising anti-dsDNA suggest <b>lupus nephritis</b>, which is often <b>silent</b>. The biopsy class decides treatment: usually high-dose steroid plus mycophenolate or cyclophosphamide. Hydroxychloroquine should continue. This is why every lupus visit includes a BP, urinalysis and creatinine. A sterile urine with casts isn't an infection, and contrast could further harm the kidneys.");

  sba("15", CT, "#sjogren",
    "<p>Rosa, 32, has dry eyes and anti-Ro (SSA) antibodies. She is 18 weeks pregnant and feels well.</p><p>What does her baby need to be monitored for?</p>",
    ["Heart block", "Hydrocephalus", "Cataracts", "Neural tube defect", "Kidney agenesis"],
    "Anti-Ro and anti-La antibodies cross the placenta and can scar the fetal AV node, causing permanent <b>congenital heart block</b>. Monitor with fetal heart rate checks or echocardiograms from about 16–18 weeks. <b>Hydroxychloroquine</b> lowers the risk. Neonatal lupus can also cause a rash, which fades as the mother's antibodies clear. The mother is often well, or doesn't yet know she has the antibody, so a baby with heart block may be the first clue.");

  Q2.match({ id: id("16"), lec: CT, ref: "#myositis", set: "clinical",
    q: "<p><b>\"My muscles are weak or sore.\"</b> For each patient, choose the best diagnosis.</p>",
    options: ["Dermatomyositis", "Statin myopathy", "Steroid myopathy", "Polymyalgia rheumatica", "Hypothyroid myopathy", "Myasthenia gravis", "Fibromyalgia"],
    items: [
      { q: "Norma, 62, can't rise from a chair. She has purple eyelids, scaly bumps over her knuckles and CK 6,000 U/L (30–200).", a: 0, why: "Weakness, <b>heliotrope rash and Gottron's papules</b>. Look for cancer at her age, and for lung disease and dysphagia." },
      { q: "Des, 71, has stiff, painful shoulders and hips every morning. Strength is full, CK is normal and ESR is 70 mm/h (0–20).", a: 3, why: "<b>Stiffness and pain, not weakness</b>, with a normal CK and high ESR. Ask about headache and vision." },
      { q: "Yasmin, 45, on prednisone for 8 months, has painless trouble climbing stairs. CK and ESR are normal.", a: 2, why: "Steroids cause painless proximal weakness with a <b>normal CK</b>. Reduce the dose if the disease allows." },
      { q: "Phil, 58, has aching, weak thighs, weight gain, constipation and slow-relaxing reflexes. CK is mildly raised.", a: 4, why: "Check <b>TSH</b> in anyone with raised CK, and before starting a statin or blaming one." }
    ], why: "Three questions: is it true weakness, is the CK high, and is the ESR high?" });

  sba("17", CT, "#raynaud",
    "<p>Two women have Raynaud's phenomenon. Jess, 18, has had it since 14, with symmetric attacks and no other symptoms. Colette, 47, developed it last year and has puffy fingers and a fingertip ulcer.</p><p>Which finding would best confirm that Colette's is secondary?</p>",
    ["Abnormal nailfold capillaries", "Colour change set off by the cold", "Attacks that affect both hands", "Numbness during an attack", "Relief when the hands are warmed"],
    "<b>Abnormal nailfold capillaries</b> point to systemic sclerosis or a related disease. Other warning signs are onset after 30–40, ulcers, asymmetry and a positive ANA. Colour change, numbness, both hands and relief with warming occur in both types. Primary Raynaud's (Jess) needs warmth, no smoking and, if troublesome, a calcium channel blocker. Testing further is worthwhile when capillaries are abnormal: ANA, anti-centromere and anti-Scl-70.");

  /* ---------------- inflammatory arthritis */
  sba("18", SN, "#as",
    "<p>Gordon, 58, has had ankylosing spondylitis for 30 years. He slipped on ice and has new neck pain. He is neurologically normal and his neck X-ray is hard to read but \"shows no obvious fracture\".</p><p>What is the safest next step?</p>",
    ["Hold his neck still and get a CT", "Discharge him with an NSAID", "Start gentle physiotherapy tomorrow", "Order flexion-extension X-rays of the neck", "Repeat the X-ray in 2 weeks"],
    "A fused, osteoporotic spine breaks like a <b>long bone</b>, even after a minor fall, and the fracture is often unstable. X-rays miss many. Hold him in <b>his usual</b> posture (don't force the neck straight), and use CT, adding MRI if there are neurological signs or doubt. A missed fracture can cause cord injury or an epidural hematoma.");

  sba("19", SN, "#spa",
    "<p>Nate, 29, has inflammatory back pain and is HLA-B27 positive. Since this morning he has had a painful red right eye, with light sensitivity, blurred vision and a small, irregular pupil.</p><p>What does he need?</p>",
    ["Same-day ophthalmology review", "Antibiotic drops for conjunctivitis", "Antihistamine drops for allergy", "Artificial tears and review in a week", "Urgent CT angiogram of the head"],
    "Pain, photophobia and a small, irregular pupil mean <b>acute anterior uveitis</b>, the commonest feature of spondyloarthritis outside the joints. It needs a slit lamp, steroid drops and dilating drops to prevent <b>synechiae</b>. Conjunctivitis itches or discharges and spares vision. If it recurs, an anti-TNF antibody treats both eye and spine. Artificial tears or drops for conjunctivitis would delay treatment and risk permanent damage. A small pupil also argues against angle closure, where it is mid-dilated.");

  sba("20", PA, "#extra-articular",
    "<p>Marguerite, 67, has had severe rheumatoid arthritis for 25 years and is booked for a hip replacement. She has had neck pain spreading to the back of her head, and tingling in both hands when she bends her neck.</p><p>What should be done before her anesthetic?</p>",
    ["Flexion-extension X-rays of the neck", "Repeat rheumatoid factor and anti-CCP", "Nerve conduction studies only", "A trial of a soft collar after surgery", "A bone density scan"],
    "Rheumatoid pannus can loosen the ligament holding the dens, causing <b>atlantoaxial subluxation</b>. Extending the neck to <b>intubate</b> her could crush the cord. Image first, add MRI for cord signs, and warn the anesthetist. Antibody levels don't help once the diagnosis is made. Nerve studies might find carpal tunnel syndrome, which is common in rheumatoid arthritis, but tingling set off by neck movement (Lhermitte's sign) points to the cord.");

  sba("21", PA, "#extra-articular",
    "<p>Lorne, 64, has long-standing, nodular rheumatoid arthritis. He has had three skin infections this year. His spleen is enlarged and his neutrophils are 0.7 × 10⁹/L (2.0–7.5).</p><p>What is the most likely diagnosis?</p>",
    ["Felty syndrome", "Sjögren syndrome", "Adult-onset Still disease", "Lupus", "Amyloidosis"],
    "Rheumatoid arthritis with an <b>enlarged spleen and low neutrophils</b> is Felty syndrome; infection is the main danger. First exclude a drug cause such as methotrexate, and large granular lymphocyte leukemia. Treat the arthritis itself, often with methotrexate or rituximab. Still disease raises neutrophils, with spiking fevers and a salmon rash. Sjögren syndrome and lupus can lower white cells too, but his nodules and long history of rheumatoid arthritis fit better with Felty syndrome.");

  sba("22", RT, "#dmard-table",
    "<p>Heather, 31, has well-controlled rheumatoid arthritis on methotrexate and hydroxychloroquine. She would like to become pregnant within the year.</p><p>What is the best plan?</p>",
    ["Stop methotrexate now; keep hydroxychloroquine", "Continue both until a pregnancy test is positive", "Stop both now and use no treatment", "Switch methotrexate to leflunomide now", "Stop hydroxychloroquine now; keep methotrexate"],
    "Methotrexate causes miscarriage and birth defects, so stop it <b>1–3 months before</b> trying, with folic acid and reliable contraception until then. <b>Hydroxychloroquine and sulfasalazine</b> are safe, as are some TNF inhibitors. Leflunomide is also teratogenic and stays in the body so long that it needs a cholestyramine washout. Good disease control before conception improves outcomes. Stopping everything risks a flare, which itself is linked to early birth and small babies.");

  sba("23", PA, "#extra-articular",
    "<p>Astrid, 30, has a week of fever, painful swollen ankles and tender red lumps on her shins. Chest X-ray shows enlarged hilar nodes on both sides.</p><p>What is the most likely diagnosis?</p>",
    ["Acute sarcoidosis", "Reactive arthritis", "Rheumatic fever", "Disseminated gonococcal infection", "Early rheumatoid arthritis"],
    "<b>Ankle arthritis, erythema nodosum and bilateral hilar nodes</b> (Löfgren syndrome) are so typical that biopsy often isn't needed. Most people recover within months with an NSAID. Think of tuberculosis and lymphoma if the picture isn't classic. Gonococcal infection causes tendon pain with pustules, not hilar nodes. Reactive arthritis also affects ankles in young adults, but follows a gut or genital infection and doesn't enlarge hilar nodes.");

  /* ---------------- crystals and infection */
  sba("24", MO, "#gout-treatment",
    "<p>Hector, 56, began allopurinol 3 weeks ago for recurrent gout with tophi. He now has another attack in his big toe and wants to stop the drug because \"it caused this\".</p><p>What is the best plan?</p>",
    ["Continue allopurinol and treat the flare", "Stop allopurinol for good", "Stop it, then restart at double the dose", "Swap allopurinol for daily aspirin", "Continue it and leave the flare untreated"],
    "Falling urate makes deposits shed crystals, so flares are common in the <b>first months</b>. Stopping makes urate swing and prolongs the problem. Treat with an NSAID, colchicine or steroid, and give low-dose <b>colchicine prophylaxis</b> for at least 3–6 months. Raise allopurinol slowly to a urate below 360 µmol/L. Stop it only for a <b>rash</b> or other hypersensitivity.");

  sba("25", MO, "#pseudogout",
    "<p>Ray, 42, has pseudogout in his knee, with chondrocalcinosis on X-ray. His second and third knuckles ache, and he has recently developed diabetes.</p><p>Which test would best uncover the underlying cause?</p>",
    ["Ferritin and transferrin saturation", "Rheumatoid factor and anti-CCP", "Serum uric acid", "HLA-B27", "Lyme serology"],
    "Pseudogout <b>before about 60</b> should prompt a search for a metabolic cause: hemochromatosis, hyperparathyroidism, low magnesium or low phosphatase. Second and third MCP pain with diabetes points to <b>hemochromatosis</b>. Also check calcium, magnesium and ALP. Phlebotomy protects the liver and heart, though the joints often don't improve. Uric acid is about gout, which has needle-shaped, negatively birefringent crystals. Rheumatoid arthritis also affects the knuckles but doesn't cause chondrocalcinosis.");

  sba("26", IN, "#hand-deep",
    "<p>Miguel, 38, a carpenter, had a splinter in his index finger 2 days ago. The whole finger is now swollen and held slightly bent. It is tender all along the palm side, and passively straightening it is agony.</p><p>What is the best management?</p>",
    ["IV antibiotics and urgent hand surgery", "Oral antibiotics and review in 3 days", "Drainage at the nail fold", "A splint and an NSAID", "Steroid injection of the tendon sheath"],
    "These are the four <b>Kanavel signs</b> of flexor tendon sheath infection: fusiform swelling, flexed posture, tenderness along the sheath and pain on passive extension. Pus in a closed sheath destroys the tendon within hours to days, so it needs IV antibiotics and usually <b>washout</b>. Nail-fold drainage treats a paronychia. Three days of oral antibiotics is the common mistake. A felon or paronychia is limited to the fingertip and doesn't hurt along the whole sheath.");

  sba("27", IN, "#cellulitis-vs-abscess",
    "<p>Doug, 60, has diabetes. A red patch on his calf has spread 10 cm in 3 hours. He is in extreme pain, with blisters, a dusky centre and crackling under the skin. BP is 86/50.</p><p>What will most improve his survival?</p>",
    ["Immediate surgical debridement", "An MRI to define its extent", "Oral cephalexin", "Hyperbaric oxygen first", "Waiting for blood culture results"],
    "Rapid spread, <b>pain out of proportion</b>, blisters, crepitus and shock mean <b>necrotizing fasciitis</b>. Antibiotics can't reach dead tissue, so surgery is both the test and the treatment, and imaging must not delay it. Start broad IV antibiotics plus <b>clindamycin</b> to block toxins, with fluids, and plan a second look. Early on, the skin can look nearly normal, so pain out of proportion is the sign not to miss.");

  /* ---------------- spine, bone tumours, trauma */
  sba("28", BK, "#myelopathy",
    "<p>Louise, 65, has breast cancer. She has 2 weeks of mid-back pain that is worse lying down, and since yesterday her legs are heavy. She has brisk knee reflexes and a sensory level at T8.</p><p>What should happen first?</p>",
    ["Dexamethasone and urgent whole-spine MRI", "Spine X-rays and a clinic visit", "Physiotherapy and acetaminophen", "A bone scan next week", "Lumbar puncture"],
    "This is <b>metastatic spinal cord compression</b>. Whether she walks afterwards depends mostly on whether she can walk <b>when treated</b>. Give dexamethasone on suspicion and image the <b>whole</b> spine, since several levels are often involved. Then surgery, radiotherapy or both. Pain worse lying down is a warning sign; a normal X-ray doesn't exclude it. A bone scan shows metastases but not the cord.");

  sba("29", BK, "#fractures",
    "<p>Bernard, 71, has 3 months of back pain that wakes him, fatigue and a new vertebral fracture. Hemoglobin is 92 g/L (135–175), calcium 2.9 mmol/L (2.1–2.6), creatinine 190 µmol/L (60–110), and ALP is normal.</p><p>Which test is most likely to lead to the diagnosis?</p>",
    ["Serum protein electrophoresis", "HLA-B27 and sacroiliac X-rays", "Prostate-specific antigen", "Bone scan", "25-hydroxyvitamin D"],
    "High <b>calcium, renal failure, anemia and bone lesions</b> (CRAB) mean multiple myeloma. Look for a monoclonal protein (electrophoresis plus free light chains), then do a bone marrow biopsy and low-dose whole-body CT or MRI. Bone scans miss it because the lesions are purely <b>lytic</b>, which is also why ALP is normal. Avoid NSAIDs, which can worsen the kidneys.");

  Q2.match({ id: id("30"), lec: ON, ref: "#classification", set: "clinical",
    q: "<p><b>Bone tumours.</b> For each patient, choose the most likely diagnosis.</p>",
    options: ["Osteosarcoma", "Ewing sarcoma", "Osteoid osteoma", "Osteochondroma", "Giant cell tumour of bone", "Chondrosarcoma", "Metastatic carcinoma"],
    items: [
      { q: "Tyler, 15, has knee pain at night and a firm swelling. X-ray shows a sunburst pattern at the distal femoral metaphysis with lifted periosteum.", a: 0, why: "Teenager, <b>metaphysis near the knee</b>, sunburst and Codman triangle. MRI and chest CT, then biopsy at a sarcoma centre." },
      { q: "Aiden, 11, has fever and thigh pain. X-ray shows onion-skin layers along the mid-shaft of the femur.", a: 1, why: "<b>Diaphysis</b> with onion-skinning, and it can mimic osteomyelitis. It carries a t(11;22) translocation." },
      { q: "Sean, 19, has shin pain at night that vanishes with ibuprofen. CT shows a tiny lucent spot ringed by dense bone.", a: 2, why: "A small nidus making prostaglandins, so <b>NSAIDs work dramatically</b>. Radiofrequency ablation cures it." },
      { q: "Claire, 32, has knee pain. X-ray shows a \"soap bubble\" lesion reaching the end of the proximal tibia.", a: 4, why: "A lytic lesion at the <b>epiphysis</b> after the growth plates close. Benign, but locally destructive." }
    ], why: "Age plus position in the bone (epiphysis, metaphysis or diaphysis) narrows the list. Over 40, metastasis and myeloma are commonest." });

  sba("31", FX, "#vte",
    "<p>Jamal, 23, broke his femur 36 hours ago and is waiting for surgery. He is now confused and breathless, with oxygen saturation 86% and pinpoint red spots over his chest and armpits.</p><p>What is the most likely diagnosis?</p>",
    ["Fat embolism syndrome", "Pulmonary embolism from a DVT", "Opioid overdose", "Meningococcal sepsis", "Alcohol withdrawal"],
    "<b>Hypoxia, confusion and petechiae</b> 1–3 days after a long-bone fracture is fat embolism syndrome. Treatment is supportive, with oxygen and ventilation if needed; <b>early fixation</b> lowers the risk. A clot from a DVT usually comes later and doesn't cause petechiae. Opioids slow breathing and shrink pupils. Meningococcal sepsis also causes petechiae and confusion, but brings fever and shock rather than hypoxia after a femur fracture.");
})();
