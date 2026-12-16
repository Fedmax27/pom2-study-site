/* 15.8 Non-Mendelian Genetics: Mitochondrial and Triplet Repeat Disorders · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w15-non-mendelian-genetics";
  // SKIPPED (pairing/unkeyed/free): new-neuro-Q71, new-neuro-Q72, new-neuro-Q73, new-neuro-Q74, new-neuro-Q75, new-neuro-Q76
  Q2.sba({ id: "n15-non-mendelian-genetics-01", lec: L, ref: "#mito-basics", src: ["hippo-neuro-Q83"],
    q: "What are the potential complications of a mitochondrial disorder?",
    options: ["Seizures", "Difficulty swallowing", "Heart problems", "All of the above"],
    a: 3, why: "All of the above. People with mitochondrial disorders may be at risk for a range of potential complications, including seizures, difficulty swallowing, and heart problems. These complications can vary depending on the specific type and severity of the disorder, and may require treatment to manage." });

  // note: LETTER REF
  Q2.sata({ id: "n15-non-mendelian-genetics-02", lec: L, ref: "#mito-basics", src: ["hippo-neuro-Q84"],
    q: "You suspect your patient has a mitochondrial disorder. You decide to run several test to confirm your suspicions. Which of the following findings would you expect, that make a mitochondrial disorder more likely? Select all that apply.",
    options: ["Increased blood lactate", "Decreased CSF lactate", "Mitochondrial DNA and nuclear mitochondrial gene panels return positive", "MRI/MRS showing basal ganglia changes and increased muscle atrophy"],
    a: [0, 2, 3], why: "“Increased blood lactate”, “Mitochondrial DNA and nuclear mitochondrial gene pan…”, and “MRI/MRS showing basal ganglia changes and increased…” - “Decreased CSF lactate” is false, as CSF lactate is likely to be high with mitochondrial disorders" });

  Q2.sba({ id: "n15-non-mendelian-genetics-03", lec: L, ref: "#mito-basics", src: ["hippo-neuro-Q85"],
    q: "A patient presents with symptoms of a neurodegenerative disorder, including movement problems, cognitive decline, and behavioral changes. They have a family history of similar symptoms, and genetic testing reveals a mutation in the HTT gene. What is the most likely diagnosis?",
    options: ["Alzheimer's disease", "Parkinson's disease", "Huntington's disease", "Amyotrophic lateral sclerosis (ALS)"],
    a: 2, why: "The patient's symptoms, family history, and genetic test results are all consistent with a diagnosis of Huntington's disease. This is a neurodegenerative disorder caused by a mutation in the HTT gene, which leads to the death of nerve cells in the brain and the symptoms of the condition. In contrast, Alzheimer's disease is a disorder that affects memory and cognitive function, Parkinson's disease affects movement, and ALS affects muscle function." });

  Q2.sba({ id: "n15-non-mendelian-genetics-04", lec: L, ref: "#mito-basics", src: ["hippo-neuro-Q86"],
    q: "How many repeats is considered diagnostic for Huntington disease in the HTT gene?",
    options: [">30", ">40", ">50", ">60"],
    a: 1, why: "40 is the cutoff for being diagnostic of Huntington Disease." });

  Q2.sba({ id: "n15-non-mendelian-genetics-05", lec: L, ref: "#mito-basics",
    q: "Celine has a mitochondrial DNA point mutation causing hearing loss and diabetes. Which of her relatives could have inherited it from her?",
    options: ["All of her children, sons and daughters, but only her daughters can pass it on", "Only her sons", "Only her daughters, and none can pass it on", "None of her children, because mitochondrial point mutations always arise sporadically", "Half her children, like an autosomal dominant trait"],
    a: 0, why: "mtDNA point mutations are inherited from the mother: the egg carries many mitochondria, while sperm mitochondria are few and lost at fertilization. Her sons and daughters can all inherit it, but only daughters transmit it. How severely each child is affected varies with heteroplasmy, the threshold effect and the bottleneck. Large mtDNA deletions and duplications, by contrast, are usually sporadic." });

  Q2.sba({ id: "n15-non-mendelian-genetics-06", lec: L, ref: "#hd-genetics",
    q: "Arthur developed Huntington disease at 48. His son, Dan, developed it at 26 with a much larger CAG repeat. What explains Dan's earlier and more severe disease?",
    options: ["Anticipation: the unstable repeat expanded, especially through the father", "Mitochondrial inheritance from the mother", "A second, unrelated mutation in a different gene that worsens the disease", "Heteroplasmy", "Reduced penetrance"],
    a: 0, why: "Triplet repeat disorders are autosomal dominant and show anticipation: the unstable repeat grows between generations, so onset is earlier and more severe. In Huntington disease the large jumps come through the father. Forty or more CAG repeats in HTT means the disease will develop; 36–39 means it may." });

  Q2.sba({ id: "n15-non-mendelian-genetics-07", lec: L, ref: "#dm1",
    q: "A newborn is floppy and needs breathing support. Her mother has a narrow face, droopy eyelids, cataracts, and can't let go after a handshake. Which inheritance explains the baby's severe form?",
    options: ["Congenital myotonic dystrophy from a CTG expansion inherited from the mother", "Spinal muscular atrophy from autosomal recessive inheritance, with both parents carriers", "Huntington disease through the father", "Prader-Willi syndrome from a deletion on the chromosome inherited from the father", "Infant botulism"],
    a: 0, why: "Myotonic dystrophy type 1 is a CTG expansion in DMPK: myotonia (can't release a grip), a narrow face, ptosis, balding, cataracts and arrhythmias. The severe congenital form — floppy, with breathing and feeding failure — follows large expansions passed on by the mother, so examine the mother of any floppy newborn." });
  Q2.case({ id: "n15-non-mendelian-genetics-08", lec: L, ref: "#mito-basics", src: ["new-neuro-Q71", "new-neuro-Q72", "new-neuro-Q73"],
    stem: "<p>45-year-old lady · Complains of involuntary movements in her arms and legs · She has a 15-year-old son who is healthy · Her mother had involuntary movements of her head but was otherwise healthy. Mother died suddenly at the age of 69 from an aortic aneurysm · She undergoes genetic testing for HD. Results: HD, Allele 1: 41, Allele 2: 15.</p>",
    parts: [
      { type: "sba", ref: "#mito-basics", q: "Is her diagnosis confirmed?", options: ["No: 41 repeats sits in the reduced-penetrance range", "Yes: 41 repeats sits in the full-penetrance range", "No: 41 repeats is a premutation, not the disease", "No: her normal 15-repeat allele offsets the other"], a: 1, why: "The HD gene table: 40 or more CAG repeats = full penetrance, \"will develop HD\". With involuntary movements and an allele of 41 she has symptomatic Huntington disease, and a symptomatic test can be ordered by any physician. A reduced penetrance is 36-39 repeats. C a premutation is 27-35 repeats: not at risk of HD, but a child might be. D HD is autosomal dominant: one expanded allele is enough, whatever the other one carries." },
      { type: "sba", ref: "#mito-basics", q: "What is her son's risk of having inherited the expanded CAG repeat allele?", options: ["25%", "100%", "50%", "75%"], a: 2, why: "HD is autosomal dominant and she carries one expanded allele (41) and one normal allele, so each child has a 1 in 2 chance of receiving the expanded one. 25% is the risk to a child of two carriers of a recessive condition, not a dominant one. 100% would need both of her alleles expanded. 75% fits no single-gene pattern from one affected parent." },
      { type: "sba", ref: "#mito-basics", add: "After genetic counseling, her son undergoes pre-symptomatic testing. Results: HD, Allele 1: 15, Allele 2: 15.", q: "Does he have HD? Are his future children at risk of HD?", options: ["No HD, and his future children have no risk", "No HD, but each future child has a 50% risk", "He will develop HD; each child has a 50% risk", "Reduced penetrance; each child has a 25% risk"], a: 0, why: "Both of his alleles carry 15 repeats, in the normal range. He did not inherit his mother's 41-repeat allele, so he will not develop HD, and he has no expanded allele to pass on. B a normal allele cannot pass HD on; only an allele of 27 or more carries any risk to a child. C \"will develop HD\" is 40 or more repeats. D reduced penetrance is 36-39 repeats." },
    ],
    wrap: "41 or more CAG repeats confirms Huntington disease. Each child has a 50% risk, and a son with two normal alleles has no disease and passes none on." });

  // NOTE (classmate): the lecture's gene diagram labels the HD gene "35 or more CAG repeats", while the table in the lecture puts 27-35 at premutation and 36-39 at reduced penetrance. Keyed to the table.
  Q2.sba({ id: "n15-non-mendelian-genetics-11", lec: L, ref: "#mito-basics", src: ["new-neuro-Q74"],
    q: "<p>13-year-old boy is just diagnosed with juvenile HD. He has 65 CAG repeats in the HTT gene. His father is 40 years old, healthy, was found to have 47 repeats in the HD gene.</p><p>What is the explanation of the significant repeat expansion in the son? Why is the father asymptomatic?</p>",
    options: ["Anticipation; the father's 47 is a premutation", "A new mutation; the father's 47 is a premutation", "Anticipation; the father is too young for his onset", "A new mutation; the father is too young for his onset"],
    a: 2, why: "Anticipation: the expanded repeat is unstable and tends to grow as it is passed on, so the son's repeat expanded from 47 to 65, and the larger the repeat, the earlier the onset and the worse the disease: 65 is in the juvenile range of 60-100. The father's 47 is full penetrance, so he will develop HD, but with a smaller repeat his onset is later; the mean age of onset is 35-44 and he is 40. “Anticipation; the father's 47 is a premutation”, B a premutation is 27-35 repeats; 47 is full penetrance. “A new mutation; the father's 47 is a premutation”, D the son's allele came from a father who already carries an expansion, so it is the father's repeat growing, not a new mutation." });

  // NOTE (classmate): the lecture writes "Bold" (bald). Copied as written.
  Q2.case({ id: "n15-non-mendelian-genetics-12", lec: L, ref: "#mito-basics", src: ["new-neuro-Q75", "new-neuro-Q76"],
    stem: "<p>25-year-old male · Complains of several months of weakness and sustained hand muscle spasms and pain while opening jars, toothpaste and turning a key in a keyhole · chronic fatigue and poor exercise tolerance · There is no family history of the same. · Father was diagnosed with cataracts in his 40s and is otherwise healthy. · Examination findings: Unable to relax his hand after squeezing your fingers · Narrow face · Ptosis · Balding</p>",
    parts: [
      { type: "sba", ref: "#mito-basics", q: "Which of the following is the most likely diagnosis?", options: ["Huntington disease", "Myotonic dystrophy", "Mitochondrial disorder", "Juvenile Huntington disease"], a: 1, why: "the lecture reveals myotonia in its myotonic dystrophy section: he cannot relax his hand after a squeeze, with the narrow face, ptosis and balding of the classic form. Huntington disease presents at 35-44 with involuntary movements (chorea) or psychiatric symptoms, not a grip that will not let go. C a mitochondrial disorder can give weakness and exercise intolerance, but it is suspected from 2 or more systems such as brain, eyes, heart or endocrine, and it does not cause myotonia. D juvenile Huntington disease brings rigidity, seizures and cognitive problems with a 60-100 repeat." },
      { type: "sba", ref: "#mito-basics", q: "Which of the following best explains his father's cataracts?", options: ["Mild myotonic dystrophy, from a smaller CTG repeat", "A mitochondrial disorder passed down the male line", "Premutation carrier, which causes cataracts alone", "Congenital myotonic dystrophy that has now improved"], a: 0, why: "the lecture: the mild form, 50-150 CTG repeats, gives cataracts and mild myotonia with onset at 20-70 years. Myotonic dystrophy is autosomal dominant with anticipation, so a father with a mild expansion can pass on a larger one that causes the classic form in his son. The \"no family history\" is only apparent. B mitochondrial DNA passes almost only through the mother. C a premutation (35-49 repeats) gives no clinical signs. D the congenital form (over 1,000 repeats) starts at birth with hypotonia and respiratory failure; a healthy father with cataracts at 40 does not fit." },
    ],
    wrap: "Grip myotonia, ptosis and a narrow face are myotonic dystrophy. A father with only early cataracts has a mild form with a smaller CTG repeat." });

})();
