/* 15.3 Multidisciplinary Care in ALS · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w15-als";
  // note: LETTER REF; FLAG: The source keyed B, A, D, D; the bank now scores B, D.
  // 01 - Multidisciplinary Care in ALS: there are only two approved drugs, riluzole (glutamate antagonist) and edaravone (antioxidant), both modestly effective. The source key also listed corticosteroids, which its own explanation rules out. Reader reports #419, #368.
  Q2.sata({ id: "n15-als-01", lec: L, ref: "#als", src: ["hippo-neuro-Q77"],
    q: "<p>Tom Paris presents with complaints of foot drop and difficulty swallowing. On history it is discovered that the weakness has been progressively getting worse over a number of months, and on physical examination you discover signs of atrophy, fasciculations, hyperreflexia, and spasticity. There is no evidence of sensory, bladder, or coordination issues. These findings are consistent in both the cervical and the lumbosacral regions. You order an MRI and are able to rule out any structural causes for these symptoms.</p><p>Part 2 of 2: What pharmacological treatments are available for the condition Tom Paris is suffering from? Select all that apply.</p>",
    options: ["Corticosteroids", "Riluzole", "Plasmapheresis", "Edaravone", "There are no pharmacological treatments available."],
    a: [1, 3], why: "Corticosteroids and plasmapheresis are not treatments for ALS. While there is no cure, there are treatments that slow the progression of ALS. Riluzole is a glutamate antagonist, which reduces excitotoxicity and is modestly effective in slowing the progress of ALS. Edaravone is an antioxidant, and also modestly effective in slowing ALS progression." });

  Q2.sba({ id: "n15-als-02", lec: L, ref: "#als", src: ["hippo-neuro-Q82"],
    q: "What is the most common type of cerebral palsy?",
    options: ["Spastic", "Ataxic", "Athetoid", "Mixed"],
    a: 0, why: "Spastic cerebral palsy is the most common type, accounting for about 70-80% of cases. This type of cerebral palsy is characterized by stiff and tight muscles, which can cause problems with movement and coordination. Other types of cerebral palsy include ataxic, athetoid, and mixed. Ataxic cerebral palsy is characterized by problems with balance and coordination, athetoid cerebral palsy is characterized by involuntary movements, and mixed cerebral palsy is a combination of two or more types." });

  // flag: Built from the Schulich Reviews high-yield slide on ALS; checked against the upper-year note for Week 15 01 - Multidisciplinary Care in ALS.
  Q2.sba({ id: "n15-als-03", lec: L, ref: "#als", src: ["reviews-neuro-Q50"],
    q: "A 58-year-old has progressive hand weakness, a foot drop, muscle atrophy and fasciculations, with brisk reflexes and no sensory loss. Which drug may slow disease progression?",
    options: ["Levodopa", "Baclofen", "Prednisone", "Riluzole", "Interferon beta"],
    a: 3, why: "ALS is combined UMN (brisk reflexes, spasticity) and LMN (atrophy, fasciculations) degeneration without sensory loss. It is a diagnosis of exclusion. Riluzole and edaravone slow progression. Baclofen only treats spasticity, and BiPAP supports breathing." });

  Q2.sba({ id: "n15-als-04", lec: L, ref: "#als", src: ["workbook-neuro-Q135"],
    q: "A 65-year-old male presents with progressive weakness and muscle wasting, particularly in his hands and arms, for the past 6 months. He reports difficulty with fine motor tasks such as writing and buttoning his shirt. His speech has also become slurred, and he has difficulty swallowing. On examination, you notice atrophy in his hands and fasciculations in his tongue. His reflexes are hyperactive, and he has a positive Babinski sign. Which of the following is the most likely diagnosis?",
    options: ["Multiple sclerosis", "Parkinson's disease", "Myasthenia gravis", "Amyotrophic lateral sclerosis (ALS)"],
    a: 3, why: "ALS is progressive degeneration and loss of motor neurons, causing weakness and atrophy that typically begins in the hands and feet and spreads over time. Other features: muscle cramps, fasciculations, spasticity, and difficulty with speech and swallowing. What clinches it is the mix of signs, per Q57: LMN signs (hand atrophy, tongue fasciculations) alongside UMN signs (hyperreflexia, positive Babinski) — a combination multiple sclerosis , myasthenia gravis and Parkinson's disease do not produce." });

  Q2.sba({ id: "n15-als-05", lec: L, ref: "#als", src: ["workbook-neuro-Q136"],
    q: "Which of the following allied health care professionals is NOT part of the multidisciplinary team involved in the care of a patient with ALS?",
    options: ["Occupational therapist", "Speech-Language pathologist", "Physical therapist", "Nutritionist", "All of the above are part of the multidisciplinary team involved in the care of a patient with ALS."],
    a: 4, why: "ALS affects multiple systems — motor, respiratory and swallowing — so it requires a comprehensive, multidisciplinary approach. The team typically includes an occupational therapist, speech-language pathologist, physical therapist, nutritionist, social worker and others as needed, each with a role in maintaining function, managing symptoms, and providing emotional support to the patient and family." });

  // note: LETTER REF
  Q2.sba({ id: "n15-als-06", lec: L, ref: "#als", src: ["workbook-neuro-Q57"],
    q: "How is the diagnosis of ALS made?",
    options: ["Consistent history; i.e., relatively isolated motor symptoms that are progressive", "Investigations to rule out alternative explanations", "Exam demonstrates a combination of LMN signs and UMN signs in at least two regions", "All of the above"],
    a: 3, why: "All three are done to diagnose ALS — but “Exam demonstrates a combination of LMN signs and UMN…” is the defining feature, because a combination of LMN and UMN signs in at least two regions is not generally found in other neurological conditions." });

  Q2.sba({ id: "n15-als-07", lec: L, ref: "#als", src: ["workbook-neuro-Q58"],
    q: "Which of the following is not a role of physiotherapy in managing a patient with ALS?",
    options: ["Deep breathing and coughing instruction", "Protection of shoulders to prevent strain injury", "Modify exercise routines as weakness progresses", "Management of dependent edema", "All of the above are roles of physiotherapy"],
    a: 4, why: "Physiotherapy is involved in all of the above for ALS — respiratory hygiene, joint protection, exercise modification and edema management." });

  /* Review practice questions added by the classmates after 2026-12-13 (reviews-neuro-Q53 to Q66). */
  Q2.sba({ id: "n15-als-08", lec: L, ref: "#diagnosis", src: ["reviews-neuro-Q65"],
    q: "<p>A 58-year-old man has 6 months of progressive right hand weakness with wasting and fasciculations, mild slurring of speech and brisk reflexes in the legs. Sensation is normal.</p><p>Which additional finding would most argue against ALS and prompt a search for another cause?</p>",
    options: ["A sensory level at T6 with new urinary urgency", "Fasciculations of the tongue", "Brisk reflexes in a wasted limb", "Steady worsening over several months without any recovery"],
    a: 0, why: "ALS combines upper and lower motor neuron signs with <b>preserved sensation</b>. A <b>sensory level</b> with bladder symptoms points to the spinal cord, so a cord or cervical process that can mimic ALS must be looked for. Tongue fasciculations support ALS (bulbar lower motor neuron involvement). Brisk reflexes in a wasted limb are its mixed upper and lower motor neuron picture. Steady progression without recovery is the expected course." });
})();
