/* 15.16 The Dying Patient and MAiD · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w15-dying-patient-maid";
  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 01 - The Dying Patient and MAiD , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n15-dying-patient-maid-01", lec: L, ref: "#capacity", src: ["hippo-neuro-Q113"],
    q: "Which of the following is true about MAID?",
    options: ["Patients under 18 years old are eligible for MAID under the present law in Canada", "A patient needs to give consent to MAID once during the process", "Patient eligibility needs to be certified by 2 independent physicians or nurse practitioners", "MAID must occur in a hospital"],
    a: 2, why: "From 01 - The Dying Patient and MAiD. Among the safeguards the lecture lists, two independent clinicians must certify eligibility (the note says two physicians), after a written request witnessed by an independent party. “Patients under 18 years old are eligible for MAID un…” fails: patients must be at least 18 and mentally competent. “A patient needs to give consent to MAID once during…” fails: consent is given at the request and again at the time of MAiD, unless a waiver of final consent was signed (allowed only in the stream where natural death is reasonably foreseeable). “MAID must occur in a hospital” fails: MAiD can happen at home, in long-term care or in hospital. Hospital is typical only when organ donation follows." });

  Q2.sba({ id: "n15-dying-patient-maid-02", lec: L, ref: "#capacity",
    q: "Mr. Field, 81, with early dementia, is offered a feeding tube. Who decides whether he is capable of consenting to this particular treatment, and what does capacity require?",
    options: ["The clinician offering the treatment assesses whether he understands it and appreciates its consequences", "His family doctor signs a global capacity certificate covering all decisions", "A psychiatrist must always assess capacity formally", "Capacity is lost permanently at the diagnosis of dementia", "His age and diagnosis place the decision with his children automatically, as his substitute decision-makers"],
    a: 0, why: "Capacity is decision-specific and can fluctuate, and it is assessed by the practitioner proposing the treatment. The test: can he understand the information relevant to THIS decision, and appreciate the reasonably foreseeable consequences of deciding or not deciding? A dementia diagnosis does not itself remove capacity." });

  Q2.sba({ id: "n15-dying-patient-maid-03", lec: L, ref: "#capacity",
    q: "Mrs. Osei is incapable of consenting to surgery. She has no guardian and never named an attorney for personal care. Her husband, her adult daughter and her brother are all present and disagree. Who is her substitute decision-maker?",
    options: ["Her husband", "Her adult daughter", "Her brother", "The three of them jointly by majority", "The hospital ethics committee"],
    a: 0, why: "The Health Care Consent Act ranks substitutes: guardian, then attorney for personal care, then a Consent and Capacity Board representative, then spouse or partner, then children or custodial parents, then parents with access, siblings, other relatives, and the Public Guardian and Trustee last. With no one ranked higher, her spouse decides." });

  Q2.sba({ id: "n15-dying-patient-maid-04", lec: L, ref: "#capacity",
    q: "During goals-of-care talks, Mr. Field's family worries that stopping feeding means 'starving him' and that the morphine 'will finish him off'. What does the lecture say families should hear?",
    options: ["Dying patients aren't starving, comfort medicines don't hasten death, and a brief rally is common", "These concerns are accurate and should change the plan", "Feeding by tube must continue to the end in every case, because stopping it causes a painful death by starvation", "Morphine shortens life but comfort justifies it", "Such conversations are best left to the palliative care specialist rather than the family's own doctor"],
    a: 0, why: "Families at the bedside need three truths: the dying patient is not starving — appetite loss is part of dying; turning and symptom medication do not hasten death; and a temporary rally is common and does not mean recovery or error. Palliative care addresses body, mind and spirit for patient AND family, alongside any ongoing treatment." });

  Q2.sba({ id: "n15-dying-patient-maid-05", lec: L, ref: "#capacity",
    q: "Ms. Trent, 54, has severe treatment-resistant chronic pain from a non-fatal condition and requests MAiD. Her death is not reasonably foreseeable. Which safeguard applies to her track?",
    options: ["90 days of assessment, an assessor with expertise in her condition, and no waiver of final consent", "She is ineligible: MAiD requires a terminal illness", "A waiver of final consent can be signed at any time, so she can plan ahead for losing capacity later on", "Only one assessor is required on her track", "Her written request needs three witnesses"],
    a: 0, why: "MAiD has two tracks. When natural death is reasonably foreseeable, a waiver of final consent is allowed. When it is not — as here — the safeguards tighten: an assessment period of at least 90 days, one of the two independent assessors must have expertise in the condition, and consent must be confirmed at the time, with no waiver. The baseline requirements (18+, capable, voluntary, informed, grievous and irremediable condition) apply to both tracks." });
})();
