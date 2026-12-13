/* 13.6 Neurophysiology: Cerebellum and Basal Ganglia · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-cerebellum-basal-ganglia";
  Q2.sba({ id: "n13-cerebellum-basal-ganglia-01", lec: L, ref: "#side-loops", src: ["hippo-neuro-Q28"],
    q: "45-year-old man has been experiencing an increase in accidents at work over the last couple of months, such as accidentally cutting his fingers with his knife and dropping plates. In the emergency room, you (the physician) notice that he was stumbling often and had difficulty with his upper limb coordination. He told you that he has had a difficult time at work using his knife recently and mentioned that “it must be due to being tired”. You also noted that the man had a short temper and got angry with some of the other patients in the waiting room. MRI of the brain showed ventricular enlargement and degeneration of cortical layers. Genetic testing showed over 69 CAG repeats on the short arm of chromosome 4. What is at the top of your differential diagnosis?",
    options: ["Huntington’s disease", "Parkinson’s disease", "Schizophrenia", "Cerebellar ataxia due to alcoholism"],
    a: 0, why: "MRI findings and genetic testing are consistent with Huntington’s disease." });

  Q2.sba({ id: "n13-cerebellum-basal-ganglia-02", lec: L, ref: "#side-loops", src: ["hippo-neuro-Q34"],
    q: "Billie Eilish constantly wriggles her ears back and forth, raises her eyebrows, clicks her jaws, and flexes her arms as a result of a condition she was diagnosed with at age 11: Tourette’s Syndrome. Which structure is most likely affected in this disorder?",
    options: ["Vestibulo-cerebellum", "Spinocerebellum", "Cerebrocerebellum", "Basal Ganglia"],
    a: 3, why: "The basal ganglia is responsible for releasing appropriate movements and suppressing inappropriate ones." });

  // flag: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.sba({ id: "n13-cerebellum-basal-ganglia-03", lec: L, ref: "#side-loops", src: ["hippo-neuro-Q35"],
    q: "Which statement correctly contrasts Huntington's disease with Parkinson's disease?",
    options: ["Huntington's is hypokinetic, from loss of dopaminergic neurons in the substantia nigra; Parkinson's is hyperkinetic, from striatal degeneration", "Huntington's is hyperkinetic, from too little basal ganglia inhibition of the thalamus; Parkinson's is hypokinetic, from loss of dopaminergic neurons in the substantia nigra pars compacta", "Both are hypokinetic disorders of the substantia nigra, differing only in age of onset", "Huntington's is hyperkinetic, from cerebellar degeneration; Parkinson's is hypokinetic, from loss of cortical cholinergic neurons"],
    a: 1, why: "Huntington’s is a hyperkinetic disorder caused by too little inhibition on the thalamus through the basal ganglia. Parkinson’s is a hypokinetic disorder caused by a loss of dopaminergic cells in the substantia nigra pars compacta." });

  // flag: Built from the Schulich Reviews high-yield slide on cerebellar lesions are ipsilateral; checked against the upper-year note for Week 13 04 - Neurophysiology of the Cerebellum and Basal Ganglia.
  Q2.sba({ id: "n13-cerebellum-basal-ganglia-04", lec: L, ref: "#side-loops", src: ["reviews-neuro-Q22"],
    q: "A patient has intention tremor and dysmetria of the left arm and left leg, with normal strength. Where is the lesion most likely?",
    options: ["Left cerebellar hemisphere", "Right cerebellar hemisphere", "Right internal capsule", "Left motor cortex", "Right thalamus"],
    a: 0, why: "Cerebellar lesions affect the same side of the body: the cerebellum talks to the opposite motor cortex, which drives the opposite side of the body, so the two crossings cancel." });

})();
