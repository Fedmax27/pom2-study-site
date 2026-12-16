/* 15.12 Pediatric Ophthalmology · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w15-pediatric-ophthalmology";
  // note: LETTER REF; FLAG: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: 08 - Pediatric Ophthalmology names retinoblastoma and congenital cataract as causes of leukocoria but does not mention retinopathy of prematurity. That part is from general principles; verify it before relying on it.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 08 - Pediatric Ophthalmology , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n15-pediatric-ophthalmology-01", lec: L, ref: "#amblyopia", src: ["hippo-neuro-Q114"],
    q: "Which of the following is associated with a white light reflex (leukocoria) in a child ?",
    options: ["Cataract", "Retinoblastoma", "Retinopathy of prematurity", "All of the above"],
    a: 3, why: "From 08 - Pediatric Ophthalmology. A white reflex (leukocoria) means something white sits behind the pupil or in front of it, so anything opacifying the path of light can cause it. The lecture names retinoblastoma (the retinal cause that must not be missed) and congenital cataract (an anterior cause). Retinopathy of prematurity produces it when advanced disease leaves a scarred or detached retina. “Cataract”, “Retinoblastoma”, “Retinopathy of prematurity” are each a cause, so “All of the above” is right. Any abnormal red reflex in a child needs urgent ophthalmology referral. Remember the one benign mimic: an off-axis light (~15°) can reflect off the optic nerve and look white." });

  Q2.sba({ id: "n15-pediatric-ophthalmology-02", lec: L, ref: "#amblyopia", src: ["hippo-neuro-Q115"],
    q: "Which of the following is an indication for referral to a pediatric ophthalmologist? Pick all that apply",
    options: ["Nystagmus", "Constant deviation", "Occasional deviation for a month", "Both “Nystagmus” and “Constant deviation” only", "“Nystagmus”, “Constant deviation” and “Occasional deviation for a month”"],
    a: 3, why: "A referral to an ophthalmologist is indicated if occasional deviation lasts beyond 3-4 months" });

  // flag: The photo was missing; it is restored from the source's Week 16 questions. The question tests the red reflex, not MAiD: 08 - Pediatric Ophthalmology (Week 15) teaches leukocoria as retinoblastoma until proven otherwise, immediate referral, and asking the family for old photographs, and says a physiologic white reflex is not dismissed without a full eye exam. Re-filed to Week 15 with that lecture; key unchanged. Reader reports #477, #476.
  Q2.sba({ id: "n15-pediatric-ophthalmology-03", lec: L, ref: "#amblyopia", src: ["hippo-neuro-Q97"],
    q: "<p>A 2-year old boy is brought into your family practice clinic for the well baby visit. With the ophthalmoscope you see a white pupillary reflex in his right eye; the left reflex is red. Which steps are most appropriate?</p><p>(i) Make an urgent referral to ophthalmology</p><p>(ii) Start topical steroid eyedrops immediately</p><p>(iii) Ask the parents for previous close-up photos of his eyes for comparison</p><p>(iv) Refer to optometry for a more extensive eye exam</p><p>(v) Reassure the parents that this is self-limiting and he will grow out of it</p><p>(vi) Try the ophthalmoscope from a different angle and reassess</p>",
    options: ["i, ii, vi", "i, iii", "ii, iv, v", "v, vi"],
    a: 1, why: "This is leukocoria, a white reflex, in the right eye. 08 - Pediatric Ophthalmology (Week 15): a white reflex is retinoblastoma until proven otherwise, so refer to ophthalmology urgently (i), and ask the family to bring old photographs (iii). A physiologic white reflex, from light about 15° off axis catching the optic nerve head, is not dismissed without referral and a full eye exam, so reassurance (v) and re-checking from another angle (vi) are wrong. Topical steroids (ii) are not a primary care treatment for this, and optometry (iv) delays the urgent referral." });

  // note: LETTER REF
  Q2.sba({ id: "n15-pediatric-ophthalmology-04", lec: L, ref: "#amblyopia", src: ["workbook-neuro-Q112"],
    q: "Strabismic amblyopia is due to:",
    options: ["A difference in refraction between the eyes; the eye with poor vision is suppressed.", "A deprivation of vision in one eye due to a cataract.", "Misalignment of the two eyes.", "A lesion in the occipital lobe.", "A defect in the optic nerve causing blindness in one eye."],
    a: 2, why: "Strabismus is misalignment of the two eyes, typically from lack of coordination of the extraocular muscles. Amblyopia is a type of cortical blindness — one eye is not represented in the visual cortex, and the patient never develops higher-order visual functions such as binocular vision and depth perception. In strabismic amblyopia the two combine: because the eyes are misaligned, vision from one eye is suppressed to prevent double vision, and the bad eye loses its representation in the visual cortex. If the critical period passes without realignment, the cortex is no longer plastic and the patient stays blind in that eye even if the eye itself is restored to normal. Treatment: patch the \"good\" eye to force use of the bad one and strengthen its extraocular muscles; surgery may be required to realign the eye. Note “A difference in refraction between the eyes; the eye…” is refractive amblyopia and “A deprivation of vision in one eye due to a cataract.” is deprivation amblyopia — different subtypes, not wrong facts." });

  // flag: The key reads only "From lectures".
  Q2.sba({ id: "n15-pediatric-ophthalmology-05", lec: L, ref: "#amblyopia", src: ["workbook-neuro-Q113"],
    q: "You are evaluating a patient for double vision. You notice the patient's right eye is always pointing towards their nose. You describe this eye as being:",
    options: ["Esotropic", "Esophoric", "Exotropic", "Exophoric", "Hypertropic"],
    a: 0, why: "Esotropia refers to an in-turned eye ( eso- = inward, -tropia = a manifest deviation). Exo- is outward; a -phoria is a latent deviation that only appears when fusion is broken, which is why “Esophoric” and “Exophoric” are wrong even with the right direction." });

  Q2.sba({ id: "n15-pediatric-ophthalmology-06", lec: L, ref: "#amblyopia", src: ["workbook-neuro-Q13"],
    q: "A cataract in one eye that develops early in childhood that is not fixed during the critical period leads to which of the following?",
    options: ["Strabismus", "Stereopsis", "Amblyopia", "Hemianopsia", "Macular degeneration"],
    a: 2, why: "Amblyopia means cortical blindness. When one eye is deprived of input — for example by a cataract — the other eye gradually takes over all of the cortical representation. If the abnormality is not reversed during the critical period, permanent cortical blindness develops. Stereopsis — the word for depth perception (a normal function, not a deficit) Strabismus — the eyes are not properly aligned Hemianopsia — decreased vision or blindness in half the visual field, usually on one side of the vertical midline" });

})();
