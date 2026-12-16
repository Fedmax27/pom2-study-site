/* 15.2 Brain Tumours and Raised Intracranial Pressure · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w15-brain-tumours";
  // SKIPPED (pairing/unkeyed/free): new-neuro-Q65, new-neuro-Q66, new-neuro-Q68, new-neuro-Q69, new-neuro-Q70
  Q2.sata({ id: "n15-brain-tumours-01", lec: L, ref: "#case1", src: ["hippo-neuro-Q87"],
    q: "Which of the following are early symptoms associated with increased ICP? Select all that apply.",
    options: ["Decreased LOC", "Headache", "Nausea and vomiting", "Papilledema", "Cushing response", "Herniation"],
    a: [0, 1, 2, 4], why: "“Decreased LOC”, “Headache”, “Nausea and vomiting”, and “Cushing response” - Papilledema is a late response. Brain herniation is a terminal stage of increased ICP, resulting in shifting of the brain from one compartment to another, cranial nerve palsies, posterior cerebral artery compression or infarction, and possibly death." });

  Q2.sba({ id: "n15-brain-tumours-02", lec: L, ref: "#case1", src: ["hippo-neuro-Q88"],
    q: "Which type of the following gliomas is typically considered WHO Grade III?",
    options: ["Glioblastoma multiforme", "Low grade glioma", "Pilocytic astrocytoma", "Anaplastic Glioma"],
    a: 3, why: "Anaplastic glioma is grade III, and has three subtypes: Astrocytoma, Oligodendroglioma, and Ependymoma. Pilocytic astrocytoma is grade I, Low grade glioma is grade II, and GLioblastoma multiforme is grade IV." });

  Q2.sba({ id: "n15-brain-tumours-03", lec: L, ref: "#case1", src: ["hippo-neuro-Q92"],
    q: "In an immunocompetent ADULT presenting with acute bacterial meningitis which IV medication regime is most appropriate?",
    options: ["Penicillin, Ancef, and Hydrocortisone", "Flagyl, Rifampin, Dicofenac", "Pip-tazo, Vancomycin, Ibuprofen", "Ceftriaxone, Vancomycin, Dexamethasone"],
    a: 3, why: "For an immunocompetent adult with meningitis the apporpriate medication regime is IV Cedtriaxone, Vancomycin, and Dexamethasone" });

  Q2.sata({ id: "n15-brain-tumours-04", lec: L, ref: "#symptoms", src: ["module-neuro-Q144"],
    q: "<p>Steve, 59, comes to your walk-in clinic for the first time with a headache.</p><p>Which findings in his history would raise concern for a mass with raised intracranial pressure? Select all that apply.</p>",
    options: ["Headache made worse by coughing or straining", "Nausea and vomiting with the headache", "A 60-pack-year smoking history", "Headache that is worse when he stands up", "Headache just like his usual migraines", "A chronic headache that hasn't changed in years"],
    a: [0, 1, 2],
    why: "Raised intracranial pressure from a mass gives a <b>progressive</b> headache that is worse lying down, <b>worse with coughing or straining</b> (Valsalva raises the pressure further) and comes with <b>nausea and vomiting</b>. A <b>heavy smoking history</b> raises the chance of a brain metastasis from lung cancer. A headache worse on <b>standing</b> is the pattern of low pressure (a CSF leak). A headache <b>like his usual migraines</b>, or one <b>unchanged for years</b>, is reassuring. Other red flags point to other kinds of mass: fever and chills (an abscess), a recent head injury (a hematoma) and a sudden worst-ever headache (bleeding)." });

  Q2.sata({ id: "n15-brain-tumours-05", lec: L, ref: "#case1", src: ["module-neuro-Q145"],
    q: "You are the on-duty neuroradiologist examining an abnormality in the brain MRI scan of Mrs. Jones with the requisition stating: \"rule out brain tumour\". You also accessed her complete imaging history. What are the radiological features that are suggestive of metastatic brain tumour? Please check all that apply.",
    options: ["Multiple lesions", "Normal contrast-enhanced brain MRI 1 year ago", "Normal Mammogram", "Lesion avidly enhancing after contrast with necrotic centre", "Lung cancer on chest x-ray", "Normal abdominal ultrasound", "Normal head CT without contrast after head injury 6 months ago"],
    a: [0, 1, 3, 4], why: "This question examines the natural history and pathogenesis of metastatic brain cancer which is more common than primary brain cancer. Her current radiological diagnosis of a brain tumour with recent history of normal brain imaging is suggestive. Cancer history is also suggestive. Normal imaging do not rule out or in metastasis. Radiologically, avidly enhancing and multiple lesions are consistent with metastasis." });

  Q2.sata({ id: "n15-brain-tumours-06", lec: L, ref: "#case1", src: ["module-neuro-Q146"],
    q: "Kumar is a 65-yr-old male, new to your family practice after just arriving from India. He told you he had a brain surgery to remove a brain tumour. What are the clinical features that were consistent with a benign brain tumour? Please check all that apply.",
    options: ["He did not have post-op radiation", "He does not have any cancer history", "He was never a smoker", "The surgery happened 18 years ago", "He never had seizure before surgery", "He never had headache before surgery"],
    a: [0, 3], why: "This question examines the natural history of benign brain tumour and management. Remote surgery (>18 years ago) is suggestive (Right-4) since malignant tumour has poor prognosis; benign tumour would not require radiation (Right-1).Cancer history, smoking, seizure and headache do not rule in or rule out benign tumour (Wrong-2,3,5 &6)." });

  Q2.sata({ id: "n15-brain-tumours-07", lec: L, ref: "#case1", src: ["module-neuro-Q147"],
    q: "Mr. Jones is a 65-yr-old gentleman who presented with headache, confusion, right hemiparesis and dysphasia. His MRI finding is consistent with a glioblastoma multiforme. What would you advise as his neurosurgeon? Please check all that apply.",
    options: ["Stereotactic biopsy of the if lesion not accessible", "Median survival of 5 years", "Maximal safe resection if lesion is accessible", "Start corticosteroids to decrease brain swelling", "Transfer to Oncology for brain radiation", "Start antiseizure meds", "Prognosis is better because of his younger age"],
    a: [0, 2, 3], why: "This question examines the management of glioblastoma multiforme. 4) is correct to decrease brain swelling where 6) is not since he has no seizures. 1) & 3) are appropriate. Immediate brain radiation (Wrong-5) without a tissue diagnosis is not appropriate. Prognosis of glioblastoma multiforme is generally poor with median survival up to 24 months (Wrong-2); his prognosis is especially worse despite his young age, given his poor neurological function (Wrong-7)." });

  // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.case({ id: "n15-brain-tumours-08", lec: L, ref: "#case1", src: ["new-neuro-Q67", "new-neuro-Q68"],
    stem: "<p>78 yr old RHD male with 2 month history of headache. There is no alleviating and aggravating factor. No nausea or vomiting · Increasing confusion and poor memory · His wife brought him to your office · PMHx: well-control HTN and Type II DM · No smoking history · No hx of malignancy · No travel history · Examination: No motor, sensory or reflex abnormality.</p>",
    parts: [
      { type: "sba", ref: "#case1", q: "What investigation should be ordered?", options: ["Non-contrast CT head only", "Lumbar puncture", "EEG", "Contrast-enhanced MRI with gadolinium", "Skull X-ray"], a: 3, why: "MRI. the lecture's imaging lecture make it a contrast-enhanced MRI with gadolinium, the modality of choice for primary and secondary tumours alike; always request contrast for a suspected brain tumour, because enhancement typically signifies a high-grade (grade 3 or 4) tumour." },
      { type: "sba", ref: "#case1", add: "His MRI shows a deep lesion. Resection would be best if safe, but it is not accessible.", q: "Which of the following is the most appropriate next step?", options: ["Whole-brain radiation now, without tissue", "Steroids, then a stereotactic biopsy", "Serial MRI and defer the biopsy", "Maximal resection despite the deep site"], a: 1, why: "the lecture: \"Resection would be best if safe… But lesion is deep · Started on steroids · Stereotactic biopsy to confirm diagnosis.\" the lecture: start with maximum possible resection if safe; if not, biopsy for diagnosis. the lecture: the diagnosis (glioblastoma multiforme) was confirmed, then palliative radiation and chemotherapy; he died after 5 months. A treating without a tissue diagnosis skips the step every brain tumour needs: tissue from biopsy or resection. C observation with serial MRI is for an asymptomatic low-grade glioma; he has progressive confusion over two months, a short history. D resection only when it is safe; a deep lesion is not." },
    ],
    wrap: "Headache and confusion in an older patient need a contrast-enhanced MRI. A deep lesion that can't be resected safely needs a stereotactic biopsy for a diagnosis." });

  // flag: Built from the Schulich Reviews high-yield slide on brain metastases; checked against the upper-year note for Week 15 02 - Brain Tumors.
  Q2.sba({ id: "n15-brain-tumours-09", lec: L, ref: "#case1", src: ["reviews-neuro-Q41"],
    q: "A 64-year-old smoker has a new headache. Contrast MRI shows three enhancing lesions in different lobes of the brain. What is the most likely diagnosis?",
    options: ["Glioblastoma", "Meningioma", "Primary CNS lymphoma", "Pilocytic astrocytoma", "Brain metastases"],
    a: 4, why: "Metastases are the most common brain tumour, and lung is the most common source (then breast, melanoma, renal cell). The review's cue: smoking suggests a metastasis. Glioma is the most common primary. Tissue biopsy is still needed to confirm." });

  // flag: Built from the Schulich Reviews high-yield slide on low-grade glioma; checked against the upper-year note for Week 15 02 - Brain Tumors.
  Q2.sba({ id: "n15-brain-tumours-10", lec: L, ref: "#case1", src: ["reviews-neuro-Q42"],
    q: "A 35-year-old's only symptom is focal seizures, well controlled on one anti-seizure drug. MRI shows a non-enhancing lesion typical of a low-grade glioma. What is the next step?",
    options: ["Serial MRI; defer biopsy", "Urgent maximal surgical resection", "Whole-brain radiation", "Temozolomide now", "Dexamethasone long term"],
    a: 0, why: "Asymptomatic low-grade gliomas, or ones whose only symptom is easily controlled seizures, can be watched with serial MRI. Biopsy is deferred until new symptoms, clear imaging progression (especially new enhancement), patient preference or age changes the picture." });

  // flag: Built from the Schulich Reviews high-yield slide on glioblastoma treatment; checked against the upper-year note for Week 15 02 - Brain Tumors.
  Q2.sba({ id: "n15-brain-tumours-11", lec: L, ref: "#case1", src: ["reviews-neuro-Q43"],
    q: "A 58-year-old has a maximal safe resection of a glioblastoma. What treatment usually follows?",
    options: ["Watchful waiting with serial MRI", "Radiation, then temozolomide", "Temozolomide alone", "Dexamethasone alone", "Anti-seizure drug alone"],
    a: 1, why: "High-grade gliomas need immediate treatment. For glioblastoma, surgery is followed by radiation, and then temozolomide (an oral agent) for 6-12 months. The review gives a prognosis of about 24 months." });

  // flag: Built from the Schulich Reviews high-yield slide on primary CNS lymphoma; checked against the upper-year note for Week 15 02 - Brain Tumors.
  Q2.sba({ id: "n15-brain-tumours-12", lec: L, ref: "#case1", src: ["reviews-neuro-Q44"],
    q: "A patient with advanced HIV has a single enhancing brain mass. Which primary brain tumour is most associated with this setting?",
    options: ["Glioblastoma", "Meningioma", "Primary CNS lymphoma", "Oligodendroglioma", "Pilocytic astrocytoma"],
    a: 2, why: "Primary CNS lymphoma is the brain tumour that arises from non-neural tissue (the review specifies non-Hodgkin B-cell). Its main risk factor is severe immunodeficiency such as HIV/AIDS, though it is increasingly seen in immunocompetent elderly patients." });

  // flag: Built from the Schulich Reviews high-yield slide on tumour headache; checked against the upper-year note for Week 15 02 - Brain Tumors.
  Q2.sba({ id: "n15-brain-tumours-13", lec: L, ref: "#case1", src: ["reviews-neuro-Q45"],
    q: "Which headache feature most suggests a raised-ICP headache from a brain tumour?",
    options: ["Pressing, bilateral, mild", "Throbbing with photophobia", "Periorbital with tearing", "Worst on waking, supine", "Sudden, maximal at onset"],
    a: 3, why: "A tumour headache is persistent, progressive and positional: worse lying down and in the morning, it can wake the patient, and it is aggravated by coughing or Valsalva, with vomiting from area postrema irritation. Progression is the key red flag." });

  Q2.sba({ id: "n15-brain-tumours-14", lec: L, ref: "#case1", src: ["workbook-neuro-Q69"],
    q: "Which of the following are the most common primary sources for brain metastases:",
    options: ["Lung, breast, melanoma, renal cell", "Lung, breast, GI, renal cell", "Lung, breast, prostate, GI", "Lung, GI, melanoma, renal cell", "Prostate, breast, renal cell, GI"],
    a: 0, why: "Lung, breast, melanoma, renal cell are the most common primary sources of brain metastases. The discriminator across the options is melanoma being on the list and prostate/GI not." });

  Q2.sba({ id: "n15-brain-tumours-15", lec: L, ref: "#case1", src: ["workbook-neuro-Q80"],
    q: "Which of the following would most likely indicate a brain tumor?",
    options: ["Gait disturbance", "Personality change", "Altered level of consciousness", "Dysphasia", "Progression of neurologic symptoms over time"],
    a: 4, why: "The typical presentation of a brain tumour is an insidious onset of neurologic symptoms that progress over time . All of A-D can be caused by a tumour, but none of them is characteristic — it is the time course, not the symptom, that points to a mass lesion." });

  // note: LETTER REF
  Q2.sba({ id: "n15-brain-tumours-16", lec: L, ref: "#case1", src: ["workbook-neuro-Q81"],
    q: "Which of the following is the most common primary brain tumour?",
    options: ["Schwannoma", "Meningioma", "Neurofibroma", "Glioma", "Metastatic brain tumours"],
    a: 3, why: "Gliomas are the most common primary brain tumours. “Metastatic brain tumours” is the trap, and it is a true statement: metastatic brain tumours are more common than primary brain tumours overall — but the question asks for the most common primary tumour, and a metastasis is by definition not primary. Compare meningioma and vestibular schwannoma ." });

  Q2.case({ id: "n15-brain-tumours-17", lec: L, ref: "#case1", src: ["new-neuro-Q65", "new-neuro-Q66"],
    stem: "<p>75 yr old RHD female with 3 week history of progressive, persistent and positional headache. Headache is aggravated by being supine, coughing or Valsalva. Headaches would wake her up at night. Not relieved with Advil. · Increasing confusion and poor memory; Word finding difficulty for 1.5 week · 4 days history of nausea and vomiting; thought to have the flu. · Son brought her to the ER after 1 episode of right arm twitching lasting 30 seconds. · PMHx: well-control HTN and Type II DM · COPD; 60 pack yr smoking history · No hx of malignancy · No travel history · Examination: right facial droop; right arm weakness; right pronator drift; word finding difficulty; increased tone and reflex on right.</p>",
    parts: [
      { type: "sba", ref: "#case1", q: "Which of the following is the most likely diagnosis?", options: ["Primary CNS lymphoma", "Low-grade glioma", "Brain metastasis", "Glioblastoma multiforme"], a: 2, why: "the lecture (84) says the diagnosis \"can obtain diagnosis from lung biopsy\", and she then had brain and chest radiation: a metastasis from the lung. The clues are in the lecture: a 60 pack-year smoker, and lung is the commonest source of brain metastases. Metastases are more common than primary tumours. Her headache is the raised-ICP headache, and the short, progressive history fits a malignant lesion. A primary CNS lymphoma is the tumour of the immunosuppressed and HIV population; nothing here suggests that. B a low-grade glioma gives a long history and can present with seizures alone, not three weeks of progressive raised pressure with a focal deficit. D glioblastoma also gives a short history, but this patient's smoking points to a lung primary, and the lecture confirms one." },
      { type: "sba", ref: "#case1", add: "She is started on anti-epileptic medication and steroids. The brain lesion is causing her symptoms and is accessible.", q: "Which of the following is the most appropriate treatment of the brain lesion?", options: ["Serial MRI, deferring treatment until it grows", "Stereotactic biopsy only, then palliative care", "Temozolomide during and after brain radiation", "Resection, then whole-brain or radiosurgery"], a: 3, why: "the lecture: \"symptomatic from brain lesion; Accessible; Underwent resection · Received brain and chest radiation\". the lecture: surgical resection if the lesion is easily accessible and symptom-causing, almost always followed by whole-brain radiotherapy or stereotactic radiosurgery, in addition to treating the primary. A serial MRI is for a low-grade glioma with no symptoms or easily controlled seizures. B biopsy only is for a difficult lesion; hers is accessible. C temozolomide with radiation is the glioblastoma regimen." },
    ],
    wrap: "Positional headache, a seizure and focal signs in an older smoker suggest a brain metastasis. If it is accessible and causing symptoms, resect it, then give whole-brain radiation or radiosurgery." });

  // NOTE (classmate): the lecture shows this patient's imaging but never names the tumour, so this asks only what the lecture teaches about history length. The specific diagnosis is left for the facilitator.
  Q2.sba({ id: "n15-brain-tumours-20", lec: L, ref: "#case1", src: ["new-neuro-Q69"],
    q: "<p>65 yr old RHD male with at least 15 year history of social and personal decline; He lost his job as an accountant; marriage fell apart; he lost most of his assets; he has lived by himself as a hermit for 5 years; Neighbours were concerned about his well-being as he was not seen for several weeks. Police entered his house, and the house was in un-livable condition. · He was brought to ER for psychiatric assessment. · He was unkempt; abulic; showed little emotions and interests · He was admitted under psychiatry and was treated for depression. · He slipped in the bathroom and hit his head · A routine CT scan of the head was performed.</p><p>The CT shows a large mass. Which kind of tumour does his history best fit?</p>",
    options: ["A rapidly growing high-grade glioma", "A benign or slow-growing tumour", "A metastasis from a hidden primary", "A primary lymphoma of the CNS"],
    a: 1, why: "the lecture: duration of history helps · a short history (weeks to a few months) goes with highly malignant tumours · a longer history (months, occasionally longer) with benign or slow-growing tumours. His decline has run at least 15 years. the lecture: a tumour's mental status change (apathy, withdrawal, personality change) may be mistaken for depression or dementia, as it was here. A a highly malignant glioma gives weeks to a few months of symptoms. C a metastasis is malignant and he has no cancer history given; the lecture's metastasis case ran three weeks. D primary CNS lymphoma is a malignant tumour of the immunosuppressed and HIV population." });

  Q2.sba({ id: "n15-brain-tumours-21", lec: L, ref: "#case1", src: ["new-neuro-Q70"],
    q: "<p>Consider another case of glioma · 32-year-old PGY 3 Internal Medicine · Previously well; No Headache · Tonic-Clonic Seizure while on call</p><p>What to do?</p>",
    options: ["Start temozolomide and refer to oncology", "Lumbar puncture before any imaging", "Anti-epileptic drugs and a contrast MRI", "Reassure: one seizure needs no workup"],
    a: 2, why: "the lecture: \"No more seizures after anti-epileptic meds · MRI with contrast: non-enhancing glioma: Low Grade.\" A seizure is one of the ways a brain tumour presents, and a contrast-enhanced MRI is the imaging of choice. A chemotherapy before any imaging or tissue diagnosis skips the diagnosis. B lumbar puncture needs caution with a space-occupying lesion, and imaging comes first. D the lecture works him up and finds a glioma." });

  /* Review practice questions added by the classmates after 2026-12-13 (reviews-neuro-Q53 to Q66). */
  Q2.sba({ id: "n15-brain-tumours-22", lec: L, ref: "#symptoms", src: ["reviews-neuro-Q54"],
    q: "<p>A 46-year-old woman has 3 weeks of headache that is there on waking and worse with coughing and bending forward. She vomits, and when she stands her vision goes black for a few seconds. Visual acuity is 20/20 in both eyes and the pupils react normally.</p><p>Both optic discs are raised with blurred margins, spontaneous venous pulsations are absent, and there are flame haemorrhages beside the discs. MRI shows a 3 cm enhancing mass in the right cerebellar hemisphere compressing the fourth ventricle.</p><p>Which statement is most accurate?</p>",
    options: ["Papilledema from raised CSF pressure; no LP, urgent neurosurgical review", "Papilledema from raised CSF pressure; an LP first to measure the pressure", "Papilledema from raised CSF pressure; repeat fundoscopy in 4 weeks", "Bilateral optic neuritis from demyelination; start IV steroids", "Tumour invading both optic nerves; her acuity should already be poor"],
    a: 0, why: "Raised CSF pressure is transmitted along the optic nerve sheaths, so <b>papilledema</b> is bilateral, the spontaneous venous pulsations are lost, and central acuity is spared until late. Headache on waking, worse with coughing, with vomiting and brief visual obscurations on standing, is the raised-pressure picture. With a <b>posterior fossa mass</b> compressing the fourth ventricle, a lumbar puncture risks herniation, so the next step is urgent neurosurgical input, not an LP and not watching. Optic neuritis is painful, usually one-sided and drops acuity early. Direct invasion of both nerves would not leave her acuity at 20/20." });
})();
