/* 15.11 Hearing Loss · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w15-hearing-loss";
  Q2.sba({ id: "n15-hearing-loss-01", lec: L, ref: "#sound", src: ["hippo-neuro-Q106"],
    q: "A patient presents to your office with hearing loss that started 2 days ago. The patient also complains of fullness in their ears and feeling like the world around them is “spinning”. What is the most appropriate next step?",
    options: ["Order an MRI to rule out acoustic neuroma", "Refer the patient to ENT urgently", "Watchful waiting", "Both “Order an MRI to rule out acoustic neuroma” and “Refer the patient to ENT urgently”", "None of the above"],
    a: 3, why: "This is a case of sudden SNHL which is an otologic emergency requiring referral to ENT and an MRI to rule out acoustic neuroma" });

  // flag: The source gave the letter and no reasoning. This explanation is reasoned from 09 - Hearing Loss , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n15-hearing-loss-02", lec: L, ref: "#sound", src: ["hippo-neuro-Q107"],
    q: "Which of the following is associated with ototoxicity? Pick all that apply.",
    options: ["Cisplatin", "Loop Diuretics", "Aminoglycosides", "Both “Cisplatin” and “Aminoglycosides” only", "“Cisplatin”, “Loop Diuretics” and “Aminoglycosides”"],
    a: 4, why: "All of these agents are ototoxic From 09 - Hearing Loss. The lecture lists the drugs that damage cochlear hair cells or CN VIII: platinum chemotherapy (cisplatin, carboplatin), aminoglycosides, and loop diuretics (furosemide). Aspirin can cause a temporary, reversible ototoxicity. “Cisplatin”, “Loop Diuretics”, “Aminoglycosides” are all on that list individually, so the combined option that holds all three is right. both “Cisplatin” and “Aminoglycosides” only fails: it leaves out the loop diuretics. These drugs cause a sensorineural loss, so Weber lateralizes to the better ear." });

  Q2.sba({ id: "n15-hearing-loss-03", lec: L, ref: "#sound", src: ["hippo-neuro-Q98"],
    q: "Which of the following statement is TRUE for presbycusis?",
    options: ["It is the most common conductive hearing loss in elderly", "The loss is most common at higher frequency", "It’s reversible with early treatment", "Weber test will lateralize to the affected ear"],
    a: 1, why: "Presbycusis is a form of sensorineural hearing loss and typically affects both ears. It’s progressive and irreversible. Conductive hearing losses are typically lateralized to the affected ear." });

  Q2.sba({ id: "n15-hearing-loss-04", lec: L, ref: "#sound", src: ["hippo-neuro-Q99"],
    q: "A 39-year old male complains of hearing loss. He is a construction worker and is exposed to loud noises daily. You suspect that he may have noise-induced hearing loss. Which of the following findings is the most consistent with this diagnosis?",
    options: ["An air-bone gap on audiometric testing", "Bone conduction greater than air conduction bilaterally when performing a Rinne test", "A characteristic 4000 Hz notch on an audiogram", "Symptoms of vertigo and aural fullness"],
    a: 2, why: "Noise-induced hearing loss is sensineural and both air-bone gap on audiometry and bone > air on Rinne test suggest conductive hearing loss. Hearing loss plus vertigo symptoms would suggest Meniere’s Disease." });

  Q2.sba({ id: "n15-hearing-loss-05", lec: L, ref: "#sound", src: ["workbook-neuro-Q123"],
    q: "The ______ attaches to the malleus and is innervated by _____, and functions to dampen sound waves.",
    options: ["Stapedius, CN VII", "Stapedius, CN V3", "Tensor tympani, CN VII", "Tensor tympani, CN V3"],
    a: 3, why: "The two dampening muscles pair with the bone they attach to and the nerve that supplies them: Tensor tympani → malleus → CN V3 Stapedius → stapes → CN VII Both function to dampen sound waves — hence the hyperacusis in a CN VII lesion (Q30). The name gives the attachment away in each case." });

  // flag: The key reads: "124. Answer: A. Connects the middle ear to the nasopharynx b) Is more horizontal in infants and children than adults c) True, it is commonly infected in otitis media" .
  // Option A as printed says "inner ear", which the key's own correction ("middle ear") makes false. The key then explicitly marks C as "True". So C is the correct answer and the printed letter is a slip.
  Q2.sba({ id: "n15-hearing-loss-06", lec: L, ref: "#sound", src: ["workbook-neuro-Q124"],
    q: "Which of the following is correct regarding the auditory/Eustachian/Pharyngotympanic tube:",
    options: ["Connects the inner ear to the nasopharynx", "It is more horizontal in adults than in infants and children", "It is commonly infected in otitis media", "None of the above"],
    a: 2, why: "The workbook prints “Connects the inner ear to the nasopharynx”, but its own explanation shows the answer is “It is commonly infected in otitis media”. The three facts, correctly stated: The tube connects the middle ear to the nasopharynx — not the inner ear It is more horizontal in infants and children than in adults, which is why they get more ear infections It is commonly infected in otitis media ✓" });

  Q2.sba({ id: "n15-hearing-loss-07", lec: L, ref: "#sound", src: ["workbook-neuro-Q63"],
    q: "A 61-year-old woman arrives in your clinic complaining of hearing loss. Upon performing the Weber test you find that sound localizes to the right ear. You get a positive Rinne test (AC>BC) for both ears. What is the most likely cause of the patient's hearing loss?",
    options: ["Asymmetric sensorineural hearing loss primarily affecting the right ear", "Asymmetric sensorineural hearing loss primarily affecting the left ear", "Conductive hearing loss of the right ear", "Conductive hearing loss of the left ear", "The patient's hearing is normal"],
    a: 1, why: "Two tests, applied in sequence: Weber localizing to the right ear is ambiguous on its own — it means either conductive loss of the right ear or asymmetric sensorineural loss primarily affecting the left ear. A positive Rinne (AC > BC) is the normal result, which excludes conductive hearing loss — and it is positive bilaterally, so neither ear has a conductive problem. That leaves asymmetric sensorineural loss of the left ear." });

  Q2.sba({ id: "n15-hearing-loss-08", lec: L, ref: "#sound", src: ["workbook-neuro-Q66"],
    q: "What is the most common cause of bacterial otitis externa (swimmers' ear)?",
    options: ["Staph aureus", "E. coli", "Pseudomonas aeruginosa", "Streptococcus pneumonia", "Moraxella catarrhalis"],
    a: 2, why: "Pseudomonas aeruginosa is the most common organism causing swimmer's ear, followed by Staph aureus . See otitis externa ." });

  // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.sata({ id: "n15-hearing-loss-09", lec: L, ref: "#sound", src: ["workbook-neuro-Q67"],
    q: "Which are treatments for sensorineural hearing loss? Select all that apply.",
    options: ["Hearing aids", "Cochlear implants", "Tympanostomy tubes", "Earwax removal", "Stapedectomy"],
    a: [0, 1], why: "Hearing aids and cochlear implants. Hearing aids amplify sounds at pre-set frequencies to overcome hearing loss in that range. However, amplification cannot improve sound clarity — which is the limitation that matters. Cochlear implants stimulate CN VIII directly, bypassing the hair cells." });

})();
