/* 7.3 Clinical Approach to Non-Mechanical Back & Neck Pain · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w7-non-mechanical-back-neck-pain";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q110, new-msk-Q111, new-msk-Q112, new-msk-Q182, new-msk-Q183, new-msk-Q190, new-msk-Q191
  Q2.sba({ id: "m7-non-mechanical-back-neck-pain-01", lec: L, ref: "#cord", src: ["module-msk-Q37"],
    q: "A 73 year old patient comes in complaining of chronic neck and back pain. Over the last 3 months, this seems to be radiating down the right arm into the thumb and index finger. The pain is not severe. She finds that she’s been dropping things lately (she’s broken several dishes!). She’s otherwise well (no significant cardiac or respiratory history, no history of diabetes). She’s noticed an increased frequency of urinary incontinence lately, and has had a UTI ruled out with a urinalysis and culture. Which of the following managements would be most appropriate here?",
    options: ["Acetaminophen for neck and arm pain", "MRI cervical spine", "Repeat urinalysis and culture", "X-ray cervical spine with flexion/extension views", "X-ray right arm/hand"],
    a: 1, why: "Obviously a physical exam may sway you more in one direction than another here, but the critical features here are neck pain, radiation into the arm, loss of dexterity and urinary incontinence. All of these should make you wonder about possible cervical myelopathy, for which an MRI is the most appropriate investigation." });

  Q2.case({ id: "m7-non-mechanical-back-neck-pain-02", lec: L, ref: "#cord", src: ["new-msk-Q66", "new-msk-Q67"],
    stem: "A 45-year-old woman, a construction worker who smokes half a pack a day, has had 2 weeks of acute, severe, sharp low back pain (R>L) that began lifting a heavy box. It is worse with walking and with standing after prolonged sitting, slightly better with naproxen, and radiates down the right leg to the shin. On the red flag screen she reports only tingling down the right lateral leg and dorsal foot. She stands slightly forward flexed, is diffusely tender over the right lumbar region, resists forward flexion and extension because of pain, and has mild weakness of right ankle dorsiflexion and toe extension.",
    parts: [
      { type: "sba", ref: "#cord",
        q: "Which nerve root is most likely affected?",
        options: ["L3", "L4", "L5", "S1"],
        a: 2, why: "The session concludes L5 radiculopathy, presumably from degenerative disc disease (spondylosis). Tingling over the lateral leg and dorsal foot is the L5 sensory territory, and dorsiflexion and toe extension are L5 muscles in the root table; pain shooting down one leg with a neurological deficit is a problem to the side (a root), not the centre. L3 supplies hip flexion, knee extension and hip adduction, with sensation at the medial knee; none of these is affected. L4 gives the patellar reflex, knee extension and the medial malleolus; it shares dorsiflexion, but not toe extension or the dorsal foot. S1 gives plantar flexion, the ankle reflex and the lateral heel; her weakness is in dorsiflexion and toe extension." },
      { type: "sba", ref: "#cord",
        q: "Assuming a paracentral disc herniation, at which disc level is it most likely?",
        options: ["L2/L3", "L3/L4", "L4/L5", "L5/S1"],
        a: 2, why: "A lumbar disc herniation affects the nerve of the lower vertebra: an L4/5 herniation affects L5. Lumbar roots exit below their vertebra, and because of the angle they travel, the L4 root has already left by the L4/5 disc, so a paracentral disc catches the traversing L5 root. An L2/3 disc would catch the traversing L3 root. An L3/4 disc would catch L4, the root that gives the patellar reflex and the medial malleolus. An L5/S1 disc would catch S1: plantar flexion, the ankle reflex, the lateral heel." },
    ],
  });

  Q2.case({ id: "m7-non-mechanical-back-neck-pain-03", lec: L, ref: "#cord", src: ["new-msk-Q69", "new-msk-Q70"],
    stem: "The woman above improved after about 7 months and felt fine until yesterday, when her back \"went out\" standing from a chair. Since then the pain is severe and radiates down both legs to the toes with paraesthesiae. This morning she has trouble walking, urinary dribbling and cannot feel the toilet paper when she wipes. No fever, constitutional symptoms, trauma, night pain or morning stiffness. She needs help onto the table; knee extension is 4/5 and dorsiflexion and toe extension 3/5 bilaterally. Digital rectal exam: limited voluntary contraction. She is asking for pain medication and an antibiotic for a urinary tract infection.",
    parts: [
      { type: "sba", ref: "#cord",
        q: "Which of the following is the most likely diagnosis?",
        options: ["Recurrent L5 radiculopathy", "Cauda equina syndrome", "Lumbar spinal stenosis", "Cystitis with mechanical back pain"],
        a: 1, why: "Cauda equina syndrome with acute onset. She has the neurological red flags for the lower back: bilateral progressive weakness, saddle anaesthesia (cannot feel the toilet paper), urinary dysfunction (dribbling, i.e. overflow from retention) and reduced anal tone on rectal exam. A central disc compressing the whole cauda equina is a problem to the centre . A root lesion is one-sided and spares the bladder and saddle; her deficit is bilateral with sphincter involvement. Stenosis causes neurogenic claudication eased by bending forward, with no bladder change, and develops over months, not overnight. The dribbling is from loss of bladder control, not infection: there is no dysuria, and the saddle anaesthesia and weakness are neurological." },
      { type: "sba", ref: "#cord",
        q: "What is the most appropriate next step?",
        options: ["A urine culture and an antibiotic for UTI", "Send to the ER now and call spine surgery", "An outpatient lumbar MRI within six weeks", "An oral opioid and review in one week"],
        a: 1, why: "This is an emergency. Leg weakness and urinary incontinence began this morning: don't wait. Send her straight to the emergency department, calling ahead to describe the case and request spine surgery involvement. Cauda equina syndrome needs an urgent MRI and decompression, ideally within 48 hours. Treating the bladder symptoms as an infection misses the compression causing them. Suspected cauda equina is a red-flag indication for an urgent MRI, not an outpatient one. Analgesia alone delays decompression while the deficit progresses." },
    ],
  });

  Q2.case({ id: "m7-non-mechanical-back-neck-pain-04", lec: L, ref: "#cord", src: ["new-msk-Q73", "new-msk-Q74", "new-msk-Q75"],
    stem: "A 73-year-old retired accountant with hypertension, diabetes and bilateral hip replacements for osteoarthritis has long-standing neck pain, worse over 2-3 weeks: a constant dull ache with sharp pangs, sore heavy shoulders, pain down both arms, worse with neck movement in any direction. For 2 weeks he has felt \"off\", with poor appetite, fatigue and some flushing. For 2 months his hands have been numb and tingling; his arms feel weak; he has noticed urinary incontinence and feels \"drunk\" when walking. Exam: stands forward flexed with a wide-based, unsteady gait, limited neck range of motion, arms ~4/5, hands feel \"weird\". Reflexes: reduced at biceps and brachioradialis, normal triceps, increased at knees and ankles; mildly increased right plantar flexor tone with an upgoing right toe.",
    parts: [
      { type: "sba", ref: "#cord",
        q: "Which of the following is the most likely diagnosis?",
        options: ["Bilateral C5-C6 radiculopathy", "Cervical myelopathy", "Facet-mediated mechanical neck pain", "Bilateral rotator cuff tendinopathy"],
        a: 1, why: "Cervical myelopathy: compression of the cervical cord, of any cause, a serious problem to the centre . Below the level he has the cord signs: loss of hand dexterity (numb, weird hands), urinary incontinence and gait and balance change (wide-based, \"drunk\"), with hyperreflexia, increased tone and an upgoing toe in the legs. The reduced biceps and brachioradialis reflexes do point to C5-C6 roots, but roots cannot explain the brisk leg reflexes, upgoing toe, incontinence or ataxic gait. Mechanical neck pain has no neurological signs, and his malaise and flushing are red flags. Shoulder tendinopathy causes pain with movement and no neurological change." },
      { type: "sba", ref: "#cord",
        q: "What does the combination of reduced biceps and brachioradialis reflexes with brisk knee and ankle reflexes indicate?",
        options: ["Root signs at the lesion, cord signs below", "A peripheral neuropathy affecting all four limbs", "Bilateral L5 radiculopathy from lumbar stenosis", "A primary muscle disease of the shoulder girdle"],
        a: 0, why: "In cervical myelopathy the roots at the level of the compression can be compromised, so it presents like a radiculopathy at that level (here C5-C6: reduced biceps and brachioradialis), while the cord is compromised too, so it presents like a spinal cord injury below the lesion (upper motor neuron signs: hyperreflexia, spasticity, upgoing toe). A neuropathy lowers reflexes everywhere; it does not make the legs brisk. A lumbar root lesion lowers leg reflexes, and cannot explain arm findings. Muscle disease does not produce hyperreflexia, an upgoing toe or sensory change." },
      { type: "sba", ref: "#cord",
        q: "Suppose his cord compression is caused by an epidural abscess. What is the usual management?",
        options: ["Antibiotics plus surgical drainage", "Oral antibiotics, review in two weeks", "A soft cervical collar and physiotherapy", "Epidural steroid injection at the affected level"],
        a: 0, why: "His flushing, malaise and diabetes raise infection, and compression can come from anything that takes up space, an abscess included. An epidural abscess requires urgent management: usually antibiotics plus surgical decompression and drainage, after an urgent MRI. Oral antibiotics alone, with a delay, leave the cord compressed. Collar and physiotherapy are for mechanical neck pain without red flags. An epidural steroid injection is a next step for refractory radiculopathy, not for infection." },
    ],
  });

  // flag: Built from the Schulich Reviews high-yield slide on lumbar spinal stenosis; checked against the upper-year note 03.2 - Clinical Approach to Non-Mechanical Back & Neck Pain.
  Q2.sba({ id: "m7-non-mechanical-back-neck-pain-05", lec: L, ref: "#cord", src: ["reviews-msk-Q2"],
    q: "A 72-year-old man has burning and tingling in both legs after walking a block. He finds he can walk further leaning on a shopping cart. When he stops, sitting relieves the symptoms, but only after several minutes. Pedal pulses are normal. What is the most likely diagnosis?",
    options: ["Peripheral arterial claudication", "Lumbar spinal stenosis", "Cauda equina syndrome", "Facet arthropathy", "Piriformis syndrome"],
    a: 1, why: "Lumbar central stenosis: legs > back, burning/tingling, aggravated by walking and relieved by forward flexion (cart, uphill). Relief with rest is slower than in vascular claudication, which settles within minutes of stopping. It is a nerve root problem (the cord ends at L1) and there are no bowel or bladder features, which separates it from cauda equina." });

  // flag: Built from the Schulich Reviews high-yield slide on lumbar disc herniation level; checked against the upper-year note 03.2 - Clinical Approach to Non-Mechanical Back & Neck Pain.
  Q2.sba({ id: "m7-non-mechanical-back-neck-pain-06", lec: L, ref: "#cord", src: ["reviews-msk-Q3"],
    q: "A 44-year-old man develops back pain radiating down his leg after lifting a box. MRI shows a posterolateral disc herniation at L4-L5. Which finding is most expected?",
    options: ["Reduced patellar reflex", "Weak ankle plantar flexion", "Weak great toe extension", "Numb lateral heel", "Reduced Achilles reflex"],
    a: 2, why: "Lumbar nerves exit below their own vertebra, so a posterolateral L4-L5 herniation compresses the L5 root. L5: dorsum of foot (1st-3rd webspace), extension of the great toe. The patellar reflex is L4; plantar flexion, the lateral heel and the Achilles reflex are S1." });

  // flag: Built from the Schulich Reviews high-yield slide on cervical myelopathy; checked against the upper-year note 03.2 - Clinical Approach to Non-Mechanical Back & Neck Pain.
  Q2.sba({ id: "m7-non-mechanical-back-neck-pain-07", lec: L, ref: "#cord", src: ["reviews-msk-Q4"],
    q: "A 64-year-old woman has 6 months of worsening clumsiness doing up buttons and an unsteady gait. She has wasting of the intrinsic hand muscles, hyperreflexia in all four limbs and new urinary incontinence. What is the most appropriate next step?",
    options: ["Nerve conduction studies for carpal tunnel", "Physiotherapy with a trial of oral NSAIDs", "Cervical epidural steroid injection", "Cervical MRI and urgent spine referral", "Flexion-extension cervical x-rays alone"],
    a: 3, why: "This is cervical stenosis with cord compression (cervical spondylotic myelopathy): reduced dexterity, intrinsic hand wasting, gait change, urinary symptoms and UMN signs below the level. Unlike lumbar stenosis it is a cord problem, so confirm with MRI and refer urgently for decompression." });

  // flag: Built from the Schulich Reviews high-yield slide on spondylolysis; checked against the upper-year note 03.2 - Clinical Approach to Non-Mechanical Back & Neck Pain.
  Q2.sba({ id: "m7-non-mechanical-back-neck-pain-08", lec: L, ref: "#cord", src: ["reviews-msk-Q5"],
    q: "A 16-year-old gymnast has low back pain that is worse when she arches her back. Imaging shows a defect of the pars interarticularis of L5 without slippage. What is the diagnosis?",
    options: ["Spondylosis", "Degenerative spondylolisthesis", "Vertebral compression fracture", "Facet arthropathy", "Spondylolysis"],
    a: 4, why: "Spondylolysis is a fracture of the pars interarticularis, typical of young athletes who repeatedly extend the back (gymnasts, football players, weightlifters), and it can progress to spondylolisthesis. Spondylosis is degenerative disc disease plus facet arthropathy. (The review slide labels this entity \"spondylosis\"; the inherited note calls it spondylolysis, which is the standard term.)" });

})();
