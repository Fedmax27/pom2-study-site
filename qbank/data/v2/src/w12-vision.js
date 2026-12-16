/* 12.12 Neurophysiology: Vision · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-vision";
  Q2.sba({ id: "n12-vision-01", lec: L, ref: "#eye", src: ["hippo-neuro-Q39"],
    q: "A patient presents with bitemporal hemianopia. What is the most probable lesion?",
    options: ["Pituitary tumor", "MCA stroke", "PCA stroke", "Right optic nerve injury"],
    a: 0, why: "Pituitary tumors tend to compress the optic chiasm, affecting the temporal visual fields which are crossing there." });

  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 11 - Neurophysiology of Vision , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n12-vision-02", lec: L, ref: "#eye", src: ["hippo-neuro-Q46"],
    q: "Which component of the eye is responsible for accommodation",
    options: ["The lens and ciliary muscles", "The iris and pupil", "The ciliary muscle and pupil", "The pupil and cornea", "The posterior chamber and fovea"],
    a: 0, why: "From 11 - Neurophysiology of Vision. Accommodation is the lens changing shape to keep the image focused on the retina. The ciliary muscles change its shape through the suspensory fibres. When they contract, the lens rounds up for near vision. When they relax, the lens flattens for distance. “The iris and pupil”: the iris and pupil control how much light enters (the pupillary light reflex), not focus. “The ciliary muscle and pupil”: only half right. The pupil constricts along with accommodation (both are driven by CN III through the ciliary ganglion) but does no focusing itself. “The pupil and cornea”: light passes through the cornea first, but the lecture gives the focusing change to the lens. “The posterior chamber and fovea”: the fovea receives the image, and the posterior chamber is a fluid space." });

  // flag: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 11 - Neurophysiology of Vision , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n12-vision-03", lec: L, ref: "#eye", src: ["hippo-neuro-Q47"],
    q: "Which of the following eye pathology is caused by increased intra-ocular pressure compressing axons of retinal ganglion cell",
    options: ["cataract", "Horner syndrome", "Macular degeneration", "Glaucoma", "Myopia"],
    a: 3, why: "From 11 - Neurophysiology of Vision. The lecture defines glaucoma as raised intraocular pressure compressing the axons of retinal ganglion cells, the axons that form the optic nerve. It takes peripheral vision first, giving \"tunnel vision\". ( 06 - Monocular Vision Impairment refines this: glaucoma is the optic neuropathy itself, and it can occur at normal pressure.) “cataract” fails: cataract is clouding of the lens from misfolded proteins. “Horner syndrome” fails: Horner syndrome is a sympathetic-chain lesion (ptosis, miosis, anhidrosis), not a pressure problem. “Macular degeneration” fails: macular degeneration is deposits or new vessels under the fovea, distorting central vision. “Myopia” fails: myopia is a refractive error." });

  Q2.match({ id: "n12-vision-04", lec: L, ref: "#pathways",
    q: "Visual field defects. For each lesion, choose the resulting field defect.",
    options: ["Blindness of the right eye", "Bitemporal hemianopia", "Left homonymous hemianopia", "Right homonymous hemianopia", "Normal visual fields"],
    items: [
      { q: "Optic neuritis of the right optic nerve.", a: 0 },
      { q: "A pituitary adenoma pressing up on the optic chiasm.", a: 1 },
      { q: "A stroke in the right occipital cortex around the calcarine sulcus.", a: 2 },
      { q: "A tumour compressing the left optic tract.", a: 3 }
    ],
    why: "Nasal retinal fibres — which see the temporal fields — cross at the chiasm, so each hemisphere sees the opposite visual field. An optic nerve lesion blinds that eye; a chiasmal lesion takes both temporal fields; any lesion behind the chiasm (optic tract, radiation, V1) gives a contralateral homonymous hemianopia." });

  Q2.sba({ id: "n12-vision-05", lec: L, ref: "#retina",
    q: "Agnes, 74, has macular degeneration damaging her fovea. Which ability will she lose most?",
    options: ["Sharp central detail and colour, such as reading and recognizing faces", "Night vision", "Detection of movement at the edges of vision", "Her pupillary light reflex", "Peripheral vision in dim light, such as walking at dusk without stumbling"],
    a: 0, why: "The fovea holds only cones with small receptive fields: colour and the sharpest vision, but poor in dim light. Losing it ruins reading and face recognition while peripheral, rod-rich vision — sensitive to light, colourless and blurry — continues." });

  Q2.sba({ id: "n12-vision-06", lec: L, ref: "#streams",
    q: "After a stroke in the inferior temporal lobes, Victor can describe the shape and colour of objects and walk around obstacles, but can't recognize his wife's face until she speaks. Which stream is damaged?",
    options: ["Ventral 'what' stream", "Dorsal 'where/action' stream", "The optic tract", "The lateral geniculate nucleus", "The superior colliculus"],
    a: 0, why: "The ventral 'what' stream runs from V1 to inferior temporal cortex and identifies objects and faces; its lesions cause visual agnosia and prosopagnosia. The dorsal stream to parietal cortex handles motion and visually guided reaching; its lesions cause motion blindness and optic ataxia." });

  Q2.sba({ id: "n12-vision-07", lec: L, ref: "#eye",
    q: "Ben, 12, struggles to read the board at school but reads books easily. Which lens corrects him?",
    options: ["A concave (diverging) lens for myopia", "A convex (converging) lens for hyperopia", "A cylindrical lens, because this pattern is early presbyopia", "No lens: this is normal", "A convex lens for myopia"],
    a: 0, why: "Unable to see far but fine near is myopia: the eye focuses distant light in front of the retina, so a concave (diverging) lens moves the focus back. Hyperopia — trouble seeing near — is corrected with a convex lens." });
})();
