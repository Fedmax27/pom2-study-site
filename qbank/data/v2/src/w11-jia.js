/* 11.4 Juvenile Idiopathic Arthritis · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w11-jia";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q39, new-msk-Q40, new-msk-Q41, new-msk-Q42, new-msk-Q43, new-msk-Q44
  Q2.sba({ id: "m11-jia-01", lec: L, ref: "#diagnosis", src: ["hippo-msk-Q33"],
    q: "5 year old girl fell on the playground. Xray showed a fracture in the proximal humerus, 100% displacement in the plane of the joint. What would be the preferred treatment?",
    options: ["Put on a sling", "Physiotherapy", "Closed reduction and casting", "Emergency surgery"],
    a: 0, why: "Young kid, so lots of ability to remodel naturally, only needs slight traction using a sling. There are positive factors for bone remodeling (more than 2 years of growth remaining, defect in plane of joint)" });

  Q2.sba({ id: "m11-jia-02", lec: L, ref: "#diagnosis", src: ["hippo-msk-Q72"],
    q: "What type of JIA is not commonly associated with asymptomatic uveitis?",
    options: ["Oligoarticular JIA", "Polyarticular JIA", "Enthesitis related arthritis", "Systemic onset JIA"],
    a: 2, why: "In all other types of JIA, uveitis is a serious yet asymptomatic complication that can potentially lead to blindness ( essential that children get regular screening done). However, in enthesitis related JIA, uveitis is markedly painful (aka symptomatic) and red!" });

  Q2.sba({ id: "m11-jia-03", lec: L, ref: "#diagnosis", src: ["module-msk-Q142"],
    q: "Sarah is a 3 year old girl who presents of a 3 month history of pain and swelling in her right knee and left ankle. You suspect childhood arthritis. What is the most likely subtype?",
    options: ["juvenile idiopathic arthritis, oglioarthritis", "polyarticular juvenile chronic arthritis", "pauciarticular juvenile rheumatoid arthritis", "systemic arthritis"],
    a: 0, why: "Reflects current nomenclature/classification criteria in use Most likely subtype to presetn at this age with large joint involvement is oligiarticular JIA" });

  Q2.case({ id: "m11-jia-04", lec: L, ref: "#diagnosis", src: ["module-msk-Q143", "module-msk-Q144", "module-msk-Q145", "module-msk-Q146"],
    stem: "Sarah is a 3 year old girl who presents of a 3 month history of pain and swelling in her right knee and left ankle.",
    parts: [
      { type: "sba", ref: "#diagnosis",
        q: "You refer Sarah to a rheumatologist while waiting for the appointment. What is the most important Next Step you can do an addition to testing for antinuclear antibodies?",
        options: ["rheumatoid factor", "ESR", "CRP", "Refer to ophthalmologist"],
        a: 3, why: "In oligoarthrits, most common extraarticular manifestation is uveitis affecting up to 20% of this group of patients. It is \"silent\" meaning no red eye, no photophobia etc so request regular slit lamp screening examinations." },
      { type: "sba", ref: "#diagnosis",
        q: "To initially manage their symptoms the most appropriate first-line medication you would prescribe is",
        options: ["Ibuprofen", "Naproxen", "Tylenol", "Aspirin"],
        a: 1, why: "The most commonly prescribed NSAID to treat inflammatory arthritis in children is Naprosyn, it is twice daily dosing and is available in a liquid format making it suitable for young children." },
      { type: "sba", ref: "#diagnosis",
        q: "Sarah is seen and followed by Rheumatology over the next two years she develops arthritis in both knees ankles and wrists. The most common Second Line agent used in childhood arthritis is",
        options: ["Prednisone", "Sulfasalazine", "Methotrexate", "hydroxychloroquine"],
        a: 2, why: "In extended oligoarticular JIA or in polyarticular JIA, the first DMARD of choice is methotrexate" },
      { type: "sata", ref: "#diagnosis",
        q: "Known complications of childhood arthritis include (select all that apply)",
        options: ["Leg length discrepancy", "Micrognathaia", "Vision impairment"],
        a: [0, 1, 2], why: "Nd “Vision impairment”. Given the effect of arthritis on the growing skeleton, with knee involvement and \"hyperemia\" to the area, a leg length discrepancy can develop. Similarly, with temporomandibular joint involvement the growth of the mandible can be affected producing small jaw. Finally, uvieits can lead to visual impairment if untreated or in treatment refractory cases" },
    ],
  });

  // flag: The module's own stem stops at involve... ; it is copied as written.
  Q2.sba({ id: "m11-jia-05", lec: L, ref: "#diagnosis", src: ["module-msk-Q147"],
    q: "Sarah is a 3 year old girl who presents of a 3 month history of pain and swelling in her right knee and left ankle.\nSarah's mother asks you if Sarah will outgrow her arthritis. You tell her in children who have chronic arthritis with a few joints involve...",
    options: ["arthritis never continues into adulthood", "in more than 80% of patients arthritis resolve before adulthood", "in approximately 50% of the arthritis resolved before adulthood", "it always continues into adulthood"],
    a: 2, why: "Even in the \"mildest\" form of childhood arthritis (oligoarthritis) subtype, when patients are followed, at least 50% of patients will have had to seek medical attention for arthritis treatment as an adult" });

})();
