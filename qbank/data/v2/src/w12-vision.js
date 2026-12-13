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

})();
