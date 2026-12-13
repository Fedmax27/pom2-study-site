/* 11.8 Connective Tissue Disorders · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w11-ctd";
  // SKIPPED (pairing/unkeyed/free): hippo-msk-Q53, new-msk-Q239, new-msk-Q240, new-msk-Q241, new-msk-Q300, new-msk-Q302, new-msk-Q303, new-msk-Q312
  // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank. Reader report #224 asked for this.
  Q2.sba({ id: "m11-ctd-01", lec: L, ref: "#ctds", src: ["module-msk-Q154"],
    q: "A patient has severe dry eyes X 3 years including a recent corneal ulcer, repeated cavities from a dry mouth and also has swollen wrists and MCPs over the last year. What is the most likely diagnosis?",
    options: ["Rheumatoid arthritis", "Sjögren's syndrome", "Systemic lupus erythematosus", "Systemic sclerosis", "Sarcoidosis"],
    a: 1, why: "Sjögren's syndrome. Severe dry eyes (keratoconjunctivitis sicca, here bad enough to ulcerate the cornea) and a dry mouth (xerostomia, causing repeated dental caries) are the sicca features of Sjögren's, an autoimmune attack on the lacrimal and salivary glands. An inflammatory polyarthritis of the wrists and MCPs is a common extraglandular feature. Rheumatoid arthritis explains the joints but not severe sicca, although Sjögren's can be secondary to RA, SLE or systemic sclerosis." });

  // note: LETTER REF
  Q2.sba({ id: "m11-ctd-02", lec: L, ref: "#ctds", src: ["new-msk-Q45"],
    q: "22 year old college student. New onset of: red rash on the cheeks (malar rash); maculopapular rash in the sun; fatigue; hands turning white in the cold (Raynaud's); weight loss; hair loss; stiff hands in the morning and swelling of knuckles. Her cousin has Juvenile Idiopathic Arthritis (JIA).\nWhat is the most likely diagnosis in this patient and why?",
    options: ["Sjögren's syndrome", "Dermatomyositis", "Systemic lupus erythematosus", "Systemic sclerosis (scleroderma)"],
    a: 2, why: "The case answers \"Systemic Lupus Erythematosus (SLE)\", and the lecture gives the why: a malar rash, a rash in the sun (photosensitivity), stiff swollen hands in the morning (possible inflammatory arthritis), hair loss (alopecia) and Raynaud's, with fatigue and weight loss. Alopecia and Raynaud's are common in SLE but are not classification criteria. Sjögren's syndrome (“Sjögren's syndrome”: is dry eyes and mouth; dermatomyositis (“Dermatomyositis”: is proximal weakness with a high CK, and its photosensitive rash is a V-neck or shawl rash with Gottron's papules over the knuckles, not a malar rash that spares the nasolabial folds; systemic sclerosis (“Systemic sclerosis (scleroderma)”: is tight skin, dysphagia and fingertip ulcers." });

  // note: LETTER REF
  Q2.sba({ id: "m11-ctd-03", lec: L, ref: "#ctds", src: ["new-msk-Q46"],
    q: "The 22 year old college student with a malar rash, rash in the sun, Raynaud's, hair loss and stiff swollen knuckles. Her results: WBC 2.8 (normal 4-10) · Hgb 111 (normal 120-130) · Plt 43 (normal 150-350) · Creatinine 80 (normal 80-100) · Urine negative for protein and blood · Pregnancy test negative · ANA + 1/320 speckled · ENA: + for anti Smith (Sm) · Anti-DNA negative · C3 low, C4 low\nDoes she have SLE? (the first line of the case is a recap written for this bank; the results and the question are copied from the lecture)",
    options: ["Yes: she meets at least 5 criteria", "No: her anti-DNA antibody is negative", "No: her kidneys are not involved", "Not until a kidney biopsy is done"],
    a: 0, why: "The lecture: \"Yes This patient has SLE.\" It counts: positive ANA; low white cells and platelets; positive anti-Smith and low complement (C3 and C4); malar rash; photosensitivity; possible inflammatory arthritis, \"at least 5 criteria\" where 4 of 11 are needed. A negative anti-DNA (“No: her anti-DNA antibody is negative”: does not exclude SLE: anti-Smith satisfies the same immunologic criterion. Kidney involvement (“No: her kidneys are not involved”: is one criterion among eleven, not a requirement, and nothing here calls for a biopsy (“Not until a kidney biopsy is done”: ." });

  // note: LETTER REF; FLAG: The lecture writes "frequents sores"; copied as written.
  Q2.sba({ id: "m11-ctd-04", lec: L, ref: "#ctds", src: ["new-msk-Q47"],
    q: "Woman with rash in the sun, frequents sores in her mouth and nose, +ANA, +anti-DNA, blood and protein in urine?\nWhat is the likely diagnosis?",
    options: ["Systemic sclerosis", "Sjögren's syndrome", "Dermatomyositis", "SLE"],
    a: 3, why: "The lecture's answer: \"SLE\". A photosensitive rash, oral and nasal ulcers, a positive ANA with anti-DNA, and glomerulonephritis (blood and protein in the urine) are five of the eleven SLE criteria. Systemic sclerosis (“Systemic sclerosis”: would bring tight skin and dysphagia, Sjögren's (“Sjögren's syndrome”: dry eyes and mouth with anti-Ro and anti-La, and dermatomyositis (“Dermatomyositis”: proximal weakness with a high CK." });

  // note: LETTER REF
  Q2.sba({ id: "m11-ctd-05", lec: L, ref: "#ctds", src: ["new-msk-Q48"],
    q: "Woman with dry eyes and mouth severe enough to need to see her dentist regularly due to new repeated cavities, recurrent swelling of parotid glands, +ANA, +Ro, +La, recurrent leukocytoclastic vasculitis on shins\nWhat is the likely diagnosis?",
    options: ["SLE", "Sjögren's syndrome", "Systemic sclerosis", "Dermatomyositis"],
    a: 1, why: "The notes: \"Sjogren's syndrome\". Dry eyes and mouth (the sicca complex) with dental caries and parotid swelling, anti-Ro and anti-La, and leukocytoclastic vasculitis (purpura on the lower legs) are the Sjögren's picture in the notes. SLE (“SLE”: can carry anti-Ro but is not defined by sicca symptoms; systemic sclerosis (“Systemic sclerosis”: is tight skin and Raynaud's; dermatomyositis (“Dermatomyositis”: is proximal weakness with a rash." });

  // note: LETTER REF
  Q2.sba({ id: "m11-ctd-06", lec: L, ref: "#ctds", src: ["new-msk-Q49"],
    q: "Woman with severe retrosternal dysphagia, tight skin on hands, arms and face, crackles on auscultation of lung bases, +ANA nucleolar pattern, +Scl70 (topoisomerase 1)\nWhat is the likely diagnosis?",
    options: ["Systemic sclerosis", "Dermatomyositis", "Sjögren's syndrome", "SLE"],
    a: 0, why: "The case answers: \"Systemic sclerosis\". Tight skin reaching the arms is diffuse cutaneous disease, and its antibodies are an ANA with a nucleolar pattern and anti-Scl-70, which \"correlates with pulmonary fibrosis\", the crackles at the lung bases (interstitial lung disease, \"mostly at bases of lungs\"). Dysphagia is common in scleroderma. Dermatomyositis (“Dermatomyositis”: can cause swallowing trouble and lung disease, but through proximal weakness with anti-Jo-1, not tight skin; Sjögren's (“Sjögren's syndrome”: and SLE (“SLE”: do not tighten the skin." });

  // note: LETTER REF
  Q2.sba({ id: "m11-ctd-07", lec: L, ref: "#ctds", src: ["new-msk-Q50"],
    q: "Woman or man with proximal muscle weakness, problems getting out of bed (due to core strength weakness), new Raynaud's, rash over knuckles, elevated CK\nWhat is the likely diagnosis?",
    options: ["Polymyositis", "SLE", "Dermatomyositis", "Systemic sclerosis"],
    a: 2, why: "The lecture: \"DERMATOMYOSITIS\". Proximal weakness with an elevated CK is inflammatory myositis, and the rash over the knuckles (Gottron's papules or sign) makes it dermatomyositis. Polymyositis (“Polymyositis”: has the same weakness and CK but \"no rash or photosensitivity\". The SLE photosensitive rash (“SLE”: is not a knuckle rash, and systemic sclerosis (“Systemic sclerosis”: brings Raynaud's but not a myopathy with a rash." });

  // flag: Built from the Schulich Reviews high-yield slide on Sjögren syndrome serology; checked against the upper-year note 06 - Connective Tissue Disorders.
  Q2.sba({ id: "m11-ctd-08", lec: L, ref: "#ctds", src: ["reviews-msk-Q40"],
    q: "A 48-year-old woman has dry eyes, a dry mouth with dental caries, and bilateral parotid swelling. Which antibody pair is most characteristic of her likely diagnosis?",
    options: ["Anti-centromere and anti-Scl-70", "Anti-dsDNA and anti-Smith", "Anti-CCP and HLA-B27", "Anti-Mi-2 and anti-Jo-1", "Anti-Ro and anti-La"],
    a: 4, why: "Sjögren syndrome: sicca (dry eyes and mouth), salivary gland involvement, Raynaud's, arthritis. Most patients are ANA and RF positive, and anti-Ro and anti-La are characteristic. Treatment includes artificial tears and saliva." });

  // flag: Built from the Schulich Reviews high-yield slide on limited systemic sclerosis; checked against the upper-year note 06 - Connective Tissue Disorders.
  Q2.sba({ id: "m11-ctd-09", lec: L, ref: "#ctds", src: ["reviews-msk-Q41"],
    q: "A 55-year-old woman has Raynaud's phenomenon, tight skin of the fingers, telangiectasias, calcium deposits in the fingertips and heartburn from esophageal dysmotility. Which antibody is most associated with this presentation?",
    options: ["Anti-centromere", "Anti-topoisomerase I (Scl-70)", "Anti-dsDNA", "Anti-Ro", "Anti-CCP"],
    a: 0, why: "This is CREST (calcinosis, Raynaud's, esophageal dysmotility, sclerodactyly, telangiectasia), the limited form of systemic sclerosis, associated with anti-centromere antibodies. Almost all SSc is ANA positive; anti-Scl-70 goes with diffuse disease and pulmonary fibrosis." });

  // flag: Built from the Schulich Reviews high-yield slide on dermatomyositis; checked against the upper-year note 06 - Connective Tissue Disorders.
  Q2.sba({ id: "m11-ctd-10", lec: L, ref: "#ctds", src: ["reviews-msk-Q42"],
    q: "A 62-year-old woman has 2 months of difficulty climbing stairs and lifting her arms. She has a violaceous rash on her upper eyelids and red papules over her knuckles. CK is markedly raised. Which association must be investigated?",
    options: ["Inflammatory bowel disease", "Underlying malignancy", "Recent chlamydial infection", "Hyperuricemia", "HLA-B27 carriage"],
    a: 1, why: "Inflammatory myositis causes proximal (shoulder and hip) weakness with raised CK. Dermatomyositis adds the heliotrope rash, Gottron papules and dilated nailfold capillaries, and in older adults it is associated with cancer, so screen for malignancy. Polymyositis has no rash or photosensitivity." });

})();
