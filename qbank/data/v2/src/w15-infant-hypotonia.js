/* 15.7 Approach to the Infant with Hypotonia · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w15-infant-hypotonia";
  Q2.sba({ id: "n15-infant-hypotonia-01", lec: L, ref: "#acute", src: ["hippo-neuro-Q76"],
    q: "Part 1 of 2: Tom Paris presents with complaints of foot drop and difficulty swallowing. On history it is discovered that the weakness has been progressively getting worse over a number of months, and on physical examination you discover signs of atrophy, fasciculations, hyperreflexia, and spasticity. There is no evidence of sensory, bladder, or coordination issues. These findings are consistent in both the cervical and the lumbosacral regions. You order an MRI and are able to rule out any structural causes for these symptoms. What is your most likely diagnosis?",
    options: ["MS", "ALS", "Radiculopathy", "Spondylosis", "Dermatomyositis"],
    a: 1, why: "ALS can be diagnosed when you have a consistent history of relatively isolated motor symptoms which are progressive, exam demonstrates a combination of LMN and UMN signs in at least two regions (without prominent extra-motor involvement), and other investigations have ruled out other explanations for the symptoms." });

  Q2.sba({ id: "n15-infant-hypotonia-02", lec: L, ref: "#acute", src: ["hippo-neuro-Q79"],
    q: "A 3 month old female presents with low tone and mildly dysmorphic features. On examination she has appropriate strength for her age, brisk reflexes, and fisted hands, and no signs of muscle atrophy. Where does this lesion localize to?",
    options: ["Upper motor neuron", "Lower motor neuron", "Both upper and lower motor neuron", "Connective tissue disorder"],
    a: 0, why: "Hypotonia without associated weakness in an infant is a sign of upper motor neuron localization. All other findings presented are also consistent with this. By the time the child with an upper motor neuron issue becomes 2-3 years old, the hypotonia will transition to hypertonia." });

  Q2.sba({ id: "n15-infant-hypotonia-03", lec: L, ref: "#acute", src: ["hippo-neuro-Q81"],
    q: "What is the most common cause of cerebral palsy?",
    options: ["Lack of oxygen to the brain", "Infections during pregnancy", "Traumatic brain injury", "Genetic factors"],
    a: 0, why: "Lack of oxygen to the brain, either in utero, or during or shortly after birth, is the most common cause of cerebral palsy. This can occur for various reasons, such as complications during labor and delivery, or a congenital heart defect that impairs blood flow to the brain. Possible risk factors for cerebral palsy include infections during pregnancy, traumatic brain injury, and genetic factors." });

  Q2.sba({ id: "n15-infant-hypotonia-04", lec: L, ref: "#acute", src: ["workbook-neuro-Q86"],
    q: "Which of the following statements regarding cerebral palsy is true?",
    options: ["In terms of quality of life, children generally rate slightly lower than parents", "Diagnosed after the age of 8", "99% of children with abnormal motor signs at their first birthday will outgrow findings by the 7th year", "Many children with non-specific motor findings in infancy will evolve to a clear CP pattern by the age of 2 years", "Increased birth weight is a risk factor"],
    a: 3, why: "Every distractor is the correct fact with a number or direction flipped: “In terms of quality of life, children generally rate…” — parents generally rate quality of life slightly lower than children do (the reverse of the option) “Diagnosed after the age of 8” — CP is diagnosed after the age of 2, not 8 “99% of children with abnormal motor signs at their f…” — 50%, not 99%, of children with abnormal motor signs at their first birthday will outgrow the findings by age 7 “Increased birth weight is a risk factor” — decreased birth weight is the risk factor" });

  Q2.sba({ id: "n15-infant-hypotonia-05", lec: L, ref: "#acute", src: ["workbook-neuro-Q87"],
    q: "Prader-Willi Syndrome and Angelman Syndrome are both associated with deletions of the same bands from the long arm of chromosome 15. However, the physical expression associated with each disorder is very different. This is an example of:",
    options: ["Imprinting", "Mitochondrial inheritance", "Mendelian inheritance", "Heteroplasmy"],
    a: 0, why: "Imprinting. The same locus produces two different diseases depending on which parent contributed it: Angelman syndrome — paternal uniparental disomy 15 (2 copies from father, none from mother) Prader-Willi syndrome — maternal uniparental disomy 15 (2 copies from mother, none from father) Uniparental disomy arises from one or more nondisjunction events in the gametes." });

  Q2.match({ id: "n15-infant-hypotonia-06", lec: L, ref: "#exam",
    q: "Floppy infants. For each infant, choose central or the most likely peripheral cause.",
    options: ["Central hypotonia (brain)", "Spinal muscular atrophy", "Infant botulism", "Congenital myotonic dystrophy", "Acute sepsis or meningitis"],
    items: [
      { q: "A 6-week-old with sleepy, poor interaction, global delay, upslanting eyes, normal strength against gravity and brisk reflexes.", a: 0 },
      { q: "A 4-month-old who is alert and smiling and follows faces, but can't lift his arms or legs against gravity, has absent reflexes and tongue fasciculations.", a: 1 },
      { q: "A 3-month-old fed honey last week, now constipated, with ptosis, a weak cry and descending weakness.", a: 2 },
      { q: "A newborn with breathing and feeding failure at birth; her mother can't release her grip after a handshake.", a: 3 },
      { q: "A 5-week-old who was well yesterday and today is suddenly floppy, feeding poorly and febrile.", a: 4 }
    ],
    why: "Central hypotonia: sleepy, globally delayed, strength preserved, reflexes normal or brisk, often dysmorphic. Peripheral: alert with normal cognition, weak against gravity, reflexes reduced or absent, often facial, feeding and breathing problems — spinal muscular atrophy (tongue fasciculations), infant botulism (honey, constipation, descending weakness), congenital myotonic dystrophy (inherited from the mother — examine her). Acute floppiness in a previously well infant is an emergency, most often infection." });

  Q2.sba({ id: "n15-infant-hypotonia-07", lec: L, ref: "#acute",
    q: "An 8-week-old is brought in suddenly limp and hard to rouse. What comes first?",
    options: ["ABCDE, including a bedside glucose (D for dextrose)", "An EMG", "Genetic testing for spinal muscular atrophy, the commonest cause of acute floppiness", "A creatine kinase", "An outpatient pediatric neurology referral within the month"],
    a: 0, why: "Acute floppiness is an emergency. Start with ABCDE — including Dextrose, checking and correcting glucose — then hunt for sepsis or meningitis (the commonest cause), stroke or seizure, electrolyte, thyroid or adrenal problems, volvulus or necrotizing enterocolitis, toxins, metabolic crises (ammonia) and non-accidental trauma." });

  Q2.sba({ id: "n15-infant-hypotonia-08", lec: L, ref: "#workup",
    q: "A 7-month-old is alert, weak against gravity, with absent reflexes. Which blood test is most useful in sorting out a muscle disease?",
    options: ["Creatine kinase", "Ammonia", "TSH", "Serum lactate level", "Karyotype"],
    a: 0, why: "In a peripheral (weak, alert) floppy infant, creatine kinase is elevated in most muscle diseases, such as the muscular dystrophies, and normal in spinal muscular atrophy or neuropathy. Ammonia and metabolic tests are for encephalopathic or acutely ill infants; karyotype and brain imaging for central hypotonia." });
})();
