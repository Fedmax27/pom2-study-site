/* 10.3 Clinical Approach to the Foot & Ankle · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w10-foot-and-ankle";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q216, new-msk-Q217, new-msk-Q218
  Q2.sba({ id: "m10-foot-and-ankle-01", lec: L, ref: "#osteology", src: ["hippo-msk-Q44"],
    q: "Milica is a 30 year old woman in your family medicine clinic seeking help for pain on the dorsum of her right foot which radiates to the space between her first and second toes. She recently took on a job at a ski resort where she teaches ski lessons for six hours a day. Which nerve has Milica most likely compressed?",
    options: ["Tibial nerve", "Common peroneal nerve", "Superficial peroneal nerve", "Deep peroneal nerve"],
    a: 3, why: "Tight boots such as ski boots can compress the deep fibular nerve where it passes under the extensor retinaculum." });

  Q2.sba({ id: "m10-foot-and-ankle-02", lec: L, ref: "#osteology", src: ["hippo-msk-Q47"],
    q: "Blanche, a 55 year old woman, comes to your walk-in clinic seeking help for pain on the bottom of her foot. The pain localizes to her heel and she tells you the pain is the worst when she gets out of bed in the morning and when she goes for a run. Based on your suspected diagnosis, which of the following would you not recommend for Blanche?",
    options: ["Night splints", "Shoes with arch support", "Physiotherapy", "Corticosteroid injections", "Cushioned heel pad"],
    a: 3, why: "Blanche most likely has plantar fasciitis. While “Night splints”, “Shoes with arch support”, “Physiotherapy”, and “Cushioned heel pad” are important non-pharmacological interventions, corticosteroid injections do not play a role." });

  Q2.sba({ id: "m10-foot-and-ankle-03", lec: L, ref: "#osteology", src: ["hippo-msk-Q48"],
    q: "Pes planus commonly occurs after an injury to which of the following muscles?",
    options: ["Tibialis posterior", "Quadratus plantae", "Peroneus longus", "Tibialis anterior"],
    a: 0, why: "While peroneus longus and tibialis anterior also play a role in supporting the medial longitudinal arch, the main contributor is tibialis posterior, and thus injury to tibialis posterior is a common cause of pes planus." });

  Q2.sba({ id: "m10-foot-and-ankle-04", lec: L, ref: "#osteology", src: ["module-msk-Q116"],
    q: "A 53 year old woman comes to see you complaining of heel pain that’s worse first thing in the morning and with activity. You suspect plantar fasciitis. Which of the following treatments would NOT be recommended?",
    options: ["Achilles stretching", "2 weeks full time use of air cast boot", "Night splints", "NSAIDs", "Weight loss if appropriate for patient"],
    a: 1, why: "From the module: An air cast boot is not recommended for plantar fasciitis, and would be excessive \"rest\" for this problem, which is more likely to improve with active therapy." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "m10-foot-and-ankle-05", lec: L, ref: "#osteology", src: ["module-msk-Q118"],
    q: "A 22 year old student comes to your office complaining of lateral ankle pain. It started after she had an awkward landing while playing basketball this morning. She’s able to walk in your office, though it’s quite painful. The ankle appears swollen and there’s some bruising developing. She has tenderness on palpation around the region of the ATFL in particular, but there are no other areas of focal tenderness. Does your patient require an X-ray at this time?",
    options: ["Yes", "No"],
    a: 1, why: "Ottawa ankle rules: X-ray only for pain near the malleoli PLUS either bony tenderness at the posterior edge or tip of a malleolus or inability to bear weight for 4 steps both at injury and when assessed. She can walk and her tenderness is over the anterior talofibular ligament, not bone, so no X-ray is needed." });

  // flag: The source keyed C; the bank now scores A.
  // 01.1 - Anatomy of the Ankle and Foot (Week 10): the deep plantar artery, a branch of the dorsalis pedis, dives between the 1st and 2nd metatarsals to complete the deep plantar arch, while the medial plantar artery runs along the medial sole. The vessel at that site is the dorsalis pedis, not the medial plantar artery. Reader report #435.
  Q2.sba({ id: "m10-foot-and-ankle-06", lec: L, ref: "#osteology", src: ["module-msk-Q119"],
    q: "37 year old man was putting together a backyard playset for his children. He accidentally stepped on a board with a long nail sticking up from it. The nail penetrated his foot between the bases of the first and second metatarsals. Which of the following arteries is most likely injured at this location?",
    options: ["Dorsalis Pedis", "Lateral Plantar", "Medial Plantar"],
    a: 0, why: "01.1 - Anatomy of the Ankle and Foot (Week 10): the dorsalis pedis gives the deep plantar artery, which dives between the 1st and 2nd metatarsals to the sole and completes the deep plantar arch with the lateral plantar artery. A nail driven between the bases of the first two metatarsals therefore meets the dorsalis pedis at the point where it passes into the sole. The lecture adds that a puncture wound of the arch bleeds from both ends of the cut artery and is hard to ligate. The lateral plantar artery runs along the lateral sole before arching medially; it forms the arch but is not the vessel that passes between the first two metatarsals. The medial plantar artery runs along the medial side of the sole and supplies the medial sole and great toe." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "m10-foot-and-ankle-07", lec: L, ref: "#osteology", src: ["module-msk-Q120"],
    q: "A rock climber falls from a hold, before his ropes catch his fall he lands on his feet on a projecting rock face. Radiographs reveal a fracture of the sustentaculum tali. The tendon passing immediately beneath it that would be adversely affected is the:",
    options: ["Peroneus Longus", "Flexor Digitorum Longus", "Flexor Hallucis Longus", "Tibialis Anterior", "Tibialis Posterior"],
    a: 2, why: "The tendon of flexor hallucis longus runs in the groove directly beneath the sustentaculum tali, so a fracture there threatens it. Flexor digitorum longus and tibialis posterior pass higher, around the medial malleolus, and the anterior and lateral compartment tendons are nowhere near it." });

  // note: LETTER REF
  Q2.sba({ id: "m10-foot-and-ankle-08", lec: L, ref: "#osteology", src: ["new-msk-Q154"],
    q: "A 24 year-old university student landed on someone else's foot playing volleyball and fell. She was carried off the court. Severe lateral ankle and lateral leg pain with any movement of the foot or ankle, and significant swelling around the ankle.\nWhen does she need an ankle X-ray series?",
    options: ["Always, since the swelling is significant", "Only if the pain is still present after a week", "If there is malleolar pain and either bone tenderness at the posterior edge or tip of a malleolus, or she cannot bear weight for four steps", "Only if the base of the 5th metatarsal is tender"],
    a: 2, why: "Slide 37, \"The Ottawa Ankle Rules\": \"An ankle X-Ray series is only required if there is any pain in the malleolar zone and... bone tenderness at the posterior edge or tip of the lateral malleolus OR of the medial malleolus OR an inability to bear weight both immediately and in the emergency department for four steps.\" The base of the 5th metatarsal (“Only if the base of the 5th metatarsal is tender”: belongs to the foot series of the Ottawa Foot and Ankle Rules. Swelling (“Always, since the swelling is significant”: is not one of the rules." });

  Q2.sba({ id: "m10-foot-and-ankle-09", lec: L, ref: "#osteology", src: ["new-msk-Q155"],
    q: "The same 24 year-old volleyball player. Her Ottawa ankle rules are negative: a lateral ankle sprain.\nWhat are you thinking for management?",
    options: ["Cast immobilization for 6 weeks", "Protected weight bearing as needed, RICE, analgesia, and physio progressing to proprioception", "Early surgical repair of the lateral ligaments", "Strict non-weight bearing and an MRI"],
    a: 1, why: "Slide 40, \"Management\": Education: \"This will get better! But might be a nuisance long term\" · Non-pharm: protected weight bearing PRN, RICE, physio ROM → strength → proprioception → sport specific · Pharm: acetaminophen, NSAIDs · Surgical/intervention: \"Almost never\". Lateral, because an ankle sprain is usually an inversion injury tearing the ATFL first." });

  // flag: Built from the Schulich Reviews high-yield slide on plantar fasciitis; checked against the upper-year note 01.2 - Clinical Approach to the Ankle and Foot.
  Q2.sba({ id: "m10-foot-and-ankle-10", lec: L, ref: "#osteology", src: ["reviews-msk-Q28"],
    q: "A 50-year-old woman has heel pain that is worst with her first steps in the morning and after sitting. She is tender at the medial calcaneal tuberosity and passive dorsiflexion of the toes reproduces the pain. What is the most likely diagnosis?",
    options: ["Achilles tendinopathy", "Morton neuroma", "Plantar fasciitis", "Tibialis posterior dysfunction", "Achilles tendon rupture"],
    a: 2, why: "Plantar fasciitis is a clinical diagnosis: plantar heel pain worse when initiating walking (first steps in the morning) plus point tenderness at the origin of the plantar fascia on the medial calcaneal tuberosity, often with a tight Achilles. Achilles tendinopathy hurts at the posterior heel near its insertion." });

  // flag: Built from the Schulich Reviews high-yield slide on lateral ankle sprain; checked against the upper-year note 01.2 - Clinical Approach to the Ankle and Foot.
  Q2.sba({ id: "m10-foot-and-ankle-11", lec: L, ref: "#osteology", src: ["reviews-msk-Q29"],
    q: "A 23-year-old basketball player lands on another player's foot, rolling the ankle into inversion with the foot plantarflexed. Which ligament is most likely injured?",
    options: ["Calcaneofibular ligament", "Posterior talofibular ligament", "Deltoid ligament", "Anterior talofibular ligament", "Anterior tibiofibular ligament"],
    a: 3, why: "Most ankle sprains are lateral: inversion with plantarflexion (the least stable position) injures the ATFL most often, then the CFL, then the PTFL. The anterior drawer test assesses the ATFL. Medial sprains involve the deltoid ligament." });

  Q2.sba({ id: "m10-foot-and-ankle-12", lec: L, ref: "#osteology", src: ["workbook-msk-Q39"],
    q: "What is the most commonly injured ligament of the ankle?",
    options: ["Calcaneofibular ligament", "Deltoid ligament", "Posterior talofibular ligament", "Anterior talofibular ligament"],
    a: 3, why: "The anterior talofibular ligament — injured during hyper-inversion of the ankle, which is the common mechanism. See ankle sprain ." });

  Q2.sba({ id: "m10-foot-and-ankle-13", lec: L, ref: "#osteology", src: ["workbook-msk-Q46"],
    q: "Which of these patients requires further assessment and an x-ray?",
    options: ["An 18-year-old female trips over a soccer ball while playing pick-up in a park. She is unable to weight bear on her left leg following the injury and is partially carried and driven to UH to see you. In the emergency department she still cannot weight bear to let you see her gait.", "A 26-year-old male comes in limping from a construction site. He can slightly weight bear during his limping. On examination you note tenderness in the last 4 cm of lateral malleolus.", "A 45-year-female comes in after tripping while getting out of the shower. On examination she has marked tenderness over the base of the 5th metatarsal.", "All of the patients above need an ankle or foot X-ray series"],
    a: 3, why: "Apply the Ottawa Foot and Ankle Rules : Ankle series if unable to weight bear immediately post-trauma AND in the emergency room → patient Ankle series if pain over the bottom 6 cm of the medial OR lateral malleolus → patient “A 26-year-old male comes in limping from a construct…” (4 cm falls inside 6 cm) Foot series if pain over the base of the 5th metatarsal or the navicular bone → patient C" });

  Q2.sba({ id: "m10-foot-and-ankle-14", lec: L, ref: "#osteology", src: ["workbook-msk-Q47"],
    q: "A patient comes to you after rolling her ankle. You note that she is not able to weight bear and so you send her for an x-ray. Which of the following are incorrect management?",
    options: ["You should image the ankle properly with an AP, lateral and mortise view", "You find that the patient has an ankle with an approximate displacement of her medial malleolus by 1 mm, with the mortise undisplaced. You decide to manage her with conservative treatment", "You find that the patient has an ankle with bi-malleolar fracture, but the mortise is not displaced, and the medial malleolus displaced under 2 mm. This patient should be considered for surgical management.", "Ankle fractures classified as B and C are regarded as 'unstable'", "All of the above are true"],
    a: 4, why: "All of the above are true. “You should image the ankle properly with an AP, late…” — AP, lateral and mortise are the normal ankle series. “You find that the patient has an ankle with an appro…” — the findings meet the criteria for non-operative treatment: (i) single malleolus involvement, (ii) mortise undisplaced, (iii) <2 mm of malleolar displacement. “You find that the patient has an ankle with bi-malle…” — correctly escalates, because it involves a bimalleolar fracture (failing criterion i). “Ankle fractures classified as B and C are regarded a…” — Weber categories: A = fracture below the syndesmosis, B = fracture at the syndesmosis, C = fracture above the malleolus. With fractures below the syndesmosis and only 1 malleolus involved, the ankle is relatively stable and can likely be managed conservatively — so “You find that the patient has an ankle with an appro…” and “You find that the patient has an ankle with bi-malle…” are the unstable ones." });

  // note: LETTER REF
  Q2.sba({ id: "m10-foot-and-ankle-15", lec: L, ref: "#osteology", src: ["workbook-msk-Q48"],
    q: "A patient comes to you following a long run in the woods. They complain of having stepped into a pot hole and having their right foot forcefully pushed up toward their shin (dorsiflexed) and hearing a 'pop'. Following she had a great deal of pain. On examination you note a swollen painful ankle with a concentration of swelling on the back of the ankle and heel. On examination you find she has 5- strength in dorsiflexion, eversion and inversion, and a 1 in plantar flexion. What statement is correct?",
    options: ["The patient appears to have sustained a L4-5 injury, and is likely to display what is called a 'drop foot'.", "The patient likely has a likely ankle sprain. The side whether talofibular ligaments or deltoid ligaments have not yet been determined by this examination.", "Patient seems to be suffering from a common runner's injury called 'plantar fasciitis'", "This patient would be expected to have a positive Thompson test, and may have a history of gout and seronegative arthropathies."],
    a: 3, why: "This is an Achilles tendon rupture — suspected from the isolated loss of plantar flexor strength (grade 1), the characteristic swelling at the back of the heel, and the history of forceful dorsiflexion. A positive Thompson test confirms it. There is also an association with chronic tendonitis seen in patients with gout and seronegative arthropathies, though that history is not required. “The patient likely has a likely ankle sprain. The si…” is possible with this mechanism, but the specific loss of plantar flexor tone, the location of swelling, and no pain over the medial or lateral ankle argue against a simple ankle sprain . “Patient seems to be suffering from a common runner's…” — plantar fasciitis was possibly present in a runner, but would not produce this swelling or loss of plantar flexor strength. See Achilles tendinopathy ." });

})();
