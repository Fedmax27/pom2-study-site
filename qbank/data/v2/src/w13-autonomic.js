/* 13.12 Autonomic Nervous System · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-autonomic";
  Q2.sba({ id: "n13-autonomic-01", lec: L, ref: "#review", src: ["hippo-neuro-Q31"],
    q: "A 7 year old boy is only able to produce tears from his left eye following a tooth abscess from a long-standing infection. The infection spreads along the nerves of the ANS. Which of the following nerve pathways is possibly affected to result in his symptoms?",
    options: ["CN III", "CN IV", "CN V1", "CN V2", "CN V3"],
    a: 3, why: "Post-synaptic parasympathetics for lacrimal gland innervation travels with V2." });

  // flag: Pupillary constrictor fibres pass through the ciliary ganglion (CN III, short ciliary nerves), and dilator fibres are sympathetic from the superior cervical ganglion; neither relays in the otic ganglion, which serves the parotid. The key (A and B) stands. See 12 - Autonomic Nervous System .
  Q2.sata({ id: "n13-autonomic-02", lec: L, ref: "#review", src: ["module-neuro-Q291"],
    q: "A 7 year old boy has a tooth abscess from a long-standing infection. The infection spreads following the nerves to the pterygopalatine ganglion. Which of the following functions may be impaired? (select all that apply)",
    options: ["Lacrimation", "Nasal Cavity Mucosal Secretions", "Pupillary Constriction", "Pupillary Dilation", "Salivation"],
    a: [0, 1], why: "The lacrimal and nasal cavity mucosa are innervated by post-synaptic secretomotor fibres from the pterygopalatine ganglion. Salivatory secretomotor fibres come from otic and submandibular ganglia. Pupillary constriction parasympathetic fibres and pupillary dilation sympathetic fibres pass through the otic ganglion." });

  // note: LETTER REF; FLAG: The levator palpebrae superioris is skeletal muscle supplied by CN III; only the small superior tarsal muscle is sympathetic. A severed oculomotor nerve therefore paralyses the levator and gives complete ptosis, and the eye rests down and out (abducted, from the unopposed lateral rectus). The lecture note sets this against Horner syndrome: "the levator, on CN III, still works" in Horner, so its ptosis is milder ( 12 - Autonomic Nervous System ). The module keys only E, which is true, but B and C are also true of a complete CN III lesion.
  Q2.sba({ id: "n13-autonomic-03", lec: L, ref: "#review", src: ["module-neuro-Q292"],
    q: "A knife wound has severed the oculomotor nerve in a 45-year-old man. Which of the following conditions will occur because of this injury?",
    options: ["Constricted pupil", "Abduction of the eyeball", "Complete ptosis", "Impaired lacrimal secretion", "Paralysis of the ciliary muscle"],
    a: 4, why: "The oculomotor nerve carries parasympathetic fibres to the ciliary and sphincter papillae ciliary muscles; thus, a lesion of the oculomotor nerve leads to ciliary muscle paralysis and a dilated pupil. The other options: Constricted pupil: The oculomotor nerve carries parasympathetic fibres to the ciliary and sphincter papillae ciliary muscles; thus, a lesion of the oculomotor nerve leads to ciliary muscle paralysis and a dilated pupil. Abduction of the eyeball: The abducens nerve supplies the lateral rectus, which is an abductor of the eye and thus would be unaffected. Complete ptosis: The elevator palpebral superiors inserts on the tarsal plate in the upper eyelid, which is innervated by sympathetic fibres, which don't run with oculomotor. Thus, a lesion of the oculomotor nerve does not cause complete ptosis. Impaired lacrimal secretion: Secretomotor fibres for lacrimal secretion come through the pterygopalatine ganglion. Thus, severance of the oculomotor nerve has no effect of lacrimal secretion." });

  // note: LETTER REF
  Q2.sba({ id: "n13-autonomic-04", lec: L, ref: "#review", src: ["module-neuro-Q293"],
    q: "A 37-year-old man presents to the ED via ambulance after a direct blow to the head. Radiographs show a fracture of the floor of the middle cranial cavity, causing severance of the greater petrosal nerve. Which of the following conditions could be produced by this injury?",
    options: ["Increased lacrimal gland secretion", "Loss of taste sensation in the anterior tongue", "Dryness in the nose and palate", "Decreased parotid gland secretion", "Loss of sensation in the pharynx"],
    a: 2, why: "The greater petrosal nerve carries parasympathetic (pre-synaptic) fibres which are secretomotor fibres, to the lacrimal glands and mucous glands in the nasal cavity. Thus,a lesion in the greater petrosal nerve causes dryness in the nose and palate and decreased lacrimal secretion. The other options: Increased lacrimal gland secretion: The greater petrosal nerve carries parasympathetic (pre-synaptic) fibres which are secretomotor fibres, to the lacrimal glands and mucous glands in the nasal cavity. Thus,a lesion in the greater petrosal nerve causes dryness in the nose and palate and DECREASED lacrimal secretion. Loss of taste sensation in the anterior tongue: The lingual nerve carries taste sensation fibres from the anterior 2/3 of the tongue. Decreased parotid gland secretion: The lesser petrosal nerve carries secretomotor fibres to the otic ganglion destined for the parotid gland. Loss of sensation in the pharynx: Sensation of the pharynx is carried by the glossopharyngeal nerve." });

  // note: LETTER REF
  Q2.sba({ id: "n13-autonomic-05", lec: L, ref: "#review", src: ["module-neuro-Q294"],
    q: "A 51 year-old woman traveling across Canada can see the beautiful blue sky with white clouds but is unable to focus on her face in the mirror. Her lack of accommodation results from compression or lesion of which of the following muscles?",
    options: ["Ciliary muscle", "Dilator pupillae", "Sphincter pupillae", "Tarsal muscle"],
    a: 0, why: "Accommodation occurs with contraction of the ciliary muscles and is mediated by parasympathetic fibres running within the oculomotor nerve. The other options: Dilator pupillae: The dilator pupillae dilates the pupil Sphincter pupillae: The sphincter pupillae constricts the pupil Tarsal muscle: The levator palpebral superiors inserts on the tarsal smooth muscle plate in the upper eyelid and skin of the upper eyelid and opens the eye by elevating the upper eyelid." });

  Q2.sata({ id: "n13-autonomic-06", lec: L, ref: "#review", src: ["module-neuro-Q295"],
    q: "A 71-year-old man suffers from a known benign tumor at the foramen ovale. Which of the following nerve fibres could be injured by this condition.",
    options: ["Post-synaptic parasympathetic fibres", "Taste fibres from the anterior tongue", "General somatic afferent fibres", "Pre-synaptic parasympathetic fibres", "General somatic efferent fibres"],
    a: [2, 4], why: "Taste fibres and pre-synaptic parasympathetic fibres travelling to the submandibular ganglion from CN VII through Chorda Tympani join up with the lingual branch of V3 after it exits the foramen ovale and thus will be unaffected. The mandibular division of trigeminal nerve carries general somatic afferent fibres from the temple, cheek, mandible, lip, lower jaw region and general somatic efferent fibres to the muscles of mastication." });

})();
