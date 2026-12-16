/* 12.11 Orbital Anatomy · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w12-orbit";
  Q2.sba({ id: "n12-orbit-01", lec: L, ref: "#bony-orbit", src: ["hippo-neuro-Q42"],
    q: "If the optic nerve is damaged, which affected artery can lead to blindness?",
    options: ["Middle meningeal artery", "Central retinal artery", "Supratrochlear artery", "Dorsal nasal artery", "Posterior ciliary artery"],
    a: 1, why: "The central retinal artery and vein runs within the sheath of the optic nerve." });

  Q2.sba({ id: "n12-orbit-02", lec: L, ref: "#bony-orbit", src: ["workbook-neuro-Q10"],
    q: "Which of the following is true regarding rods?",
    options: ["They have higher visual acuity than cones", "They are responsible for colour vision", "They are found primarily in the fovea", "They are more sensitive to light than cones", "Their function is tested using a Snellen eye chart"],
    a: 3, why: "Rods are more sensitive to light than cones, hence \"night vision\". Every other option is a cone property: Cones have higher visual acuity, are responsible for colour vision, and are what the Snellen chart tests. The fovea contains primarily cones; the peripheral retina contains primarily rods." });

  // note: LETTER REF
  Q2.sba({ id: "n12-orbit-03", lec: L, ref: "#bony-orbit", src: ["workbook-neuro-Q103"],
    q: "<p>A 15-year-old boy can read a book only when he holds it out as far as his arm reaches. When he brings it close to his face, the print blurs. Distant objects look clear.</p><p>His eyeballs are too __________, so you prescribe __________ lenses, as he has __________.</p>",
    options: ["Long, diverging, myopia", "Short, converging, hyperopia", "Long, diverging, hyperopia", "Short, converging, myopia", "Short, magnifying, presbyopia"],
    a: 1, why: "Near print blurs and distance is clear, so his near vision is the problem: he is far-sighted (hyperopia). The eyeball is too short, so light from a near object would come into focus behind the retina. A converging (plus) lens adds focusing power and brings the image forward onto the retina. A myopic eye is the opposite: too long, clear up close, blurred at a distance, and corrected with a diverging (minus) lens. A myope would bring the book closer, not push it away. So a long eye with diverging lenses can't go with hyperopia, and a short eye with converging lenses can't go with myopia. “Short, magnifying, presbyopia” is excluded by age: presbyopia is the lens stiffening with age, usually after 40, not a 15-year-old's problem." });

  // note: LETTER REF
  Q2.sba({ id: "n12-orbit-04", lec: L, ref: "#bony-orbit", src: ["workbook-neuro-Q12"],
    q: "How would vision be affected if a pituitary tumor compressed the optic chiasm?",
    options: ["Loss of left visual field bilaterally", "Loss of right visual field bilaterally", "Loss of vision in left eye", "Loss of temporal vision bilaterally", "Loss of nasal vision bilaterally"],
    a: 3, why: "Fibres from the nasal half of each retina — which see objects in the temporal visual fields — are the ones that cross at the optic chiasm. Disrupting them therefore produces bitemporal hemianopsia (loss of temporal vision bilaterally). The nasal-retina/temporal-field inversion is the whole trick, and is why “Loss of nasal vision bilaterally” is the trap." });

  // note: LETTER REF
  Q2.sba({ id: "n12-orbit-05", lec: L, ref: "#bony-orbit", src: ["workbook-neuro-Q14"],
    q: "Damage to the inferior temporal lobe is more likely to cause which of the following visual deficits?",
    options: ["Difficulty in perception of objects", "Difficulty in recognizing spatial locations", "Difficulty in recognition of objects", "Both “Difficulty in perception of objects” and “Difficulty in recognition of objects”", "All of the above"],
    a: 3, why: "This requires the dorsal and ventral streams of vision: Stream Route Function Dorsal — the \"where\" pathway occipital → posterior parietal cortex spatial location, and selecting an appropriate action Ventral — the \"what\" pathway occipital → inferior temporal lobe perception and recognition of objects Because the lesion is in the inferior temporal lobe, the ventral system is damaged, so both perception (“Difficulty in perception of objects”) and recognition (“Difficulty in recognition of objects”) of objects are affected — but spatial location (“Difficulty in recognizing spatial locations”) is spared. Hence both “Difficulty in perception of objects” and “Difficulty in recognition of objects”, not “All of the above”." });

  Q2.sba({ id: "n12-orbit-06", lec: L, ref: "#bony-orbit", src: ["workbook-neuro-Q21"],
    q: "Narrowing of which of the following could result in reduced vision in the left eye (from compression of the optic nerve)?",
    options: ["Left Superior orbital fissure", "Right Supraorbital foramen", "Left Optic Canal", "Right Foramen rotundum", "Left Foramen ovale"],
    a: 2, why: "The left optic nerve carries visual input from the retina to the LGN of the thalamus and travels through the optic canal. The foramen roster, which this question and Q19 between them cover: Superior orbital fissure — CN III, IV, V1, VI Supraorbital foramen — a branch of V1 continues through it Foramen rotundum — V2 Foramen ovale — V3" });

  Q2.sba({ id: "n12-orbit-07", lec: L, ref: "#bony-orbit", src: ["workbook-neuro-Q6"],
    q: "If a person has an eyeball that is too long or a lens that is too round, what is their diagnosis?",
    options: ["Presbyopia", "Presbycusis", "Hyperopia", "Hypercusis", "Myopia"],
    a: 4, why: "Myopia (near-sightedness) means you can only focus on close targets. The reason from the geometry: when objects are close they are larger, and their image can make it all the way to the back of a long eyeball; when far away they are too small to reach the retina of a long eye. The four distractors are two matched pairs — eye vs. ear: Hyperopia — far-sightedness; only distant objects focus Presbyopia — age-related, a stiff lens that cannot adjust to close objects Presbycusis — age-related hearing loss of high-pitched frequencies Hyperacusis — over-sensitivity to certain noises" });

  Q2.sba({ id: "n12-orbit-08", lec: L, ref: "#bony-orbit", src: ["workbook-neuro-Q7"],
    q: "If a person has an eyeball that is too short or a lens that is too flat, what kind of lenses do they need in their glasses?",
    options: ["Convex", "Concave", "Bifocal", "Divergent", "Trifocal"],
    a: 0, why: "Convex = convergent lenses help focus the light sooner, which is what a far-sighted person needs to see objects close to themselves. Concave = divergent lenses are for the near-sighted. Note that “Concave” and “Divergent” name the same lens, as do A and \"convergent\"." });

})();
