/* Week 10 · Musculoskeletal (2026-11-12). Adapted from the class qbank (src = their id) unless null. */
(function () {
  const LR = "w10-lower-limb-radiology", NI = "w10-nerve-injury", FT = "w10-foot-and-ankle", DS = "w10-dssg-nerve-soft-tissue",
        FR = "w10-fracture-radiology", FM = "w10-fracture-management", ON = "w10-msk-oncology", CP = "w10-chronic-pain",
        PS = "w10-psych-chronic-pain", PO = "w10-peds-ortho", PA = "w10-physical-activity";

  /* ---------------------------------------------------- 10.1 Lower limb radiology */
  qb(LR, "#hip", null,
    "On the AP pelvis of an elderly woman who fell, the arc from the inferior femoral neck to the top of the obturator foramen is broken on one side. What does this suggest?",
    ["A femoral neck fracture", "A normal variant", "Hip osteoarthritis", "A pubic ramus fracture only", "Developmental dysplasia"],
    0,
    "That arc is <b>Shenton's line</b>. A step in it means the femoral neck has shifted: a <b>neck fracture</b>. Also trace the pelvic ring and both obturator rings.");

  qb(LR, "#knee", null,
    "After a twisting knee injury, the cross-table lateral film shows a horizontal line between fat floating on blood in the suprapatellar recess. No fracture line is visible. What does it mean?",
    ["An intra-articular fracture", "A simple effusion from a meniscal tear", "Prepatellar bursitis", "A Baker's cyst", "A normal finding"],
    0,
    "A <b>fat–fluid level (lipohemarthrosis)</b> means marrow fat has entered the joint: an <b>intra-articular fracture</b>, even when you can't see it. CT finds it.");

  qb(LR, "#knee", null,
    "A knee film shows a separate fragment at the superolateral corner of the patella with smooth, rounded edges. The patient isn't tender there. Most likely?",
    ["Bipartite patella, a normal variant", "Acute patellar fracture", "Osteochondritis dissecans", "Avulsion of the quadriceps tendon", "Loose body from osteoarthritis"],
    0,
    "A <b>bipartite patella</b> sits at the superolateral pole with corticated edges: a normal variant, not a fracture.");

  qb(LR, "#basics", null,
    "Which film is added to the standard hip series in a child to see the femoral head epiphyses?",
    ["Frog-leg lateral", "Cross-table lateral", "Skyline view", "Mortise view", "Judet views"],
    0,
    "Hip series: AP hip, AP pelvis, cross-table lateral, plus a <b>frog-leg</b> in children. Skyline is for the patella; mortise is for the ankle.");

  qb(LR, "#hip", ["hippo-msk-Q37", "HippoNotes"],
    "Why do you need at least two views of a suspected fracture? <i>(Select all that apply.)</i>",
    ["Some fractures show on only one view", "An oblique fracture may prove to be spiral", "To confirm a rotational deformity", "To see tendons involved in an avulsion", "To tell a transverse from a linear fracture"],
    [0, 1, 2],
    "One view can hide a fracture, its type (spiral vs oblique) and its <b>rotation</b>. X-rays don't show tendons.");

  /* ---------------------------------------------------- 10.2 Nerve injury */
  qb(NI, "#seddon", ["reviews-msk-Q31", "Written from review slides"],
    "A 25-year-old wakes with a wrist drop after falling asleep with his arm hooked over a chair. The nerve was compressed, not cut. Grade and expected course?",
    ["Neurapraxia; recovery over 6–12 weeks", "Axonotmesis; regrowth over many months", "Neurotmesis; no spontaneous recovery", "Axonotmesis; recovery only with surgery", "Neurotmesis; recovery over 6–12 weeks"],
    0,
    "<b>Compression</b> injures myelin with the axon intact: <b>neurapraxia</b>, recovering in weeks once the pressure is off ('Saturday night palsy'). Axonotmesis regrows at about 1 mm a day; neurotmesis can't recover alone.");

  qb(NI, "#structure", ["hippo-msk-Q21", "HippoNotes"],
    "Which statement about peripheral nerve injury is true?",
    ["Endoneurium directly surrounds each axon", "A peripheral nerve contains a single axon", "Neurotmesis recovers on its own because the epineurium is intact", "Axons regrow at about 1 cm a day", "Wallerian degeneration spreads toward the cell body"],
    0,
    "Layers from inside: <b>endoneurium</b> (each axon), perineurium (fascicles), epineurium (the whole nerve). In neurotmesis the epineurium is cut, so no spontaneous recovery; regrowth is about <b>1 mm a day</b>.");

  qb(NI, "#edx", ["hippo-msk-Q22", "HippoNotes"],
    "Which problem can EMG and nerve conduction studies NOT detect?",
    ["A stroke", "An axonal nerve injury", "A myelin injury", "A myopathy", "A radiculopathy"],
    0,
    "EDX tests the <b>peripheral</b> nervous system and muscle: response size = axons, speed = myelin, needle EMG = denervation or myopathy. It can't diagnose a stroke or a rotator cuff tear.");

  qb(NI, "#seddon", ["workbook-msk-Q16", "Workbook · MSK"],
    "After a nerve is cut, in which direction does Wallerian degeneration proceed?",
    ["Distally, away from the cell body", "Proximally, toward the cell body", "In both directions equally", "Only in the myelin, not the axon", "Only after 6 months"],
    0,
    "The axon <b>beyond the injury</b> dies back and its muscles are denervated, which needle EMG detects within weeks. In neurapraxia there's no denervation.");

  qb(NI, "#presentation", ["new-msk-Q20", "Case-based learning"],
    "A patient has tingling and reduced sensation over the thumb. Which two diagnoses should top the differential?",
    ["Carpal tunnel syndrome and C6 radiculopathy", "Carpal tunnel syndrome and C8 radiculopathy", "Ulnar neuropathy and C6 radiculopathy", "Radial neuropathy and C7 radiculopathy", "Ulnar neuropathy and C8 radiculopathy"],
    0,
    "The <b>median</b> territory and the <b>C6</b> dermatome overlap over the thumb. Weak abductor pollicis brevis favours median; weak biceps and a numb lateral forearm favour C6.");

  qb(NI, "#foot-drop", ["new-msk-Q21", "Case-based learning"],
    "A rider hits a fence with his knee. He can't dorsiflex, extend his toes or evert. Numbness over the dorsal foot has sharp borders. Hip abduction, the short head of biceps femoris and reflexes are normal. Where is the lesion?",
    ["Common fibular nerve at the fibular head", "L5 root", "Sciatic nerve in the thigh", "Tibial nerve in the popliteal fossa behind the knee", "Lumbosacral plexus"],
    0,
    "Only fibular-supplied muscles are weak and the sensory loss is sharply bordered: a <b>mononeuropathy</b>. The short head of biceps (fibular division, above the knee) is spared, so the lesion is <b>at the fibular head</b>.");

  qb(NI, "#foot-drop", ["new-msk-Q23", "Case-based learning"],
    "A man has a foot drop after a fall onto his back. EMG shows abnormalities in tibialis anterior, gluteus medius, tibialis posterior and the lumbar paraspinals. Where is the lesion?",
    ["L5 root", "Common fibular nerve", "Sciatic nerve", "Superior gluteal nerve", "Femoral nerve"],
    0,
    "Muscles from <b>different nerves sharing one root</b>, plus abnormal <b>paraspinals</b> (posterior rami), make a myotome: <b>L5 radiculopathy</b>.");

  qb(NI, "#edx", ["new-msk-Q22", "Case-based learning"],
    "Two weeks after a fibular nerve injury, nerve studies show no fibular responses and needle EMG shows spontaneous activity at rest in the fibular muscles. What can you conclude?",
    ["An axonal injury, grade not yet known", "Neurapraxia, with full recovery expected", "Neurotmesis, needing nerve repair", "Axonotmesis, with the epineurium intact", "A myopathy rather than a nerve injury"],
    0,
    "Spontaneous activity = <b>denervation</b>, which means axons are lost. Whether it's axonotmesis or neurotmesis you can only tell by <b>whether it recovers</b> (or by exploring it).");

  qb(NI, "#where", ["module-msk-Q123", "Case-based learning"],
    "A patient suddenly develops weakness of hip adduction and knee extension on one side, with normal hip flexion and dorsiflexion. Where is the lesion?",
    ["L3 root", "Obturator nerve", "Femoral nerve", "Both obturator and femoral nerves", "L5 root"],
    0,
    "Adduction (obturator) and knee extension (femoral) are <b>two nerves sharing L3</b>; one root explains both more simply than two nerve lesions.");

  qb(NI, "#where", ["module-msk-Q122", "Case-based learning"],
    "Two weeks after a knife wound to the medial elbow, a man still has no sensation along the medial hand and no contraction of the ulnar hand muscles. Best next step?",
    ["Early referral to a nerve injury clinic", "Follow for 12 weeks to see if it remyelinates", "Ultrasound to see if the nerve sheath is intact", "MRI to see if the nerve sheath is intact", "Start gabapentin and review in 3 months"],
    0,
    "A <b>sharp laceration</b> with complete loss suggests the nerve is cut (neurotmesis), which won't recover alone. Refer early; repair works best soon after injury.");

  qb(NI, "#where", null,
    "Which finding favours a radiculopathy over a named peripheral nerve lesion?",
    ["Weak muscles from different nerves sharing a root", "A sharply bordered patch of numbness on the hand", "Weakness confined to the muscles of one nerve", "No neck or back pain", "Normal paraspinal muscles on EMG"],
    0,
    "<b>Radiculopathy</b>: spine pain radiating down the limb, fuzzy dermatomal sensory change, weakness in a <b>myotome</b>. A mononeuropathy has a well-defined patch and weakness only in that nerve's muscles.");

  /* ---------------------------------------------------- DSSG nerve & soft tissue */
  qb(DS, "#case1", ["new-msk-Q108", "Case-based learning"],
    "A student wakes with a tingling little finger after sleeping on a bent elbow. Which grade of nerve injury is most likely, and how is it confirmed?",
    ["Neurapraxia; confirmed by recovery once the pressure is off", "Axonotmesis; confirmed by regrowth at 1 mm a day", "Neurotmesis; confirmed by finding no recovery over many months", "Axonotmesis; confirmed by surgical exploration", "Neurotmesis; confirmed by nerve conduction"],
    0,
    "Brief <b>compression</b> = neurapraxia, which recovers in days to weeks. If it didn't, nerve studies would look for axon loss.");

  qb(DS, "#case8", ["new-msk-Q124", "Case-based learning"],
    "Three days after a snowmobile crash, a 23-year-old has a C5–C6 pattern of weakness. Which test helps and why does the injury type matter?",
    ["EMG and nerve studies; the type sets the prognosis", "A plain x-ray; the type doesn't change care", "Bloodwork; the type decides which pain drug to use", "MRI alone; the type only matters medicolegally", "No tests; examine again in a year"],
    0,
    "EDX separates myelin from axonal injury, and the Seddon grade <b>is the prognosis</b>: weeks, months at 1 mm a day, or never without surgery.");

  qb(DS, "#case8", null,
    "In that 23-year-old, the rhomboids are 0/5 along with deltoid, biceps and brachioradialis. Why does the rhomboid weakness matter?",
    ["The dorsal scapular nerve leaves the C5 root, so the lesion is at the roots", "Rhomboids are supplied by the axillary nerve, so it's an isolated axillary palsy", "It shows the lesion is in the posterior cord", "It proves a spinal cord injury", "Rhomboid weakness is expected in any shoulder trauma"],
    0,
    "The <b>dorsal scapular nerve</b> comes straight off the C5 root, so losing it puts the lesion <b>at or above the roots</b>, possibly an avulsion, which won't recover on its own.");

  qb(DS, "#case6", null,
    "After a total hip replacement, a 66-year-old has a foot drop with numbness over the dorsal foot. Which nerve is classically injured in hip replacement?",
    ["The fibular division of the sciatic nerve", "The femoral nerve in the groin", "The superior gluteal nerve at the hip", "The tibial nerve behind the medial malleolus", "The obturator nerve in the pelvis"],
    0,
    "Retraction, leg lengthening or hematoma at the hip most often hit the <b>sciatic nerve's fibular division</b>. The fibular head (positioning, stockings) and an L5 root are the other two to sort out.");

  qb(DS, "#case2", ["new-msk-Q114", "Case-based learning"],
    "A 45-year-old has shoulder pain at night and with reaching. If active and passive range were both diffusely restricted, most of all external rotation, what would be the diagnosis?",
    ["Adhesive capsulitis", "Full-thickness rotator cuff tear", "Recurrent instability", "AC joint osteoarthritis", "Rotator cuff tendinopathy"],
    0,
    "Ask: is <b>passive</b> range lost too? In frozen shoulder it is, especially external rotation; in cuff disease active is lost and passive is kept.");

  qb(DS, "#case3", ["new-msk-Q116", "Case-based learning"],
    "A 38-year-old has 8 days of midline low back pain after lifting, a normal neuro exam and no red flags. When is imaging indicated?",
    ["Not now: no red flags and under 6 weeks", "An x-ray now, because it was a work injury", "An MRI now, because rest hasn't helped", "A CT now, to look for a facet fracture", "An x-ray at 2 weeks, routinely"],
    0,
    "Without red flags and <b>under 6 weeks</b>, no imaging. A workplace injury and failure of bed rest aren't red flags.");

  /* ---------------------------------------------------- 10.3 Foot & ankle */
  qb(FT, "#sprains", ["reviews-msk-Q29", "Written from review slides"],
    "A 23-year-old basketball player lands on another player's foot and rolls her ankle into inversion with the foot pointed. Which ligament is most likely injured?",
    ["Anterior talofibular", "Calcaneofibular", "Posterior talofibular", "Deltoid", "Anterior tibiofibular"],
    0,
    "About 85% of sprains are lateral, from <b>plantarflexion plus inversion</b> (the talus is narrowest at the back, so the ankle is loosest pointed). The <b>ATFL</b> goes first, then calcaneofibular, then posterior talofibular.");

  qb(FT, "#sprains", ["new-msk-Q154", "Case-based learning"],
    "A volleyball player has severe lateral ankle pain and swelling after landing on a foot. Under the Ottawa ankle rules, when does she need an ankle x-ray?",
    ["Malleolar tip tenderness, or unable to take four steps", "Always, because the swelling is significant", "Only if the pain is still there after a full week", "Only if the fifth metatarsal base is tender", "Only if there is bruising"],
    0,
    "Ankle series if <b>malleolar-zone pain</b> plus bone tenderness at the posterior edge or tip (lowest 6 cm) of either malleolus, <b>or</b> inability to bear weight four steps both immediately and in the ED. Swelling doesn't count.");

  qb(FT, "#sprains", ["new-msk-Q155", "Case-based learning"],
    "Her Ottawa rules are negative: a lateral ankle sprain. Management?",
    ["Weight bearing as tolerated, RICE, then physio", "Below-knee cast for 6 weeks", "Early surgical repair of the ligaments", "Strict non-weight bearing and MRI", "Rest in bed until the swelling has completely gone"],
    0,
    "Protected weight bearing as needed, RICE, acetaminophen or NSAIDs, then <b>physio: range → strength → proprioception → sport</b>. Surgery almost never.");

  qb(FT, "#sprains", ["module-msk-Q118", "Case-based learning"],
    "A 22-year-old can walk in after rolling her ankle this morning. She's swollen and bruised and tender over the anterior talofibular ligament, but not over either malleolus, the navicular or the fifth metatarsal base. Does she need an x-ray?",
    ["No", "Yes, because of the bruising", "Yes, because of the swelling", "Yes, because it happened today", "Yes, a foot series only"],
    0,
    "She bears weight and has <b>no bony tenderness</b> at the Ottawa points. Ligament tenderness alone doesn't need a film.");

  qb(FT, "#achilles", ["workbook-msk-Q48", "Workbook · MSK"],
    "A runner steps in a pothole, her foot is forced up toward her shin, and she hears a pop. She has swelling at the back of the heel and very weak plantarflexion. Squeezing her calf doesn't point the foot. Diagnosis?",
    ["Achilles tendon rupture", "Lateral ankle sprain", "L5 radiculopathy", "Plantar fasciitis", "Tibialis posterior tear"],
    0,
    "A pop on forced dorsiflexion, a gap at the back of the heel and a positive <b>Thompson test</b> (no plantarflexion on calf squeeze) = Achilles rupture.");

  qb(FT, "#plantar-fasciitis", ["reviews-msk-Q28", "Written from review slides"],
    "A 50-year-old has heel pain worst with her first steps in the morning and after sitting. She's tender at the medial calcaneal tuberosity, and stretching her toes up reproduces it. Diagnosis?",
    ["Plantar fasciitis", "Achilles tendinopathy", "Morton's neuroma", "Tibialis posterior dysfunction", "Calcaneal stress fracture"],
    0,
    "<b>First-step heel pain</b> with tenderness at the plantar fascia origin, age 40–60, F > M: a clinical diagnosis. Achilles tendinopathy hurts at the back of the heel.");

  qb(FT, "#plantar-fasciitis", ["module-msk-Q116", "Case-based learning"],
    "Which treatment would you NOT recommend for plantar fasciitis?",
    ["Two weeks in a full-time walking boot", "Calf and Achilles stretching", "Night splints holding dorsiflexion", "A short course of NSAIDs", "Weight loss where appropriate"],
    0,
    "Plantar fasciitis improves slowly with <b>stretching and strengthening, not rest</b>. Night splints, NSAIDs and weight loss help.");

  qb(FT, "#tib-post", ["hippo-msk-Q48", "HippoNotes"],
    "A 60-year-old's arch has gradually collapsed on one side, and from behind you see 'too many toes' on that foot. Which tendon has failed?",
    ["Tibialis posterior", "Fibularis longus", "Tibialis anterior", "Achilles", "Flexor hallucis longus"],
    0,
    "<b>Tibialis posterior</b> is the main dynamic support of the medial arch, with the spring ligament. Its dysfunction causes an <b>acquired flat foot</b>.");

  qb(FT, "#neurovascular", ["hippo-msk-Q44", "HippoNotes"],
    "A ski instructor in tight boots six hours a day has pain and tingling on the top of the foot radiating into the space between the first and second toes. Which nerve is compressed?",
    ["Deep fibular nerve", "Superficial fibular nerve", "Common fibular nerve", "Tibial nerve", "Sural nerve"],
    0,
    "The <b>deep fibular nerve</b> supplies only the <b>first web space</b> and can be squeezed under the extensor retinaculum by tight boots. The superficial fibular supplies the rest of the dorsum.");

  qb(FT, "#joints", ["workbook-msk-Q47", "Workbook · MSK"],
    "An x-ray after an ankle injury shows a single malleolus fractured with under 2 mm displacement and an undisplaced mortise. Management?",
    ["Non-operative: cast or boot", "Open reduction and internal fixation", "Urgent closed reduction", "Arthroscopy", "Ankle fusion"],
    0,
    "<b>Single malleolus, mortise intact, < 2 mm displacement</b> → non-operative. Bimalleolar, trimalleolar or a widened mortise usually needs fixation.");

  qb(FT, "#joints", null,
    "Why is the ankle most stable in dorsiflexion?",
    ["The talus is wider in front, so it wedges into the mortise", "The deltoid ligament tightens only when the foot is dorsiflexed", "The subtalar joint locks in dorsiflexion", "The fibula rotates to block inversion", "The Achilles holds it in place"],
    0,
    "The <b>talar dome is wider anteriorly</b>, so dorsiflexion jams it into the mortise; plantarflexed, the narrow back of the talus rattles, which is why sprains happen pointed.");

  qb(FT, "#other", null,
    "A 45-year-old woman has burning pain between the third and fourth toes, worse in narrow dress shoes. Diagnosis and first step?",
    ["Morton's neuroma; a wider toe box", "Plantar fasciitis; night splints", "Metatarsal stress fracture; a walking boot", "Hallux valgus; surgery", "Tarsal tunnel syndrome; nerve studies"],
    0,
    "<b>Morton's neuroma</b> sits between the <b>third and fourth</b> metatarsals. Like bunions, it improves with a <b>wider toe box</b>.");

  /* ---------------------------------------------------- 10.4 Fracture radiology */
  qb(FR, "#types", ["workbook-msk-Q19", "Workbook · MSK"],
    "A fracture is described as comminuted. What does that mean?",
    ["More than two fragments", "It involves the diaphysis", "It involves the metaphysis", "It extends into the joint", "It breaks through the skin"],
    0,
    "<b>Comminuted</b> = more than two pieces. Diaphyseal and metaphyseal describe location; intra-articular means the joint surface; open means a wound.");

  qb(FR, "#types", ["workbook-msk-Q82", "Workbook · MSK"],
    "A 7-year-old's forearm x-ray after a bike fall shows an incomplete radius fracture, cracked through on the convex side and bent on the other, without displacement. What type?",
    ["Greenstick", "Buckle (torus)", "Colles", "Monteggia", "Plastic deformation"],
    0,
    "Soft young bone bends and <b>cracks on one side</b> (greenstick). A buckle fracture is a compression bulge of the cortex; plastic deformation is a bow with no visible break.");

  qb(FR, "#displacement", ["workbook-msk-Q84", "Workbook · MSK"],
    "A 55-year-old falls on her outstretched hand. Her distal radius fragment is angled dorsally ('dinner fork' deformity). Name?",
    ["Colles fracture", "Smith fracture", "Barton fracture", "Monteggia fracture", "Galeazzi fracture"],
    0,
    "<b>Colles</b> = distal radius angled <b>dorsally</b>; <b>Smith</b> = angled volarly. Always describe the distal fragment relative to the proximal.");

  qb(FR, "#approach", ["new-msk-Q139", "Case-based learning"],
    "In what order do you describe a fracture on x-ray?",
    ["Views, location, type, displacement, joint", "Displacement, type, location, views", "Type, then the soft tissues, then the location", "Location, joint, type, then the region", "Joint first, then everything else"],
    0,
    "Region and <b>views</b> → <b>location</b> (bone, thirds) → <b>type</b> (transverse, oblique, spiral, comminuted) → <b>displacement</b> (distal relative to proximal) → <b>joint</b> involvement, then bone quality.");

  qb(FR, "#others", ["workbook-msk-Q22", "Workbook · MSK"],
    "Which complication is unique to fractures through the growth plate?",
    ["Growth arrest", "Infection", "Non-union", "Malunion", "Heterotopic ossification"],
    0,
    "Infection and non-union can follow any fracture. <b>Growth arrest</b> (leg length difference or angular deformity) is the physeal risk.");

  qb(FR, "#joint", ["workbook-msk-Q20", "Workbook · MSK"],
    "Which statement about open fractures is correct?",
    ["Contaminated, with worse outcomes", "They have better outcomes because the hematoma drains", "A small wound over a fracture can be ignored", "They are rarely infected", "They heal faster than closed fractures"],
    0,
    "Open fractures expose bone to the outside: more <b>infection, non-union and delayed union</b>. Any wound near a fracture is open until proven otherwise.");

  qb(FR, "#others", ["workbook-msk-Q83", "Workbook · MSK"],
    "A 28-year-old football player has a posterior shoulder dislocation after a fall on his outstretched arm. What is the most common cause of posterior dislocations overall?",
    ["Trauma", "Seizures", "Electric shock", "Rotator cuff tear", "Ligament laxity"],
    0,
    "Seizures and electric shock are the classic <b>associations</b>, but <b>trauma</b> causes most posterior dislocations. The arm sits adducted and internally rotated.");

  qb(FR, "#bone-quality", null,
    "A 70-year-old has a femoral shaft fracture after stepping off a curb. The film shows a lytic lesion at the fracture site. What kind of fracture is this?",
    ["Pathological", "Stress", "Avulsion", "Greenstick", "Comminuted"],
    0,
    "A fracture through <b>abnormal bone</b> from a trivial force is pathological (metastasis, myeloma). Always comment on bone quality.");

  /* ---------------------------------------------------- 10.5 Fracture management */
  qb(FM, "#open", ["new-msk-Q134", "Case-based learning"],
    "A pedestrian hit by a car has a tibial fracture and a 0.5 cm laceration over the front of the leg. Initial management?",
    ["IV cefazolin, tetanus, splint, then urgent debridement", "Close the laceration in the emergency department and cast the leg", "Oral antibiotics and a CT before deciding", "Probe the wound to see if it reaches bone", "Splint and arrange outpatient fracture clinic"],
    0,
    "Any wound near a fracture is <b>open</b>, however small. In the ED: <b>IV antibiotics, tetanus, splint</b>; in the OR: debride, irrigate, stabilise, close.");

  qb(FM, "#open", ["hippo-msk-Q40", "HippoNotes"],
    "A patient has an open tibial fracture with a 5 cm wound. Which statements are true? <i>(Select all that apply.)</i>",
    ["Non-union and infection are more likely", "Check tetanus status and give prophylaxis", "Wait for wound culture before antibiotics", "Every open fracture needs a flap"],
    [0, 1],
    "Open fractures carry more infection and non-union. Give tetanus and <b>early antibiotics without waiting for cultures</b>.");

  qb(FM, "#compartment", ["new-msk-Q135", "Case-based learning"],
    "A man with a splinted tibial fracture is on the ward. Which signs are the earliest warning of compartment syndrome?",
    ["Disproportionate pain, worse on passive stretch", "Loss of the foot pulses on the injured side", "Fever and spreading redness around the wound", "Paralysis of ankle and toe dorsiflexion", "Pale, cold toes with slow capillary refill"],
    0,
    "Compartment syndrome is <b>clinical</b>: <b>pain out of proportion</b> and pain on <b>passive stretch</b>. Paresthesia is mid, paralysis late, and lost pulses mean you've missed it. An open wound doesn't decompress it.");

  qb(FM, "#compartment", ["new-msk-Q136", "Case-based learning"],
    "Overnight he needs more and more opioid, his leg is tense, and moving his toes is agony. Treatment?",
    ["Remove the cast, call ortho, fasciotomy", "Elevate high and reassess in the morning", "More opioid and an NSAID", "IV antibiotics and a repeat x-ray", "Measure pulses hourly"],
    0,
    "It's an emergency: <b>take off anything constricting</b>, call ortho, <b>fasciotomy</b>. Don't wait for the pulse to go.");

  qb(FM, "#healing", ["module-msk-Q188", "Case-based learning"],
    "A week after closed reduction of a distal radius fracture, the fracture line looks slightly wider, but alignment is unchanged and she feels fine. What explains it?",
    ["Normal early healing", "Non-union", "Infection", "Loss of reduction", "Avascular necrosis"],
    0,
    "The line <b>widens at 10–14 days</b> from normal resorption; callus shows from about 2 weeks. Too early for non-union, and the alignment is held.");

  qb(FM, "#healing", ["workbook-msk-Q67", "Workbook · MSK"],
    "What is the order of fracture healing?",
    ["Hematoma, inflammation, granulation, soft callus, hard callus, remodelling", "Inflammation, hematoma, soft callus, granulation, hard callus, remodelling", "Hematoma, soft callus, inflammation, hard callus, granulation, remodelling", "Granulation, hematoma, inflammation, hard callus, soft callus, remodelling", "Inflammation, granulation, hematoma, soft callus, remodelling, hard callus"],
    0,
    "<b>Hematoma → inflammation → granulation → soft callus → hard callus → remodelling.</b>");

  qb(FM, "#avn", ["module-msk-Q189", "Case-based learning"],
    "A 64-year-old has 5 years of activity-related ankle pain and evening swelling. She fractured that ankle years ago. Films show joint-space loss in the mortise. Most likely diagnosis?",
    ["Post-traumatic arthritis", "Primary osteoarthritis", "Heterotopic ossification", "Avascular necrosis of the talus", "Gout"],
    0,
    "<b>Post-traumatic arthritis</b> follows over half of ankle fractures, especially if the joint surface wasn't restored.");

  qb(FM, "#vte", ["new-msk-Q140", "Case-based learning"],
    "Why is an isolated, displaced femoral shaft fracture fixed as soon as possible in a stable patient?",
    ["It cuts pulmonary complications and allows walking", "The femoral head loses its blood supply within hours", "Shaft fractures never unite without surgery", "To rule out a pathological fracture", "To prevent growth arrest"],
    0,
    "Fractures meet all of <b>Virchow's triad</b>, and lying in traction is stasis. Early nailing lets him get up, cutting <b>VTE, fat embolism and pneumonia</b>.");

  qb(FM, "#avn", ["new-msk-Q152", "Case-based learning"],
    "What is the main risk of leaving a displaced femoral neck fracture unoperated?",
    ["Head osteonecrosis, non-union and bed-rest complications", "Compartment syndrome of the thigh within days", "Heterotopic ossification of the hip capsule", "Sciatic nerve injury from the displaced fracture fragment", "Growth arrest at the proximal femoral physis"],
    0,
    "The head's supply runs <b>retrograde</b> up the neck, so a displaced neck fracture cuts it. Femoral head, scaphoid and talus are the classic <b>AVN</b> sites.");

  qb(FM, "#goals", ["new-msk-Q153", "Case-based learning"],
    "A 76-year-old who lives alone has had her hip fracture fixed. What belongs in the plan before discharge?",
    ["Early mobilisation, home planning, bone health", "Crutches and discharge the next day", "Bed rest until the fracture has healed on x-ray", "Stopping all her medications", "Repeat x-rays weekly"],
    0,
    "Immobility causes the complications, so <b>get up early</b>. Then think about the person: home supports, falls prevention, and treating the osteoporosis.");

  qb(FM, "#goals", ["new-msk-Q130", "Case-based learning"],
    "A 51-year-old has a closed, dorsally angled distal radius fracture with a normal neurovascular exam. Plan?",
    ["Closed reduction under hematoma block, then re-x-ray", "Splint it as found and book an outpatient MRI", "Open fixation before any closed reduction", "Sling and early motion without reduction", "Cast for 12 weeks, without any attempt at reduction"],
    0,
    "Analgesia (hematoma block or sedation) → traction, exaggerate, correct → splint or cast → <b>always a post-reduction film and neurovascular check</b>.");

  qb(FM, "#nonunion", ["new-msk-Q131", "Case-based learning"],
    "After reduction of a Colles fracture, which complication needs urgent action if it appears?",
    ["Acute carpal tunnel syndrome", "Avascular necrosis of the distal radius", "Growth arrest of the distal radius", "Ulnar nerve palsy in Guyon's canal", "Heterotopic ossification"],
    0,
    "Swelling under a splint can compress the <b>median nerve</b> in the carpal tunnel. Loosen the splint and reassess urgently.");

  qb(FM, "#avn", null,
    "Months after a hip fracture fixation, a patient has a stiff hip. The early x-ray was normal, but now shows bone forming in the soft tissues around the joint. What is it and when is it excised?",
    ["Heterotopic ossification; once mature", "Osteomyelitis; excise it immediately", "Normal callus; it is never excised", "Avascular necrosis; excise it at once", "Myositis; treat with steroids, no surgery"],
    0,
    "<b>Heterotopic ossification</b> is invisible on early x-ray (a bone scan shows it) and is only excised once <b>mature</b>, or it comes back.");

  /* ---------------------------------------------------- 10.6 MSK oncology */
  qb(ON, "#guideline", ["new-msk-Q57", "Case-based learning"],
    "A 33-year-old has a large (about 17 cm), soft, mobile subcutaneous back mass present for 6 years, with several other lipomas. Next step?",
    ["MRI or referral to a sarcoma surgeon", "Excisional biopsy with a small margin", "Fine needle aspiration", "Reassure as a lipoma", "Liposuction"],
    0,
    "The rule: <b>> 5 cm or suspicious → image (MRI) or a surgical expert first</b>, then biopsy. Size alone triggers it, however lipoma-like it feels.");

  qb(ON, "#guideline", ["new-msk-Q59", "Case-based learning"],
    "An 18-year-old has a plum-sized, painless hip mass, unchanged for 18 months but tethered to deep tissue. Next step?",
    ["MRI, then a biopsy", "Reassure and review in a year", "Excise it, since it's under 5 cm", "Fine needle aspiration, then excise if benign", "Ultrasound and discharge if solid"],
    0,
    "Under 5 cm, but <b>fixed/deep</b> is a suspicious feature: image first, then core biopsy and a tumour board. Shelling it out is the 'whoops'.");

  qb(ON, "#biopsy", ["hippo-msk-Q35", "HippoNotes"],
    "MRI suggests a sarcoma in a deep, tethered hip mass. Best way to sample it?",
    ["Core biopsy by someone experienced in sarcoma", "Fine needle aspiration", "Excisional biopsy", "Incisional biopsy in clinic", "No biopsy; go straight to a wide surgical excision"],
    0,
    "<b>Image before biopsy</b>, then a <b>core</b> biopsy planned with the surgeon. FNA gives too few cells; excision contaminates the field.");

  qb(ON, "#management", ["hippo-msk-Q36", "HippoNotes"],
    "Biopsy confirms a soft tissue sarcoma of the thigh. Which belong in standard management? <i>(Select all that apply.)</i>",
    ["Preoperative radiotherapy", "Wide surgical excision", "CT of the chest", "Adjuvant chemotherapy for all patients"],
    [0, 1, 2],
    "Tumour board, then <b>wide excision ± radiation</b> (usually pre-op in Canada; cuts local recurrence from 30% to 10%). Sarcomas spread to the <b>lungs</b>, so CT chest. Chemo isn't standard.");

  qb(ON, "#cases", ["new-msk-Q60", "Case-based learning"],
    "A 55-year-old with neurofibromatosis has a thigh mass that has more than doubled in a year, now cantaloupe-sized, deep and aching. Most likely diagnosis?",
    ["Malignant peripheral nerve sheath tumour", "Well-differentiated liposarcoma", "Plexiform neurofibroma of the thigh", "Rhabdomyosarcoma", "Lipoma"],
    0,
    "Neurofibromatosis predisposes to <b>MPNST</b>, the malignant counterpart of a neurofibroma. Rapid growth, size, depth and pain are all suspicious.");

  qb(ON, "#pathology", ["new-msk-Q58", "Case-based learning"],
    "An excised fatty mass shows fat with spindle and multinucleated cells. Immunohistochemistry is MDM2 negative and CD34 positive. Diagnosis?",
    ["Spindle cell or pleomorphic lipoma", "Well-differentiated liposarcoma", "Dedifferentiated liposarcoma", "Myxoid liposarcoma", "Malignant peripheral nerve sheath tumour"],
    0,
    "<b>MDM2 positive = liposarcoma</b>; MDM2 negative and CD34 positive = a benign lipoma variant, which can be observed.");

  qb(ON, "#presentation", null,
    "Which statement about soft tissue sarcomas is true?",
    ["They are usually painless and spread to the lungs", "They usually spread first to lymph nodes", "They are more common than benign soft tissue tumours", "They are tumours of epithelial origin", "Pain is the usual first symptom"],
    0,
    "Sarcomas are rare (about 1 per 100 benign lumps), <b>mesenchymal</b>, usually <b>painless</b>, and spread to the <b>lungs</b> (about 25% at presentation), rarely to nodes.");

  qb(ON, "#cases", ["new-msk-Q61", "Case-based learning"],
    "A 55-year-old has early satiety, a 20 lb weight loss and a very large fatty-and-solid retroperitoneal mass on CT; staining is MDM2 positive. Which tumour can metastasise distantly?",
    ["Dedifferentiated liposarcoma", "Spindle cell lipoma", "Well-differentiated liposarcoma", "Neurofibroma", "Rhabdomyoma"],
    0,
    "Well-differentiated liposarcoma recurs locally but doesn't metastasise; it can progress to <b>dedifferentiated liposarcoma</b>, which can.");

  /* ---------------------------------------------------- 10.7 Chronic pain */
  qb(CP, "#effects", ["hippo-neuro-Q6", "HippoNotes"],
    "Jerry has had back pain for 20 years since a work injury; his last doctor told him never to bend. Which statement should you NOT make?",
    ["\"Your pain means there's ongoing tissue damage.\"", "\"I'm sorry for what you've been through.\"", "\"Exercise and stretching may reduce your pain.\"", "\"How is your mood?\"", "\"Your nervous system may be amplifying the signal.\""],
    0,
    "<b>Hurt doesn't equal harm.</b> His injury healed long ago; the pain is central sensitisation. Fear and avoidance feed deconditioning, so active therapy is the fix.");

  qb(CP, "#drugs", ["hippo-neuro-Q7", "HippoNotes"],
    "Which statement about drugs for chronic pain is INCORRECT?",
    ["SSRIs are as effective for pain as tricyclics and SNRIs", "Long-term NSAIDs need blood pressure monitoring", "Sedation is the main side effect of gabapentinoids", "Antidepressant doses for mood are often higher than for pain", "Acetaminophen is capped at 4 g a day"],
    0,
    "<b>TCAs and SNRIs</b> help pain; <b>SSRIs only help mood</b>. Gabapentin and pregabalin sedate, so titrate slowly.");

  qb(CP, "#non-drug", ["hippo-neuro-Q9", "HippoNotes"],
    "Which statement about non-drug management of chronic pain is FALSE?",
    ["TENS and ultrasound give large, lasting benefit", "CBT can be delivered individually or in groups", "Meditation and breathing techniques can help", "Supervised exercise is the core of treatment", "Drugs are added stepwise"],
    0,
    "<b>Active therapy</b> (supervised exercise, yoga, tai chi) is the core. Passive modalities (TENS, ultrasound, laser) barely beat placebo.");

  qb(CP, "#types", ["hippo-neuro-Q5", "HippoNotes"],
    "Which statement about chronic neuropathic pain is FALSE?",
    ["It is usually described as dull and aching", "Patients often adopt pain-avoidant behaviour", "It persists after the original injury heals", "Poor sleep and appetite are common with comorbid depression", "Wind-up and central sensitisation keep it going"],
    0,
    "Neuropathic pain is <b>burning, electric, pins and needles</b>. Dull aching is nociceptive.");

  qb(CP, "#opioids", null,
    "Before starting an opioid for chronic non-cancer pain, which step is part of the 'S' of START?",
    ["Opioid Risk Tool and a urine drug screen", "Start at 90 mg morphine equivalents a day", "Add a benzodiazepine for sleep", "Prescribe without a written agreement", "Skip a trial and commit long term"],
    0,
    "<b>Should I start?</b> History, <b>Opioid Risk Tool</b>, urine screen, stop benzodiazepines, agreement and consent. Then a <b>trial</b> starting low (watchful dose 90 mg MED a day), monitoring the A's, and stopping for misuse or poor effect.");

  qb(CP, "#pearls", null,
    "What counts as success in treating chronic pain?",
    ["Better function and 30% less pain", "Complete resolution of pain", "No longer needing any medication", "A normal MRI", "Pain below 1 out of 10"],
    0,
    "The goal is <b>management, not cure</b>: function plus at least a 30% reduction.");

  qb(CP, "#pathway", ["workbook-msk-Q11", "Workbook · MSK"],
    "Which description fits neuropathic pain?",
    ["Abnormal nerve activity without tissue damage", "Poorly localised cramping from stretched viscera", "Well-localised pain from local tissue damage", "Pain only during inflammation", "Pain that always responds to NSAIDs"],
    0,
    "<b>Neuropathic</b>: the nervous system itself misfires. The distractors describe <b>visceral</b> and <b>somatic</b> nociceptive pain.");

  /* ---------------------------------------------------- 10.8 Psych factors in chronic pain */
  qb(PS, "#somatic", ["hippo-neuro-Q8", "HippoNotes"],
    "A patient deliberately exaggerates symptoms to stay off work and keep a disability claim. What is this?",
    ["Malingering", "Factitious disorder", "Somatic symptom disorder", "Conversion disorder", "Illness anxiety disorder"],
    0,
    "<b>Malingering</b>: conscious behaviour for <b>external</b> gain. Factitious: conscious behaviour for the sick role. Somatic symptom disorder: unconscious behaviour, internal gain.");

  qb(PS, "#somatic", null,
    "A 35-year-old has sudden weakness of one leg after a stressful event. Exam findings are inconsistent with any neurological disease. Diagnosis?",
    ["Conversion disorder", "Malingering", "Factitious disorder", "Multiple sclerosis", "Somatic symptom disorder"],
    0,
    "<b>Conversion</b> = motor or sensory symptoms <b>incompatible with neurological disease</b>, produced unconsciously.");

  qb(PS, "#dimensions", null,
    "A man's back pain after a minor strain is spiralling: he believes movement will damage his spine, avoids all activity, and is becoming deconditioned and low. What model explains this, and what breaks it?",
    ["Fear-avoidance; education and graded activity", "Gate control; a TENS unit for the back", "Central sensitisation; long-acting opioids", "Malingering; a functional capacity evaluation", "Conversion; psychiatry referral alone"],
    0,
    "Pain + <b>catastrophising</b> → fear → <b>avoidance</b> → disuse, depression, disability. Education lets the patient confront the activity; CBT, pacing and graded exercise follow.");

  qb(PS, "#mood", null,
    "A woman with 2 years of chronic pain says she's 'tired of everything'. What must you ask?",
    ["About suicidal thoughts", "About her pain score only", "Whether she's taking too much acetaminophen", "Whether she's exaggerating", "Nothing more until the pain is treated"],
    0,
    "Major depression affects up to half of chronic pain patients and predicts persistence. <b>Always ask about suicidal ideation.</b>");

  qb(PS, "#prevention", null,
    "Which intervention is secondary prevention of chronic disability after a work injury?",
    ["Early return to work, before 12 weeks", "Prolonged rest until pain-free", "Waiting for imaging before any activity", "Long-term opioids", "Disability leave for a year"],
    0,
    "<b>Early return to work (under 12 weeks)</b> and collaborative SMART goals prevent the slide into chronic disability.");

  /* ---------------------------------------------------- 10.9 Pediatric orthopedics */
  qb(PO, "#salter-harris", ["new-msk-Q137", "Case-based learning"],
    "A 10-year-old's ankle film shows a fracture along the distal tibial growth plate that exits through a triangle of metaphysis. Salter–Harris type?",
    ["II", "I", "III", "IV", "V"],
    0,
    "<b>SALTR</b>: I Straight through the physis, <b>II Above (metaphysis)</b>, III Lower (epiphysis), IV Through all, V Rammed. II is the most common.");

  qb(PO, "#salter-harris", ["new-msk-Q138", "Case-based learning"],
    "What is the main complication to follow after a Salter–Harris fracture?",
    ["Growth arrest: leg length or angular deformity", "Avascular necrosis of the talus", "Non-union, because children's bones heal slowly", "Heterotopic ossification", "Compartment syndrome, which follows in every case"],
    0,
    "Every physeal injury goes to ortho and is <b>followed for 1–2 years</b> for growth disturbance. Type V has the worst risk and is often missed.");

  qb(PO, "#different", null,
    "An 8-year-old has a painful, swollen ankle after inverting it, tender over the distal fibular growth plate rather than the ligaments. X-ray is normal. What do you assume?",
    ["A Salter–Harris I fracture", "A lateral ankle sprain", "A bone bruise", "Growing pains", "An Achilles tendinopathy"],
    0,
    "<b>Kids break bone, not ligament.</b> The physis is the weak spot, so a child's 'sprain' tender over the growth plate is a Salter–Harris I until proven otherwise.");

  qb(PO, "#apophysis", ["new-msk-Q55", "Case-based learning"],
    "A 14-year-old sprinter gets sudden anterior hip pain mid-race and limps off. Most likely?",
    ["Apophyseal avulsion fracture", "Overuse apophysitis", "Osteochondritis dissecans", "Slipped capital femoral epiphysis", "Septic arthritis"],
    0,
    "Fast-growing bone + a sudden powerful contraction pulls off an <b>apophysis</b> (anterior inferior iliac spine with a sprint). Usually non-surgical.");

  qb(PO, "#apophysis", null,
    "A 13-year-old basketball player has a painful bump below the kneecap at the tibial tubercle, worse with jumping. Diagnosis and outlook?",
    ["Osgood–Schlatter; benign, settles in about 2 years", "Sever's disease; needs surgical excision", "Patellar sleeve fracture; long-leg cast", "Sinding-Larsen disease; MRI and rest from sport", "Osteosarcoma; urgent MRI and biopsy"],
    0,
    "Overuse apophysitis: <b>Osgood–Schlatter</b> (tibial tubercle), Sinding-Larsen (lower pole of patella), Sever's (calcaneus). Benign, gone in about 2 years.");

  qb(PO, "#ddh", ["new-msk-Q56", "Case-based learning"],
    "A 15-month-old firstborn girl, born breech, has a leg length difference and limited abduction on one side. Most likely?",
    ["Developmental dysplasia of the hip", "Physiologic bowlegs", "Salter–Harris V growth arrest", "Plastic deformation of the femur", "Clubfoot"],
    0,
    "DDH risks: <b>firstborn, female, breech, family history</b>. After 3–6 months Barlow and Ortolani are unreliable; look for limited abduction and a positive Galeazzi.");

  qb(PO, "#ddh", null,
    "A 2-month-old with DDH has a hip that pops back in with Ortolani. Treatment?",
    ["Pavlik harness", "Spica cast after open reduction", "Observation until walking", "Double diapers", "Osteotomy"],
    0,
    "The <b>Pavlik harness</b> holds the hips flexed and abducted, for use up to about 6 months.");

  qb(PO, "#clubfoot", ["workbook-msk-Q51", "Workbook · MSK"],
    "A newborn has a plantarflexed ankle with a varus heel and forefoot that can't be passively corrected. Which are parts of the standard treatment? <i>(Select all that apply.)</i>",
    ["Weekly manipulation and casting", "Achilles tenotomy", "Boots and bar bracing", "Immediate open release"],
    [0, 1, 2],
    "<b>Clubfoot</b> is treated with the <b>Ponseti</b> method: weekly casts, an Achilles tenotomy, then boots and bar.");

  qb(PO, "#scoliosis", ["workbook-msk-Q54", "Workbook · MSK"],
    "Which is NOT a risk factor for scoliosis progression?",
    ["An older skeletal age at onset", "Being a girl rather than a boy", "A curve in the thoracic spine", "A larger curve at diagnosis", "Being pre-menarchal at diagnosis"],
    0,
    "Progression follows <b>remaining growth</b>: girls, pre-menarchal, large and thoracic curves. Older skeletal age means less growth left.");

  qb(PO, "#scoliosis", null,
    "A 13-year-old has back pain at night that wakes her and is relieved by ibuprofen, with a stiff, painful scoliosis. Why is this concerning?",
    ["Idiopathic curves are rarely painful: look for a cause", "Pain is a typical, expected feature of idiopathic scoliosis", "It means the curve must already be over 50°", "It only matters if the patient is a boy", "Night pain relieved by ibuprofen is reassuring"],
    0,
    "Idiopathic scoliosis is <b>rarely painful</b>. A painful curve needs a search for a cause such as a tumour or infection.");

  qb(PO, "#variation", null,
    "A mother is worried her 18-month-old is bowlegged. He's growing well, it's symmetrical and painless. What do you tell her?",
    ["Bowlegs are normal until about age 2", "He needs bracing now", "He needs x-rays of both legs to rule out rickets", "It means a hip problem", "Refer for osteotomy"],
    0,
    "<b>Bowlegs are normal to age 2</b>, knock-knees 3–7. Red flags are asymmetry, pain, progression and short stature.");

  qb(PO, "#limp", ["workbook-msk-Q10", "Workbook · MSK"],
    "Which features of a child's abnormal gait are red flags? <i>(Select all that apply.)</i>",
    ["Progressive", "Leg length discrepancy", "Pain", "Deformity", "Symmetrical", "No other condition suspected"],
    [0, 1, 2, 3],
    "Red flags: <b>asymmetry, progression, pain, deformity, leg length difference</b>, or an associated condition. Symmetrical, painless variants are usually normal.");

  qb(PO, "#limp", ["workbook-msk-Q80", "Workbook · MSK"],
    "A 13-year-old boy with a BMI of 35 has hip pain and a limp; imaging shows the femoral head slipped off the neck. Management?",
    ["Surgical fixation of the hip", "Observation and repeat imaging in 4 weeks", "Non-weight bearing and physio", "Weight loss and activity change", "Pavlik harness"],
    0,
    "<b>Slipped capital femoral epiphysis</b> in an obese adolescent: the slip is <b>fixed surgically</b> to stop it progressing (the workbook's answer).");

  qb(PO, "#limp", ["workbook-msk-Q81", "Workbook · MSK"],
    "A 4-year-old boy has developed a limp and intermittent hip and knee pain over weeks. X-ray shows a flattened, dense femoral head. Most likely?",
    ["Legg–Calvé–Perthes disease", "Developmental dysplasia of the hip", "Slipped capital femoral epiphysis", "Juvenile idiopathic arthritis", "Transient synovitis"],
    0,
    "<b>Perthes</b> is idiopathic avascular necrosis of the femoral head in young children (about 4–8). SCFE is the obese adolescent; DDH the infant.");

  /* ---------------------------------------------------- 10.10 Physical activity */
  qb(PA, "#safety", ["hippo-msk-Q46", "HippoNotes"],
    "Akbar, 56, sedentary, has hypertension averaging 185/100 and wants to start exercising. Which would you NOT recommend?",
    ["Isometric exercises", "An ACE inhibitor", "A long warm-up and cool-down", "At least one rest day a week", "A calcium channel blocker"],
    0,
    "Resting <b>BP > 180/100</b> is an absolute contraindication until treated. In hypertension avoid <b>isometric</b>, very heavy, overhead and lying-down exercise; ACE inhibitors and ARBs suit exercisers.");

  qb(PA, "#prescription", ["new-msk-Q65", "Case-based learning"],
    "Nancy, 68, sedentary with newly diagnosed hypertension (140/85), used to walk her dog. Which prescription fits?",
    ["Brisk walking 5 times a week for 30 minutes", "Heavy overhead lifting 3 times a week", "Running 5 times a week, too hard to talk", "No exercise until her BP is on medication", "Swimming once a week for 10 minutes"],
    0,
    "<b>FITT</b>: moderate aerobic activity she enjoys, 150 minutes a week, intensity by the <b>talk test</b>, with a long warm-up and cool-down for hypertension.");

  qb(PA, "#guidelines", null,
    "What do the Canadian physical activity guidelines recommend for adults?",
    ["150 min a week of moderate-to-vigorous aerobics, plus strength work twice", "30 minutes of vigorous aerobic activity every single day, no strength work", "10,000 steps a day, with no specific strength or bone-loading work", "60 minutes a week of moderate activity plus balance training once weekly", "Strength training three times a week, with no aerobic target at all"],
    0,
    "<b>150 min/week</b> moderate-to-vigorous aerobic activity plus muscle and bone strengthening <b>2 days</b> a week. The biggest gain is from nothing to something.");

  qb(PA, "#safety", null,
    "Which is an absolute contraindication to starting an exercise program?",
    ["Unstable, crescendo angina", "Well-controlled type 2 diabetes", "Treated hypertension at 135/85", "Knee osteoarthritis", "Age over 75"],
    0,
    "The eight include <b>unstable angina</b>, uncontrolled arrhythmia or tachycardia, resting BP > 180/100, symptomatic hypotension, acute heart failure, unstable diabetes and acute febrile illness.");

  qb(PA, "#prescription", null,
    "A patient on a beta-blocker wants to know how hard to exercise. How should intensity be judged?",
    ["The talk test", "Target heart rate", "Resting heart rate", "Blood pressure after exercise", "Step count"],
    0,
    "Heart rate is <b>unreliable on a beta-blocker</b>. Talk test: can sing = light, can talk = moderate, can't hold a conversation = vigorous.");

  qb(PA, "#benefits", ["hippo-msk-Q45", "HippoNotes"],
    "Which are cardiovascular effects of regular physical activity? <i>(Select all that apply.)</i>",
    ["Increased oxygen uptake", "Improved endothelial function", "Increased blood viscosity", "Higher resting heart rate"],
    [0, 1],
    "Regular activity raises oxygen uptake, endothelial function and plasma volume, and <b>lowers</b> viscosity, resting heart rate and blood pressure.");
})();
