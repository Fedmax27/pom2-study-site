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

  Q2.match({ id: "n13-cerebellum-basal-ganglia-05", lec: L, ref: "#subdivisions",
    q: "Cerebellar syndromes. For each patient, choose the region most likely affected.",
    options: ["Vestibulocerebellum (flocculonodular lobe)", "Spinocerebellum (vermis and intermediate zone)", "Right cerebrocerebellum (lateral hemisphere)", "Left cerebrocerebellum (lateral hemisphere)", "Substantia nigra pars compacta"],
    items: [
      { q: "Ollie, 6: wide-based unsteady gait and nystagmus; limb coordination is fine sitting down. MRI shows a midline tumour at the fourth ventricle roof.", a: 0 },
      { q: "Frank, 62, a heavy drinker: staggering gait, can't walk heel-to-toe, but finger-to-nose is nearly normal.", a: 1 },
      { q: "Rita, 55: her right hand overshoots on finger-to-nose with a tremor that worsens near the target; strength is normal.", a: 2 },
      { q: "Gus, 68: a slow, shuffling gait, a resting pill-rolling tremor and cogwheel rigidity.", a: 4 }
    ],
    why: "Vestibulocerebellum: balance and eye movements — wide-based ataxic gait, nystagmus. Spinocerebellum: the legs and trunk — gait ataxia, failed heel-to-toe, hypotonia (alcohol targets the anterior vermis). Cerebrocerebellum (via the dentate): planning of limb movements — dysmetria and intention tremor on the same side as the lesion. A hypokinetic picture with rest tremor and rigidity is Parkinson's disease, from loss of the substantia nigra's dopamine." });

  Q2.sba({ id: "n13-cerebellum-basal-ganglia-06", lec: L, ref: "#bg-pathways",
    q: "Why does loss of dopamine from the substantia nigra make movement slow and scarce?",
    options: ["Dopamine normally boosts the direct (go) pathway and damps the indirect (stop) pathway", "Dopamine is the main transmitter of upper motor neurons", "Dopamine directly excites lower motor neurons in the ventral horn, so less force is produced", "The cerebellum depends on nigral dopamine", "Dopamine inhibits the thalamus"],
    a: 0, why: "The basal ganglia release wanted movements by disinhibiting the thalamus. Dopamine from the substantia nigra pars compacta facilitates the direct pathway and suppresses the indirect one — net pro-movement. Without it the brake wins: akinesia, bradykinesia and rigidity. Neither the basal ganglia nor the cerebellum contains upper motor neurons." });

  Q2.sba({ id: "n13-cerebellum-basal-ganglia-07", lec: L, ref: "#learning",
    q: "Lena gets new, stronger glasses and for a few days the world seems to swim when she turns her head; then it settles. Which cerebellar signal retunes her vestibulo-ocular reflex?",
    options: ["Climbing fibres from the inferior olive carrying an error signal", "Mossy fibres from the spinal cord and pons carrying a copy of the command", "Purkinje cells exciting the deep nuclei until the vestibular nuclei fire more strongly", "Dopamine from the substantia nigra", "Direct cortical input to the eye muscles"],
    a: 0, why: "The cerebellum is a repair shop for movement. Climbing fibres from the inferior olive deliver an error signal — here retinal slip — that adjusts Purkinje cell responses to parallel-fibre input until the reflex gain matches the new lenses. Purkinje cells are the cerebellar cortex's only output, and they inhibit the deep nuclei." });
})();
