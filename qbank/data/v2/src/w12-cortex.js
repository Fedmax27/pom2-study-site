/* 12.9 Neuroanatomy: Cortex · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-cortex";
  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 12 - Neuroanatomy of the Cortex , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n12-cortex-01", lec: L, ref: "#overview", src: ["hippo-neuro-Q11"],
    q: "What body parts have the largest representations on the sensory homunculus?",
    options: ["Arms and hands", "Legs and feet", "Face and hands", "Trunk and genitals"],
    a: 2, why: "From 12 - Neuroanatomy of the Cortex. The sensory homunculus gives cortex to body parts by receptor density, not size, so the densely innervated face (lips, tongue) and hands (fingertips) get the largest areas of the postcentral gyrus. The motor homunculus follows the same logic for fine movement, and the hands dominate there too. “Arms and hands” fails: the hands are large but the arms are not. “Legs and feet” fails: legs and feet sit on a small strip on the medial surface (ACA territory). “Trunk and genitals” fails: the trunk is tiny; the genitals are represented but small." });

  Q2.sba({ id: "n12-cortex-02", lec: L, ref: "#overview", src: ["hippo-neuro-Q13"],
    q: "Lou had a stroke 1 week ago. You are assessing him at your family clinic and find that he has poor fluency, poor repetition, and poor naming, but can follow commands. Which area of his brain did his stroke most likely affect?",
    options: ["R frontal lobe", "L frontal lobe", "R temporal lobe", "L temporal lobe", "R parietal lobe"],
    a: 1, why: "The findings of poor fluency, repetition, and naming, with preserved command following, would be seen in Broca’s aphasia. Broca’s area is found in the frontal lobe. It is most commonly found in the patient’s dominant hemisphere, which most often is their L hemisphere." });

  // flag: The key stands. Option C was about twice as long as the others, which gave it away. It now uses the wording of 12 - Neuroanatomy of the Cortex: multimodal association areas integrate with past experience and plan a response. Reader report #250.
  Q2.sba({ id: "n12-cortex-03", lec: L, ref: "#overview", src: ["hippo-neuro-Q14"],
    q: "Which of the following statements regarding cerebrum function is TRUE?",
    options: ["The parietal lobe comprises the primary motor cortex and the ventral stream of the visual system", "Occipital seizures often begin with auditory hallucinations and can be triggered by repetitive sounds", "The anterior multimodal association area integrates incoming information with past experience to plan a response", "The function of the neurons in the postcentral gyrus is to send impulses to the spinal cord for motor activity", "The face is mapped most medially on the sensory and motor homunculi"],
    a: 2, why: "The description of the anterior multimodal association area is true. The parietal lobe comprises the somatosensory cortex and the dorsal stream of the visual system. Occipital seizures often begin with visual hallucinations and can be triggered by flashing lights or repeating patterns. The function of the neurons in the precentral gyrus is to send impulses to the spinal cord for motor activity, not the postcentral gyrus; the postcentral gyrus contains the primary somatosensory cortex. The face is mapped more laterally on the sensory and motor homunculi." });

  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: 12 - Neuroanatomy of the Cortex credits the prefrontal cortex with working memory but never names the medial frontal or ventromedial prefrontal cortex. Keying B and C as correct is reasonable, but it rests on treating them as prefrontal subregions, not on anything the note says about them specifically.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 12 - Neuroanatomy of the Cortex , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sata({ id: "n12-cortex-04", lec: L, ref: "#overview", src: ["hippo-neuro-Q48"],
    q: "Which of the following is involved in the formation of memory (multiple correct answers)",
    options: ["Hippocampus", "Medial frontal cortex", "Ventromedial prefrontal cortex", "Amygdala"],
    a: [0, 1, 2, 3], why: "From 12 - Neuroanatomy of the Cortex. Memory is distributed: The hippocampus forms new memories and converts short-term to long-term; bilateral loss (patient H.M.) causes anterograde amnesia. The amygdala, anteromedial to it, has an integral role in emotion, learning and memory. “Medial frontal cortex”. The prefrontal cortex is a multimodal association area responsible for working memory, and association cortex links new input to memories of past experience. All four count." });

  Q2.sba({ id: "n12-cortex-05", lec: L, ref: "#overview", src: ["hippo-neuro-Q49"],
    q: "What type of memory impairments are involved in medial frontal syndrome",
    options: ["Anterograde and retrograde memory", "Utilization behavior", "Abnormal working memory", "Deficient spatial memory"],
    a: 0, why: "Utilization behavior can be found in dorsolateral syndrome, which involves connections between the dorsal lateral prefrontal cortex with the thalamus, hypothalamus, amygdala, and hippocampus. Abnormal working memory can be a result of damaged dorsolateral prefrontal cortex." });

})();
