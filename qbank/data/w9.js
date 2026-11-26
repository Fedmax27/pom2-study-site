/* Week 9 · Musculoskeletal (2026-11-12). Adapted from the class qbank (src = their id) unless null. */
(function () {
  const UR = "w9-upper-limb-radiology", W2 = "w9-wrist-and-hand-2", HJ = "w9-hip-joint", GT = "w9-gluteal-region-and-thigh",
        HP = "w9-hip-pain", K1 = "w9-knee-1", LG = "w9-leg", K2 = "w9-knee-2", FA = "w8-muscles-of-the-forearm";

  /* ---------------------------------------------------- 8.6 (taught with the hand) */
  qb(FA, "#hand-clinical", ["workbook-msk-Q36", "Workbook · MSK"],
    "A soccer ball strikes the tip of a goalkeeper's index finger. The finger is swollen and the tip droops: she can't actively straighten the distal joint. The rest of the finger works. Diagnosis and management?",
    ["Mallet finger; splint the DIP in extension", "Boutonnière deformity; surgical repair", "Jersey finger; x-ray and grip exercises", "Trigger finger; reassurance", "Collateral ligament sprain; buddy taping"],
    0,
    "Loss of distal joint extension after a blow to the tip is <b>mallet finger</b>: the extensor tendon (or a bony fragment) has pulled off. Splint the DIP <b>continuously in extension</b>; a large avulsion fracture needs pinning.");

  /* ---------------------------------------------------- 9.1 Upper limb radiology */
  qb(UR, "#shoulder", ["new-msk-Q97", "Case-based learning"],
    "The AP film of an injured shoulder shows the humeral head out of the glenoid. Which view do you need to say which way it has dislocated?",
    ["Scapular Y view", "A repeat AP view", "Grashey view", "Clavicle series", "Internal rotation view"],
    0,
    "One view can't show direction. On the <b>Y view</b> the head should sit at the centre of the Y; <b>anterior</b> dislocations sit under the coracoid, posterior ones behind the glenoid.");

  qb(UR, "#elbow", ["new-msk-Q14", "Case-based learning"],
    "A lateral elbow film for a large swelling shows normal bones and a well-defined, low-density oval mass in the soft tissues in front of the joint. Most likely diagnosis?",
    ["Lipoma", "Joint effusion", "Olecranon bursitis", "Giant cell tumour of bone", "Supracondylar fracture"],
    0,
    "Fat is <b>low density</b>, and a well-defined fatty mass is a lipoma until CT or MRI says otherwise. The lesson: <b>normal bones don't rule out disease</b>, so always read the soft tissues.");

  qb(UR, "#elbow", null,
    "A 6-year-old fell on his outstretched hand. The lateral elbow film shows no obvious fracture, but a posterior fat pad is visible. What does this mean?",
    ["An effusion, most likely from an occult supracondylar fracture", "A normal finding in children", "Olecranon bursitis", "An effusion from a radial head fracture, the usual paediatric injury", "Nursemaid's elbow"],
    0,
    "A small anterior fat pad is normal; <b>any visible posterior fat pad</b> means an effusion, usually from a fracture. In a child think <b>supracondylar</b>; in an adult, the radial head or neck.");

  qb(UR, "#elbow", null,
    "On a lateral elbow film, the radiocapitellar line (along the radial shaft) misses the centre of the capitellum. What does this suggest?",
    ["Radial head dislocation", "Supracondylar fracture", "Olecranon fracture", "Normal variant", "Medial epicondyle avulsion"],
    0,
    "The <b>radiocapitellar line</b> should hit the capitellum on every view; if not, the radial head is dislocated. The <b>anterior humeral line</b> is the one that flags a supracondylar fracture.");

  qb(UR, "#wrist", null,
    "On a PA wrist film after a fall, which finding signals a carpal ligament injury or dislocation even if no bone looks broken?",
    ["A break or step in one of Gilula's three arcs", "A small anterior fat pad", "Ulnar styloid prominence", "A visible pisiform overlapping the triquetrum", "Normal carpal spacing"],
    0,
    "Trace the three <b>Gilula arcs</b> along the carpal rows. Any break, step or widened gap means a carpal injury such as a perilunate dislocation.");

  /* ---------------------------------------------------- 9.2 Wrist & hand 2 */
  qb(W2, "#cts", ["reviews-msk-Q20", "Written from review slides"],
    "A 50-year-old has numbness of the thumb and index finger. Which finding most favours a C6 radiculopathy over carpal tunnel syndrome?",
    ["Numbness extending up the lateral forearm", "Symptoms that wake her at night and ease with shaking", "A positive Phalen sign", "Weak thumb abduction", "Symptoms worse holding a phone"],
    0,
    "In carpal tunnel syndrome everything proximal to the wrist is normal, so <b>sensory change stays in the hand</b>. C6 spreads up the lateral forearm and weakens biceps and wrist extensors, with a reduced reflex.");

  qb(W2, "#cts", ["hippo-msk-Q19", "HippoNotes"],
    "A factory worker has numbness of the index and middle fingers and a positive Tinel's at the wrist. Which finding would point you toward a C6 radiculopathy instead?",
    ["Weak elbow flexion and wrist extension", "Thenar wasting with weak opposition", "A sharply defined area of numbness on the palmar fingers", "Clumsiness of the index and middle fingers", "Symptoms worse with a flexed wrist"],
    0,
    "<b>Biceps and wrist extensors</b> belong to the C6 myotome, which carpal tunnel can't touch. Thenar wasting, clumsiness and wrist-position symptoms all fit the median nerve at the wrist.");

  qb(W2, "#cts", ["new-msk-Q101", "Case-based learning"],
    "A 53-year-old with night-time tingling over the radial hand has positive Tinel's and Phalen's at the wrist, reduced pinprick there, and tender epicondyles. Which investigation do you order?",
    ["Nerve conduction studies and EMG", "MRI of the cervical spine", "Wrist and hand x-rays", "Ultrasound of both elbows", "Bloodwork for rheumatoid factor"],
    0,
    "<b>EMG and nerve conduction studies</b> separate nerve from muscle or bone, locate the lesion (wrist vs elbow vs root) and grade severity. The epicondylosis is clinical and needs no test.");

  qb(W2, "#cts", ["new-msk-Q102", "Case-based learning"],
    "Nerve studies confirm carpal tunnel syndrome in a 53-year-old with full strength. Initial management?",
    ["Education and a rigid wrist splint at night", "Carpal tunnel release", "A two-week course of oral anti-inflammatories", "Steroid injection into the tunnel", "Gabapentin"],
    0,
    "The ladder: <b>education → night splint (the mainstay) → steroid injection → release</b>. Weakness or wasting moves you up faster.");

  qb(W2, "#ulnar", ["hippo-msk-Q20", "HippoNotes"],
    "Which statement about the ulnar nerve is FALSE?",
    ["Its injury causes numbness of the lateral one and a half digits", "Its commonest injury site is behind the medial epicondyle", "Its deep branch supplies the interossei and adductor pollicis", "It runs with the ulnar artery through Guyon's canal", "It supplies the hypothenar muscles"],
    0,
    "The ulnar nerve supplies the <b>medial</b> one and a half digits. Everything else is true.");

  qb(W2, "#median", ["hippo-msk-Q30", "HippoNotes"],
    "A cook's knife slips across the base of the thenar eminence. Afterward the skin over the thenar eminence and central palm is numb, but she can oppose her thumb. Which branch was cut?",
    ["Palmar cutaneous branch of the median nerve", "Recurrent branch of the median nerve", "A digital branch of the median nerve", "Superficial branch of the radial nerve at the wrist", "Superficial branch of the ulnar nerve"],
    0,
    "The <b>palmar cutaneous branch</b> leaves before the carpal tunnel to supply the central palm (which is why carpal tunnel syndrome spares it). The recurrent branch is motor to the thenar muscles.");

  qb(W2, "#lesions", null,
    "A man asked to make a fist can only flex his ring and little fingers; the thumb, index and middle fingers stay straight. Where is the lesion?",
    ["Median nerve at or above the elbow", "Median nerve at the wrist", "Ulnar nerve at the elbow", "Ulnar nerve at the wrist", "Radial nerve in the spiral groove"],
    0,
    "The <b>hand of benediction</b>: a high median lesion loses flexor digitorum superficialis and the lateral profundus. At the wrist the long flexors are spared and you see thenar wasting instead.");

  qb(W2, "#lesions", null,
    "A competitive cyclist has numb ring and little fingers and wasting of the hand intrinsics. Finger flexion is normal and his wrist doesn't deviate radially when flexed. Most likely diagnosis and fix?",
    ["Ulnar nerve at the wrist; pad the handlebars", "Ulnar neuropathy at the elbow; a night towel splint", "C8 radiculopathy; cervical MRI", "Carpal tunnel syndrome; a night wrist splint", "Thoracic outlet syndrome; physio"],
    0,
    "<b>Handlebar neuropathy</b> compresses the ulnar nerve in <b>Guyon's canal</b>: numb digits 4–5 and weak intrinsics, but flexor carpi ulnaris and profundus (supplied higher up) are spared. Take the pressure off.");

  qb(W2, "#lesions", ["workbook-msk-Q18", "Workbook · MSK"],
    "A patient with an ulnar nerve lesion can't spread his fingers apart or squeeze a card between them. Which muscles do these two movements test?",
    ["Spreading: dorsal interossei; squeezing: palmar interossei", "Spreading: palmar interossei; squeezing: dorsal interossei", "Spreading: lumbricals; squeezing: dorsal interossei", "Spreading: extensor digitorum; squeezing: lumbricals", "Both: the lumbricals"],
    0,
    "<b>Dorsal ABduct, Palmar ADduct</b> (DAB, PAD). All interossei are supplied by the deep branch of the ulnar nerve.");

  qb(W2, "#ulnar-wrist", ["hippo-msk-Q26", "HippoNotes"],
    "Two hours after falling on his outstretched hand skateboarding, a 19-year-old is tender in the hollow between the tendons on the radial side of his wrist. Which injury must you assume?",
    ["Scaphoid fracture", "Colles fracture", "Perilunate dislocation", "Trapezium fracture", "Ulnar styloid fracture"],
    0,
    "<b>Snuffbox tenderness</b> after a fall on the outstretched hand is a scaphoid fracture until proven otherwise; normal films don't rule it out.");

  /* ---------------------------------------------------- 9.3 Hip joint */
  qb(HJ, "#blood", ["module-msk-Q83", "Case-based learning"],
    "A football player's hip dislocates posteriorly in a tackle. Months later he develops avascular necrosis of the femoral head. Which artery was most likely disrupted?",
    ["Medial circumflex femoral artery", "Artery of the ligament of the head", "Lateral circumflex femoral artery", "Profunda femoris artery", "Obturator artery"],
    0,
    "The femoral head is fed mainly by the <b>medial circumflex femoral</b> via retinacular vessels up the neck. A <b>neck fracture or posterior dislocation</b> tears them. The ligament-of-the-head artery matters only in children.");

  qb(HJ, "#presentation", ["reviews-msk-Q21", "Written from review slides"],
    "Edith, 84, can't get up after a fall and has groin pain. How does the affected leg typically look?",
    ["Shortened, externally rotated, abducted", "Lengthened, internally rotated, adducted", "Shortened, internally rotated, adducted", "Normal length, neutral rotation", "Lengthened, externally rotated, adducted"],
    0,
    "Hip fracture: <b>shortened, externally rotated and abducted</b>, can't bear weight. An impacted fracture may look almost normal, so x-ray anyway.");

  qb(HJ, "#approach", ["reviews-msk-Q22", "Written from review slides"],
    "Harold, 82, has a displaced femoral neck fracture after he 'found himself on the floor'. Besides pelvis and hip films, which investigation best addresses why he fell?",
    ["ECG and troponin", "MRI of the hip", "CT of the pelvis", "Repeat hip views", "Knee x-ray"],
    0,
    "A fall in an older adult is rarely purely mechanical. Look for the cause: <b>ECG and troponin</b> (arrhythmia, MI), CBC, electrolytes, and a chest x-ray (pneumonia).");

  qb(HJ, "#management", ["new-msk-Q133", "Case-based learning"],
    "A 75-year-old's x-ray shows a displaced femoral neck fracture. Management?",
    ["Arthroplasty within 24–48 hours", "Bed rest and traction for 6 weeks", "Closed reduction and a hip spica", "Screw fixation after a week of observation", "An intramedullary nail next week"],
    0,
    "Almost everyone gets <b>surgery within 24–48 hours</b> to get moving. <b>Displaced neck → hemi- or total arthroplasty</b> (the head's blood supply is gone); inter- and subtrochanteric → intramedullary nail.");

  qb(HJ, "#management", null,
    "The day after a hip hemiarthroplasty, which plan best prevents the complications that kill hip fracture patients?",
    ["Mobilise early and give LMWH for 14–30 days", "Strict bed rest for a week to protect the implant", "Antibiotics for 6 weeks", "A urinary catheter until discharge", "Delay physio until the wound heals"],
    0,
    "The complications come from <b>immobility</b>: VTE, pneumonia, delirium, pressure sores, UTI. <b>Mobilise early</b>, give LMWH 14–30 days, then prevent the next fall and treat the osteoporosis.");

  qb(HJ, "#burden", null,
    "Which statement about hip fractures is true?",
    ["About a quarter of patients die within a year", "Most are managed without surgery", "Significant trauma is always needed to cause one", "Risk depends only on bone density", "Pain is always severe"],
    0,
    "Hip fractures are common and deadly: <b>25% one-year mortality</b>. Risk = falls risk + osteoporosis risk, and minimal trauma or pain doesn't rule one out in the elderly.");

  qb(HJ, "#joint", null,
    "Which ligament is the strongest in the body and limits hip extension, letting us stand 'quietly'?",
    ["Iliofemoral ligament", "Pubofemoral ligament", "Ischiofemoral ligament", "Ligament of the head of the femur", "Inguinal ligament"],
    0,
    "The <b>iliofemoral (Y) ligament</b> at the front and top limits extension. The spiral of the three capsular ligaments screws the head into the socket in extension.");

  /* ---------------------------------------------------- 9.4 Gluteal region & thigh */
  qb(GT, "#gluteal-muscles", ["module-msk-Q88", "Case-based learning"],
    "Two weeks after a right hip replacement, a 72-year-old's right hip drops each time her right leg swings forward. Which muscle is weak?",
    ["Left gluteus medius", "Right gluteus medius", "Left gluteus maximus", "Right gluteus maximus", "Right tensor fasciae latae"],
    0,
    "The pelvis drops on the <b>swinging</b> side because the abductors of the <b>stance</b> side can't hold it level. Right drop on right swing → <b>left gluteus medius</b> (superior gluteal nerve).");

  qb(GT, "#gluteal-nv", ["workbook-msk-Q23", "Workbook · MSK"],
    "Where in the buttock do you give an intramuscular injection, and what are you avoiding?",
    ["The upper outer quadrant, to avoid the sciatic nerve", "The lower outer quadrant, to avoid piriformis", "The lower inner quadrant, to avoid the pudendal nerve", "The upper inner quadrant, to avoid the superior gluteal artery", "The lower outer quadrant, to avoid the femoral vessels"],
    0,
    "<b>Superolateral quadrant</b> (finger on the ASIS, spread along the iliac crest) keeps the needle away from the <b>sciatic nerve</b>, which leaves below piriformis.");

  qb(GT, "#gluteal-nv", ["workbook-msk-Q30", "Workbook · MSK"],
    "Which muscle–nerve pairing is INCORRECT?",
    ["Gluteus maximus – superior gluteal nerve", "Quadriceps – femoral nerve", "Adductor longus – obturator nerve", "Semitendinosus – tibial division of the sciatic nerve", "Gluteus medius – superior gluteal nerve"],
    0,
    "<b>Gluteus maximus</b> takes the <b>inferior</b> gluteal nerve (it gets you out of a chair). Medius and minimus, the superior muscles, take the superior gluteal nerve.");

  qb(GT, "#posterior", ["module-msk-Q91", "Case-based learning"],
    "A hurdler feels a pop in the back of his lead thigh. Days later there's extensive bruising, and x-ray shows an avulsion from the ischial tuberosity. Which muscles attach there? <i>(Select all that apply.)</i>",
    ["Biceps femoris (long head)", "Semimembranosus", "Semitendinosus", "Gluteus maximus", "Gluteus medius"],
    [0, 1, 2],
    "The <b>hamstrings</b> (semitendinosus, semimembranosus, long head of biceps) arise from the ischial tuberosity. Big avulsions in athletes are often repaired.");

  qb(GT, "#popliteal", ["module-msk-Q92", "Case-based learning"],
    "An 85-year-old has 6 weeks of painless right leg swelling and a pulsatile mass high in the popliteal fossa. Top of the differential?",
    ["Popliteal artery aneurysm", "Baker's cyst", "Synovial sarcoma", "Popliteal vein varix", "Deep vein thrombosis alone"],
    0,
    "<b>Pulsatile means arterial.</b> Popliteal aneurysm is the most common peripheral aneurysm and can compress the vein, swelling the leg. A Baker's cyst isn't pulsatile.");

  qb(GT, "#femoral-triangle", ["module-msk-Q96", "Case-based learning"],
    "A 52-year-old woman has a groin bulge that grows when she does crunches. It lies below the inguinal ligament. Most likely?",
    ["Femoral hernia", "Direct inguinal hernia", "Indirect inguinal hernia", "Incisional hernia", "Saphena varix"],
    0,
    "A bulge <b>below</b> the inguinal ligament, more common in women, is a <b>femoral hernia</b> through the femoral ring, into the empty canal medial to the vein (NAVEL).");

  qb(GT, "#femoral-triangle", ["workbook-msk-Q28", "Workbook · MSK"],
    "Listing the contents of the femoral triangle from lateral to medial, where does a femoral hernia sit?",
    ["Nerve, artery, vein, hernia, lymphatics", "Hernia, nerve, artery, vein, lymphatics", "Nerve, hernia, artery, vein, lymphatics", "Lymphatics, hernia, vein, artery, nerve", "Nerve, artery, hernia, vein, lymphatics"],
    0,
    "<b>NAVEL</b>: nerve, artery, vein, <b>empty space</b> (the femoral canal, where hernias go), lymphatics.");

  qb(GT, "#gluteal-muscles", ["new-msk-Q125", "Case-based learning"],
    "A 9-year-old with right knee pain lurches his trunk over his right hip each time he stands on that leg. Stride length and stance timing are normal. What is this gait?",
    ["Trendelenburg gait", "Antalgic (painful) gait", "Cerebellar ataxic gait", "Spastic diplegic gait", "Idiopathic toe-walking gait"],
    0,
    "Leaning over the stance hip keeps the pelvis level when the <b>gluteus medius on that side</b> is weak. An antalgic gait shortens stance on the painful side. Knee pain in a child should make you examine the hip.");

  qb(GT, "#organization", null,
    "A man with a femoral nerve injury will have weakness of which movement?",
    ["Knee extension", "Hip adduction", "Knee flexion", "Ankle dorsiflexion", "Hip abduction"],
    0,
    "Thigh compartments: <b>anterior = femoral</b> (flex hip, <b>extend knee</b>), medial = obturator (adduct), posterior = sciatic (extend hip, flex knee).");

  qb(GT, "#foramina", null,
    "Which structure leaves the pelvis through the greater sciatic foramen ABOVE piriformis?",
    ["Superior gluteal nerve", "Sciatic nerve", "Inferior gluteal nerve", "Pudendal nerve", "Posterior cutaneous nerve of the thigh"],
    0,
    "Only the <b>superior gluteal</b> vessels and nerve exit above piriformis. Everything else, including the sciatic nerve, exits below it.");

  /* ---------------------------------------------------- 9.5 Hip pain */
  qb(HP, "#gt-bursitis", ["reviews-msk-Q23", "Written from review slides"],
    "Gwen, 58, has lateral hip pain worst lying on that side at night. She puts her socks on easily. She's tender over the greater trochanter and Ober's test is positive. Diagnosis?",
    ["Greater trochanteric pain syndrome", "Osteoarthritis of the hip joint", "Tear of the acetabular labrum", "Piriformis syndrome", "L5 radiculopathy from the spine"],
    0,
    "Lateral pain, <b>point tenderness over the trochanter</b>, can't lie on it, positive Ober's: a clinical diagnosis. Easy socks argue against hip OA, which hurts in the groin and loses internal rotation.");

  qb(HP, "#gtps", ["new-msk-Q119", "Case-based learning"],
    "A 57-year-old has lateral hip pain, trochanteric tenderness, pain on resisted abduction and a slight Trendelenburg gait. What is the underlying pathology?",
    ["Gluteus medius and minimus tendinopathy", "A bursa inflamed by a fall two years ago", "A labral tear felt laterally", "Sciatic nerve compression at piriformis", "Early hip osteoarthritis"],
    0,
    "In the pain syndrome, bursitis is only half the story: it's chronic <b>tendinopathy of the hip abductors</b>, hence painful resisted abduction and the Trendelenburg gait. Treat with abductor strengthening and load management.");

  qb(HP, "#oa", ["new-msk-Q15", "Case-based learning"],
    "A 65-year-old has 2 years of groin pain, morning stiffness under 30 minutes and lost internal rotation. You diagnose hip osteoarthritis; he asks for an MRI. What do you say?",
    ["An x-ray can confirm it; MRI isn't needed", "MRI is the best test for arthritis", "CT is better than MRI for arthritis, so do that", "Ultrasound is faster, so do that", "No imaging is ever useful in OA"],
    0,
    "Hip OA is a <b>clinical diagnosis that an x-ray confirms</b> (joint-space narrowing, sclerosis, osteophytes). MRI and CT add nothing, and the films often don't match the symptoms.");

  qb(HP, "#socks", ["new-msk-Q16", "Case-based learning"],
    "You can't decide between greater trochanteric pain syndrome and hip OA in a 71-year-old. She tells you she has no trouble putting her socks on sitting down. Which is more likely?",
    ["Greater trochanteric pain syndrome", "Osteoarthritis of the hip joint", "Both equally likely", "Avascular necrosis of the femoral head", "A tear of the acetabular labrum"],
    0,
    "Socks need <b>flexion and external rotation</b> (basically FABER), which an arthritic hip resists. In the pain syndrome hip range of motion is usually comfortable.");

  qb(HP, "#avn", null,
    "Leila, 34, with lupus on prednisone for a year, develops new groin pain on weight bearing. What do you do?",
    ["Hip x-ray now, looking for avascular necrosis", "Reassure; it's a muscle strain", "Increase the prednisone for a presumed lupus flare", "Physio for 6 weeks, then reassess", "MR arthrogram for a labral tear"],
    0,
    "Steroids, alcohol, lupus, sickle cell disease, radiation and trauma cause <b>avascular necrosis</b>. <b>New hip pain on steroids means an x-ray right away</b>.");

  qb(HP, "#labral", null,
    "A 28-year-old runner has vague groin pain with clicking and catching. Hip films are normal. Study of choice?",
    ["MR arthrogram", "Plain MRI without contrast", "CT of the pelvis", "Bone scan", "Ultrasound"],
    0,
    "A <b>labral tear</b> gives groin pain with mechanical symptoms, often in active women. Contrast in the joint (MR arthrogram) outlines the labrum.");

  qb(HP, "#piriformis", null,
    "A 40-year-old has buttock pain that's worse after sitting through meetings, sometimes with tingling down the back of the thigh. Her back exam is normal. Most likely?",
    ["Piriformis syndrome", "Greater trochanteric pain syndrome", "Hip osteoarthritis", "Labral tear", "Femoral hernia"],
    0,
    "<b>Posterior buttock</b> pain points to piriformis, the sacroiliac joint or the back. Piriformis syndrome is worse with <b>sitting</b> and can irritate the sciatic nerve; FAIR and Freiberg tests reproduce it.");

  qb(HP, "#where", null,
    "Where a patient points when they say 'hip' narrows the differential. Which pairing is correct?",
    ["Groin: inside the joint", "Groin: greater trochanteric pain syndrome", "Lateral thigh: labral tear", "Posterior buttock: hip osteoarthritis", "Lateral thigh: avascular necrosis"],
    0,
    "<b>Groin = true hip</b> (intra-articular). <b>Lateral</b> = trochanter (bursitis, gluteal tendinopathy). <b>Posterior buttock</b> = piriformis, sacroiliac joint or back.");

  /* ---------------------------------------------------- 9.6 Knee 1 */
  qb(K1, "#ligaments", ["workbook-msk-Q25", "Workbook · MSK"],
    "Which ligament is INCORRECTLY matched to its job?",
    ["Posterior cruciate – resists anterior translation of the tibia", "Medial collateral – resists valgus", "Lateral collateral – resists varus", "Anterior cruciate – resists anterior translation of the tibia", "Posterior cruciate – resists posterior translation of the tibia"],
    0,
    "Each cruciate is named for where it attaches on the tibia and stops the tibia moving <b>that way</b>: the <b>PCL resists posterior</b> translation (posterior drawer, sag sign), the ACL anterior.");

  qb(K1, "#triad", ["reviews-msk-Q27", "Written from review slides"],
    "A rugby player is tackled from the outside onto a planted, flexed, externally rotated knee. Which three structures make up the injury that classically follows?",
    ["Medial collateral, medial meniscus, anterior cruciate", "Lateral collateral, lateral meniscus, posterior cruciate", "Medial collateral, lateral meniscus, posterior cruciate", "Anterior cruciate, posterior cruciate, patellar tendon", "Lateral collateral, medial meniscus, anterior cruciate"],
    0,
    "The <b>unhappy triad</b>: valgus tears the MCL, which drags the attached medial meniscus, and rotation of the flexed knee tears the ACL.");

  qb(K1, "#acl", ["reviews-msk-Q24", "Written from review slides"],
    "Sophie, 19, plants and pivots playing soccer, feels a pop, and her knee swells markedly within a few hours. Which exam manoeuvre is most accurate for the likely injury?",
    ["Lachman test", "McMurray test", "Posterior drawer test", "Valgus stress test", "Thessaly test"],
    0,
    "Non-contact pivoting while decelerating, a pop and <b>rapid hemarthrosis</b> (a vessel runs in the ligament) is an ACL tear. <b>Lachman</b> is the best test; pivot shift is mostly done under anaesthesia.");

  qb(K1, "#pcl", ["reviews-msk-Q25", "Written from review slides"],
    "A driver's flexed knee hits the dashboard. He has vague knee pain and little swelling. With both knees flexed, the injured tibia sags backward. Which structure is injured?",
    ["Posterior cruciate ligament", "Anterior cruciate ligament", "Medial collateral ligament", "Medial meniscus", "Patellar tendon"],
    0,
    "A blow to the front of the tibia with the knee bent pushes it backward: <b>PCL</b>. Pain is ill-defined with minimal swelling; posterior drawer and sag sign are positive.");

  qb(K1, "#meniscal-injury", ["reviews-msk-Q26", "Written from review slides"],
    "A 42-year-old twisted his knee with his foot planted. It swelled the next day and now catches and locks. He has medial joint line tenderness and a positive Thessaly test. Diagnosis?",
    ["Medial meniscal tear", "Anterior cruciate rupture", "Medial collateral sprain", "Patellofemoral pain", "Iliotibial band friction"],
    0,
    "Twisting on a planted foot, <b>delayed swelling</b>, joint line pain and <b>mechanical symptoms</b> = meniscus. ACL tears swell within hours.");

  qb(K1, "#menisci", ["workbook-msk-Q27", "Workbook · MSK"],
    "Which statement about meniscal tears is true?",
    ["Peripheral tears heal best because the capsular vessels supply them", "Central tears heal fastest because of the geniculate vessels", "The lateral meniscus is the one in the unhappy triad", "The lateral meniscus is fused to the lateral collateral ligament", "Meniscal tears never cause locking"],
    0,
    "Only the <b>peripheral rim</b> has a blood supply; central tears rely on synovial fluid and heal poorly. The <b>medial</b> meniscus is attached to the MCL; the lateral isn't attached to the LCL.");

  qb(K1, "#collaterals", ["module-msk-Q101", "Case-based learning"],
    "Landing from a jump shot, a basketball player is hit on the outside of her knee, forcing her lower leg outward. She has immediate medial pain with little swelling. Most likely injury?",
    ["Medial collateral ligament", "Anterior cruciate ligament", "Posterior cruciate ligament", "Lateral collateral ligament", "Lateral meniscus"],
    0,
    "A blow to the outside of the knee is a <b>valgus</b> force that stretches the <b>MCL</b>. Extra-articular, so little effusion.");

  qb(K1, "#collaterals", ["module-msk-Q100", "Case-based learning"],
    "After a valgus tackle, a rugby player has a lax MCL, and you worry about the ACL too. How do you test it?",
    ["Pull the tibia forward under the femur", "Push the tibia backward under the femur", "Open the medial side of the knee", "Open the lateral side of the knee", "Compress and rotate the knee"],
    0,
    "The ACL stops <b>anterior translation</b> of the tibia, so Lachman and the anterior drawer pull it forward. Pushing backward tests the PCL; opening the joint tests the collaterals.");

  qb(K1, "#meniscal-injury", ["new-msk-Q18", "Case-based learning"],
    "A hockey player's skate catches and his knee twists. He has immediate medial pain but no swelling until that night. Most likely diagnosis?",
    ["Medial meniscal tear", "Anterior cruciate tear", "Medial collateral sprain", "Posterior cruciate tear", "Patellar dislocation"],
    0,
    "<b>Rotation with the foot fixed</b>, medial joint line pain and <b>delayed</b> swelling fits the meniscus. An ACL tear swells within hours.");

  qb(K1, "#acl", null,
    "A 25-year-old with a suspected ACL tear has a convincing Lachman test. What do you image first?",
    ["An x-ray to rule out fracture", "MRI before any examination", "CT of the knee", "Ultrasound of the ligament", "Nothing; arthroscopy directly"],
    0,
    "<b>X-ray rules out a fracture</b>. MRI is for an unclear exam or surgical planning.");

  /* ---------------------------------------------------- 9.7 Leg */
  qb(LG, "#nerves", null,
    "Lucas, 30, has a foot drop and numbness over the dorsum of the foot and first web space after a tight cast was removed. Eversion is also weak. Where is the lesion?",
    ["Common fibular nerve at the fibular neck", "Deep fibular nerve alone", "Superficial fibular nerve alone", "Tibial nerve in the tarsal tunnel behind the ankle", "L4 nerve root"],
    0,
    "The <b>common fibular nerve</b> wraps the fibular neck under the skin. It splits into the <b>deep</b> (dorsiflexors, first web space) and <b>superficial</b> (evertors, dorsum of the foot), so both are out.");

  qb(LG, "#compartments", null,
    "Which leg compartment is correctly paired with its job and nerve?",
    ["Lateral: eversion, superficial fibular nerve", "Anterior: plantarflexion, tibial nerve", "Lateral: inversion, deep fibular nerve", "Deep posterior: dorsiflexion, deep fibular nerve", "Superficial posterior: eversion, sural nerve"],
    0,
    "Four compartments, one job, one nerve: <b>anterior</b> dorsiflexion (deep fibular), <b>lateral</b> eversion (superficial fibular), <b>superficial posterior</b> plantarflexion (tibial), <b>deep posterior</b> plantarflexion, inversion and toe flexion (tibial).");

  qb(LG, "#lateral", null,
    "After a sudden inversion injury, an x-ray shows a small fracture at the base of the fifth metatarsal tuberosity. Which tendon pulled it off?",
    ["Fibularis brevis", "Fibularis longus", "Tibialis anterior", "Tibialis posterior", "Extensor digitorum longus"],
    0,
    "<b>Fibularis brevis</b> inserts on the fifth metatarsal tuberosity; a forced inversion avulses it.");

  qb(LG, "#superficial-posterior", null,
    "A seated calf raise isolates which muscle, and why?",
    ["Soleus, because gastrocnemius is slack with the knee bent", "Gastrocnemius, because soleus crosses the knee", "Plantaris, because it is the strongest plantarflexor of all", "Tibialis posterior, because it inverts", "Popliteus, because it unlocks the knee"],
    0,
    "<b>Gastrocnemius crosses the knee</b>, so it plantarflexes powerfully only with the knee straight. <b>Soleus</b> works whatever the knee does, so bending the knee isolates it.");

  qb(LG, "#deep-posterior", null,
    "Behind the medial malleolus, which structure lies between the posterior tibial artery and flexor hallucis longus?",
    ["Tibial nerve", "Flexor digitorum longus", "Tibialis posterior", "Great saphenous vein", "Sural nerve"],
    0,
    "Front to back: <b>T</b>ibialis posterior, flexor <b>D</b>igitorum longus, posterior tibial <b>A</b>rtery, tibial <b>N</b>erve, flexor <b>H</b>allucis longus (Tom, Dick, And Not Harry).");

  qb(LG, "#arteries", null,
    "Which pulse continues the anterior tibial artery onto the foot?",
    ["Dorsalis pedis", "Posterior tibial", "Fibular", "Popliteal", "Medial plantar"],
    0,
    "The popliteal splits into the <b>anterior tibial</b> (through the interosseous membrane, becoming <b>dorsalis pedis</b> on top of the foot) and the posterior tibial (behind the medial malleolus), which gives off the fibular.");

  /* ---------------------------------------------------- 9.8 Knee 2 */
  qb(K2, "#pfps", ["new-msk-Q19", "Case-based learning"],
    "Ella, 18, has 3 months of aching anterior pain in both knees since she started running, now also with stairs and long periods of sitting. There's no swelling and no injury. Diagnosis?",
    ["Patellofemoral pain syndrome", "Prepatellar bursitis", "Iliotibial band friction syndrome", "Baker's cyst", "Meniscal tear"],
    0,
    "<b>PFPS</b>: anterior knee pain with loading of the extensor mechanism, worse after activity, on stairs and after sitting ('theatre sign'), commonest in young women. A clinical diagnosis.");

  qb(K2, "#pfps", ["new-msk-Q122", "Case-based learning"],
    "A 16-year-old volleyball player has patellofemoral pain syndrome. What is the core of management?",
    ["Physio to balance the quadriceps", "Arthroscopic smoothing of the patella", "MRI, then a decision about surgery", "A long-leg brace and no sport until pain-free", "A steroid injection into the knee"],
    0,
    "<b>Physio</b> to strengthen and balance the quadriceps (vastus medialis) and hips. It's a clinical diagnosis that needs no MRI and no surgery.");

  qb(K2, "#itb", ["workbook-msk-Q34", "Workbook · MSK"],
    "A 25-year-old has lateral knee pain with squats, lunges and stairs, no injury, full range of motion and tenderness over the lateral knee. Most likely?",
    ["Iliotibial band friction syndrome", "Patellofemoral pain syndrome of the knee", "Lateral meniscal tear", "Prepatellar bursitis", "Medial collateral sprain"],
    0,
    "Repetitive loading with <b>lateral</b> knee tenderness and no trauma or mechanical symptoms points to the <b>iliotibial band</b>. PFPS is anterior; meniscal tears follow a twist.");

  qb(K2, "#traumatic", ["new-msk-Q144", "Case-based learning"],
    "After a waterskiing crash, a 27-year-old's knee is grossly deformed, swollen and extremely tender, with tingling in the foot and lateral leg. Diagnosis?",
    ["Knee (tibiofemoral) dislocation", "Patellar dislocation", "Tibial plateau fracture", "Isolated anterior cruciate rupture", "Quadriceps tendon rupture"],
    0,
    "The tibia has left the femoral condyles: a <b>knee dislocation</b>, a high-energy multiligament injury. Reduce, then examine; you can't test ligaments in a dislocated knee.");

  qb(K1, "#bones", ["new-msk-Q145", "Case-based learning"],
    "A knee dislocation has just been reduced under sedation. Which structure behind the knee must you check first?",
    ["Popliteal artery", "Saphenous nerve", "Femoral artery", "Great saphenous vein", "Sural nerve"],
    0,
    "The <b>popliteal artery</b> is tethered behind the knee and tears or thromboses in dislocations: massive bleeding or a cold leg. Check the pulses first.");

  qb(K2, "#traumatic", ["new-msk-Q146", "Case-based learning"],
    "After reduction of a knee dislocation, both drawer tests are positive and the knee opens widely to varus. Dorsiflexion, toe extension and eversion are 0/5 with numbness over the lateral leg and dorsal foot. Pulses are good. Diagnoses?",
    ["ACL, PCL and LCL tears with a common fibular nerve palsy", "ACL and MCL tears with a tibial nerve palsy", "PCL tear alone with an L5 radiculopathy", "ACL and PCL tears with an isolated deep fibular nerve palsy", "LCL tear alone with a sciatic nerve injury"],
    0,
    "Both drawers = <b>both cruciates</b>; varus laxity = the <b>lateral</b> collateral complex. Lost dorsiflexion and eversion with lateral leg and dorsal foot numbness = the <b>common fibular nerve</b>, stretched around the fibular neck.");

  qb(K2, "#baker", null,
    "Walt, 60, with knee osteoarthritis, has an uncomfortable, soft, non-pulsatile swelling behind the knee that limits flexion. Pulses and nerves are normal. What do you do first?",
    ["Ultrasound, then PRICE and NSAIDs for 6 weeks", "Refer for surgical excision of the cyst", "MRI and urgent surgical referral", "Aspirate the cyst and inject a steroid into it", "CT angiogram of the leg"],
    0,
    "A <b>Baker's cyst</b> is knee fluid escaping through a posterior capsule defect, driven by an intra-articular problem. <b>Ultrasound</b> confirms it and helps exclude aneurysm, tumour and DVT; treat conservatively for 6 weeks. Excision alone rarely works, since the cause is inside the joint.");
})();
