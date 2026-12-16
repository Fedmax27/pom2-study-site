/* 15.4 Approach to Seizures: Epilepsy Cases · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w15-epilepsy-cases";
  Q2.sba({ id: "n15-epilepsy-cases-01", lec: L, ref: "#review",
    q: "Nadia, 19, collapsed while standing in a hot crowded bus. She felt lightheaded and sweaty, her vision greyed out, witnesses saw a few seconds of stiffening with two or three jerks, and she was fully oriented within a minute. What happened?",
    options: ["Syncope with a few convulsive movements", "A focal seizure spreading to both sides", "A generalized tonic-clonic seizure", "A nonepileptic (functional) attack triggered by stress at work", "Hypoglycemia"],
    a: 0, why: "The prodrome (lightheaded, sweaty, greying vision), the standing trigger and the rapid full recovery are syncope's signature; brief stiffening or a few jerks are common in syncope and do not make it a seizure. A tonic-clonic seizure declares itself afterwards: post-ictal confusion and a slow return to baseline." });

  Q2.sba({ id: "n15-epilepsy-cases-02", lec: L, ref: "#review",
    q: "Owen, 23, was found on the floor. He bit the side of his tongue, was confused for half an hour, and his shoulder aches. His girlfriend heard a cry, then rhythmic jerking of all limbs for two minutes. What was the event?",
    options: ["A generalized tonic-clonic seizure", "Syncope with secondary jerks", "A migraine with brainstem aura", "A panic attack with hyperventilation", "Transient global amnesia"],
    a: 0, why: "A lateral tongue bite and half an hour of post-ictal confusion after generalized rhythmic jerking are the discriminators of a tonic-clonic seizure; syncope recovers in moments and spares the tongue. His aching shoulder also needs an x-ray: shoulder pain after a convulsion is a posterior dislocation until proven otherwise." });

  Q2.sba({ id: "n15-epilepsy-cases-03", lec: L, ref: "#review",
    q: "After a single unprovoked tonic-clonic seizure, Owen's EEG shows generalized 3-per-second spike-wave discharges. What follows from this result?",
    options: ["He meets the definition of epilepsy, and starting a drug is reasonable", "Nothing changes: epilepsy still requires a second unprovoked seizure more than a day after the first", "The EEG must be repeated sleep-deprived before any conclusion is drawn", "The discharge pattern proves a focal structural lesion", "He should have an MRI before any diagnosis is made"],
    a: 0, why: "Epilepsy is two unprovoked seizures more than 24 hours apart — or ONE unprovoked seizure with a high chance of recurrence. Generalized spike-wave on the EEG marks exactly that high recurrence risk, so he already meets the definition and offering treatment is reasonable. Focal findings, by contrast, would send him to MRI for a structural cause." });

  Q2.sba({ id: "n15-epilepsy-cases-04", lec: L, ref: "#review",
    q: "Why does it matter whether a seizure has a focal onset rather than a generalized one? Pick the best summary.",
    options: ["Focal onset means look for a structural lesion, and it changes drug choice and prognosis", "Focal seizures are always milder, so treatment can wait", "Only generalized seizures ever need medication", "Focal onset rules out surgery as an option", "The distinction matters only for driving rules and the length of the driving restriction"],
    a: 0, why: "An aura or an asymmetric start means focal onset, and focal onset means a localized piece of cortex is misfiring: MRI to find the structural lesion, drugs chosen for focal epilepsy, a different prognosis, and — if drugs fail — the possibility of resective surgery. The focal/generalized split drives the whole work-up." });

  Q2.sba({ id: "n15-epilepsy-cases-05", lec: L, ref: "#review",
    q: "Mia, 27, takes carbamazepine for focal epilepsy and the combined oral contraceptive pill. She wants to plan a pregnancy in the next year. Which advice is correct?",
    options: ["Carbamazepine can make the pill fail; start folic acid before conception and keep her seizure medication", "She should stop carbamazepine as soon as the test is positive", "The pill blocks carbamazepine, so her seizures will worsen first", "Anti-seizure drugs are safe only if started after the first trimester", "She must switch to barrier contraception for good, because no hormonal pill ever works in a woman with epilepsy"],
    a: 0, why: "Enzyme-inducing drugs such as carbamazepine and phenytoin speed the clearance of contraceptive hormones, so the pill can fail. Planning means folic acid before conception and a medication review — but never simply stopping the anti-seizure drug, because uncontrolled convulsions endanger mother and fetus more than the medication does." });

  Q2.sba({ id: "n15-epilepsy-cases-06", lec: L, ref: "#review",
    q: "After a witnessed first convulsion, Jake, 31, complains only that he cannot move his right shoulder, which is held locked in internal rotation. What must be excluded?",
    options: ["Posterior shoulder dislocation", "Rotator cuff tendinopathy", "A first attack of multiple sclerosis", "Todd's paresis of the arm", "Clavicle fracture"],
    a: 0, why: "The violent contraction of a tonic-clonic seizure drives the humeral head posteriorly — a dislocation that is easy to miss because the AP film can look near-normal. Shoulder pain or restriction after a convulsion is a posterior dislocation until proven otherwise; ask for the axillary or scapular-Y view." });
})();
