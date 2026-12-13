/* 12.3 Introduction to Neuroanatomy · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-intro-neuroanatomy";
  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 05 - Introduction to Neuroanatomy , not transcribed from an answer key. Check it against the lecture before relying on it.; FLAG: The source showed a brain image that is missing from the HippoNotes document itself, so it cannot be restored. 05 - Introduction to Neuroanatomy (Week 12) defines the coronal, axial and sagittal planes; the stem now describes a coronal slice in words, and the key B stands. Reader reports #494, #482.
  Q2.sba({ id: "n12-intro-neuroanatomy-01", lec: L, ref: "#divisions", src: ["hippo-neuro-Q12"],
    q: "A slice of the brain shows the left and right hemispheres side by side as mirror images, with both lateral ventricles above the thalami and both temporal lobes hanging below them. In which plane was the brain cut?",
    options: ["Sagittal", "Coronal", "Axial", "Transverse"],
    a: 1, why: "From 05 - Introduction to Neuroanatomy. The three planes: a coronal cut runs from dorsal to ventral, like a slice of bread, so both hemispheres, the ventricles above the thalami and the temporal lobes below appear together, symmetric about the midline. An axial cut is parallel to the horizon, so structures sit beside or in front of each other, not stacked above and below. A sagittal cut runs front to back and shows one hemisphere in profile. “Sagittal” would show a side-on profile with the corpus callosum as an arch, not two hemispheres side by side. “Axial”, “Transverse” are the same plane (transverse is another name for axial), which is a hint that neither can be the single answer." });

  // flag: Neurology has not been taught yet this year, so this was checked only against the inherited notes.
  Q2.sba({ id: "n12-intro-neuroanatomy-02", lec: L, ref: "#divisions", src: ["reviews-neuro-Q2"],
    q: "52F has occlusion in right ICA. Which two arteries have allowed blood continue reaching the right frontal lobe?",
    options: ["PCA", "ACA and AComm", "MCA and ACA", "AComm and PComm"],
    a: 3, why: "The deck's note: AComm and PComm completing the circuit. The circle of Willis (ACA, AComm, MCA, ICA, PCA, PComm) lets the left ACA (via the AComm) and the posterior circulation (via the PComm) refill the right anterior circulation distal to the ICA block." });

  // flag: The key gives the letter only.
  Q2.sba({ id: "n12-intro-neuroanatomy-03", lec: L, ref: "#divisions", src: ["workbook-neuro-Q121"],
    q: "Which of the following is an inhibitory neurotransmitter?",
    options: ["Norepinephrine", "GABA", "Glutamate", "Histamine", "Serotonin"],
    a: 1, why: "GABA . Glutamate is the principal excitatory CNS neurotransmitter; the amines listed are modulatory." });

  Q2.sba({ id: "n12-intro-neuroanatomy-04", lec: L, ref: "#divisions", src: ["workbook-neuro-Q2"],
    q: "Which cells are most directly responsible for myelinating neurons in the CNS?",
    options: ["Schwann cells", "Oligodendrocytes", "Microglial cells", "Astrocytes", "Ependymal cells"],
    a: 1, why: "The full glial roster, all in one place: Cell Role Oligodendrocytes myelinate CNS neurons — hence the target in multiple sclerosis Schwann cells myelinate PNS neurons Microglia macrophages of the CNS Astrocytes support neurons and vasculature (nutrients, etc.) Ependymal cells secrete CSF in the ventricles" });

  Q2.sba({ id: "n12-intro-neuroanatomy-05", lec: L, ref: "#divisions", src: ["workbook-neuro-Q3"],
    q: "Which region of the brain is responsible for moving your right hand?",
    options: ["Right precentral gyrus", "Left precentral gyrus", "Right postcentral gyrus", "Left postcentral gyrus", "Insular cortex"],
    a: 1, why: "Two independent facts must both be right: Precentral gyrus (the ridge in front of the central sulcus) = primary motor cortex, part of the frontal lobe. The postcentral gyrus (behind the sulcus) = primary sensory cortex, receiving touch, proprioception, vibration, pain and temperature, part of the parietal lobe. The left motor cortex controls the right side of the body, and vice versa." });

  Q2.sba({ id: "n12-intro-neuroanatomy-06", lec: L, ref: "#divisions", src: ["workbook-neuro-Q4"],
    q: "Which area of the brain is responsible for taste?",
    options: ["Corpus Callosum", "Uncus", "Insular Cortex", "Cingulate Gyrus", "Broca's area"],
    a: 2, why: "The insular cortex is responsible for taste. Corpus callosum — connects the two hemispheres Uncus — smell. The key's mnemonic: \"you can smell your uncle, but you shouldn't taste him\" Cingulate gyrus — part of the limbic system (emotion and memory) Broca's area — coordinates the motor movements involved in speech" });

})();
