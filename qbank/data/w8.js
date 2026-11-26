/* Week 8 · Musculoskeletal (2026-11-12). Adapted from the class qbank (src = their id) unless null. */
(function () {
  const BP = "w8-brachial-plexus", SH = "w8-muscles-of-the-shoulder", AR = "w8-muscles-of-the-arm",
        NV = "w8-neurovascular-supply", EL = "w8-osteology-and-elbow", FA = "w8-muscles-of-the-forearm",
        NF = "w8-neurovascular-forearm", WH = "w8-wrist-and-hand-1";

  /* ---------------------------------------------------- 8.1 Brachial plexus */
  qb(BP, "#terminal", ["workbook-msk-Q12", "Workbook · MSK"],
    "After a stab wound to the upper arm, a man can't flex his elbow well and has numbness over the lateral forearm. Which muscle shares the injured nerve's supply with biceps?",
    ["Coracobrachialis", "Triceps", "Pectoralis major", "Deltoid", "Brachioradialis"],
    0,
    "The <b>musculocutaneous nerve</b> supplies the whole anterior arm (coracobrachialis, biceps, brachialis) and ends as the lateral cutaneous nerve of the forearm. Triceps is radial; brachioradialis is radial too, though it flexes the elbow.");

  qb(BP, "#terminal", ["hippo-msk-Q4", "HippoNotes"],
    "A goalie takes a puck to the back of the elbow and now has tingling in the little finger. Which roots does the injured nerve carry?",
    ["C8 and T1", "C5 to T1", "C5 to C7", "C7 only", "C6 and C7"],
    0,
    "The <b>ulnar nerve</b> behind the medial epicondyle comes off the <b>medial cord</b> (inferior trunk), so it carries only <b>C8–T1</b>. The radial and median nerves carry C5–T1.");

  qb(BP, "#terminal", ["module-msk-Q47", "Case-based learning"],
    "A man has a wrist drop from a radial nerve injury. Which roots contribute fibres to the radial nerve? <i>(Select all that apply.)</i>",
    ["C5", "C6", "C7", "C8", "T1"],
    [0, 1, 2, 3, 4],
    "The <b>posterior cord</b> takes a posterior division from all three trunks, so the radial nerve carries <b>every root, C5 to T1</b>.");

  qb(BP, "#roots-trunks", ["new-msk-Q123", "Case-based learning"],
    "Three days after a snowmobile crash, a 23-year-old has a paralysed deltoid, biceps and brachioradialis, absent biceps and brachioradialis reflexes and numbness over the shoulder, lateral forearm and thumb. His hand muscles are strong. Where is the lesion?",
    ["Upper plexus: the C5–C6 roots or superior trunk", "Lower plexus: the C8–T1 roots or inferior trunk", "An isolated axillary nerve injury", "A radial nerve injury at the humeral shaft", "The musculocutaneous nerve alone"],
    0,
    "Several named nerves are out at once, all sharing <b>C5 and C6</b>: that's an <b>upper plexus</b> (superior trunk) injury, from a fall that forces the head and shoulder apart. Intact hand muscles spare C8–T1.");

  qb(BP, "#overview", null,
    "Which plexus branch arises directly from the roots, so that its loss points to a lesion very close to the spine?",
    ["Long thoracic nerve", "Suprascapular nerve", "Axillary nerve", "Thoracodorsal nerve", "Musculocutaneous nerve"],
    0,
    "Root-level branches: <b>dorsal scapular (C5)</b> and <b>long thoracic (C5–7)</b>. The suprascapular comes off the superior trunk; the axillary and thoracodorsal off the posterior cord. A winged scapula with an upper plexus palsy places the lesion at the roots.");

  qb(BP, "#cutaneous", ["workbook-msk-Q65", "Workbook · MSK"],
    "Ms. S, 25, has had 2 months of right arm pain. Which features suggest the pain is neuropathic? <i>(Select all that apply.)</i>",
    ["Shooting pain", "Tingling", "Burning", "Pain to light touch that shouldn't hurt", "Dull aching pain", "Crushing tightness"],
    [0, 1, 2, 3],
    "Neuropathic pain is <b>shooting, burning, tingling</b>, with <b>allodynia</b> (pain from a normally painless touch) and hyperalgesia. Dull aching and tightness describe nociceptive pain from muscle and joint.");

  /* ---------------------------------------------------- 8.2 Muscles of the shoulder */
  qb(SH, "#rc-exam", ["new-msk-Q113", "Case-based learning"],
    "Lena, 45, a painter, has 2 months of shoulder pain reaching for doorknobs and lifting, waking her at night, after a heavy workload. Active elevation is painful and limited, but you can lift her arm further passively. Resisted abduction and external rotation hurt. Diagnosis?",
    ["Rotator cuff tendinopathy", "Adhesive capsulitis", "Glenohumeral osteoarthritis", "C5 radiculopathy", "Acromioclavicular arthritis"],
    0,
    "In <b>cuff disease active < passive motion</b>: contracting the cuff hurts but the examiner can lift the arm further. In frozen shoulder and arthritis passive range is lost too. Resisted testing loads supraspinatus and infraspinatus.");

  qb(SH, "#rc-stages", ["hippo-msk-Q5", "HippoNotes"],
    "Which pairing of rotator cuff disease stage and surgical option (if non-operative care fails) is correct?",
    ["Cuff arthropathy: reverse shoulder arthroplasty", "Stage I: rotator cuff repair", "Stage II: reverse shoulder arthroplasty", "Stage III: subacromial decompression on its own", "Cuff arthropathy: arthroscopic repair"],
    0,
    "Stage I inflamed (physio; rarely decompression) · II partial-thickness (consider repair) · III full-thickness (<b>repair</b>) · <b>cuff arthropathy</b>, where the head rides up into the acromion → <b>reverse arthroplasty</b>.");

  qb(SH, "#rc-stages", ["reviews-msk-Q10", "Written from review slides"],
    "An MRI in a 58-year-old with a year of shoulder pain and weakness despite physio shows joint fluid tracking through a hole in the supraspinatus tendon into the bursa. Which surgery fits if he wants it?",
    ["Rotator cuff repair", "Reverse shoulder arthroplasty", "Arthroscopic capsular release", "Inferior capsular shift", "Subacromial decompression alone"],
    0,
    "Fluid crossing the tendon means a <b>full-thickness (stage III)</b> tear → <b>cuff repair</b>. Reverse arthroplasty is for cuff arthropathy; capsular release is for frozen shoulder.");

  qb(SH, "#rc-exam", null,
    "Placing the hand on the small of the back, a patient can't lift it away from the spine against resistance. Which cuff muscle is torn?",
    ["Subscapularis", "Supraspinatus", "Infraspinatus", "Teres minor", "Teres major"],
    0,
    "The <b>lift-off test</b> isolates <b>subscapularis</b>, the cuff's internal rotator. Supraspinatus abducts (empty can, painful arc); infraspinatus and teres minor externally rotate.");

  qb(SH, "#rc-exam", null,
    "A 50-year-old raising her arm out to the side has pain through the middle of the movement; she hikes her shoulder to get through it, and above that it stops hurting. What is this sign and what does it suggest?",
    ["A painful arc; rotator cuff impingement", "A drop-arm sign; full-thickness cuff tear", "Apprehension; anterior instability", "Capsular pattern; adhesive capsulitis", "Cross-body pain; AC joint arthritis"],
    0,
    "The <b>painful arc</b> is the cuff catching under the acromion in mid-range. Pain at the top of the arc and across the body points instead to the <b>AC joint</b>.");

  qb(SH, "#pectoral", null,
    "After an axillary node dissection, a woman's scapula lifts off her chest wall when she pushes against a wall. Which nerve was injured?",
    ["Long thoracic nerve", "Thoracodorsal nerve", "Dorsal scapular nerve", "Suprascapular nerve", "Spinal accessory nerve"],
    0,
    "The <b>long thoracic nerve</b> runs on serratus anterior down the lateral chest wall, in the field of axillary surgery. Without serratus the <b>medial border wings</b> on pushing. The thoracodorsal nerve supplies latissimus.");

  /* ---------------------------------------------------- 8.3 Muscles of the arm */
  qb(AR, "#biceps-presentation", ["new-msk-Q93", "Case-based learning"],
    "Jim, 45, a mover, felt a pop in the front of his elbow lifting a fridge. He has bruising at the elbow, a change in the contour of his arm, an 'empty' antecubital fossa and weak supination. Sensation is normal. Diagnosis?",
    ["Distal biceps tendon rupture", "Long head of biceps rupture", "Musculocutaneous nerve injury", "Humeral shaft fracture", "Brachialis strain"],
    0,
    "A pop on a heavy eccentric lift, bruising, a retracted muscle belly and <b>no palpable tendon in the fossa</b> with weak supination is a <b>distal</b> rupture. Long-head ruptures happen at the shoulder, are degenerative and leave the 'Popeye' bulge with little weakness.");

  qb(AR, "#anterior", ["new-msk-Q94", "Case-based learning"],
    "Jim, with a complete distal biceps rupture, can still flex his elbow against gravity. Which muscle does most of that work?",
    ["Brachialis", "Coracobrachialis", "Anconeus", "Supinator", "Pronator quadratus"],
    0,
    "<b>Brachialis</b> (humerus to coronoid of the ulna) is the main elbow flexor; biceps adds power and is the strongest <b>supinator</b>, which is why supination is what's lost.");

  qb(AR, "#biceps-management", ["new-msk-Q95", "Case-based learning"],
    "Jim, 45 and healthy, does heavy lifting for work. Ultrasound confirms a complete distal biceps rupture. Management?",
    ["Urgent orthopaedic referral for repair", "A sling, then physio, and review at 6 weeks", "Corticosteroid injection at the elbow", "Rest, ice and analgesia until the swelling settles", "Eccentric loading program"],
    0,
    "Distal ruptures are <b>surgical unless there's a reason not to be</b> (old, frail, low demand). The tendon <b>retracts and scars within weeks</b>, so the window for reattachment is short.");

  qb(AR, "#biceps-tendinopathy", ["reviews-msk-Q11", "Written from review slides"],
    "A 22-year-old pitcher has deep anterior shoulder pain with throwing and with resisted elbow flexion and supination. You suspect a tear of the superior labrum where the long head of biceps attaches. Best investigation?",
    ["MR arthrogram", "Plain shoulder x-ray", "Nerve conduction studies", "CT of the shoulder", "Bone scan"],
    0,
    "The long head arises from the <b>supraglenoid tubercle and superior labrum</b>, so labral (SLAP) tears present as biceps pain. Contrast in the joint (<b>MR arthrogram</b>) shows the labrum; ultrasound shows tendon and bursa.");

  qb(AR, "#compartments", null,
    "Which statement about the compartments of the arm is correct?",
    ["The radial nerve supplies every posterior arm muscle", "The median nerve supplies biceps and brachialis", "The ulnar nerve supplies the medial head of triceps", "The axillary nerve supplies coracobrachialis", "The musculocutaneous nerve supplies triceps"],
    0,
    "Only two nerves supply arm muscle: <b>musculocutaneous → anterior</b> (coracobrachialis, biceps, brachialis), <b>radial → posterior</b> (triceps). The median and ulnar nerves pass through the arm without supplying anything.");

  /* ---------------------------------------------------- 8.4 Neurovascular supply, proximal */
  qb(NV, "#brachial", null,
    "A 30-year-old has a displaced mid-shaft humeral fracture after a motorcycle crash. What is your first concern, and what second?",
    ["Bleeding (brachial or profunda artery), then the radial nerve", "The radial nerve first, then the axillary nerve", "Arm compartment syndrome first, then injury to the ulnar nerve", "The axillary nerve first, then the brachial artery", "Infection of the fracture first, then non-union"],
    0,
    "The <b>brachial artery</b> lies on the medial shaft and the <b>profunda brachii</b> runs in the radial groove with the radial nerve. Lecture order: <b>bleeding first, radial nerve second</b>.");

  qb(NV, "#arteries", null,
    "At which landmark does the axillary artery become the brachial artery?",
    ["Inferior border of teres major", "Lateral border of the first rib", "Inferior border of pectoralis minor", "The surgical neck of the humerus", "The cubital fossa"],
    0,
    "One artery, renamed: subclavian → <b>first rib</b> → axillary → <b>teres major</b> → brachial → <b>cubital fossa</b> → radial and ulnar. Pectoralis minor divides the axillary artery into its three parts.");

  qb(NV, "#veins", null,
    "A cut near the elbow becomes infected, and a red streak tracks up the lateral arm along a large superficial vein to the groove between deltoid and pectoralis major. Which vein?",
    ["Cephalic vein", "Basilic vein", "Median cubital vein", "Brachial vein", "Axillary vein"],
    0,
    "The <b>cephalic</b> climbs the <b>lateral</b> arm into the deltopectoral triangle. The basilic is medial and dives deep mid-arm; the median cubital stays in the fossa (blood draws).");

  qb(NV, "#cutaneous", null,
    "After a shoulder dislocation, which skin territory would you test to check the nerve most at risk?",
    ["Over the lower deltoid (the sergeant's patch)", "The lateral forearm", "The medial upper arm", "The dorsal first web space", "The skin at the tip of the shoulder over the acromion"],
    0,
    "The <b>axillary nerve</b> supplies the skin over the deltoid, where a sergeant's stripes sit. Test it and deltoid contraction before and after reduction.");

  qb(NV, "#arm-nerves", null,
    "A normal biceps reflex confirms which spinal segments?",
    ["C5 and C6", "C6 and C7", "C7 and C8", "C4 and C5", "C8 and T1"],
    0,
    "<b>Biceps C5–6</b>, brachioradialis C6, triceps C7. Exaggerated or absent responses point to central or peripheral disease.");

  /* ---------------------------------------------------- 8.5 Osteology & elbow */
  qb(EL, "#dislocation", ["hippo-msk-Q8", "HippoNotes"],
    "Which statement about elbow dislocation is FALSE?",
    ["Anterior dislocation is more common than posterior", "A fall on the outstretched hand is the usual mechanism", "The ulnar nerve is the main nerve of concern", "Forearm compartment syndrome is a complication to watch for", "It is treated as an emergency"],
    0,
    "Elbow dislocations are almost always <b>posterior</b>, after a fall on the outstretched hand. Watch the <b>ulnar nerve</b> and the forearm compartments; reduce and splint at 90°.");

  qb(EL, "#dislocation", ["reviews-msk-Q14", "Written from review slides"],
    "Maya, 3, cried and stopped using her left arm after her dad swung her up by the hand. She holds it slightly flexed and pronated against her body, with no swelling or deformity. Management?",
    ["Closed reduction by pronation and extension", "An elbow x-ray series before any manoeuvre", "Long-arm cast for 3 weeks", "Open reduction in the OR", "Sling and review in 1 week"],
    0,
    "<b>Nursemaid's elbow</b>: the radial head slips out of the annular ligament with traction. Classic story, no swelling → <b>closed reduction</b> (pronation–extension works about 80% of the time) without imaging. No cast or splint.");

  qb(EL, "#bursitis", ["reviews-msk-Q16", "Written from review slides"],
    "A 50-year-old roofer has a swollen olecranon bursa after scraping his elbow. It's red and hot and his temperature is 38.4 °C. Next step?",
    ["Aspirate the bursa and start antibiotics", "Pad the elbow and avoid leaning on it", "Inject corticosteroid into the bursa", "Elective bursectomy", "Oral NSAIDs and review in 2 weeks"],
    0,
    "Aseptic bursitis gets padding and activity change. <b>Redness, heat, a skin break or fever</b> mean <b>septic bursitis</b>: aspirate (Gram stain, culture, crystals) and treat. Never inject steroid into a possibly infected bursa.");

  qb(EL, "#ucl", null,
    "A 19-year-old pitcher has medial elbow pain in the late cocking phase and pain with valgus stress at 30° of flexion. Which structure is injured?",
    ["Ulnar collateral ligament", "Common extensor origin", "Annular ligament", "Radial collateral ligament", "Distal biceps tendon"],
    0,
    "Throwing loads the elbow in <b>valgus</b>, straining the <b>ulnar (medial) collateral ligament</b>. Medial epicondylosis hurts with resisted wrist flexion instead.");

  qb(EL, "#approach", ["module-msk-Q66", "Case-based learning"],
    "A 2-year-old is lifted by both hands to 'walk up' her mom's body, then refuses to use her right arm and cradles it against her body. What is the definitive treatment?",
    ["Closed reduction", "Casting", "Relative rest and ice", "NSAIDs", "Surgical reduction"],
    0,
    "Radial head subluxation (<b>pulled elbow</b>) is fixed by <b>closed reduction</b>; the child is usually using the arm within minutes.");

  /* ---------------------------------------------------- 8.6 Muscles of the forearm */
  qb(FA, "#epicondylosis", ["reviews-msk-Q12", "Written from review slides"],
    "A 38-year-old carpenter has pain just distal to the lateral epicondyle. Gripping and resisted wrist extension reproduce it. Which tendon is most often involved?",
    ["Extensor carpi radialis brevis", "Flexor digitorum superficialis", "Distal biceps", "Distal triceps", "Pronator teres"],
    0,
    "<b>Lateral epicondylosis</b> (tennis elbow) is a degenerative tendinosis of the common extensor origin, usually <b>extensor carpi radialis brevis</b>. It hurts with resisted wrist extension, passive wrist flexion and gripping.");

  qb(FA, "#epicondylosis", ["reviews-msk-Q13", "Written from review slides"],
    "A 45-year-old golfer has pain at the medial epicondyle. Which manoeuvre most likely reproduces it?",
    ["Resisted wrist flexion and pronation", "Resisted wrist extension and supination", "Passive wrist flexion", "Resisted elbow extension", "Valgus stress at 30° of flexion"],
    0,
    "<b>Medial epicondylosis</b> loads the common <b>flexor–pronator</b> origin: pain with resisted wrist flexion and pronation and with passive wrist extension. Extension and supination load the lateral side.");

  qb(FA, "#tendinosis", null,
    "A 42-year-old has 4 months of lateral elbow pain. Which statement about the condition is correct?",
    ["It's degenerative, not inflammatory", "Anti-inflammatories cure it by reversing the inflammation", "Most cases need surgical release", "It usually starts in teenagers", "Night pain and fever are typical"],
    0,
    "Epicondylosis is <b>degenerative</b> (disorganised collagen, few inflammatory cells), so there's little inflammation to treat: education, activity modification, orthoses and therapy, with anti-inflammatories only for pain. Recovery is slow (100+ days); surgery is avoided where possible.");

  qb(FA, "#biceps", ["reviews-msk-Q43", "Written from review slides"],
    "Which feature favours a proximal (long head) biceps rupture over a distal rupture?",
    ["An older patient, Popeye bulge, little weakness", "A sudden pop at the elbow with bruising in the fossa", "Marked weakness of supination", "An empty antecubital fossa on palpation", "Urgent orthopaedic referral is needed"],
    0,
    "Long-head ruptures are more common, <b>degenerative</b>, in older people, and leave the arm <b>functional</b>: managed non-operatively. Distal ruptures are acute, weaken supination and need urgent repair.");

  /* ---------------------------------------------------- 8.7 Neurovascular supply, distal */
  qb(NF, "#une", ["reviews-msk-Q17", "Written from review slides"],
    "A 45-year-old office worker wakes with numbness in the ring and little fingers. Tapping behind the medial epicondyle reproduces it, and she has no weakness. Best initial management?",
    ["A towel around the elbow at night", "A rigid wrist splint at night", "Oral gabapentin at bedtime", "Surgical ulnar nerve transposition", "Steroid injection at the wrist"],
    0,
    "<b>Cubital tunnel syndrome</b> worsens with prolonged elbow flexion and pressure. Start with avoiding pressure and <b>limiting night flexion</b>; surgery is for failure or weakness. A wrist splint treats carpal tunnel.");

  qb(NF, "#radial", ["module-msk-Q73", "Case-based learning"],
    "After 6 weeks on crutches that pressed into his axilla, a man has a radial nerve palsy at that level. Which movements are weak? <i>(Select all that apply.)</i>",
    ["Elbow extension", "Wrist extension", "Forearm supination", "Elbow flexion", "Wrist flexion", "Forearm pronation"],
    [0, 1, 2],
    "A lesion in the <b>axilla</b> catches the radial nerve before it supplies <b>triceps</b>, so elbow extension goes too, plus the wrist and finger extensors and <b>supinator</b>. (Biceps still supinates, but weaker.)");

  qb(NF, "#hand-sensory", ["module-msk-Q74", "Case-based learning"],
    "After a rugby game, a 31-year-old has an injury of the nerve that passes behind the medial epicondyle. Where is his sensory loss?",
    ["Medial one and a half digits and palm", "The lateral three and a half digits and palm", "The lateral thumb only", "The lateral forearm", "The dorsal first web space"],
    0,
    "The <b>ulnar nerve</b> supplies the little finger, half the ring finger and the ulnar palm. The median supplies the lateral three and a half digits; the radial, the dorsal first web space.");

  qb(NF, "#veins", ["hippo-msk-Q28", "HippoNotes"],
    "Which vein is the usual site for a routine blood draw?",
    ["Median cubital vein", "Cephalic vein at the shoulder", "Great saphenous vein", "Dorsal venous network of the hand", "Basilic vein in the upper arm"],
    0,
    "The <b>median cubital</b> crosses the cubital fossa under thin skin, joining cephalic and basilic.");

  qb(NF, "#median", null,
    "A 40-year-old can't make an 'OK' sign: the tips of the thumb and index finger stay straight when she tries to pinch. Sensation is normal. Which nerve is affected?",
    ["Anterior interosseous nerve", "Median nerve in the carpal tunnel", "Ulnar nerve at the elbow", "Posterior interosseous nerve", "Radial nerve in the spiral groove"],
    0,
    "The <b>anterior interosseous</b> branch supplies flexor pollicis longus, the index part of flexor digitorum profundus and pronator quadratus, and is <b>purely motor</b>, so the pinch fails with normal sensation.");

  qb(NF, "#median", ["workbook-msk-Q86", "Workbook · MSK"],
    "A 25-year-old has numbness in the lateral hand with aching in the proximal forearm, and weakness of thumb flexion, index flexion and forearm pronation. Tinel's is positive over the proximal forearm, not the wrist. Where is the median nerve compressed?",
    ["Between the heads of pronator teres", "Under the flexor retinaculum at the wrist", "In Guyon's canal", "At the medial epicondyle", "In the spiral groove"],
    0,
    "<b>Pronator syndrome</b>: compression proximal to the anterior interosseous branch weakens the long flexors and <b>pronator teres</b>, which carpal tunnel syndrome never does.");

  qb(NF, "#une", ["new-msk-Q107", "Case-based learning"],
    "A student falls asleep with her elbow bent on the desk and wakes with tingling in the little finger and pressure at the medial elbow. How can she confirm the site on self-exam?",
    ["Tap behind the medial epicondyle for a Tinel sign", "Hold the wrist flexed for a minute for Phalen's sign", "Check her triceps reflex", "Tap over Guyon's canal at the wrist", "Test thumb abduction strength"],
    0,
    "Prolonged flexion compresses the <b>ulnar nerve</b> behind the medial epicondyle. <b>Tinel's sign</b> is tapping over the entrapment site to send tingling into the nerve's territory.");

  qb(NF, "#arteries", ["workbook-msk-Q14", "Workbook · MSK"],
    "Which artery is the main supply of each palmar arch?",
    ["Radial to the deep arch; ulnar to the superficial arch", "Radial to the superficial arch; ulnar to the deep arch", "Ulnar to both arches", "Radial to both arches", "Anterior interosseous to the deep arch"],
    0,
    "<b>Radial → deep</b> arch, <b>ulnar → superficial</b> arch.");

  /* ---------------------------------------------------- 8.8 Wrist & hand 1 */
  qb(WH, "#scaphoid", ["reviews-msk-Q18", "Written from review slides"],
    "Ben, 20, falls onto his outstretched hand. He's tender in the anatomical snuffbox, but wrist and scaphoid x-rays are normal. Management?",
    ["Immobilise and arrange CT or MRI", "Reassure him that it's a sprain", "Open reduction and screw fixation", "Tensor bandage and NSAIDs", "Repeat x-ray only if pain persists at 6 weeks"],
    0,
    "Scaphoid fractures are often <b>invisible on first films</b>, and the <b>retrograde blood supply</b> means a missed one risks non-union and osteonecrosis. Treat as fractured and get cross-sectional imaging.");

  qb(WH, "#scaphoid-imaging", ["reviews-msk-Q19", "Written from review slides"],
    "CT in a 24-year-old shows a scaphoid fracture. Which pattern goes to surgery rather than a cast?",
    ["Displaced, or through the proximal pole", "Undisplaced through the waist", "Undisplaced through the distal pole", "Any scaphoid fracture in a smoker", "Any fracture in the patient's non-dominant hand"],
    0,
    "Undisplaced and distal fractures heal in a <b>cast</b>. <b>Displaced or proximal-pole</b> fractures get screw fixation, since the proximal pole has the poorest blood supply.");

  qb(WH, "#distal-radius-treatment", ["new-msk-Q10", "Case-based learning"],
    "On the lateral film of a distal radius fracture, the joint surface is tilted 20° dorsally (normal is about 12° palmar). What next?",
    ["Closed reduction under adequate analgesia", "Cast in the position found", "Open reduction and internal fixation first", "Wrist fusion", "A removable splint and early motion"],
    0,
    "Is it <b>crooked</b>? Then reduce: hematoma block or sedation, traction, closed reduction and a well-moulded cast. Surgery is for a reduction that fails or won't hold.");

  qb(WH, "#distal-radius-treatment", ["new-msk-Q11", "Case-based learning"],
    "After closed reduction of an intra-articular distal radius fracture, there is still a step in the joint surface. Next step?",
    ["Surgical fixation (open or external)", "Accept the step and start rehab", "Recast with a tighter three-point mould", "Early wrist fusion", "Repeat the x-ray in 6 weeks"],
    0,
    "A joint step over about <b>1 mm</b> leads to post-traumatic arthritis. If closed reduction can't restore it, <b>surgical reduction</b>.");

  qb(WH, "#thenar", ["module-msk-Q76", "Case-based learning"],
    "A cut over the thenar eminence divides only the recurrent branch of the median nerve. Which thumb movement is lost?",
    ["Opposition", "Adduction", "Flexion of the distal phalanx", "Extension", "Abduction at the carpometacarpal joint in the plane of the palm"],
    0,
    "The <b>recurrent (motor) branch</b> supplies the thenar muscles, chiefly <b>opponens pollicis</b>. Flexor pollicis longus (distal phalanx) is the anterior interosseous; adduction is ulnar.");
})();
