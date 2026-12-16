/* 13.11 Neuroradiology · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w13-neuroradiology";
  Q2.sba({ id: "n13-neuroradiology-01", lec: L, ref: "#resolution", src: ["hippo-neuro-Q50"],
    q: "Which of the following will appear white/bright on a T2-weighted MRI",
    options: ["CSF", "White matter", "Grey matter", "Skull", "Optic tract"],
    a: 0, why: "Fluid is white on T2 – weighted MRI, which could indicate CSF, edema, etc." });

  Q2.sba({ id: "n13-neuroradiology-02", lec: L, ref: "#resolution", src: ["hippo-neuro-Q51"],
    q: "Which of the following would be the most effective in diagnosing an aortic dissection",
    options: ["MRI", "CT with contrast", "CT without contrast", "Ultrasound", "Radiography"],
    a: 3, why: "Ultrasound has a very high temporal resolution, which is useful in visualizing the dissection flap and blood flow." });

  Q2.sata({ id: "n13-neuroradiology-03", lec: L, ref: "#resolution", src: ["module-neuro-Q78"],
    q: "The technologist performing an outpatient MRI on a 39 year-old male with 3 month onset of progressive unilateral sensorineural hearing loss contacts you at your workstation. They suspect that they see a small lesion in the right cerebellopontine angle and asks whether any additional steps are necessary. What techniques could you use to better resolve this intracranial abnormality on MRI?",
    options: ["Administer gadolinium contrast", "Use an alternate MR sequence", "Increase scan duration to maximize x-ray penetration"],
    a: [0, 1], why: "Certain types of tissues have different appearances on T1 and T2 sequences. Therefore, when assessing a lesion on an MRI, it is helpful to assess the signal intensity on both sequences. When a lesion is seen on an MR, it is helpful to see if it enhances with gadolinium. Enhancement of a lesion helps with the differential diagnosis of that lesion." });

  Q2.sba({ id: "n13-neuroradiology-04", lec: L, ref: "#resolution", src: ["module-neuro-Q79"],
    q: "An 11 year old male with 3 day history of fever presents to your rural hospital at 0300 AM with a four-hour history of increasing dysphagia. Physical exam is positive for fever, and significant apprehension including refusal to speak or lay flat. You suspect epiglottitis. Which imaging strategy would you recommend?",
    options: ["Transfer by ambulance to tertiary center for emergent MRI", "CT with contrast as the first case in the morning", "Page on-call CT tech for STAT CT with contrast", "Neck radiograph in the emergency department", "Direct inspection with tongue depressor or laryngoscope, radiation is contraindicated in pediatric patients"],
    a: 3, why: "With this patient being unable to lie flat, you have to consider imaging modalities where the patient does not have to lie flat. With both the MRI and the CT, the patient has to lie flat. With an Xray, the patient does not have to lie flat. Epiglottitis can be suspected based on Xray results. Direct inspection via laryngoscope can also allow for the diagnosis. However, the last option is not correct because Xrays are not \"contraindiated in pediatric patients\". Xrays can be used to diagnose conditions in pediatric patients (being aware that Xray exposure should be minimized if possible in everyone)." });

  // flag: The key restates the option and stops.; FLAG: The notes do not cover this question's load-bearing fact; the reasoning is from general principles and should be checked against the lecture or the facilitator.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 13 - Neuroradiology , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n13-neuroradiology-05", lec: L, ref: "#resolution", src: ["workbook-neuro-Q131"],
    q: "Which of the following imaging modalities is considered the gold standard for diagnosing hydrocephalus?",
    options: ["Computed Tomography (CT)", "Magnetic Resonance Imaging (MRI)", "X-Ray", "Ultrasound"],
    a: 1, why: "MRI. See hydrocephalus . From Neuroradiology. Diagnosing hydrocephalus means showing the enlarged ventricles and their cause (an obstruction to CSF flow or over-production). MRI has the best contrast resolution (+++) of the modalities in the lecture, with fluid dark on T1, bright on T2 and CSF suppressed on FLAIR - so it shows the ventricles, the obstructing lesion and the periventricular edema best, without radiation. “Computed Tomography (CT)” fails as the gold standard: CT is the fast, widely available first look when ICP is up, at the cost of lower contrast resolution and radiation. “X-Ray” fails: a plain x-ray shows bone, not ventricles. “Ultrasound” fails: ultrasound sees the ventricles only through an open fontanelle in infants - a screen, not the standard." });

  // note: LETTER REF
  Q2.sba({ id: "n13-neuroradiology-06", lec: L, ref: "#resolution", src: ["workbook-neuro-Q27"],
    q: "Which of the following is true regarding CT scans?",
    options: ["CT scans are better than MRI's for looking at brain parenchyma", "CT scans are rarely used to look for cranial bleeds", "CT scans are better than MRI's at imaging the posterior fossa", "Acute bleeds have high attenuation (are bright) on CT", "Grey matter is darker than white matter on CT"],
    a: 3, why: "The denser the material, the brighter it is on CT. Blood is much denser than water because it contains dense globin molecules — so acute bleeds are bright. And the corollary worth knowing: as blood ages and the globin degrades, it loses its bright white appearance, becoming isodense and eventually hypodense relative to the brain. That is the basis for dating a bleed. “CT scans are better than MRI's at imaging the poster…” is false for an anatomical reason: the posterior fossa is difficult to see clearly on CT because the petrous bone is very thick." });

  Q2.match({ id: "n13-neuroradiology-07", lec: L, ref: "#mri",
    q: "MRI sequences. For each finding, choose the sequence that shows it best.",
    options: ["T1 with gadolinium", "T2", "FLAIR", "Diffusion-weighted imaging with ADC", "Susceptibility-weighted imaging (SWI)"],
    items: [
      { q: "Tiny old microbleeds scattered through the brain of a patient with long-standing hypertension.", a: 4 },
      { q: "An acute ischemic stroke 90 minutes old, bright on one sequence and dark on its matching map.", a: 3 },
      { q: "Multiple sclerosis plaques next to the ventricles, made easy to see by suppressing the bright CSF.", a: 2 },
      { q: "A ring-enhancing metastasis after contrast is given.", a: 0 }
    ],
    why: "T1 shows anatomy and gadolinium enhancement; T2 shows pathology (water white — edema and CSF bright); FLAIR is T2 with CSF suppressed, ideal for lesions next to the ventricles; DWI bright with ADC dark is true restricted diffusion, as in acute stroke; SWI shows blood products, including microbleeds." });

  Q2.sba({ id: "n13-neuroradiology-08", lec: L, ref: "#choosing",
    q: "A 3-week-old has a rapidly growing head and a bulging fontanelle. Which first imaging test best balances what you need to see against risk?",
    options: ["Cranial ultrasound through the open fontanelle", "CT head", "MRI of the brain under general anesthesia, for the best detail", "Skull x-ray", "Cerebral angiography"],
    a: 0, why: "Choose the modality that resolves what you need with the least harm. An open fontanelle is an acoustic window: ultrasound shows the ventricles with no radiation and no sedation, and is ideal for following hydrocephalus over time. CT adds radiation; MRI gives the best contrast but is slow and needs the infant still." });

  Q2.sba({ id: "n13-neuroradiology-09", lec: L, ref: "#case",
    q: "Mohan, 66, had sudden vertigo and then collapsed. His non-contrast CT shows a bright, dense basilar artery. What is the next imaging step?",
    options: ["CT angiogram to confirm the occlusion and plan thrombectomy", "MRI in the morning", "Repeat non-contrast CT in 24 hours to see if an infarct appears", "Carotid Doppler ultrasound to look for the source of the embolus", "Lumbar puncture"],
    a: 0, why: "A hyperdense basilar artery is clot in the vessel. CT angiogram — contrast boosting contrast resolution — confirms the basilar occlusion and maps it for thrombectomy, which in the lecture's case sent the patient home on day 1. Waiting for MRI loses brain; Dopplers don't image the basilar." });
})();
