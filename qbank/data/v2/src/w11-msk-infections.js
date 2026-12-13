/* 11.1 MSK Infections · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w11-msk-infections";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q231, new-msk-Q232, new-msk-Q233, new-msk-Q234, new-msk-Q235, new-msk-Q236, new-msk-Q237, new-msk-Q257, new-msk-Q30
  Q2.sba({ id: "m11-msk-infections-01", lec: L, ref: "#cellulitis-vs-abscess", src: ["hippo-msk-Q61"],
    q: "Which of the following are not characteristics of cellulitis?",
    options: ["Infection on palmar surface of the hand", "Superficial skin infection", "Treatments generally require rest, elevation and antibiotics", "Margins are irregular"],
    a: 0, why: "Cellulitis is typically present on dorsal surface of the hand." });

  Q2.sba({ id: "m11-msk-infections-02", lec: L, ref: "#cellulitis-vs-abscess", src: ["hippo-msk-Q62"],
    q: "What is the best investigation method when you suspect osteomyelitis in a patient?",
    options: ["Bloodwork - Cr", "Bloodwork - WBC", "CT scan", "MRI"],
    a: 3, why: "When investigating Osteomyelitis, X-ray nor CT are sensitive enough. MRI is the most sensitive way - especially for vertebral OM. However, it’s important to not routinely repeat MRI. Otherwise, NM Tagged WBC scan is also a good way to investigate OM." });

  Q2.sba({ id: "m11-msk-infections-03", lec: L, ref: "#cellulitis-vs-abscess", src: ["module-msk-Q125"],
    q: "A 65 yo M with type 2 diabetes, hypertension and obesity, presents to the clinic with a hot, red swollen right knee. He has no documented fever, but is unable to weight bear. This morning he reported chills. What empiric parenteral antibiotic therapy would you choose for this patient?",
    options: ["Vancomycin", "Imipenem", "Levofloxacin", "Cefazolin", "Penicillin"],
    a: 3, why: "You're worried about a septic arthritis in this patient. Cefazolin provides appropriate coverage of the most likely infectious agents (S. aureus and streptococcus), and can be changed if needed once culture results are available." });

  Q2.sata({ id: "m11-msk-infections-04", lec: L, ref: "#cellulitis-vs-abscess", src: ["module-msk-Q126"],
    q: "A 45 yo M presents to hospital with new onset lumbar back pain. He reports the pain is 10/10. Yesterday morning he had fever and chills. He does not report any lower limb weakness, or bladder or bowel dysfunction. He has a history of opioid use, and reports injecting drugs.\nWhich three investigations are most useful now?",
    options: ["CBC", "CRP", "Blood cultures", "Urine tox screen", "CK", "Urine culture"],
    a: [0, 1, 2], why: "Nd “Blood cultures”. CBC, CRP and blood cultures will help to determine the presence of an infection and the causative agent, and CBC and CRP may need to be monitored over time to assess his progress with treatment. CK and urine culture will not be helpful in making the diagnosis of infection (particularly in the absence of any urinary symptoms). Urine tox screen may be needed for other reasons, but will not help elucidate the cause of his current symptoms." });

  Q2.sata({ id: "m11-msk-infections-05", lec: L, ref: "#cellulitis-vs-abscess", src: ["module-msk-Q127"],
    q: "Moishe is a 62 yo M with type 2 diabetes. His most recent A1C was 9.2%. He is prescribed Metformin 1 g PO BID, but often forgets to take it. He recently started a new job as a grocery store cashier, and now spends 8 hours per shift on his feet. He wears running shoes to work that he ties tightly so they don't rub his feet. He purchased some new foot orthotics as recommended by his podiatrist. Each night he inspects his feet. Which of the following are significant steps that Moishe has taken to prevent the development of diabetic foot ulcer? (choose all that apply)",
    options: ["Wearing foot orthotics", "Working at the grocery store", "Inspecting his feet daily", "Visiting a podiatrist", "Having a metformin prescription"],
    a: [0, 2, 3], why: "Nd “Visiting a podiatrist”. Visiting a professional who can care for the feet is very helpful in preventing diabetic foot ulcers. This ensures regular foot checks (in addition to those that Moishe is doing on his own) and quick response to any developing issues. Orthoses can help protect any vulnerable areas of the feet from breakdown. Just having a metformin prescription doesn't help overly - regular compliance with the recommended dose will!" });

  // note: LETTER REF; FLAG: showed severe back pain with a normal exam and gave no reason to look for infection, so the keyed blood cultures and MRI had no context. 01 - MSK Infections (Week 11) presents this case as vertebral osteomyelitis, which causes severe back pain and may be afebrile, then orders blood cultures and an MRI of the spine. The stem now names the suspected diagnosis; key unchanged. Reader report #468.
  Q2.sba({ id: "m11-msk-infections-06", lec: L, ref: "#cellulitis-vs-abscess", src: ["new-msk-Q31"],
    q: "OM Case #1: 55 yo M with 5 day history of severe 9/10 lower back pain. Afebrile, HR 92, BP 140/70. Physical exam: 5/5 Strength in lower limbs, N reflexes, N sensation; N Anal tone, No saddle anesthesia.\nHis physician suspects vertebral osteomyelitis, which can present without a fever. Which of the following are the most appropriate next steps? (the notes reveal \"Next Steps\" without posing a question; stem written for this bank)",
    options: ["Plain X-ray of the lumbar spine and reassurance", "CT of the lumbar spine and oral analgesia", "Nuclear medicine tagged white cell scan alone", "Blood cultures and an MRI of the spine"],
    a: 3, why: "The notes: \"Next Steps: Blood Cultures, MRI Spine\" (and a word on spinal biopsy). His MRI showed bone marrow edema and enhancement in L3 and L4 with irregular endplates, spondylodiscitis and osteomyelitis, raising paravertebral and epidural abscess; treatment is 6 weeks of antibiotics, IV vancomycin and ceftriaxone, with neurosurgery if there is neurologic compromise. X-ray and CT (“Plain X-ray of the lumbar spine and reassurance”, “CT of the lumbar spine and oral analgesia”: are \"not sensitive enough\"; MRI is the most sensitive and the one for vertebral osteomyelitis; a tagged white cell scan (“Nuclear medicine tagged white cell scan alone”: takes 2 days." });

  Q2.sba({ id: "m11-msk-infections-07", lec: L, ref: "#cellulitis-vs-abscess", src: ["new-msk-Q32"],
    q: "Diabetic Foot Ulcer: Case 1. A patient with diabetes has the plantar forefoot ulcer shown.\nWhich of the following will matter most in healing this ulcer? (stem written for this bank; the deck shows the ulcer on slide 91 and reveals its assessment without posing a question)",
    options: ["Offloading the pressure and debriding it", "A superficial swab to choose an antibiotic", "A long course of oral antibiotics alone", "A repeat MRI every two weeks to monitor"],
    a: 0, why: "The lecture assesses this ulcer by chronicity, offloading and debridement, and its treatment section asks about vascular supply (revascularization?), chronicity (debridement?), and patient engagement and offloading: \"ANTIBIOTICS ALONE WILL NOT SAVE YOU\" (“A long course of oral antibiotics alone”: . Just because there is a wound does not mean it is infected, and if you swab any wound you WILL find bacteria (“A superficial swab to choose an antibiotic”: . MRI stays abnormal despite resolution, and imaging is not routinely repeated in a patient who is improving (“A repeat MRI every two weeks to monitor”: ." });

  // note: LETTER REF; FLAG: The lecture does not state Case 2's systemic findings; the case is shown as a photograph only and the next section is headed "Severe Infections". The stem says "the features of a severe infection" to carry that heading.
  Q2.sba({ id: "m11-msk-infections-08", lec: L, ref: "#cellulitis-vs-abscess", src: ["new-msk-Q33"],
    q: "Diabetic Foot Infection: Case 2. A patient with diabetes has the foot shown: a large necrotic wound over the dorsum of the foot with surrounding erythema, and the features of a severe infection.\nWhich of the following is the most appropriate initial management? (stem written for this bank; the deck reveals its management plan on slide 93 without posing a question)",
    options: ["Superficial swab, then oral cephalexin and review in one week", "Oral amoxicillin-clavulanate alone, with no surgical review", "Exclude necrotizing fasciitis; IV piperacillin-tazobactam", "Wait for an MRI before starting any antibiotic or consulting"],
    a: 2, why: "The lecture, severe infections: exclude necrotizing fasciitis, blood cultures, swab only if a good (deeper) specimen can be obtained, consider calling orthopedics (or vascular), and start piperacillin-tazobactam (± vancomycin if MRSA history or risks). Oral cefazolin-class drugs (“Superficial swab, then oral cephalexin and review in…”: are for mild, monomicrobial infection, and a superficial swab always grows bacteria. Amoxicillin-clavulanate (“Oral amoxicillin-clavulanate alone, with no surgical…”: covers a chronic polymicrobial ulcer but not a severe infection, and antibiotics alone will not save you. Imaging starts with an X-ray, and a severe infection is not left untreated for it (“Wait for an MRI before starting any antibiotic or co…”: ." });

  // flag: Built from the Schulich Reviews high-yield slide on diabetic foot infection antibiotics; checked against the upper-year note 01 - MSK Infections.
  Q2.sba({ id: "m11-msk-infections-09", lec: L, ref: "#cellulitis-vs-abscess", src: ["reviews-msk-Q30"],
    q: "A 68-year-old man with diabetes has had a foot ulcer for several months. It is now infected, with erythema and purulence but no systemic features. Because the ulcer is chronic, the infection is likely polymicrobial. Which antibiotic is most appropriate?",
    options: ["Cefazolin", "Doxycycline", "Piperacillin-tazobactam", "No antibiotic, wound swab only", "Amoxicillin-clavulanate"],
    a: 4, why: "A wound alone does not mean infection. Mild, monomicrobial infections (S. aureus, S. pyogenes) can be treated with cefazolin; chronic ulcers are more likely polymicrobial (including gram-negatives) and need amoxicillin-clavulanate. Pip-tazo is for Pseudomonas. Start imaging with x-ray, then MRI for osteomyelitis; debridement is often needed." });

  // flag: Built from the Schulich Reviews high-yield slide on septic arthritis treatment; checked against the upper-year note 01 - MSK Infections.
  Q2.sba({ id: "m11-msk-infections-10", lec: L, ref: "#cellulitis-vs-abscess", src: ["reviews-msk-Q32"],
    q: "A 70-year-old man has a hot, red, swollen knee and a fever. Aspiration shows cloudy fluid with gram-positive cocci in clusters. He has no MRSA risk factors. Along with blood cultures, what is the most appropriate management?",
    options: ["Oral cephalexin and repeat aspiration in a week", "IV cefazolin plus irrigation and debridement", "Intra-articular corticosteroid injection", "Oral colchicine and indomethacin", "IV antibiotics alone without joint drainage"],
    a: 1, why: "Septic arthritis is an emergency: aspirate for the 3 Cs (cell count, culture/gram stain, crystals) and call ortho. Usual source is hematogenous seeding with S. aureus or streptococci. Treat with cefazolin (Ancef) 2 g IV q8h plus irrigation and debridement; vancomycin + ceftriaxone if MRSA risk." });

  // flag: Built from the Schulich Reviews high-yield slide on viral polyarthritis; checked against the upper-year note 01 - MSK Infections.
  Q2.sba({ id: "m11-msk-infections-11", lec: L, ref: "#cellulitis-vs-abscess", src: ["reviews-msk-Q36"],
    q: "A 34-year-old daycare worker develops symmetric pain and swelling of the small joints of both hands a week after a febrile illness. Her CBC shows a new anemia. Which infection is most likely?",
    options: ["Parvovirus B19", "Neisseria gonorrhoeae", "Borrelia burgdorferi", "Mycobacterium tuberculosis", "Staphylococcus aureus"],
    a: 0, why: "Viral arthritis tends to be polyarticular, while bacterial arthritis is usually monoarticular. For an infectious polyarthritis think of endocarditis and viruses: parvovirus B19 (associated with anemia), hepatitis B/C and HIV. Gonococcal, Lyme and TB arthritis classically cause a large-joint monoarthritis." });

})();
