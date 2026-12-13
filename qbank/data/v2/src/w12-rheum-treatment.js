/* 12.1 Rheumatology Treatment · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-rheum-treatment";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q246, new-msk-Q297, new-msk-Q298, new-msk-Q311, new-msk-Q313, new-msk-Q314, new-msk-Q317, new-msk-Q318, new-msk-Q319, new-msk-Q320
  Q2.sba({ id: "m12-rheum-treatment-01", lec: L, ref: "#steroid-role", src: ["hippo-msk-Q58"],
    q: "Over the phone, your friend Marnie tells you that she is sad because her manicurist made mean comments about her nails. Some insults include: “Your nails have pits and ridges, yellow dots and dark streaks, and are basically lifting right off. Your fingers also look like sausages.” Your friend is also stressed because she thinks she has relentless dandruff, pinkeye, and arthritis in her knees. You suspect your friend actually has a type of spondyloarthritis.\nBeside giving emotional support, you want to help Marnie in some way. You recommend all of the following csDMARDs (conventional synthetic disease-modifying antirheumatic drugs) but tell her to avoid which one?",
    options: ["Methotrexate", "Sulfasalazine", "Hydroxychloroquine", "Leflunomide"],
    a: 2, why: "Hydroxychloroquine is often avoided due to case reports of severe psoriasis flares." });

  // note: LETTER REF
  Q2.sba({ id: "m12-rheum-treatment-02", lec: L, ref: "#steroid-role", src: ["hippo-msk-Q60"],
    q: "Which of the following cases likely has polymyalgia rheumatica?",
    options: ["A 64 y.o patient who has a history of giant cell arteritis presents with new weight loss and also pain in shoulder and hip.", "A 43 y.o male presenting with pain and stiffness in the shoulder and hip girdles with profound morning stiffness and fatigue.", "A 56 y.o febrile female presenting with pain in just her left shoulder, which is also warm and swollen.", "A 73 y.o patient with long-standing pain in hip (which is not stiff), worse with activity. Her shoulder muscles has weakness but no pain. They sadly have not responded to prednisone that you previously prescribed."],
    a: 0, why: "Giant cell arteritis often occurs with polymyalgia rheumatica. “A 43 y.o male presenting with pain and stiffness in…” is not correct because polymyalgia rheumatica only affects people older than 50. “A 56 y.o febrile female presenting with pain in just…” is likely septic arthritis (bacterial monoarthritis). “A 73 y.o patient with long-standing pain in hip (whi…” is likely hip osteoarthritis and shoulder myositis. Polymyalgia rheumatica won’t have muscle weakness and should respond dramatically to prednisone." });

  Q2.sba({ id: "m12-rheum-treatment-03", lec: L, ref: "#steroid-role", src: ["hippo-msk-Q63"],
    q: "Your 45 year old male patient comes in for regular blood work. Results show that he has elevated uric acid. What are your next steps? Choose the best answer.",
    options: ["Start allopurinol", "Advise him to start eating more seafood", "Reassurance", "Aspirate his knee joint"],
    a: 2, why: "Hyperuricemia does not necessarily mean gout. In this case, this patient does not have any symptoms of gout (i.e., swollen joint, red, painful). Therefore, doing further investigations and/or treatment is unnecessary. Furthermore, if you patient has gout, you should advise them to decrease the amount of seafood in their diet; and we typically do not prescribe allopurinol right away (unless it is debilitating to their life), and especially not during the gout attack. Lastly, gout is more commonly found on 1st MTP joint (big toe), not on the knee (CPPD more commonly found in knee)." });

  Q2.sata({ id: "m12-rheum-treatment-04", lec: L, ref: "#steroid-role", src: ["hippo-msk-Q64"],
    q: "Which of the following - if found in your patient highly suspicious of pseudogout - does not necessarily support the diagnosis of CPPD? (Choose multiple answers)",
    options: ["Chondrocalcinosis (deposition of calcium pyrophosphate) on imaging", "Osteoarthritis", "High uric acid level", "Dehydration", "Attack lasting 7-10 days"],
    a: [2, 4], why: "These are characteristics that support Gout. Pseudogout typically lasts for a few days~ few weeks (takes longer to reach a peak compared to gout)." });

  Q2.sba({ id: "m12-rheum-treatment-05", lec: L, ref: "#steroid-role", src: ["hippo-msk-Q66"],
    q: "True or False: X-ray is the best way to diagnose chronic osteoarthritis",
    options: ["True", "False"],
    a: 1, why: "False - osteoarthritis is a clinical diagnosis (symptoms such as joint pain, stiffness, chronic >6weeks, and worse with activity; without other causes of arthritis). X-ray is used for staging OA." });

  Q2.sba({ id: "m12-rheum-treatment-06", lec: L, ref: "#steroid-role", src: ["hippo-neuro-Q1"],
    q: "Which of the following statements regarding steroid use for rheumatologic disease is FALSE?",
    options: ["Intramuscular injections work better for patients who are non-compliant with oral steroids", "Acute gout flare is an indication for high dose steroids", "Side effects from chronic steroid use include weight gain, osteoporosis, and GI upset", "Polymyalgia rheumatica is an indication for medium dose steroids", "Recurrent UTIs are a contraindication for steroids"],
    a: 1, why: "An acute gout flare is an indication for medium dose steroids (25-30 mg daily x 3 weeks → taper by 5 mg every 3 days). High dose steroid indications include ANCA-associated vasculitis, lupus nephritis, inflammatory myositis, and giant cell arteritis." });

  Q2.sba({ id: "m12-rheum-treatment-07", lec: L, ref: "#steroid-role", src: ["hippo-neuro-Q2"],
    q: "Which of the following statements regarding intra-articular injections is FALSE?",
    options: ["A red, hot, swollen joint should never receive an intra-articular steroid injection", "Uncommon complications of intra-articular injections include tendon ruptures, post-injection flares, and infection", "A diagnostic arthrocentesis should be sent for culture (+ Gram stain), cell count, and crystals", "Hyaluronic acid injection can help relieve joint pain and is a form of therapeutic arthrocentesis", "A joint aspirate containing a high number of neutrophils indicates a septic joint"],
    a: 0, why: "A red, hot, swollen joint could benefit from an intra-articular steroid injection if the patient is experiencing an acute gout flare or pseudogout, etc. Not every red, hot, swollen joint is a septic joint, but this should be ruled out by performing a diagnostic arthrocentesis." });

  Q2.sba({ id: "m12-rheum-treatment-08", lec: L, ref: "#steroid-role", src: ["hippo-neuro-Q3"],
    q: "Which of the following statements regarding medications for rheumatological conditions is FALSE?",
    options: ["Pregnancy is a contraindication for NSAID use", "Opioids are uncommonly used in rheumatological disease", "A patient with chronic kidney disease would be better off on a COXIB over an NSAID for their osteoarthritis", "Acetaminophen is an anti-inflammatory that can be used safely up to 3g/day in divided doses in a healthy person", "NSAIDs are indicated in rheumatoid arthritis but do not delay radiographic changes to bones and joints"],
    a: 3, why: "Acetaminophen is not an anti-inflammatory medication. It is an analgesic. It can be used safely up to 3g/day in divided doses in a healthy person but should be reduced in liver disease." });

  Q2.sba({ id: "m12-rheum-treatment-09", lec: L, ref: "#steroid-role", src: ["hippo-neuro-Q4"],
    q: "Which of the following statements regarding DMARD and biologic use for rheumatologic conditions is FALSE?",
    options: ["Biologics are very expensive treatment but have the potential to drive some rheumatologic conditions into remission", "Methotrexate requires baseline and monthly bloodwork to monitor for adverse effects like hepatotoxicity", "Hydroxychloroquine requires annual eye exams due to the risk of retinal toxicity", "Biologics act by targeting TNF and other inflammatory molecules", "DMARDs are 3rd line medications, after treatment failure with steroids and NSAIDs"],
    a: 4, why: "DMARDs are best used as early and aggressively as possible to prevent early joint damage. Most also take many weeks for their onset of action, so they ideally should be initiated within the first 3 months of symptom onset." });

  // flag: Option D showed the raw text "&darr;" because its arrow was escaped twice; it now shows the down arrow, so D reads decreased risk of infection. 02 - Rheumatology Treatments (Week 12) lists infection among the side effects of chronic prednisone, so a decreased risk is the one non-side effect and the key D stands. The stem's misspelling of hydroxychloroquine is also corrected. Reader report #297.
  Q2.sba({ id: "m12-rheum-treatment-10", lec: L, ref: "#steroid-role", src: ["module-msk-Q172"],
    q: "A 32 year-old woman presents with alopecia, malar rash, oral ulceration, pleurisy, and swollen MCP and PIP joints. Blood work comes back positive for ANA 1:640 with a speckled pattern, positive double-stranded DNA, and low complement. A diagnosis of systemic lupus erythematosus is made and you have decided to start prednisone and hydroxychloroquine. You discuss potential benefits and adverse effects of the medication. Which of the following are not side effects of prednisone?",
    options: ["Weight gain", "GI upset (gastritis)", "Mood and behaviour changes (psychosis)", "↓ risk of infection", "Acne", "Osteoporosis", "Avascular necrosis (bone death)", "Hypertension", "Hyperglycemia", "Cataracts + glaucoma", "Delayed wound healing", "All of the above are side effects of prednisone"],
    a: 3, why: "Prednisone increases the risk of infection. All of the other answers are potential complications of prednisone. Prednisone is a good treatment option to treat acute inflammation, but is not good long-term due to potential complications." });

  Q2.sba({ id: "m12-rheum-treatment-11", lec: L, ref: "#steroid-role", src: ["module-msk-Q173"],
    q: "A 75 year-old gentleman presents with a 2-day history of a red, swollen, exquisitely tender 1st MTP joint. He has a medical history consisting of end-stage renal disease, congestive heart failure requiring diuretic use, and poorly controlled diabetes. He drinks approximately 20 beers per week. Blood work shows elevated inflammatory markers and a normal urate. Synovial fluid aspiration of the MTP joint shows intracellular monosodium urate crystals, a cell count of 17.1 x 109, and negative culture and Gram stain. Which of following is the best treatment option of acute gout in this patient?",
    options: ["Oral prednisone 30 mg daily x 3 days, followed by taper", "Intra-articular prednisone", "Indomethacin (NSAID) 50 mg three times daily", "Advil 800 mg three times daily"],
    a: 1, why: "Given this patient’s comorbidities, the best treatment option for acute gout affecting one joint would be intra-articular steroids. Intra-articular steroids have minimal systemic absorption. Prednisone is relatively contraindicated due to his heart failure and diabetes, both of which can worsen with prednisone. NSAIDs should be avoided in patients with end-stage renal disease." });

  Q2.sba({ id: "m12-rheum-treatment-12", lec: L, ref: "#steroid-role", src: ["module-msk-Q174"],
    q: "A clinical clerk is rotating through an elective block in rheumatology and asked to obtain informed consent for joint aspiration for a 55 year-old gentleman presenting with acute monoarthritis of the right knee. After discussing potential benefits, the student then discusses potential complications of the procedure. Which of the following are not complications of arthrocentesis (joint aspiration)?",
    options: ["Joint infection (septic joint)", "Bleeding", "Tendon rupture", "Post injection flare", "All of the above are complications of joint aspiration"],
    a: 3, why: "Post injection flare and minimal systemic absorption of prednisone that can worsen hyperglycemia are complications of steroid injection, not joint aspiration - which does not involve injection of cortisone. Infection, bleeding, and tendon rupture are potential complications of inserting the needle, but are rare in clinical practice." });

  Q2.sba({ id: "m12-rheum-treatment-13", lec: L, ref: "#steroid-role", src: ["module-msk-Q176"],
    q: "A 65 year-old woman with a history of gastritis presents to clinic for suggestions regarding pain control for her hand osteoarthritis. She has previously tried occupational therapy, topical NSAIDs, acetaminophen, and glucosamine chondroitin with limited improvement of her symptoms. She wonders about trying an anti-inflammatory but is concerned about potential worsening of her gastritis. Which of the following NSAIDs has the least risk of GI toxicity?",
    options: ["Meloxicam", "Celecoxib", "Naproxen", "Ibuprofen", "Indomethacin"],
    a: 1, why: "Due to its selective inhibition of COX-2, celecoxib is associated with less GI toxicity than non-selective NSAIDs (i.e., all other available NSAIDs). Celecoxib can still result in gastritis and peptic ulcer disease and should be used with caution in this patient, possibly with a proton pump inhibitor." });

  Q2.sba({ id: "m12-rheum-treatment-14", lec: L, ref: "#steroid-role", src: ["module-msk-Q177"],
    q: "A 45 year-old woman with systemic lupus erythematosus has recently been referred to your rheumatology clinic. She has been taking hydroxychloroquine 400 mg PO daily for twenty years since she was initially diagnosed with lupus. Her disease is currently under control. She has not had any recent eye exam. What is the retinal finding of hydroxychloroquine that you would be concerned about?",
    options: ["Retinal detachment", "Cotton wool spots", "Papilledema", "Bull’s eye maculopathy", "Flame-shaped hemorrhages"],
    a: 3, why: "Bull’s eye maculopathy is a toxic retinopathy caused by hydroxychloroquine. It is important to tell patients about the potential complication when starting this medication and ensure they are getting annual eye exams to monitor for this complication." });

  Q2.sba({ id: "m12-rheum-treatment-15", lec: L, ref: "#steroid-role", src: ["module-msk-Q178"],
    q: "A 45 year-old gentleman with psoriatic arthritis on sulfasalazine presents to your clinic after developing a new skin rash. He reports a itchy, red rash on his arms and torso that started 2 weeks ago. He has had some relief of the pruritis with anti-histamines. He continues to have a raised, erythematous, urticarial rash on exam. He asks if it is caused by his sulfasalazine. Which of the following are not potential side effects of sulfasalazine?",
    options: ["Headaches", "Hepatotoxicity", "Reversible oligospermia", "Increased infections", "Skin rash", "Acute pneumonitis"],
    a: 5, why: "Acute pneumonitis (shortness of breath, cough, fever) is not associated with sulfasalazine, but rather methotrexate and less commonly leflunomide. This patient has a pruritic, erythematous rash with an urticarial appearance that is consistent with a drug rash. Both sulfasalazine and hydroxychloroquine can cause drug rashes. This patient should avoid sulfa drugs in the future." });

  Q2.sba({ id: "m12-rheum-treatment-16", lec: L, ref: "#steroid-role", src: ["module-msk-Q179"],
    q: "A 45 year-old gentleman with psoriatic arthritis is about to start a TNF inhibitor for his skin and joint disease. Which of the following is not a contraindication to starting a TNF inhibitor.",
    options: ["Recurrent infections", "Active malignancy", "Coronary artery disease", "Multiple sclerosis", "Congestive heart failure (Class III/IV)"],
    a: 2, why: "So long as patients do not have advance congestive heart failure, coronary artery disease is not a contraindication to starting biologic therapy with a TNF inhibitor. The rest of the conditions listed are relative or absolute contraindications to starting TNF inhibitors." });

  Q2.sba({ id: "m12-rheum-treatment-17", lec: L, ref: "#steroid-role", src: ["module-msk-Q180"],
    q: "A 24 year-old woman with rheumatoid arthritis is being worked up for biologic therapy after failing sulfasalazine and hydroxychloroquine. She wants to avoid using methotrexate and leflunomide because she wants to conceive in the near future. She has a family history of multiple sclerosis. Which class of biologic therapy should she avoid?",
    options: ["IL-6 inhibitors", "TNF inhibitors", "IL-1 inhibitors", "IL-17 inhibitors", "IL-12/23 inhibitors"],
    a: 1, why: "Due to potential for demyelinating disease, TNF inhibitors are avoided in patients with a personal or family history of multiple sclerosis. The other classes of biologics do not cause this. There is limited data available for some of the newer biologic medications and pregnancy, so the patient should be made aware about this before trying to conceive." });

  // note: LETTER REF; FLAG: One part of the notes says 15-20 mg daily x 4 weeks then taper quickly to 10 mg; the polymyalgia rheumatica section says x 2 weeks then a rapid taper to 10 mg "weekly" over a couple of weeks. Both continue with 1 mg every 4 weeks. The options avoid the duration.
  Q2.sba({ id: "m12-rheum-treatment-18", lec: L, ref: "#steroid-role", src: ["new-msk-Q54"],
    q: "How would you treat this? 65 year-old woman with acute-onset pain in pelvic and shoulder girdles bilaterally. ESR 50 mm/hr",
    options: ["Prednisone ~1 mg/kg daily, then a slow taper", "Prednisone 15-20 mg daily, then a slow taper", "IV methylprednisolone 1 g daily x 3 days", "Prednisone 25 mg daily x 3 days, then taper"],
    a: 1, why: "The notes on polymyalgia rheumatica: it \"typically does not require high-dose prednisone\"; the standard dose is 15-20 mg daily, then a rapid taper to 10 mg, then a slow taper by 1 mg every 4 weeks until off. It is self-limited (6 months to 2 years). “Prednisone ~1 mg/kg daily, then a slow taper” (high dose) is needed only if giant cell arteritis is also present (~15%), to decrease the risk of blindness. “IV methylprednisolone 1 g daily x 3 days” (pulse steroids) is for an emergency such as giant cell arteritis with vision involvement. “Prednisone 25 mg daily x 3 days, then taper” is the short acute gout course." });

  // flag: Built from the Schulich Reviews high-yield slide on synovial fluid cell count; checked against the upper-year note 02 - Rheumatology Treatments.
  Q2.sba({ id: "m12-rheum-treatment-19", lec: L, ref: "#steroid-role", src: ["reviews-msk-Q35"],
    q: "A knee aspirate from a febrile patient is cloudy, with a white cell count of 80,000 cells/mm³. What does this count most strongly suggest?",
    options: ["Osteoarthritis", "Non-septic inflammatory arthritis", "Normal synovial fluid", "Traumatic hemarthrosis", "Septic arthritis"],
    a: 4, why: "Synovial white cell count: <2,000 non-inflammatory (e.g., OA); ≥2,000 inflammatory; ≥50,000 suggests septic arthritis. Always send culture/gram stain and crystals as well." });

  Q2.sba({ id: "m12-rheum-treatment-20", lec: L, ref: "#steroid-role", src: ["workbook-msk-Q57"],
    q: "You have a patient coming to you for corticosteroid and anesthetic injection for subacromial bursitis. The patient asks what the risks are for having the injection. What are the risks?",
    options: ["Infection", "Bleeding and/or bruising", "Failure to relieve pain or confirm diagnosis", "Making the pain worse", "Adverse drug reactions", "Vasovagal reactions", "All of the above"],
    a: 6, why: "All of the above. All of these are possible. The consent principle: communicate risks that are frequent as well as those that are very serious — include everything any reasonable person would want to know. See bursitis and corticosteroids ." });

  Q2.sba({ id: "m12-rheum-treatment-21", lec: L, ref: "#steroid-role", src: ["workbook-msk-Q58"],
    q: "You have a patient coming to you for corticosteroid and anesthetic injection for trochanteric bursitis. You have previously explained the risk associated with receiving the injection. You are now assessing if there are any contraindications to administering this treatment to the patient. What from this list is a contraindication/relative contraindication to administering the injection?",
    options: ["Pregnancy", "History of coagulopathy", "Infection on the skin over the trochanter", "Inability to properly position the patient", "None of the above", "All of the above"],
    a: 5, why: "All of the above. In addition to those four, you must confirm that you have the patient's consent, the ability to manage an emergency situation, and adequate equipment, assistance and monitoring. See trochanteric bursitis ." });

})();
