/* 10.7 Understanding and Managing Chronic Pain · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w10-chronic-pain";
  Q2.sba({ id: "m10-chronic-pain-01", lec: L, ref: "#pathway", src: ["hippo-neuro-Q5"],
    q: "Which of the following statements regarding chronic neuropathic pain is FALSE?",
    options: ["Individuals affected often adopt pain-avoidant behaviours", "Pain is often perceived as being out of proportion and persistent despite resolution of the original injury", "Decreased sleep and appetite are common somatic symptoms of chronic pain-associated depression", "An individual with chronic neuropathic pain often describes their pain as sharp and stabbing in various locations", "Descending pain modulation pathways like norepinephrine and serotonin have reduced activity"],
    a: 3, why: "Chronic neuropathic pain can present similarly to nociceptive pain, but is generally described as having a burning, electrical, or pins and needles numbness quality." });

  Q2.sba({ id: "m10-chronic-pain-02", lec: L, ref: "#pathway", src: ["hippo-neuro-Q6"],
    q: "Jerry has had chronic long-standing back pain longer than you have been in practice. He had injured his back in a workplace incident over 20 years ago. You took him on from his now-retired previous family physician, who had always told Jerry to avoid bending his back to avoid aggravating the pain and injury further. Jerry considers himself a good patient and has always followed his doctor’s orders exactly as instructed, but is frustrated as he feels he has limited a significant portion of his life due to his injury. Which of the following statements should you NOT say to Jerry?",
    options: ["“I am truly sorry for all of the years you have suffered with your pain, and I am here to help”", "“Exercising and stretching your back may help you reduce your pain”", "“Your pain indicates that there is some ongoing tissue damage”", "“How is your mood?”", "“Your pain may actually be due to dysfunction in your brain’s perception of pain”"],
    a: 2, why: "It is likely that Jerry’s back injury healed long ago. His pain does not indicate ongoing tissue damage. It is instead likely due to dysfunction in his pain signal modulation. Exercising and flexibility training may improve his pain. Acknowledging his pain and what he has gone through is a decent thing to do. Many with chronic pain suffer from depression and anxiety and these should not be missed." });

  Q2.sba({ id: "m10-chronic-pain-03", lec: L, ref: "#pathway", src: ["hippo-neuro-Q7"],
    q: "Which of the following statements regarding pharmacologic modalities for managing chronic pain is NOT correct?",
    options: ["Antidepressants often require a higher dose for addressing patient mood disturbances compared to the dose required for addressing pain", "Long-term NSAID requires blood pressure monitoring", "The major side effect associated with anticonvulsant use is sedation", "Some components of the Opioid Risk Tool include family history of substance abuse, age 50-65, and psychological disease", "Cannabis strains with higher CBD:THC ratios may play a beneficial role in pain management"],
    a: 3, why: "The age group at greatest risk for opioid addiction is 16-45. Other risk factors are male, personal or family history of substance abuse, history of preadolescent sexual abuse, and psychological disease." });

  Q2.sba({ id: "m10-chronic-pain-04", lec: L, ref: "#pathway", src: ["hippo-neuro-Q9"],
    q: "Management of chronic pain requires a holistic approach that should involve collaboration with the patient, a multidisciplinary team, and is multimodal. Which of the following statements regarding management is FALSE?",
    options: ["Common components of cognitive behavioural therapy include training in effective communication and use of distraction", "It is best to prescribe pharmacologic agents in a step-wise approach", "Patients may benefit from meditation, which includes breathing and visualization techniques", "Cognitive behavioural therapy can be helpful individually as well as in groups", "Physical management modalities, like transcutaneous nerve stimulation (TENS), tend to provide significant improvement to pain"],
    a: 4, why: "Although they may be helpful for some patients to some degree, physical management modalities tend to only provide modest improvements to chronic pain." });

  Q2.sba({ id: "m10-chronic-pain-05", lec: L, ref: "#modulation",
    q: "Six months after a fully healed ankle fracture, Leah still has burning pain that spreads up her leg, and light touch now hurts. Which mechanism best explains her persistent pain?",
    options: ["Central sensitization: wind-up and weakened descending inhibition", "Ongoing tissue damage and inflammation hidden inside the healed fracture site", "Malingering", "Nociceptive pain from a low-grade infection that the x-rays have missed", "Muscle atrophy from disuse"],
    a: 0, why: "Most chronic pain is neuropathic or centralized: the injury has healed, but repeated input has wound up dorsal horn neurons (NMDA-mediated), sensitized central pathways and weakened descending inhibition, so pain persists and spreads and normal touch hurts. Hurt does not equal harm." });

  Q2.sba({ id: "m10-chronic-pain-06", lec: L, ref: "#non-drug",
    q: "Leah asks which treatment will help her most. Which approach has the best evidence?",
    options: ["An individualized, supervised exercise program", "TENS", "Therapeutic ultrasound", "Low-level laser therapy to the old fracture site", "Complete rest of the leg until the pain has fully settled"],
    a: 0, why: "Active therapy — individualized supervised exercise, yoga, tai chi — breaks the fear-avoidance cycle and has the best evidence. Passive modalities such as TENS, ultrasound and laser barely beat placebo. Rest feeds deconditioning, depression and isolation." });

  Q2.sba({ id: "m10-chronic-pain-07", lec: L, ref: "#drugs",
    q: "For Leah's neuropathic leg pain, which drug class targets the pain itself rather than mood alone?",
    options: ["A tricyclic antidepressant or an SNRI", "A selective serotonin reuptake inhibitor (SSRI)", "A benzodiazepine", "A muscle relaxant", "Long-term oral steroids"],
    a: 0, why: "TCAs (amitriptyline, nortriptyline) and SNRIs (duloxetine) strengthen the descending noradrenergic and serotonergic inhibition of pain, so they treat pain even without depression. SSRIs help mood only. Gabapentinoids are the other neuropathic option; start low and go slow because of sedation." });

  Q2.sba({ id: "m10-chronic-pain-08", lec: L, ref: "#opioids",
    q: "Before starting an opioid for Leah's chronic pain, which step belongs to the 'Should I start?' phase?",
    options: ["Screen with the Opioid Risk Tool and a urine drug screen; stop benzodiazepines", "Prescribe whatever dose it takes to abolish her pain completely, and taper it down later", "Promise she can drive the same day", "Skip the consent discussion, since severe pain makes the benefit obvious to everyone", "Start without any agreement, to build trust"],
    a: 0, why: "START: Should I start — history, Opioid Risk Tool, urine screen, stopping benzodiazepines, a treatment agreement and informed consent; Trial at a low dose, no driving at first; monitor the A's (analgesia, activities of daily living, adverse effects, aberrant behaviour); Restrict in special groups; Terminate for addiction, misuse or no benefit. Success is better function with at least a 30% drop in pain, not zero pain." });
})();
