/* neuro-w14: bundled from qbank/data/v2/src/ by qbank/tools/bundle_v2.py. Edit the src files, not this one. */

/* 14.1 Approach to Stroke · Neuro · engine v2 (2026-12-12). Spec: qbank/WRITING.md */
(function () {
  const L = "w14-stroke";

  Q2.sba({ id: "n14-stroke-01", lec: L, ref: "#definitions", src: ["new-neuro-Q20"],
    q: "<p>Gurpreet Sandhu, 66, a retired machinist with hypertension, had 40 minutes of slurred speech and a clumsy right hand at lunch. Two hours later in the ED he feels back to normal and his neurological exam is normal. His non-contrast CT head is normal. An MRI the next morning shows a small bright area on diffusion-weighted imaging in the left corona radiata.</p><p>Which diagnosis best fits his episode?</p>",
    options: ["Minor ischemic stroke", "Transient ischemic attack", "Focal seizure with Todd's paresis", "Migraine aura with weakness", "Hypoglycemic episode"],
    a: 0,
    why: "A TIA is defined by tissue, not only by time: brief focal ischemic symptoms, typically under an hour, <b>without infarction on imaging</b>. His symptoms resolved, but the diffusion-weighted MRI shows <b>acute infarction</b>, so this is a <b>minor ischemic stroke</b>. <b>Transient ischemic attack</b> is the tempting answer because the deficit lasted under an hour and recovered fully; the MRI is the detail that changes it. <b>Todd's paresis</b> follows a seizure and fades gradually over hours, and a <b>migraine aura</b> marches slowly and is more typical of young women. Either way, his work-up and secondary prevention are the same as for any stroke." });

  Q2.sba({ id: "n14-stroke-02", lec: L, ref: "#definitions",
    q: "<p>Josée Tremblay, 71, takes apixaban for atrial fibrillation and took her morning dose 3 hours ago. She arrives 70 minutes after the sudden onset of left face and arm weakness with left neglect. Her non-contrast CT shows no hemorrhage, and her CTA shows a proximal right middle cerebral artery occlusion. CT perfusion shows a small area in the right insula with almost no blood flow, surrounded by a much larger area of the right frontal and parietal lobes where flow is reduced but not absent.</p><p>What does the larger surrounding area mean for her treatment?</p>",
    options: ["It can still be saved, so she should go for clot extraction now", "It is already dead, so no reperfusion treatment will help", "It is kept alive by collaterals, so she can safely be observed", "It is too large to reperfuse safely, so treatment is withheld", "It can still be saved, so she should get thrombolysis now"],
    a: 0,
    why: "The surrounding area is the <b>penumbra</b>: stunned but still viable tissue living on collateral flow, which survives only if the artery is reopened in time; the area with almost no flow is the dead core. A small core with a large penumbra (a big <b>mismatch</b>) behind a proximal MCA occlusion is exactly the patient who benefits from <b>thrombectomy</b>. She took apixaban 3 hours ago, so <b>thrombolysis is contraindicated</b>, but that doesn't stop clot extraction. Collaterals only buy time: observing her lets the penumbra join the infarct. A large penumbra is a reason to treat, not to hold back." });

  Q2.sba({ id: "n14-stroke-03", lec: L, ref: "#etiologies", src: ["new-neuro-Q193"],
    q: "<p>Tyler Brooks, 39, rode a roller coaster four days ago and has had a sharp ache at the back of his neck ever since. This morning he developed sudden vertigo and vomiting. He has a right ptosis with a small right pupil, loss of pain and temperature sensation on the right side of his face and on his left arm and leg, and clumsy right finger-to-nose testing. BP 138/84, pulse 76 and regular. He has no vascular risk factors.</p><p>What is the most likely cause of his stroke?</p>",
    options: ["Right vertebral artery dissection", "Left vertebral artery dissection", "Right internal carotid artery dissection", "Left internal carotid artery dissection", "Basilar artery thrombosis from atherosclerosis"],
    a: 0,
    why: "His signs are a <b>right lateral medullary</b> syndrome: vertigo and vomiting, a right Horner syndrome, loss of pain and temperature on the right face and left body (<b>crossed findings</b>) and right limb ataxia. Brainstem signs in the face and the Horner syndrome sit on the side of the lesion, and the lateral medulla is fed by the vertebral artery, so this is the <b>right vertebral artery</b>; neck pain after a roller coaster makes <b>dissection</b> the mechanism (an intimal tear forms a thrombus). A left vertebral lesion would put the Horner syndrome and facial loss on the left. Carotid dissection also causes neck pain and a Horner syndrome, but its strokes are anterior circulation, with cortical signs. Basilar atherosclerosis is unlikely with no risk factors and doesn't explain the neck pain." });

  Q2.sba({ id: "n14-stroke-04", lec: L, ref: "#etiologies", src: ["workbook-neuro-Q128", "workbook-neuro-Q129", "workbook-neuro-Q130"],
    q: "<p>Harold Kowalski, 70, right-handed, woke on Monday with a weak, numb left arm. On Tuesday his wife noticed he had shaved only the right side of his face and had left his left arm out of his sweater. On Wednesday he began speaking fluently but in nonsense, and now he cannot follow a one-step command or repeat a phrase. His left biceps reflex is brisk. BP 146/88, pulse 96 and irregular.</p><p>Which explanation best fits his deficits?</p>",
    options: ["Several emboli from the heart, in both hemispheres", "One embolus from the heart, in the right middle cerebral artery", "Emboli from a right internal carotid stenosis, in the right hemisphere", "A lacunar infarct in the right internal capsule", "Watershed infarcts from low blood pressure"],
    a: 0,
    why: "Localize each finding. Left arm weakness with a brisk reflex (upper motor neuron, so the right precentral gyrus or its fibres) and <b>left neglect</b> (half-shaved face, left sleeve ignored) are right hemisphere. <b>Fluent nonsense</b> with poor comprehension and repetition is a Wernicke-type aphasia, which in a right-handed man is the <b>left temporal lobe</b>. Lesions in both hemispheres, arriving stepwise over days, are <b>multifocal</b>, and the top diagnosis to rule out is <b>cardioembolic stroke</b>; his irregular pulse suggests atrial fibrillation. One right MCA embolus, or emboli from the right carotid, can't explain the aphasia. A lacune gives neither neglect nor aphasia, and watershed infarcts need hypotension." });

  Q2.sba({ id: "n14-stroke-05", lec: L, ref: "#mimics", src: ["new-neuro-Q190"],
    q: "<p>Edna Fraser, 70, has type 2 diabetes treated with insulin and gliclazide, hypertension, and an old right MCA stroke that left her left hand slightly clumsy. At 06:30 her husband heard a thud and found her on the floor with a drooping left face, a weak left arm and leg, and slurred speech; she had been well 10 minutes earlier. EMS reaches her at 06:50: BP 168/90, pulse 88 and regular, capillary glucose 2.1 mmol/L (4.0–7.0).</p><p>What is the most appropriate next step?</p>",
    options: ["Give IV dextrose, then re-examine her deficit", "Start thrombolysis once a CT rules out bleeding", "Go straight to CT angiography for thrombectomy", "Load an anti-seizure drug for Todd's paresis", "Lower her BP before any other treatment"],
    a: 0,
    why: "<b>Hypoglycemia</b> (and hyperglycemia) can cause focal deficits that look exactly like a stroke, especially on top of an <b>old stroke</b>, whose weak side is the first to fail. She takes insulin and a sulfonylurea and her glucose is 2.1: correct it and re-examine her; if the deficit persists, the stroke protocol carries on. That is why EMS always reports the glucose. A glucose under 3 also excludes thrombolysis, so heading straight for treatment is wrong twice over. <b>Todd's paresis</b> needs a seizure, and nothing suggests one. A BP of 168/90 needs no lowering. A sudden deficit is a stroke until proven otherwise, but the mimics (hypoglycemia, seizure, migraine) are checked first." });

  Q2.match({ id: "n14-stroke-06", lec: L, ref: "#territories", src: ["hippo-neuro-Q59", "workbook-neuro-Q84", "reviews-neuro-Q20"],
    q: "<p><b>Stroke territories.</b> For each patient, choose the artery most likely occluded.</p>",
    options: ["Left anterior cerebral artery", "Right anterior cerebral artery", "Left middle cerebral artery", "Right middle cerebral artery", "Left posterior cerebral artery", "Right posterior cerebral artery", "Basilar artery"],
    items: [
      { q: "Bill Ostrowski, 66, has sudden weakness of his right leg, much worse than his right arm. His face, speech and language are normal.", a: 0,
        why: "Leg much worse than arm is the <b>ACA</b> pattern: the ACA supplies the medial motor strip, where the leg is represented. Right-sided weakness means a left-sided lesion." },
      { q: "Agnes Moreau, 79, has a weak left face and arm with a less affected leg. She ignores people who stand on her left and insists the arm in her bed belongs to someone else.", a: 3,
        why: "Neglect and denial of her own arm (anosognosia) are right parietal cortical signs; with face and arm weaker than leg, this is the <b>right MCA</b>." },
      { q: "Sid Kaplan, 58, keeps walking into door frames on his right. Both eyes have lost the right half of the visual field; his strength, sensation and speech are normal.", a: 4,
        why: "An isolated contralateral <b>homonymous hemianopia</b> is the PCA syndrome: the left PCA supplies the left occipital lobe, which sees the right half of the world." },
      { q: "Lucy Fontaine, 71, has sudden vertigo and double vision, numbness of the left side of her face, and loss of feeling in her right arm and leg.", a: 6,
        why: "Eye-movement problems, vertigo and <b>crossed sensory findings</b> (face on one side, body on the other) put the lesion in the brainstem, supplied by the <b>basilar artery</b>." },
    ],
    why: "MCA: face and arm more than leg, plus cortical signs (aphasia on the left, neglect on the right). ACA: leg. PCA: hemianopia. Basilar: brainstem signs, crossed findings, vertigo, ophthalmoparesis. The lesion is opposite the body deficit." });

  Q2.sba({ id: "n14-stroke-07", lec: L, ref: "#arrival",
    q: "<p>Desmond Clarke, 63, a smoker with diabetes, has had two days of on-and-off dizziness. Ninety minutes ago he became suddenly vertiginous, with double vision and slurred speech. He is now drowsy but rousable, with a left sixth nerve palsy, numbness of the left side of his face, weakness of his right arm and leg, and upgoing toes on both sides. His non-contrast CT head is reported as normal. The MRI scanner is booked for the next three hours.</p><p>Which next step will best show whether he has an occlusion that can still be treated?</p>",
    options: ["CT angiogram of the head and neck", "MRI brain with diffusion-weighted imaging", "Lumbar puncture for xanthochromia", "Carotid Doppler ultrasound", "Admission and a repeat CT in 24 hours"],
    a: 0,
    why: "Vertigo, double vision, a sixth nerve palsy, <b>crossed findings</b> (left face, right body), bilateral upgoing toes and drowsiness localize to the brainstem: suspect <b>basilar artery thrombosis</b>. Basilar clots can be missed on a plain CT, leaving patients <b>locked-in</b>, so he needs a <b>CT angiogram</b> now to find the occlusion while it can still be pulled out. MRI is more sensitive for a brainstem infarct, but it shows the damaged brain rather than the blocked artery, and waiting three hours for it costs brainstem. Carotid Dopplers look at the anterior circulation, not the basilar; a lumbar puncture is for suspected subarachnoid hemorrhage; and a repeat CT tomorrow gives up the chance to treat." });

  Q2.sba({ id: "n14-stroke-08", lec: L, ref: "#imaging", src: ["hippo-neuro-Q75", "reviews-neuro-Q4"],
    q: "<p>Fatima Haddad, 58, is brought in by EMS 50 minutes after the sudden onset of right arm weakness and trouble finding words. She takes metformin and ramipril. BP 176/98, glucose 6.2 mmol/L (4.0–7.0), INR 1.0 (0.9–1.2). Her first scan, a non-contrast CT head, is done 15 minutes after arrival.</p><p>Which finding on that scan would by itself rule out thrombolysis?</p>",
    options: ["A small amount of blood in the lateral ventricles", "A bright (hyperdense) left middle cerebral artery", "Several old lacunar infarcts in the basal ganglia", "Patchy white matter changes from small-vessel disease", "Subtle loss of grey–white distinction in the left insula"],
    a: 0,
    why: "The non-contrast CT comes first because its main job is to <b>rule out hemorrhage</b>, an absolute contraindication to thrombolysis, and that includes <b>intraventricular</b> blood, however little. A <b>hyperdense MCA</b> is clot inside the artery: it supports the diagnosis and points to a large vessel occlusion, and is no reason to withhold. Old lacunes and small-vessel white matter changes are common background findings. Early ischemic change matters by its extent: change over a third of the MCA territory excludes thrombolysis, because that brain is already infarcted and likely to bleed, but a subtle change in the insula does not. CTA and CT perfusion follow the plain CT." });

  Q2.order({ id: "n14-stroke-09", lec: L, ref: "#imaging", src: ["new-neuro-Q18", "reviews-neuro-Q52"],
    q: "<p>Bernard Okafor, 68, develops a sudden dense left hemiplegia, left neglect and a rightward gaze deviation while gardening, and his wife calls 911 at once. He takes no medications and turns out to have no contraindication to any treatment.</p><p>Put the steps of his hyperacute care in order.</p>",
    options: ["EMS checks his capillary glucose on scene", "The stroke team localizes the deficit with the NIHSS", "Non-contrast CT head", "CT angiogram of the head and neck", "Catheter angiography with a stent retriever"],
    why: "EMS reports the <b>glucose</b> (a mimic, and a thrombolysis exclusion) before he reaches hospital. On arrival the team does the <b>NIHSS</b> to confirm a stroke, localize it and grade it, because localization tells you where to look and which vessels matter. Then the <b>non-contrast CT</b> excludes hemorrhage, and the <b>CT angiogram of the head and neck</b> (usually acquired together with CT perfusion) finds a large vessel occlusion. A proximal occlusion with salvageable tissue goes to <b>catheter angiography</b>, where a stent retriever pulls the clot. Carotid Dopplers, echo and telemetry come later, on the stroke unit." });

  Q2.case({ id: "n14-stroke-10", lec: L, ref: "#thrombectomy", src: ["new-neuro-Q17", "new-neuro-Q19"],
    stem: "<p>Gordon Fyfe, 57, a smoker with hypertension and high cholesterol, slumps over the breakfast table at 08:00; he was talking normally a minute before. His wife sees his left face drooping, and he won't look at her when she stands on his left. In the ED at 08:35 he is awake and oriented. His eyes are deviated to the right but cross the midline when his head is turned (oculocephalic manoeuvre). He has a dense left homonymous hemianopia, left lower facial weakness with the forehead spared, no movement of the left arm or leg, no response to touch on the left, and moderate dysarthria with normal language. He says his left arm isn't his. BP 168/92.</p>",
    parts: [
      { type: "sba", ref: "#territories", q: "Where is the lesion?",
        options: ["Whole right middle cerebral artery territory", "Right internal capsule, from a lacunar infarct", "Right posterior cerebral artery territory", "Right anterior cerebral artery territory", "Left middle cerebral artery territory"],
        a: 0,
        why: "Left hemiplegia with <b>left neglect</b> and denial of his own arm means cortex is involved, so this is the <b>whole right MCA territory</b>. The gaze deviation toward the lesion, the dense hemianopia (from the optic radiations in the temporal and parietal lobes, not the occipital lobe) and dysarthria without aphasia all fit. A <b>lacunar</b> infarct gives no neglect, field cut or gaze deviation. The left MCA would give aphasia and right-sided signs, the ACA leg weakness, and the PCA a hemianopia without hemiplegia." },
      { type: "sba", ref: "#tpa",
        add: "<p>At 08:50 his non-contrast CT shows no blood and no early ischemic change, but the right middle cerebral artery looks bright (hyperdense). Glucose 6.5 mmol/L (4.0–7.0), INR 1.0 (0.9–1.2), platelets 260 ×10⁹/L (150–400). He takes hydrochlorothiazide and atorvastatin and has had no recent surgery, trauma or bleeding.</p>",
        q: "What is the most appropriate step now?",
        options: ["Start thrombolysis now, then CTA and CT perfusion", "Hold thrombolysis until a CTA confirms a clot", "Hold thrombolysis, since the bright artery means a completed infarct", "Lower his BP below 140/90, then start thrombolysis", "Give aspirin and admit him to the stroke unit"],
        a: 0,
        why: "He is 50 minutes from a witnessed onset, the CT shows no blood, his glucose, INR and platelets are normal, his BP is under 185/110, and he has no recent surgery, trauma or bleeding: give <b>thrombolysis now</b> and carry on with the CTA and CT perfusion. Don't wait for the CTA before starting; every minute costs penumbra. The bright (<b>hyperdense</b>) MCA is clot inside the artery, not completed infarction; extensive early ischemic change would be the warning sign. His BP needs no lowering, and aspirin waits for the 24-hour scan." },
      { type: "sba", ref: "#thrombectomy",
        add: "<p>Thrombolysis is running. Neuroradiology calls back: the CTA shows a proximal right middle cerebral artery occlusion, and CT perfusion shows a small core with a much larger surrounding area of reduced flow (a large mismatch).</p>",
        q: "What is the most appropriate next step?",
        options: ["Catheter angiography and clot extraction", "Finish thrombolysis and admit to the stroke unit", "Stop thrombolysis: the mismatch is all infarct", "Start heparin to stop the clot growing", "Repeat CT perfusion in 24 hours"],
        a: 0,
        why: "A <b>proximal MCA occlusion</b> with a <b>large mismatch</b> means a big penumbra that thrombolysis alone often fails to rescue, because it rarely opens a large proximal clot. He goes for <b>catheter angiography</b> under sedation or general anesthetic, and a stent retriever pulls the clot out. He can have both treatments; a patient who can't have thrombolysis can still have thrombectomy. A mismatch is salvageable brain, not infarct. Heparin has no role in the hyperacute phase, and waiting 24 hours lets the penumbra die." },
    ],
    wrap: "Neglect, gaze deviation, hemianopia and dense hemiplegia = the whole right MCA: non-contrast CT → thrombolysis if eligible → CTA and CT perfusion → thrombectomy for a proximal occlusion with salvageable penumbra." });

  Q2.sba({ id: "n14-stroke-11", lec: L, ref: "#tpa",
    q: "<p>Walter Lindqvist, 74, was making coffee at 06:40 when his wife, standing beside him, saw his left face droop and the mug fall from his left hand. He arrives at the ED at 07:35. He takes aspirin and atorvastatin. BP 178/96, glucose 7.1 mmol/L (4.0–7.0), INR 1.0 (0.9–1.2), platelets 210 ×10⁹/L (150–400). He has left face and arm weakness and left neglect. His non-contrast CT shows no hemorrhage and no early ischemic change, and he has had no recent surgery, trauma or bleeding.</p><p>What is the most appropriate treatment decision now?</p>",
    options: ["Thrombolysis now, then a CTA for a clot", "CTA for thrombectomy, without thrombolysis", "No thrombolysis, since daily aspirin rules it out", "Lower BP below 140/90, then thrombolysis", "Aspirin now and admission to the stroke unit"],
    a: 0,
    why: "His wife saw the onset at 06:40, so at 07:35 he is under an hour into the 4.5-hour window. The CT shows no hemorrhage, his BP is under <b>185/110</b>, and his INR, platelets and glucose are normal. <b>Aspirin is not a contraindication</b>, a common mistake. Give <b>thrombolysis now</b> and carry on to the CTA: his neglect suggests a cortical right MCA stroke that may have a large vessel occlusion, which would also go for thrombectomy. Skipping thrombolysis for the CTA alone wastes the window, and his BP needs no lowering first." });

  Q2.sba({ id: "n14-stroke-12", lec: L, ref: "#tpa", src: ["hippo-neuro-Q74"],
    q: "<p>Walter Lindqvist, 74, is found on the kitchen floor at 06:40 by his wife, with a drooping left face and a weak left arm; she last saw him well when he went to bed at 23:00. He arrives at the ED at 07:35. He takes aspirin and atorvastatin. BP 178/96, glucose 7.1 mmol/L (4.0–7.0), INR 1.0 (0.9–1.2), platelets 210 ×10⁹/L (150–400). He has left face and arm weakness and left neglect. His non-contrast CT shows no hemorrhage and no early ischemic change, and he has had no recent surgery, trauma or bleeding.</p><p>What is the most appropriate treatment decision now?</p>",
    options: ["Thrombolysis now, then a CTA for a clot", "CTA for thrombectomy, without thrombolysis", "No thrombolysis, since daily aspirin rules it out", "Lower BP below 140/90, then thrombolysis", "Aspirin now and admission to the stroke unit"],
    a: 1,
    why: "Nobody saw the onset. He was <b>last seen well at 23:00</b>, so for treatment decisions his stroke began then, more than 8 hours before arrival: outside the 4.5-hour window, so <b>no thrombolysis</b>. Unwitnessed onset is one of the commonest reasons patients can't have it; some centres use perfusion or MRI findings to stretch thrombolysis past the clock, but the rule taught here is 4.5 hours from last seen well, and beyond it perfusion imaging selects patients for thrombectomy. He can still be a <b>thrombectomy candidate</b>: get the CTA (and CT perfusion) to look for a large vessel occlusion with salvageable brain. His age and BP are not the problem, and aspirin is never the reason for exclusion. Aspirin and admission alone would skip the thrombectomy question." });

  Q2.sba({ id: "n14-stroke-13", lec: L, ref: "#tpa",
    q: "<p>Ana Ferreira, 61, developed sudden trouble speaking and right arm weakness at 14:10 while at work; a coworker called 911. At 15:05 her non-contrast CT shows no hemorrhage. She takes no medications and has had no recent surgery, trauma or bleeding. Glucose 8.0 mmol/L (4.0–7.0), INR 1.0 (0.9–1.2), platelets 245 ×10⁹/L (150–400). Her BP is 204/112, and 202/110 on repeat.</p><p>What is the most appropriate next step?</p>",
    options: ["Lower BP with IV medication, then give thrombolysis", "Give thrombolysis now; her high BP is protecting the penumbra", "Withhold thrombolysis entirely, since her BP is over the limit", "Give aspirin and recheck her BP in the morning", "Lower her BP gradually over 24 hours, then decide"],
    a: 0,
    why: "She is 55 minutes from onset with a clean CT and normal labs; the only problem is her BP. <b>BP over 185/110 despite treatment</b> excludes thrombolysis, and the key words are <b>despite treatment</b>: lower it with IV medication, and if it comes under 185/110 she gets thrombolysis. Withholding for good gives up a treatable stroke, and lowering it slowly over a day lets the window close. Giving thrombolysis at 204/112 raises the risk of hemorrhage. Leaving BP high to perfuse the penumbra applies to patients who are not getting thrombolysis, in the first 48 hours." });

  Q2.sata({ id: "n14-stroke-14", lec: L, ref: "#tpa", src: ["workbook-neuro-Q102"],
    q: "<p>Irene Novak, 66, has sudden right arm weakness and severe expressive aphasia; she was last seen well 75 minutes ago. Her non-contrast CT shows no hemorrhage and no early ischemic change. While thrombolysis is being prepared, the resident reviews her chart.</p><p>Which of these findings, if present, would make her ineligible for thrombolysis? Select all that apply.</p>",
    options: ["A hip replacement 9 days ago", "Warfarin for a mechanical valve, INR 2.4 (0.9–1.2)", "Platelets 72 ×10⁹/L (150–400)", "Daily aspirin for coronary disease", "BP 176/102 on arrival", "An ischemic stroke 5 months ago"],
    a: [0, 1, 2],
    why: "Thrombolysis is excluded by <b>major surgery in the last 14 days</b> (her hip replacement), an <b>INR over 1.4</b> (warfarin, like any DOAC, is a contraindication), and <b>platelets under 100</b>. Not exclusions: daily <b>aspirin</b>; a BP of 176/102, which is under 185/110; and a stroke 5 months ago, outside the 3-month limit. The list is long, but every item raises the risk of a bleed: blood in the head, recent bleeding or surgery, uncontrolled BP, or blood that won't clot. Her severe aphasia makes treatment more worthwhile, not less." });

  Q2.case({ id: "n14-stroke-15", lec: L, ref: "#cases", src: ["module-neuro-Q94", "module-neuro-Q95", "module-neuro-Q96", "module-neuro-Q97", "workbook-neuro-Q138"],
    stem: "<p>Arthur Penner, 74, has hypertension and hypothyroidism treated with amlodipine and levothyroxine. At 19:00, while watching hockey, he felt his left face, arm and leg go “numb” and phoned his daughter, who told him to call 911. In the ED at 19:50 he is alert, with fluent, normal language, full visual fields and normal eye movements. He has a slight left lower facial droop and moderate weakness of the left arm and left leg, to the same degree. Pinprick, vibration and joint position sense are normal on both sides, and he has no extinction or neglect. Coordination can't be tested on the left because of the weakness.</p>",
    parts: [
      { type: "sba", ref: "#territories", q: "Where is the lesion?",
        options: ["Right internal capsule", "Left internal capsule", "Right motor cortex", "Left motor cortex", "Right thalamus"],
        a: 0,
        why: "His “numbness” is really weakness: sensation is normal on exam, so always clarify the word. He has a <b>pure motor</b> hemiparesis with <b>face, arm and leg equally</b> affected and no cortical signs (no aphasia, neglect, field cut or gaze deviation). That is a lacunar syndrome, and the motor fibres for all three are packed together in the <b>right internal capsule</b>. A cortical lesion spreads face, arm and leg across a wide strip and brings cortical signs. A left-sided lesion would weaken the right side, and the thalamus gives a pure sensory stroke." },
      { type: "sata", ref: "#arrival", q: "Which should be done in the ED now? Select all that apply.",
        options: ["Non-contrast CT head", "Glucose", "CBC", "INR", "MRI brain", "EEG"],
        a: [0, 1, 2, 3],
        why: "He needs a <b>non-contrast CT head</b> to exclude hemorrhage, a <b>glucose</b> to exclude a mimic (a value under 3 or over 22 also excludes thrombolysis), and a <b>CBC</b> and <b>INR</b>, since low platelets or a high INR rule out thrombolysis. <b>MRI</b> takes too long and isn't part of the hyperacute protocol. An <b>EEG</b> is for suspected seizures, and nothing here suggests one. These results must come back fast, because the target is door-to-needle under 60 minutes." },
      { type: "sba", ref: "#tpa",
        add: "<p>At 20:05 the CT shows no hemorrhage and no early ischemic change. Glucose 6.8 mmol/L (4.0–7.0), platelets 230 ×10⁹/L (150–400), INR 1.0 (0.9–1.2). BP 174/92. His daughter confirms he has had no recent surgery, head injury or bleeding, and never a brain hemorrhage.</p>",
        q: "What is the most appropriate treatment now?",
        options: ["Start IV thrombolysis without delay", "No thrombolysis: lacunes are too small to treat", "Wait for an MRI to confirm the infarct", "Lower his BP below 140/90 first", "Aspirin and admission to the stroke unit"],
        a: 0,
        why: "He is about an hour from a witnessed onset, with a clean CT, normal glucose, platelets and INR, BP under 185/110, and no recent surgery, trauma, bleeding or previous hemorrhage: he is eligible for <b>thrombolysis</b>. Lacunar strokes are treated like any other ischemic stroke, and a moderate pure motor hemiparesis is disabling. Waiting for an MRI only wastes penumbra. His BP needs no lowering, and aspirin waits until the 24-hour scan shows no hemorrhage." },
      { type: "sba", ref: "#thrombectomy",
        add: "<p>Thrombolysis is started.</p>",
        q: "The resident asks whether he should also go for clot extraction. What is the best answer?",
        options: ["No: his occluded vessel is too small to reach", "Yes: it is routine after thrombolysis", "Yes, if thrombolysis hasn't helped within an hour", "No: clot extraction is never done after thrombolysis", "No: he is too old for the procedure"],
        a: 0,
        why: "Thrombectomy needs a <b>large vessel occlusion</b> that a catheter can reach, with salvageable tissue on perfusion imaging. A lacune is the occlusion of a <b>small penetrating arteriole</b>, which can't be reached. Thrombectomy is not added routinely after thrombolysis, and it isn't a rescue for a slow response; it can be done after thrombolysis or instead of it when there is a proximal occlusion. Age alone doesn't exclude him." },
    ],
    wrap: "Pure motor face = arm = leg with no cortical signs is a lacune: CT and bloods, thrombolysis if eligible, but no thrombectomy, because a penetrating arteriole can't be reached." });

  Q2.sba({ id: "n14-stroke-16", lec: L, ref: "#admission", src: ["hippo-neuro-Q95"],
    q: "<p>Leonard Mackie, 79, was admitted yesterday with a left MCA stroke: right face and arm weakness, dysarthria and a mild expressive aphasia. Overnight his daughter, wanting to help, gave him soup and tea, and he coughed through the meal. Today: temperature 38.6 °C, RR 26, SpO₂ 89% on room air, crackles at the right base, and a right lower lobe infiltrate on chest x-ray.</p><p>What best explains this complication, and which admission order was meant to prevent it?</p>",
    options: ["Poor swallow from the stroke; nothing by mouth until assessed", "Immobility in bed; getting him up and walking on day 1", "Infection from his IV line; removing lines after 24 hours", "A seizure with aspiration; starting an anti-seizure drug", "Heart failure from high BP; strict BP control for 24 hours"],
    a: 0,
    why: "Stroke often weakens swallowing, and food or fluid getting into an unprotected airway causes <b>aspiration pneumonia</b>, here in the right lower lobe after coughing through a meal. That is why the first-day orders keep a patient <b>nothing by mouth until a speech-language pathologist assesses swallowing</b>; feeding follows the assessment. A previous stroke remains one of the strongest risk factors for aspiration pneumonia for years afterward. Getting him up on day 1 goes against the 24 hours of bed rest after a stroke. Nothing suggests a line infection, a seizure or heart failure, and none of them explains coughing during a meal followed by a right lower lobe infiltrate." });

  Q2.sba({ id: "n14-stroke-17", lec: L, ref: "#admission",
    q: "<p>Rosa Martinelli, 69, was admitted 10 hours ago with a right MCA ischemic stroke. She arrived 7 hours after onset and had no large vessel occlusion, so she received neither thrombolysis nor thrombectomy. Her BP is 172/96, and was 168/94 at the last check. The night nurse asks whether to start amlodipine to bring it under 140/90.</p><p>What is the best response?</p>",
    options: ["No: for now her BP is helping to perfuse the penumbra", "Yes: a high BP will turn her infarct into a hemorrhage", "Yes: her BP is above the secondary prevention target", "No: amlodipine is unsafe within a week of a stroke", "Yes: but only once a repeat CT shows no bleeding"],
    a: 0,
    why: "In the first <b>48 hours</b> after an ischemic stroke, BP is generally <b>not lowered unless very high</b>: a raised BP is the brain's way of perfusing the penumbra through collaterals, and dropping it can enlarge the infarct. The under-140/90 target is for <b>secondary prevention</b>, which comes later. Close BP control matters most after thrombolysis or thrombectomy, when a spike raises the bleeding risk, but she had neither. Amlodipine itself isn't the problem; lowering her BP now is, whatever a repeat CT shows." });

  Q2.order({ id: "n14-stroke-18", lec: L, ref: "#admission",
    q: "<p>Victor Ng, 71, received thrombolysis for a left MCA stroke and on the stroke unit is found to be in atrial fibrillation. Put the steps of his first two weeks in the order they should happen.</p>",
    options: ["Bed rest with close BP monitoring", "Repeat brain imaging to look for hemorrhage", "Start aspirin, a statin and DVT prophylaxis", "Switch to an anticoagulant at about day 14"],
    why: "After thrombolysis come <b>bed rest and careful BP monitoring for 24 hours</b>, since a fall or a BP spike can cause a hemorrhage. At 24 hours, <b>repeat imaging</b> checks for bleeding before any antithrombotic is given. If it's clear, <b>aspirin, a statin and DVT prophylaxis</b> start. Because the cause is cardioembolic, he then <b>switches to an anticoagulant</b>, usually about 2 weeks after the stroke, once the early risk of bleeding into the infarct has fallen." });

  Q2.sba({ id: "n14-stroke-19", lec: L, ref: "#risk-factors", src: ["workbook-neuro-Q114"],
    q: "<p>Douglas Reid, 61, sees his family doctor. He has type 2 diabetes with an HbA1c a little above target, smokes half a pack a day and is cutting down, has a BMI of 31, and an LDL of 2.6 mmol/L (target under 2.0). His office BP is 164/102. He says it's just nerves at the doctor's, but his home readings over the past two weeks average 158/98 (normal home BP under 135/85).</p><p>Which step is most urgent today to lower his risk of stroke?</p>",
    options: ["Start BP-lowering treatment today", "Recheck his BP in three months", "Focus on quitting smoking, then revisit BP", "Increase his statin to a high dose", "Tighten his diabetes control first"],
    a: 0,
    why: "His home readings average well above 135/85, so this is <b>sustained hypertension</b>, not white-coat. Hypertension is the leading modifiable risk factor for stroke, both ischemic stroke and <b>intracerebral hemorrhage</b> (hypertensive arteriopathy causes most deep bleeds), and his is untreated: <b>start BP-lowering treatment</b> today. Rechecking in three months leaves months of untreated risk. Quitting smoking, a higher statin dose and better glucose control are all worth doing, but his other factors are closer to target, and none of them is a reason to put off treating his BP." });

  Q2.match({ id: "n14-stroke-20", lec: L, ref: "#investigations", src: ["workbook-neuro-Q50"],
    q: "<p><b>Finding the cause.</b> Each patient has had an ischemic stroke. Choose the investigation most likely to show the cause the team suspects.</p>",
    options: ["Telemetry or a Holter monitor", "Transthoracic echocardiogram", "Echocardiogram with agitated saline (bubble study)", "CT angiogram of the head and neck", "Carotid Doppler ultrasound", "Fasting lipids and HbA1c", "EEG"],
    items: [
      { q: "Dana Whitford, 34, a fit runner with no vascular risk factors, had a left MCA stroke the day after a 14-hour flight; her right calf has been swollen and sore since the flight. She has no neck pain, and her ECG and a routine echo are normal.", a: 2,
        why: "A young patient with a calf DVT and a stroke suggests <b>paradoxical embolism</b> through a <b>patent foramen ovale</b>: a venous clot crosses from the right heart to the left. Agitated saline with a Valsalva shows the shunt." },
      { q: "Frank Delisle, 69, had a stroke three weeks after a large anterior heart attack. His ECG shows sinus rhythm.", a: 1,
        why: "A large anterior infarct leaves an akinetic wall where an <b>intracardiac thrombus</b> forms; an echocardiogram shows it." },
      { q: "Gloria Santos, 74, has had episodes of palpitations for months. Her ECG in the ED shows sinus rhythm.", a: 0,
        why: "<b>Paroxysmal atrial fibrillation</b> is easily missed on a single ECG; prolonged rhythm monitoring catches it." },
      { q: "Hamid Rahimi, 63, had sudden vertigo, double vision and ataxia from a cerebellar and brainstem stroke.", a: 3,
        why: "A posterior circulation stroke needs <b>vertebrobasilar imaging</b>, not the carotids; a CTA shows the vertebral and basilar arteries, which a carotid Doppler can't." },
    ],
    why: "Each suspected cause has its test: rhythm (monitoring), cardiac structure (echo), a shunt (bubble study), and the arteries of the territory involved (CTA or MRA; carotid Dopplers for the anterior circulation). Lipids, HbA1c and BP measure risk rather than find the cause." });

  Q2.sba({ id: "n14-stroke-21", lec: L, ref: "#secondary",
    q: "<p>Marguerite Lavoie, 76, is on the stroke unit after a left MCA ischemic stroke that left mild right hand weakness. Her CTA shows no carotid or intracranial stenosis. Her echo is normal apart from a mildly enlarged left atrium, and telemetry has recorded several hours of atrial fibrillation. Her 24-hour CT showed no hemorrhage.</p><p>Which long-term antithrombotic plan best prevents her next stroke?</p>",
    options: ["Daily aspirin alone", "A DOAC such as apixaban", "Clopidogrel alone", "Aspirin plus clopidogrel", "Statin and BP control, with no antithrombotic"],
    a: 1,
    why: "Secondary prevention follows the <b>cause</b>. Atrial fibrillation on telemetry makes this a <b>cardioembolic</b> stroke, and cardioembolic strokes are prevented with <b>anticoagulation</b>, usually started about 2 weeks after the stroke, once the risk of bleeding into the infarct has fallen. Antiplatelets (<b>aspirin</b>, <b>clopidogrel</b> or both) are for every other cause and protect much less against clots formed in a fibrillating atrium. A statin and BP control belong in her plan too, but alongside an antithrombotic, not instead of one." });

  Q2.sba({ id: "n14-stroke-22", lec: L, ref: "#secondary", src: ["workbook-neuro-Q134"],
    q: "<p>Marguerite Lavoie, 76, is on the stroke unit after a left MCA ischemic stroke that left mild right hand weakness. Her CTA shows no carotid or intracranial stenosis. Her echo is normal apart from a mildly enlarged left atrium, and telemetry followed by a 2-week patch monitor shows sinus rhythm throughout. Her 24-hour CT showed no hemorrhage.</p><p>Which long-term antithrombotic plan best prevents her next stroke?</p>",
    options: ["Daily aspirin alone", "A DOAC such as apixaban", "Clopidogrel alone", "Aspirin plus clopidogrel", "Statin and BP control, with no antithrombotic"],
    a: 0,
    why: "With no atrial fibrillation on prolonged monitoring, no significant valve disease and no stenosis, this stroke is not cardioembolic, so the plan is an <b>antiplatelet</b>: <b>aspirin</b> for most patients. <b>Clopidogrel</b> is for an aspirin failure (a stroke while already taking aspirin), and the two together only for some high-risk patients. A <b>DOAC</b> is for a cardioembolic cause; without one it adds bleeding risk without the benefit. A statin and BP control are added, not substituted." });

  Q2.sba({ id: "n14-stroke-23", lec: L, ref: "#secondary",
    q: "<p>Nathan Goldberg, 72, had 15 minutes of weakness of his left face and left arm last week; his exam is now normal. His CTA of the head and neck shows a 55% stenosis of the right internal carotid artery and an 85% stenosis of the left internal carotid artery. His echo and Holter are normal.</p><p>What is the best plan for his carotid arteries?</p>",
    options: ["Right carotid endarterectomy", "Left carotid endarterectomy", "Left carotid stenting", "Endarterectomy of both carotids", "Medical management alone"],
    a: 4,
    why: "First decide which artery is <b>symptomatic</b>: left face and arm weakness comes from the right hemisphere, so the culprit side is the <b>right internal carotid</b>. A symptomatic stenosis is offered endarterectomy or stenting only when it is <b>over 70%</b>; his right is 55%, so it gets <b>maximal medical management</b> (antiplatelet, high-dose statin, BP, smoking). The tighter left stenosis is <b>asymptomatic</b>, and asymptomatic stenosis is managed medically too. The trap is operating on the worse-looking artery rather than the one that caused the symptoms." });

  Q2.sata({ id: "n14-stroke-24", lec: L, ref: "#cases", src: ["module-neuro-Q98"],
    q: "<p>Shirley Martin, 69, a smoker, tells her family doctor that yesterday, while shopping, she had 10 minutes of jumbled speech and a clumsy right hand that then fully recovered; she thought she was just hungry because lunch was late. She takes no medications. Today: BP 112/76, pulse 84 and irregularly irregular, normal heart sounds, no carotid bruits, and a normal neurological exam. The local TIA clinic can see her tomorrow and asks referring doctors to order brain and vessel imaging with the referral.</p><p>Which should her family doctor do or arrange? Select all that apply.</p>",
    options: ["Refer her urgently to the TIA clinic", "Start daily aspirin", "Order an ECG", "Arrange a CT angiogram of the head and neck", "Start apixaban for presumed atrial fibrillation", "Reassure her that hunger explains the episode"],
    a: [0, 1, 2, 3],
    why: "Brief focal symptoms (speech and right hand, so the left hemisphere) that fully resolved is a classic <b>TIA</b>; a late lunch doesn't explain them. She needs an urgent <b>TIA clinic</b> referral, <b>aspirin</b> while she waits, and brain imaging: a <b>CT angiogram</b> is reasonable, because it rules out mimics such as a subdural or tumour and images her carotids, and this clinic wants it ordered with the referral. The irregular pulse needs an <b>ECG</b>: it may be atrial fibrillation, or only ectopic beats. Don't start <b>apixaban</b> until atrial fibrillation is confirmed. An MRI isn't needed first." });

  Q2.sata({ id: "n14-stroke-25", lec: L, ref: "#secondary", src: ["module-neuro-Q99"],
    q: "<p>Yvonne Chartrand, 69, a smoker, had 10 minutes of jumbled speech and right hand clumsiness last week. The TIA clinic's CTA shows a severe (over 70%) stenosis of the left internal carotid artery and a moderate stenosis of the right. Her echo is normal and a 2-week Holter shows sinus rhythm throughout. BP 126/80, HbA1c normal, LDL 3.6 mmol/L (target under 2.0).</p><p>Which belong in her plan to prevent a stroke? Select all that apply.</p>",
    options: ["Left carotid endarterectomy or stenting", "Right carotid stenting", "Daily aspirin", "High-dose statin", "Help to stop smoking", "Apixaban"],
    a: [0, 2, 3, 4],
    why: "Her symptoms (language and right hand) came from the <b>left hemisphere</b>, so the <b>left carotid</b> is the symptomatic one, and a symptomatic stenosis over 70% is offered <b>endarterectomy or stenting</b>. The right stenosis is <b>asymptomatic</b> and is managed medically. With no atrial fibrillation on the Holter and a normal echo, the cause is not cardioembolic, so she gets an <b>antiplatelet</b> (aspirin), not a DOAC. Add a <b>high-dose statin</b> for her LDL and <b>smoking cessation</b>; her BP is already under 140/90." });

  Q2.pick({ id: "n14-stroke-26", lec: L, ref: "#tia", src: ["new-neuro-Q21", "new-neuro-Q22"],
    q: "<p>Arjun Patel, 65, a smoker with COPD, had 10 minutes of right facial droop and right hand weakness this morning that has fully resolved. His neurological exam in the ED is now normal, and you go on to examine his heart, neck and chest.</p><p>Choose the 3 findings that would most change how his next stroke is prevented.</p>",
    options: ["An irregularly irregular pulse", "A heart murmur", "A bruit over the left carotid artery", "A bruit over the right carotid artery", "Bilateral expiratory wheeze", "Weak pulses in both feet", "A hyperresonant chest"],
    a: [0, 1, 2],
    why: "The cause decides prevention. An <b>irregular pulse</b> suggests atrial fibrillation (cardioembolic → anticoagulation), and a <b>murmur</b> suggests valve disease or endocarditis, another cardiac source. A <b>left carotid bruit</b> suggests stenosis on the symptomatic side (right face and hand = left hemisphere), which, if over 70%, is offered endarterectomy or stenting. A <b>right carotid bruit</b> is on the asymptomatic side, so it would be managed medically, as he will be anyway. Wheeze and a hyperresonant chest are his COPD, and weak foot pulses add vascular risk without changing the plan." });

  Q2.sba({ id: "n14-stroke-27", lec: L, ref: "#tia", src: ["new-neuro-Q23"],
    q: "<p>Martin Okonkwo, 65, a smoker who already takes daily aspirin for angina, had 10 minutes of right facial droop and right hand weakness this afternoon. In the ED two hours later he is back to normal: BP 142/86, regular pulse, no murmur or bruit, normal neurological exam. His non-contrast CT head is normal and his glucose is 5.9 mmol/L (4.0–7.0). An urgent TIA clinic referral is made.</p><p>What is the most appropriate treatment now?</p>",
    options: ["Add clopidogrel for a short course", "Switch from aspirin to clopidogrel", "Stop aspirin and start apixaban", "Give IV thrombolysis within 4.5 hours", "Stop aspirin and book urgent carotid surgery"],
    a: 0,
    why: "This is a <b>TIA</b>: the CT has excluded mimics such as a subdural or tumour, and the TIA clinic will look for the cause. Every TIA gets an antiplatelet; he already takes <b>aspirin</b>, so the step is to <b>add clopidogrel for a short course</b>. <b>Switching</b> to clopidogrel is the long-term move after an aspirin failure, but in the first days after a TIA the step taught is to <b>add</b> it to aspirin for a short course, while the risk is highest. <b>Apixaban</b> is for a cardioembolic cause, and his pulse is regular with nothing yet pointing to atrial fibrillation. <b>Thrombolysis</b> treats an ongoing deficit, and his has resolved. Carotid surgery needs a symptomatic stenosis over 70% on imaging, which he hasn't had yet." });

  Q2.sba({ id: "n14-stroke-28", lec: L, ref: "#tia",
    q: "<p>Helen Park, 68, has had three episodes of weakness of her left hand and left face since last night, each lasting 5 to 15 minutes and each resolving completely; the last was an hour ago. She takes no medications. In your family practice office she is back to normal: BP 150/88, pulse 92 and irregularly irregular, no bruits.</p><p>What is the most appropriate next step?</p>",
    options: ["Send her to the ED for neurology to admit her", "Start aspirin and book the TIA clinic this week", "Start apixaban and book the TIA clinic this week", "Order an ECG and a Holter, then review in a week", "Reassure her; full recovery means no stroke"],
    a: 0,
    why: "Three episodes since last night are <b>crescendo TIAs</b>: her risk of a stroke over the next hours to days is very high, so she goes to neurology for <b>admission</b>, where the work-up is done at once and treatment can start immediately if a stroke evolves. A single TIA can go to the TIA clinic with aspirin meanwhile, but repeated attacks can't wait days. Her irregular pulse may be atrial fibrillation, which would change her long-term prevention, but not today's decision; the ECG and monitoring happen in hospital. Full recovery is what defines a TIA, not a sign of safety." });

  Q2.sba({ id: "n14-stroke-29", lec: L, ref: "#ich", src: ["new-neuro-Q24", "module-neuro-Q102"],
    img: "assets/images/week-14/stroke/ich-ct.jpg", alt: "Axial non-contrast CT head.",
    q: "<p>Kevin O'Brien, 57, a site supervisor who hasn't seen a doctor in years, suddenly felt tingling down his whole right side at lunch and then couldn't stand. In the ED: BP 188/94, pulse 84 and regular, temperature 36.8 °C. He has dense right-sided sensory loss, mild weakness of the right face, arm and leg, and no aphasia. His non-contrast CT is shown.</p><p>What is the most likely cause of what the CT shows?</p>",
    options: ["Hypertensive arteriopathy", "Amyloid angiopathy", "Bleeding into a metastasis", "Ruptured arteriovenous malformation", "Hemorrhagic change in an infarct"],
    a: 0,
    why: "The CT shows a bright (hyperdense) <b>acute hemorrhage deep in the left basal ganglia</b>, which explains his right-sided sensory loss and weakness. A <b>deep</b> bleed (basal ganglia, thalamus, pons or cerebellum) is the pattern of <b>hypertensive arteriopathy</b>, the commonest cause; his BP and years without medical care fit untreated hypertension. <b>Amyloid angiopathy</b> causes <b>lobar</b> bleeds just under the cortex in older patients. A metastasis or an AVM is possible, and the cause is still investigated with MRI and CTA, but the location favours hypertension. Hemorrhagic change happens inside an infarct, typically after reperfusion." });

  Q2.sata({ id: "n14-stroke-30", lec: L, ref: "#ich", src: ["new-neuro-Q25"],
    q: "<p>Lorraine Dubé, 70, takes apixaban for atrial fibrillation and aspirin for a coronary stent. She suddenly develops weakness of her left arm and leg. A CT an hour later shows a small hemorrhage in the right thalamus. She is alert, GCS 15, BP 192/104.</p><p>Which belong in her acute management? Select all that apply.</p>",
    options: ["Lower her BP below 160/110", "Hold her apixaban and aspirin", "Intermittent pneumatic compression of the legs", "Low-molecular-weight heparin from today", "Urgent surgery to remove the clot", "Keep her BP high to protect the surrounding brain"],
    a: [0, 1, 2],
    why: "In intracerebral hemorrhage a high BP can <b>enlarge the bleed</b>, so it is lowered acutely to <b>under 160/110</b> (some suggest 140/90), the opposite of ischemic stroke, where it is allowed to stay up. <b>All antiplatelets and anticoagulants are held</b>. DVT prophylaxis starts <b>mechanically</b>; low-molecular-weight heparin is added only if the 24-hour CT shows no growth. Surgery is rare, only for a reachable clot that is raising the intracranial pressure, and a small thalamic bleed in an alert patient is neither." });

  Q2.sba({ id: "n14-stroke-31", lec: L, ref: "#ich", src: ["reviews-neuro-Q24"],
    q: "<p>Sean Gallagher, 68, takes warfarin for atrial fibrillation. Yesterday he had a deep hemorrhage in the right basal ganglia; his warfarin was held, his BP was brought under 160/110, and compression devices were put on his legs. Today's 24-hour CT shows the hemorrhage unchanged in size. He is still in bed with a weak left leg.</p><p>What is the best plan for preventing a DVT now?</p>",
    options: ["Add prophylactic low-molecular-weight heparin", "Restart warfarin for his atrial fibrillation", "Keep compression devices only, until discharge", "Start aspirin in place of the compression devices", "Start a full-dose heparin infusion"],
    a: 0,
    why: "DVT prophylaxis after an intracerebral hemorrhage is staged. On day 1 it is <b>mechanical</b> only, because any heparin could make the bleed grow. Once the <b>24-hour CT shows no growth</b>, prophylactic <b>low-molecular-weight heparin</b> is added; an immobile patient with a weak leg is at high risk of DVT, so compression alone leaves him underprotected. Restarting <b>warfarin</b> or a full-dose heparin infusion is treatment-level anticoagulation, far too early after a bleed; that later decision weighs his atrial fibrillation against rebleeding. Aspirin is held in ICH and isn't DVT prophylaxis." });

  Q2.case({ id: "n14-stroke-32", lec: L, ref: "#cases", src: ["module-neuro-Q100", "module-neuro-Q101", "module-neuro-Q102", "module-neuro-Q103", "module-neuro-Q104"],
    stem: "<p>Dorothy Hughes, 81, lives in a retirement home and has used a walker since a brain hemorrhage 2 years ago left her with left-sided weakness. She has atrial fibrillation, type 2 diabetes and hypertension, and takes aspirin, metformin and hydrochlorothiazide. During supper she suddenly starts talking nonsense. In the ED she is alert and speaks fluently, but her words make no sense, she can't name a pen or a watch, and she can't follow a one-step command. She has a right lower facial droop, a slight right pronator drift, normal leg strength, and doesn't notice objects in the upper right part of her vision with either eye. BP 166/88.</p>",
    parts: [
      { type: "sba", ref: "#territories", q: "Where is the new lesion?",
        options: ["Left temporal lobe", "Left frontal lobe", "Left parietal lobe", "Right temporal lobe", "Left internal capsule"],
        a: 0,
        why: "She has a <b>fluent aphasia</b> with poor naming and comprehension (Wernicke-type), a <b>right superior quadrantanopia</b> from the optic radiation fibres that loop through the temporal lobe, and only slight right face and arm weakness. That is the <b>left temporal lobe</b>, the inferior division of the left MCA. A frontal lesion gives non-fluent speech and more weakness, a parietal lesion an inferior field cut, and the internal capsule dense weakness without aphasia. A right temporal lesion doesn't cause aphasia in most people." },
      { type: "sba", ref: "#imaging", q: "Which imaging should be ordered now?",
        options: ["CT head and a CTA of the head and neck", "CT head and a CTA of the head alone", "Non-contrast CT head with no angiogram", "MRI brain with diffusion imaging and MR angiography", "Carotid Doppler ultrasound and an echocardiogram"],
        a: 0,
        why: "Acute stroke imaging is a <b>non-contrast CT</b> plus a <b>CTA of the head and neck</b>. Including the neck shows the whole carotid (stenosis, dissection), and including the <b>aortic arch</b> rules out an aortic dissection, in which thrombolysis would be devastating. A CTA of the head alone misses all of that, and a CT with no angiogram can't show a large vessel occlusion. MRI takes too long in the hyperacute phase, and Dopplers and an echo are for finding the cause later." },
      { type: "sba", ref: "#ich",
        add: "<p>The CT shows an acute hemorrhage in the white matter just beneath the cortex of the left temporal lobe. The CTA shows no aneurysm, no vascular malformation and no carotid stenosis.</p>",
        q: "What is the most likely cause of the hemorrhage?",
        options: ["Cerebral amyloid angiopathy", "Hypertensive arteriopathy", "Bleeding into a metastasis", "Bleeding into an embolic infarct", "Aspirin-induced coagulopathy"],
        a: 0,
        why: "The bleed is <b>lobar</b>: in the white matter just under the cortex. In an 81-year-old with a previous hemorrhage, a lobar bleed is most likely <b>cerebral amyloid angiopathy</b>: amyloid weakens the walls of cortical vessels, and the bleeds tend to <b>recur</b>. <b>Hypertensive arteriopathy</b> causes deep bleeds (basal ganglia, thalamus, pons, cerebellum). A metastasis can hide under the blood and is looked for on MRI, but is less likely. Aspirin adds a little bleeding risk but isn't a coagulopathy and doesn't explain the pattern." },
      { type: "sba", ref: "#secondary",
        add: "<p>She improves over 3 months and returns to her retirement home. Four months later her family doctor finds rapid atrial fibrillation and starts metoprolol. Her atrial fibrillation stroke-risk score favours anticoagulation.</p>",
        q: "The stroke team is reluctant to start anticoagulation. Which feature of her history most raises her risk of a serious bleed on it?",
        options: ["Recurrent amyloid-related lobar bleeds", "Being over 80 years of age", "Her long-standing high blood pressure", "Years of daily aspirin before the bleed", "Walking with a walker, with a risk of falls"],
        a: 0,
        why: "Her lobar bleeds are from <b>cerebral amyloid angiopathy</b>: amyloid deposits weaken the walls of small cortical vessels, so bleeds <b>recur</b>, and anticoagulation makes a recurrence more likely and larger. Two spontaneous hemorrhages already mark her as high risk. Age, hypertension and aspirin add some risk, and falls are often overestimated as a reason to withhold anticoagulation. Because her atrial fibrillation also carries a real risk of ischemic stroke, the decision is made with <b>stroke neurology</b>, not automatically either way." },
    ],
    wrap: "Fluent aphasia with a superior quadrantanopia is the left temporal lobe; a lobar bleed in an elderly patient with a previous bleed is amyloid angiopathy, which makes later anticoagulation a specialist decision." });

  Q2.sba({ id: "n14-stroke-33", lec: L, ref: "#sah", src: ["new-neuro-Q26"],
    img: "assets/images/week-14/stroke/sah-ct.jpg", alt: "Two axial non-contrast CT slices of the head.",
    q: "<p>Priya Raman, 41, was lifting weights at the gym when she had a sudden, explosive headache, the worst of her life, at full strength within seconds. She has vomited twice. In the ED she has a stiff neck, GCS 14, BP 164/92 and no focal weakness. Her non-contrast CT is shown.</p><p>What is the most appropriate next step?</p>",
    options: ["Urgent CTA and admission to neurosurgery", "Lumbar puncture to look for xanthochromia", "Triptan and a dark, quiet room", "MR venogram for venous sinus thrombosis", "Observe and repeat the CT in 24 hours"],
    a: 0,
    why: "A <b>thunderclap headache</b> (worst ever, at peak within seconds, often on exertion) is a <b>subarachnoid hemorrhage</b> until proven otherwise, and her CT shows bright blood filling the <b>basal cisterns and Sylvian fissures</b>. The usual cause is a <b>ruptured aneurysm</b>, so she is admitted to <b>neurosurgery</b> with an urgent <b>CTA</b> (or MRA) to find it; it is then coiled or clipped. A lumbar puncture is for a suspected SAH with a normal CT, and hers isn't normal. Migraine is commoner but not lethal. Observing her leaves her exposed to <b>re-bleeding</b> before the aneurysm is secured." });

  Q2.sba({ id: "n14-stroke-34", lec: L, ref: "#sah",
    q: "<p>Monique Gagnon, 52, had a subarachnoid hemorrhage from a ruptured anterior communicating artery aneurysm, which was coiled on day 1. On day 6 she becomes newly confused and her right leg is weak. She is afebrile; sodium 138 mmol/L (135–145), glucose 6.4 mmol/L (4.0–7.0). A repeat CT shows no new blood and no hydrocephalus.</p><p>What is the most likely cause of her new deficit?</p>",
    options: ["Arterial spasm causing an ischemic stroke", "Re-bleeding from the aneurysm", "A new hypertensive deep hemorrhage", "Todd's paresis after an unseen seizure", "A cardioembolic stroke from the heart"],
    a: 0,
    why: "Days after a subarachnoid hemorrhage, the blood around the arteries can trigger <b>vasospasm</b>, narrowing them enough to cause an <b>ischemic stroke</b>. Her aneurysm sat on the anterior communicating artery, beside the anterior cerebral arteries, and new right leg weakness with confusion fits <b>left ACA</b> ischemia. <b>Re-bleeding</b> is the danger before the aneurysm is treated, and the CT shows no new blood, which also rules out a new hemorrhage. Nothing suggests a seizure or a cardiac source. SAH risks: re-bleeding before treatment, vasospasm after, and many medical complications." });
})();

/* 14.2 Multiple Sclerosis · Neuro · engine v2 (2026-12-12). Spec: qbank/WRITING.md */
(function () {
  const L = "w14-multiple-sclerosis";

  Q2.sba({ id: "n14-multiple-sclerosis-01", lec: L, ref: "#what",
    q: "<p>Fatima Haddad, 32, has had relapsing-remitting MS for 6 years. Her legs feel stiff and weak, worst after a long walk. Her legs have increased tone, 4/5 hip flexion, brisk knee and ankle reflexes, sustained ankle clonus and upgoing toes. There is no muscle wasting and no fasciculation. Nerve conduction studies of both legs, done for a second opinion, are normal.</p><p>Which statement best explains this combination of findings?</p>",
    options: ["The attack targets oligodendrocyte myelin, found only in the CNS", "Schwann cells repair peripheral myelin as fast as the attack strips it", "The attack falls on lower motor neuron axons and spares their myelin", "Nerve conduction slows only once peripheral myelin is completely gone", "The attack targets the motor end plate rather than the nerve itself"],
    a: 0,
    why: "Her signs are all <b>upper motor neuron</b>: spasticity, brisk reflexes, clonus and upgoing toes, with no wasting or fasciculation. MS is an immune attack (B and T cells together) on <b>oligodendrocytes</b> and their myelin, and oligodendrocytes myelinate axons only in the <b>brain and spinal cord</b>. Peripheral nerves are myelinated by Schwann cells, which MS leaves alone, so nerve conduction studies stay normal. An attack on lower motor neuron axons would cause wasting, fasciculation and lost reflexes, and an end-plate disorder causes fatigable weakness with normal reflexes. Demyelinated central axons conduct slowly or not at all, and over time they are damaged and lost, which is why disability builds up." });

  Q2.sba({ id: "n14-multiple-sclerosis-02", lec: L, ref: "#epidemiology",
    q: "<p>Two sisters born in Lagos, Nigeria, see their family doctor in Winnipeg for a check-up. Adaeze, 31, came to Canada at age 7; Ifeoma, 36, came at 22 after university. Neither has any symptoms. Their cousin, who grew up in Winnipeg, has just been diagnosed with MS, and they ask how their own risk compares with that of women born in Canada.</p><p>Which answer is most accurate?</p>",
    options: ["Adaeze's risk is close to a Canadian woman's; Ifeoma's stays lower", "Both now carry a Canadian woman's risk, since adult residence sets it", "Both keep the lower risk of Nigeria, since ancestry alone sets it", "Ifeoma's risk is the higher one, since she spent longer at a sunny latitude", "Both carry a high risk, since their cousin's MS points to shared genes"],
    a: 0,
    why: "People who move before about <b>age 11</b> take on the MS risk of their new country; those who move later keep the risk of where they grew up. MS is commoner far from the equator, and Canada has one of the highest rates, so Adaeze, who arrived at 7, carries close to the Canadian risk, while Ifeoma, who grew up near the equator, keeps the lower risk of Lagos. A sunny childhood <b>lowers</b> risk (more sunlight, more vitamin D) rather than raising it. A cousin with MS adds little: all known gene variants explain only a minority of the heritability, so the childhood environment matters a great deal. Where you live as an adult doesn't reset the risk." });

  Q2.pick({ id: "n14-multiple-sclerosis-03", lec: L, ref: "#epidemiology",
    q: "<p>Brooke Sinclair, 24, a nursing student in Sudbury, asks her family doctor about MS because her identical twin sister was diagnosed with it last month. Brooke smokes 10 cigarettes a day, works night shifts at a group home three times a week, takes an oral contraceptive pill, drinks four coffees a day and runs most mornings. She had her HPV vaccine at 12 and rarely gets outside in daylight in winter. Her 25-hydroxyvitamin D is 31 nmol/L (75–250). Her weight has been normal all her life.</p><p>Choose the 3 things in her history, other than her twin, that are linked to a higher risk of MS.</p>",
    options: ["Smoking cigarettes", "Working night shifts", "Little daylight and a low vitamin D", "Taking an oral contraceptive pill", "Drinking four coffees a day", "Having had the HPV vaccine", "Running most mornings"],
    a: [0, 1, 2],
    why: "Three of her exposures are on the MS risk list: <b>smoking</b> (which also worsens outcomes once MS starts), <b>shift work</b>, and <b>low sunlight and vitamin D</b>, the reason MS rises with latitude; her level of 31 nmol/L is well below normal. The other big environmental factor is <b>Epstein-Barr virus</b>, likely necessary but not sufficient, and obesity in adolescence also counts, but her weight has always been normal. Vaccines, the oral contraceptive pill, coffee and exercise are not risk factors, and the fear of vaccines is a misconception worth correcting. Her identical twin does raise her risk, but genes explain only part of it, which is why the modifiable factors are worth addressing." });

  Q2.sba({ id: "n14-multiple-sclerosis-04", lec: L, ref: "#types", src: ["module-neuro-Q86"],
    q: "<p>Gord Mackenzie, 56, a retired electrician, has had 6 years of slowly worsening walking. It began with scuffing his right toe on stairs; now his legs feel stiff, he stumbles, and he uses a cane outdoors. He has never had a sudden new symptom, and nothing has ever got better for a while. His legs are spastic with brisk reflexes and upgoing toes, and tandem gait is unsteady. MRI shows several ovoid periventricular lesions and a short, partial lesion in the cervical cord. His CSF has oligoclonal bands. B12 is 410 pmol/L (150–600).</p><p>Which best describes his illness and its treatment?</p>",
    options: ["Primary progressive MS; ocrelizumab can slow its course", "Secondary progressive MS; few treatments change its course", "Relapsing-remitting MS; early high-efficacy therapy is advised", "Clinically isolated syndrome; repeat the MRI before treating", "Pseudo-relapse; look for an infection and treat it"],
    a: 0,
    why: "Gradual worsening <b>from the start</b>, with no attacks and no periods of recovery, is <b>primary progressive MS</b>, the classic picture being slowly worse gait and balance over years. The MRI lesions and oligoclonal bands support MS, and a normal B12 removes one mimic of a slowly worsening spastic gait. <b>Ocrelizumab</b>, a B-cell therapy, can slow primary progressive disease. <b>Secondary progressive MS</b> looks the same now, but it follows years of relapsing-remitting disease, which he never had. Relapsing-remitting MS and a clinically isolated syndrome are defined by attacks, and a pseudo-relapse is a short flare of old symptoms with heat or infection." });

  Q2.sba({ id: "n14-multiple-sclerosis-05", lec: L, ref: "#types",
    q: "<p>Linda Pereira, 52, a bank manager, had a week of painful blurred vision in her left eye at age 29 and a month of numb, weak legs at 33; both recovered well, and she took an injectable disease-modifying drug for years. She has had no new episode for 9 years. Over the last 4 years she has slowly found walking harder, tires by mid-afternoon and struggles to keep track of meetings. Her legs are spastic with brisk reflexes and upgoing toes. Her MRI shows no new or enhancing lesions compared with 2 years ago.</p><p>Which best describes her illness and its treatment?</p>",
    options: ["Primary progressive MS; ocrelizumab can slow its course", "Secondary progressive MS; few treatments change its course", "Relapsing-remitting MS; early high-efficacy therapy is advised", "Clinically isolated syndrome; repeat the MRI before treating", "Pseudo-relapse; look for an infection and treat it"],
    a: 1,
    why: "Years of <b>relapsing-remitting</b> disease (optic neuritis, then a cord attack, each with good recovery) followed by slow worsening <b>without relapses or new lesions</b> is <b>secondary progressive MS</b>. Its typical complaints are exactly hers: more fatigue, cognitive trouble and harder walking. This is the later, neurodegenerative biology of MS rather than the inflammatory one, so <b>few treatments</b> change its course, and support for fatigue, walking and mood matters most. <b>Primary progressive MS</b> has the same slow worsening but from the very start, with no earlier attacks; that one detail separates them. Calling this relapsing-remitting MS ignores that nothing new has happened on MRI and there are no attacks to prevent." });

  Q2.sba({ id: "n14-multiple-sclerosis-06", lec: L, ref: "#relapses",
    q: "<p>Megan Doucet, 35, has relapsing-remitting MS treated with ocrelizumab. Three years ago a relapse left her left leg heavy and numb, and it recovered almost fully. Since yesterday evening, about 30 hours ago, the same leg has felt heavy and numb again. For 2 days she has had burning on urination and frequency. T 38.4 °C, HR 102, BP 118/74. Her left leg is 4/5 with a brisk knee reflex, as recorded after the old relapse; there are no other new signs. Urine dipstick: nitrites positive, leukocyte esterase 3+.</p><p>What is the most appropriate next step?</p>",
    options: ["Treat the urinary infection, then reassess her leg", "Give high-dose IV methylprednisolone for a relapse", "Arrange an urgent gadolinium MRI to find a new lesion", "Switch her disease-modifying drug to natalizumab", "Start baclofen for the stiffness and heaviness in her leg"],
    a: 0,
    why: "This is a <b>pseudo-relapse</b>: an <b>old</b> symptom in the <b>same</b> leg, flaring with <b>fever and a urinary tract infection</b>, with no new signs. A true relapse needs new neurological symptoms lasting 24 hours or more that are <b>not explained by another cause</b>. The 30-hour duration is the trap; the infection explains it. Treat the infection and the leg should settle as the fever does. Steroids, an urgent MRI and a change of disease-modifying therapy are for genuine relapses. Her B-cell therapy matters in another way: drugs like ocrelizumab raise the risk of infections, which are common pseudo-relapse triggers. Heat does the same thing (<b>Uhthoff's phenomenon</b>)." });

  Q2.match({ id: "n14-multiple-sclerosis-07", lec: L, ref: "#relapses", src: ["new-neuro-Q16"],
    q: "<p><b>Where is the lesion?</b> For each patient, choose the most likely site of the lesion causing the new symptoms.</p>",
    options: ["Optic nerve", "Periventricular white matter of the cerebrum", "Brainstem or cerebellum", "Cervical spinal cord", "Thoracic spinal cord", "Lumbosacral nerve roots", "Common fibular nerve", "Neuromuscular junction"],
    items: [
      { q: "Rohan Mehta, 24, has 2 days of spinning vertigo, vomiting and double vision when he looks to the left. He has nystagmus and can't walk heel-to-toe; strength, sensation and reflexes are normal.", a: 2,
        why: "Vertigo, double vision, nystagmus and gait ataxia with normal limbs is a <b>brainstem/cerebellar</b> attack, one of the typical first presentations of MS. Double vision means the eye-movement pathways in the brainstem are involved." },
      { q: "Élise Tremblay, 31, has a week of tingling, clumsy hands. Bending her head forward sends an electric shock down her spine into her legs. Her reflexes are brisk in all four limbs.", a: 3,
        why: "<b>Lhermitte's sign</b>, an electric shock down the spine on neck flexion, comes from a demyelinated <b>cervical cord</b>; hand symptoms and brisk reflexes in arms and legs place the lesion at or above the arm segments." },
      { q: "Tom Baptiste, 38, has 5 days of numbness from the umbilicus down, weak legs and urinary urgency. His arms are normal; his knee reflexes are brisk and his toes go up.", a: 4,
        why: "A sensory level at the umbilicus (T10), upper motor neuron legs and bladder urgency with normal arms is a <b>thoracic myelitis</b>, the commonest first attack of MS; the cord lesion is typically short and partial. Brisk reflexes rule out the roots." },
      { q: "Danielle Roy, 42, has known MS. After a 6-hour flight with her legs crossed, she has a right foot drop and numbness over the top of the foot. Foot eversion is weak, inversion is strong, and the ankle reflex is normal.", a: 6,
        why: "Weak dorsiflexion and eversion with <b>strong inversion</b> and a normal ankle reflex is a <b>common fibular nerve</b> palsy at the fibular head from crossed legs; an L5 root lesion would also weaken inversion. MS affects only the CNS, so a lower motor neuron pattern needs another explanation." },
    ],
    why: "MS attacks the brain, optic nerves and spinal cord. Localize every new symptom before calling it a relapse." });

  Q2.case({ id: "n14-multiple-sclerosis-08", lec: L, ref: "#diagnosis", src: ["reviews-neuro-Q34", "workbook-neuro-Q1"],
    stem: "<p>Chloé Gagnon, 29, a graphic designer, comes to the ED with 4 days of blurred vision in her right eye and an ache behind it that is worse when she moves the eye. Colours look washed out on the right. She has never had neurological symptoms before. Visual acuity is 20/80 on the right and 20/20 on the left, and she has a right relative afferent pupillary defect. Fundoscopy of both eyes is normal, and the rest of her neurological exam is normal.</p>",
    parts: [
      { type: "sba", ref: "#relapses",
        q: "Which best explains her findings, including the normal fundi?",
        options: ["Inflammation of the right optic nerve behind the eye", "Occlusion of the right central retinal artery, now reopened", "A lesion in the left occipital cortex", "A lesion compressing the optic chiasm", "Early swelling of both optic discs from raised intracranial pressure"],
        a: 0,
        why: "Painful vision loss in one eye, worse with eye movement, with washed-out colours and a <b>relative afferent pupillary defect</b> is <b>optic neuritis</b>, a common first attack of MS. The inflammation usually sits in the optic nerve <b>behind the eye</b>, so the disc looks normal. A central retinal artery occlusion is painless and leaves a pale, swollen retina. Chiasmal and occipital lesions cause field defects in both eyes and no pain on eye movement. Papilledema affects both discs, is visible on fundoscopy, and spares acuity early on." },
      { type: "sba", ref: "#diagnosis",
        add: "<p>MRI of the brain with gadolinium is shown (FLAIR on the left, T1 on the right). Other slices show one more lesion, in the pons. After gadolinium the pontine lesion enhances and the others do not. Spinal cord MRI is normal. B12, syphilis and HIV tests are normal.</p>",
        img: "assets/images/week-14/multiple-sclerosis/mri.jpg", alt: "Two axial brain MRI images, FLAIR on the left and T1 on the right, with arrows marking lesions.",
        q: "Using the 2017 diagnostic criteria, and assuming no better explanation turns up, which conclusion is correct?",
        options: ["She already meets the criteria for MS at this attack", "She can't meet the criteria until a second attack", "She needs oligoclonal bands to meet the criteria", "She needs a spinal cord lesion to meet the criteria", "She needs a new lesion on a repeat MRI to meet the criteria"],
        a: 0,
        why: "MS is diagnosed by <b>dissemination in space</b> and <b>in time</b>, with no better explanation. <b>Space:</b> lesions in 2 or more typical regions. The images show ovoid lesions against the lateral ventricles (<b>periventricular</b>) and she has a <b>pontine</b> lesion (<b>infratentorial</b>): two regions. <b>Time:</b> an enhancing (new, active) lesion alongside non-enhancing (older) ones shows lesions formed at different times, so one MRI can do it. She therefore has MS at her first attack, with no need to wait for a second attack or a repeat scan. Oligoclonal bands can stand in for dissemination in time, but she doesn't need them, and the cord is only one of the four regions." },
      { type: "sba", ref: "#types",
        add: "<p>She is told she has MS and asks what the next 10 years are likely to look like.</p>",
        q: "Which course is her MS most likely to follow?",
        options: ["Attacks separated by periods of fairly good recovery", "Slow, steady worsening from now on, without distinct attacks", "Steady worsening from now on, with attacks on top of it", "No further attacks, since most people have only one", "Loss of the ability to walk unaided within a few years"],
        a: 0,
        why: "Most people with MS start with <b>relapsing-remitting MS</b>: attacks, usually with reasonable recovery, separated by quiet periods. A young woman whose first attack is optic neuritis fits it exactly. Steady worsening from onset is <b>primary progressive MS</b>, the minority pattern, usually in older patients. After years of relapses some people move into <b>secondary progressive MS</b>, with slow worsening and no clear attacks, and relapses can leave residual damage, which is why treatment aims to prevent them. Rapid loss of walking is not typical: in natural-history data many still have only minor disability 6–8 years in, and needing help to walk typically comes decades later." },
      { type: "sba", ref: "#treatment",
        add: "<p>She has no plans for pregnancy, works full time, and asks whether she can hold off on medication until she has another attack.</p>",
        q: "Which approach do most MS neurologists now recommend for her?",
        options: ["Start a high-efficacy therapy such as ocrelizumab soon", "Start an injectable such as interferon, and escalate after a relapse", "Hold off on disease-modifying therapy until a second attack", "Start fampridine to protect her axons from further damage", "Give a course of oral steroids each month to prevent relapses"],
        a: 0,
        why: "The old approach began with mild drugs and escalated only after relapses. Most MS neurologists now <b>invert the pyramid</b> and start <b>high-efficacy therapy early</b>, such as a <b>B-cell therapy</b> (ocrelizumab, ofatumumab, rituximab) or natalizumab, because each relapse can leave permanent damage, and preventing relapses in the early, inflammatory phase may delay progression. Waiting for a second attack gives that window away. Fampridine improves walking speed; it is symptomatic and doesn't modify the disease. Monthly steroids are not a disease-modifying therapy. Counsel her about the main risk of B-cell drugs: infections." },
    ],
    wrap: "Painful monocular vision loss with a normal disc is optic neuritis; one MRI can show dissemination in space and time at a first attack, most people follow a relapsing-remitting course, and high-efficacy therapy now starts early." });

  Q2.sba({ id: "n14-multiple-sclerosis-09", lec: L, ref: "#diagnosis", src: ["hippo-neuro-Q64"],
    q: "<p>Sofia Rinaldi, 27, a teacher, has had 8 days of numbness rising from her feet to just below her breasts, with urinary urgency; it is now starting to improve. She has a sensory level at T5, brisk knee reflexes and upgoing toes. MRI of the spine with gadolinium shows two short lesions, each occupying part of the cord's width, at T4 and T7; the T4 lesion enhances and the T7 lesion does not. MRI of the brain with gadolinium is normal. Her CSF has oligoclonal bands that are absent from her serum. B12, syphilis and HIV tests are normal.</p><p>Using the 2017 diagnostic criteria, which conclusion about dissemination in space and in time is correct?</p>",
    options: ["Time is shown but space is not, so she doesn't meet the criteria yet", "Space and time are both shown, so she meets the criteria now", "Space is shown but time is not, so she doesn't meet the criteria yet", "Neither is shown, since showing them takes a second clinical attack", "Her oligoclonal bands alone are enough to meet the criteria now"],
    a: 0,
    why: "Count regions, not lesions. <b>Dissemination in space</b> needs lesions in <b>2 or more</b> typical regions (periventricular, cortical/juxtacortical, infratentorial, spinal cord). Both of her lesions are in the spinal cord and her brain is clear, so that is one region. <b>Dissemination in time</b> is shown twice over: an enhancing lesion alongside a non-enhancing one, and <b>CSF-specific oligoclonal bands</b>, which can substitute for time but <b>not</b> for space. So she doesn't meet the criteria yet; a lesion in another region on follow-up MRI, or a new attack elsewhere, would complete them. MRI and lumbar puncture are the key tests, read together with the history and exam." });

  Q2.sata({ id: "n14-multiple-sclerosis-10", lec: L, ref: "#diagnosis",
    q: "<p>Marcus Bell, 34, is referred to neurology with 3 weeks of numb, stiff legs and urinary hesitancy. He has a sensory level at T8, brisk knee reflexes and upgoing toes. His family doctor has written “likely MS” on the referral.</p><p>Which of these results, if found, would point away from MS and toward another diagnosis? Select all that apply.</p>",
    options: ["A cord lesion spanning six vertebral segments and the whole cord width", "Vitamin B12 95 pmol/L (150–600) with an MCV of 112 fL (80–100)", "A positive treponemal test for syphilis", "Ovoid brain lesions lying perpendicular to the lateral ventricles", "Oligoclonal bands in the CSF that are absent from the serum", "A short cord lesion occupying part of the cord's width"],
    a: [0, 1, 2],
    why: "MS cord lesions are typically <b>short and partial</b>, and ovoid periventricular lesions perpendicular to the ventricles (<b>Dawson's fingers</b>) and CSF-specific <b>oligoclonal bands</b> both support MS. The diagnosis also needs <b>no better explanation</b>, so look for mimics. A long, full-width cord lesion suggests <b>neuromyelitis optica spectrum disorder</b>, a related autoimmune disease treated differently. A low B12 with large red cells points to <b>subacute combined degeneration</b>, a metabolic myelopathy. A positive syphilis test raises an infectious myelopathy. Other mimics include sarcoidosis, lymphoma, HIV, Lyme disease, toxins such as cocaine, and vascular disease." });

  Q2.sba({ id: "n14-multiple-sclerosis-11", lec: L, ref: "#treatment",
    q: "<p>Rania Aziz, 38, has relapsing-remitting MS and has taken natalizumab for 4 years without a relapse. Over the past 6 weeks her husband has noticed she is slower and more irritable; she has trouble finding words and keeps bumping into things on her right. She has no fever or headache. She has a right homonymous hemianopia and a mildly clumsy right hand. MRI shows a large new lesion in the left parieto-occipital white matter that reaches the cortex and does not enhance; her old periventricular lesions are unchanged.</p><p>What is the most likely diagnosis?</p>",
    options: ["Progressive multifocal leukoencephalopathy", "A new relapse of MS in the left cerebral hemisphere", "Conversion to secondary progressive MS", "A pseudo-relapse from a hidden infection", "An infarct in the left posterior cerebral artery territory"],
    a: 0,
    why: "<b>Natalizumab</b> stops immune cells from entering the brain, which is why it works, and also why it carries the risk of <b>progressive multifocal leukoencephalopathy</b>: JC virus reactivating in the brain and destroying oligodendrocytes. The clues are the drug, deficits that <b>keep progressing over weeks</b> instead of peaking and recovering, cortical features (word-finding, behaviour, a homonymous field cut) and a large non-enhancing white-matter lesion reaching the cortex. An MS relapse comes on over days and then plateaus, and new MS lesions usually enhance. A posterior cerebral artery stroke starts suddenly. Secondary progressive MS doesn't produce a large new lesion. Watching for this complication is part of every natalizumab plan." });

  Q2.sba({ id: "n14-multiple-sclerosis-12", lec: L, ref: "#symptoms",
    q: "<p>Karen Lefebvre, 47, has secondary progressive MS. For 3 months she has had urinary frequency, urgency and small voids with a sense that she never quite finishes, and she has had two urinary tract infections. Her urine today is clear. A bladder scan after she voids shows 420 mL (normal under 100 mL).</p><p>What is the most appropriate next step?</p>",
    options: ["Refer her to urology for incomplete emptying", "Start solifenacin to calm her overactive bladder muscle", "Start amitriptyline at night to settle the urgency", "Advise her to drink less fluid through the day and evening", "Start fampridine to improve her bladder control"],
    a: 0,
    why: "A post-void residual of <b>420 mL</b> means she is <b>retaining urine</b>, even though her main complaints (frequency, urgency, small voids) sound like an overactive bladder. In MS the bladder can be overactive and fail to empty at the same time, and retention explains her repeated infections. An <b>anticholinergic</b> such as solifenacin, or amitriptyline with its anticholinergic effect, would relax the bladder further and worsen the retention. That is why bladder drugs in MS go with a <b>urology referral to rule out retention</b>; she will likely need intermittent catheterization. Restricting fluids concentrates the urine and raises infection risk, and fampridine is for walking speed." });

  Q2.pick({ id: "n14-multiple-sclerosis-13", lec: L, ref: "#symptoms",
    q: "<p>Joanne Whitfield, 44, has secondary progressive MS. Today she reports three problems: her legs are stiff and jerk with painful spasms at night despite daily stretching; both feet burn and tingle, which keeps her awake; and she has urgency with occasional leaking. A bladder scan after voiding shows 40 mL (normal under 100 mL). Her mood and energy are good, and her walking speed hasn't changed.</p><p>Choose the 3 drugs that best target her problems.</p>",
    options: ["Baclofen", "Gabapentin", "Solifenacin", "Amantadine", "Fampridine", "Sildenafil", "Natalizumab", "Modafinil"],
    a: [0, 1, 2],
    why: "Match each drug to a symptom. <b>Baclofen</b> (or tizanidine) treats <b>spasticity</b>, along with stretching and physiotherapy. <b>Gabapentin</b> (or amitriptyline or duloxetine) treats <b>neuropathic pain and paresthesias</b>. <b>Solifenacin</b>, an anticholinergic, treats <b>urgency</b>, and it's safe here because her residual of 40 mL shows she empties well; with a large residual it would worsen retention. Amantadine and modafinil are for fatigue, fampridine for walking speed and sildenafil for erectile dysfunction, none of which she has. Natalizumab is a disease-modifying drug, not a symptomatic one, and secondary progressive MS has few disease-modifying options." });

  Q2.sba({ id: "n14-multiple-sclerosis-14", lec: L, ref: "#cases", src: ["module-neuro-Q87"],
    q: "<p>Heather Kim, 49, has had MS for 15 years. She has had no relapse for 5 years, but she now needs a cane to walk a block, where 2 years ago she walked it unaided. Her neurologist wants to record her disability at every visit in the standard MS way, to see whether it is still rising.</p><p>Which scale should the neurologist use?</p>",
    options: ["Expanded Disability Status Scale", "National Institutes of Health Stroke Scale", "Alberta Stroke Program Early CT Score", "Modified Rankin Scale", "Montreal Cognitive Assessment"],
    a: 0,
    why: "The <b>Expanded Disability Status Scale (EDSS)</b> is the standard measure of disability in MS. It runs from 0 (a normal neurological exam) through steps defined mostly by walking: limited walking distance, then needing a cane, then a wheelchair, up to being confined to bed. A score that keeps rising without relapses, as Heather's is, suggests she has moved into secondary progressive MS. The modified Rankin Scale and the NIH Stroke Scale are stroke tools (global outcome and acute deficit), the Alberta score grades early ischemic change on CT, and the Montreal Cognitive Assessment screens cognition only." });
})();

/* 14.3 Approach to Head Injuries · Neuro · engine v2 (2026-12-12). Spec: qbank/WRITING.md */
(function () {
  const L = "w14-head-injuries";

  Q2.order({ id: "n14-head-injuries-01", lec: L, ref: "#initial",
    q: "<p>Ravi Menon, 25, was the driver in a high-speed crash. Paramedics bring him in on a spine board in a cervical collar. He groans to pain, his breathing is snoring and his BP is 94/58.</p><p>Put the first steps of his ED care in order.</p>",
    options: [
      "Intubate with manual in-line stabilization of the neck",
      "Listen to both lungs to confirm the tube is ventilating them",
      "Place two large-bore IVs and send bloods, including clotting tests",
      "Score the GCS and examine the pupils",
      "Undress him fully and log-roll him to look for other injuries",
      "STAT non-contrast CT head"
    ],
    why: "Trauma care starts with the <b>primary survey</b> (ATLS), in order. <b>A</b>irway with C-spine precautions: snoring and a falling level of consciousness mean he needs a tube, placed with manual in-line traction so the neck doesn't move. <b>B</b>reathing: check both lungs after intubation. <b>C</b>irculation: he is hypotensive, so large-bore IVs and bloods, including tests for coagulopathy. <b>D</b>isability: the GCS and pupils. <b>E</b>xposure: find his other injuries. Only once he is stabilized does he go for the <b>STAT CT head</b>. A head-injured patient who dies of an obstructed airway or hidden bleeding never benefits from the scan." });

  Q2.sba({ id: "n14-head-injuries-02", lec: L, ref: "#initial", src: ["workbook-neuro-Q17", "workbook-neuro-Q83"],
    q: "<p>Agnes Kowalczyk, 63, is found confused at the bottom of her basement stairs with a cut on the back of her scalp. In the ED she says this is the worst headache of her life, and she vomits twice. GCS 13 (E3 V4 M6), pupils equal and reactive, BP 168/92, pulse 64. She takes no blood thinners. The resident wonders whether a ruptured aneurysm made her fall, and suggests a lumbar puncture to look for blood in the CSF.</p><p>What is the most appropriate next step?</p>",
    options: ["STAT non-contrast CT head", "Lumbar puncture now, before any imaging", "MRI of the brain and cervical spine", "Admit for neurological observations and scan only if her GCS falls", "EEG to look for an unwitnessed seizure"],
    a: 0,
    why: "She has a head injury with a <b>GCS below 15</b>, vomiting and a severe headache, so she needs a <b>STAT non-contrast CT head</b>: it is fast and shows any blood or mass that needs surgery. A <b>lumbar puncture</b> is never the first test after head trauma: with a possible mass lesion, removing CSF from below can set off herniation. If the CT is normal and a spontaneous aneurysmal bleed is still suspected, a lumbar puncture can follow, but only after the CT. MRI is too slow for the acute setting, and waiting for her GCS to fall before scanning wastes the time an expanding clot gives you. Trauma or not, the first test for blood in the head is the CT." });

  Q2.case({ id: "n14-head-injuries-03", lec: L, ref: "#severity", src: ["module-neuro-Q80", "module-neuro-Q81", "module-neuro-Q82", "hippo-neuro-Q61"],
    stem: "<p>Walter Ostrowski, 74, fell about 5 metres from a ladder and landed on the back of his head on a concrete driveway. He was comatose at the scene, and paramedics intubated him and put on a cervical collar. In the ED his eyes don't open to your voice or to a firm nail-bed press. With pain, both arms bend stiffly at the elbows and wrists onto his chest; he doesn't reach toward the stimulus or pull away from it.</p>",
    parts: [
      { type: "sba", ref: "#severity",
        q: "How should his GCS be recorded?",
        options: ["E1 V1 M3, a total of 5 (intubated)", "E1 V1 M4, a total of 6 (intubated)", "E2 V1 M3, a total of 6 (intubated)", "E1 V0 M3, a total of 4 (intubated)", "E1 V1 M2, a total of 4 (intubated)"],
        a: 0,
        why: "No eye opening, even to pain, is <b>E1</b>. An intubated patient can't speak, so verbal scores <b>1</b> (often written VT); the GCS has no zero, which rules out V0. Stiff flexion of the arms onto the chest is <b>abnormal (decorticate) flexion, M3</b>. Withdrawal (M4) is a normal-looking pull away from the pain, and extension (M2) is decerebrate posturing. His total of 5 is a <b>severe</b> head injury (3–8). Score the best response and always record the parts, because a total alone hides the intubation." },
      { type: "sata", ref: "#herniation",
        add: "<p>His pupils are 6 mm and fixed on both sides, and his corneal reflexes are absent. BP 212/114, pulse 46.</p>",
        q: "Which processes explain his coma, pupils, BP and pulse? Select all that apply.",
        options: ["Compression of both oculomotor nerves", "Compression of the medulla by herniating cerebellar tonsils", "Dysfunction of the reticular activating system", "Injury to the cervical spinal cord", "Compression of both facial nerves", "Compression of both abducens nerves"],
        a: [0, 1, 2],
        why: "His intracranial pressure is high and his brain is herniating. Fixed dilated pupils come from <b>oculomotor nerve compression</b> as the temporal lobes are pushed through the tentorial notch, and the coma from failure of the <b>reticular activating system</b>. High BP with a slow pulse is <b>Cushing's triad</b> (with irregular breathing), from <b>tonsillar herniation</b> compressing the medulla, which is soon fatal. A cervical cord injury causes neurogenic shock, with low BP, not high. Absent corneal reflexes reflect brainstem failure, not facial nerve compression. Stretched abducens nerves weaken eye abduction but explain none of these findings." },
      { type: "sata", ref: "#initial",
        q: "Which belong in his immediate management? Select all that apply.",
        options: ["Raise the head of the bed to about 30°", "IV mannitol or 3% saline", "STAT CT head", "Lumbar puncture to lower the pressure", "IV dexamethasone to reduce the brain swelling", "MRI of the cervical spine before the CT head"],
        a: [0, 1, 2],
        why: "These are the measures for <b>raised intracranial pressure</b>: keep the airway and the collar, raise the <b>head of the bed</b> about 30° to lower venous pressure, give an <b>osmotic agent</b> (mannitol or 3% saline) to draw water out of the brain, and get a <b>STAT CT head</b> to find a clot that needs surgery. A <b>lumbar puncture</b> is dangerous with a possible mass lesion, because lowering the pressure below the foramen magnum can pull the tonsils down. <b>Corticosteroids</b> treat vasogenic edema around tumours and have no role in traumatic brain injury. An MRI of the spine can wait: the collar protects the neck while the brain is the emergency." }
    ],
    wrap: "An intubated, comatose fall victim scores E1 V1 M3; fixed pupils and Cushing's triad mean herniation; treat raised pressure with head-up positioning, osmotherapy and a STAT CT, never a lumbar puncture or steroids." });

  Q2.sba({ id: "n14-head-injuries-04", lec: L, ref: "#severity",
    q: "<p>Mira Haddad, 34, came off her mountain bike onto a rock. In the ED she opens her eyes when you speak to her. She talks in full sentences but thinks it is 2019 and that she is at home. When you squeeze her trapezius, she reaches up and pushes your hand away.</p><p>Which best describes her GCS and the severity of her head injury?</p>",
    options: ["GCS 12, a moderate head injury", "GCS 13, a mild head injury", "GCS 11, a moderate head injury", "GCS 14, a mild head injury", "GCS 8, a severe head injury"],
    a: 0,
    why: "Eyes opening to voice is <b>E3</b>. Speaking in sentences while disoriented is <b>confused speech, V4</b>; inappropriate words (V3) would be random words that don't make a conversation. Reaching to push the painful stimulus away is <b>localizing, M5</b>; simply pulling the limb away would be withdrawal (M4). That makes <b>GCS 12</b>, a <b>moderate</b> head injury (9–12). Mild is 13–14, severe 3–8, and only 15 is minor. The trap is to call her mild because she is talking: the GCS, not the impression, grades the injury and predicts the outcome." });

  Q2.sba({ id: "n14-head-injuries-05", lec: L, ref: "#types",
    q: "<p>Tomas Novak, 23, was kicked in the head during an assault last night. In the ED he is alert with GCS 15 and a normal neurological exam. He has bruising around both eyes and behind his left ear, blood behind his left eardrum, and clear, salty fluid drips from his nose when he leans forward. His CT head, including bone windows, shows no fracture and no bleeding. The resident plans to discharge him because the CT is normal.</p><p>Which concern should most change this plan?</p>",
    options: ["A basilar skull fracture with a CSF leak, which risks meningitis", "Raised intracranial pressure, shown by the bruising around both eyes", "An evolving epidural hematoma from a torn middle meningeal artery", "Diffuse axonal injury, shown by the clear fluid from his nose", "An orbital floor fracture that needs urgent surgical repair"],
    a: 0,
    why: "<b>Raccoon eyes</b>, a <b>Battle sign</b> behind the ear, <b>hemotympanum</b> and clear fluid from the nose (<b>CSF rhinorrhea</b>) are the signs of a <b>basilar skull fracture</b>, and these fractures often don't show on CT. The leak is an open path from the nose or ear to the subarachnoid space, so the risk is <b>meningitis</b>: he needs observation, not discharge on the strength of a normal scan. The bruising around his eyes is blood tracking from the skull base, not a sign of raised pressure. An epidural would show on the CT, and diffuse axonal injury causes coma, not rhinorrhea. Trust the clinical signs over a normal CT." });

  Q2.match({ id: "n14-head-injuries-06", lec: L, ref: "#types", src: ["new-neuro-Q9", "new-neuro-Q10", "new-neuro-Q11", "workbook-neuro-Q16", "workbook-neuro-Q82"],
    q: "<p><b>Traumatic brain injuries.</b> For each patient, choose the injury that best explains the findings.</p>",
    options: ["Acute epidural hematoma", "Acute subdural hematoma", "Cerebral contusions", "Concussion", "Diffuse axonal injury", "Traumatic intracerebral hemorrhage", "Traumatic subarachnoid hemorrhage"],
    items: [
      { ref: "#diffuse", q: "Derek, 41, was the driver in a high-speed rollover. His GCS was 4 at the scene and he is still in a coma 3 weeks later. His CT showed scalp swelling and only a few tiny bright dots at the junction of grey and white matter and in the corpus callosum, with no collection.", a: 4,
        why: "Coma from the scene that persists, with a <b>nearly normal CT</b> showing tiny <b>petechial hemorrhages</b> at the grey–white junction and corpus callosum, is <b>diffuse axonal injury</b>: rotational acceleration shears axons throughout the brain." },
      { ref: "#diffuse", q: "Leila, 45, was thrown from her motorcycle at highway speed and had a GCS of 5 at the scene. Her CT shows thin bright blood filling the sulci over both hemispheres and outlining the basal cisterns, with no collection against the skull.", a: 6,
        why: "Blood in the <b>sulci and cisterns</b> lies in the subarachnoid space: a <b>traumatic subarachnoid hemorrhage</b> from pial vessels torn by acceleration, often alongside diffuse axonal injury. A ruptured berry aneurysm puts blood in the same space, but here the cause is the crash." },
      { ref: "#ich-contusion", q: "Colin, 36, was trapped in his car for 3 hours after a crash, had a GCS of 3 at the scene and died on arrival. At autopsy a single large, well-defined bleed fills the left frontal lobe, and the brain around it looks normal.", a: 5,
        why: "One large, <b>confluent</b>, well-defined bleed within the brain, with normal tissue around it, is a <b>traumatic intracerebral hemorrhage</b>, usually frontal or temporal, from deceleration or contact. Contusions are patchy, mixed with edema and usually multiple." }
    ],
    why: "Ask where the blood is: outside the brain (epidural, subdural), on its surface (subarachnoid), inside it as one clot (intracerebral) or as patchy bruises (contusions), or as tiny shearing bleeds (diffuse axonal injury)." });

  Q2.sba({ id: "n14-head-injuries-07", lec: L, ref: "#epidural", src: ["new-neuro-Q7", "hippo-neuro-Q66"],
    q: "<p>Dylan Price, 18, drove into a pole after a party. Witnesses say he was knocked out for about a minute, then walked around, talked and argued with police for the next 3 hours. In the ED he is now hard to rouse: he opens his eyes only to pain, mumbles words that don't fit the question and localizes to pain. His right pupil is 6 mm and sluggish, his left is 3 mm and brisk, and his left arm drifts down. He smells of alcohol, and his serum ethanol is 41 mmol/L (normal 0). The nurse thinks he is sleeping it off.</p><p>What best explains his decline?</p>",
    options: ["Epidural hematoma", "Alcohol intoxication", "Diffuse axonal injury", "Acute subdural hematoma", "Concussion"],
    a: 0,
    why: "A brief loss of consciousness, a <b>lucid interval</b> of hours, then a falling level of consciousness with an <b>ipsilateral dilated pupil</b> and <b>contralateral weakness</b> is the story of an <b>epidural hematoma</b>: a contact injury tears a dural vessel and the blood builds up until the temporal lobe herniates. Alcohol can explain drowsiness but never an unequal pupil or a one-sided drift, so it must not delay the CT. Diffuse axonal injury causes coma from the scene, not a lucid interval. An acute subdural classically leaves the patient comatose from the start, and concussion has no focal signs. Never blame alcohol for a falling level of consciousness after a head injury." });

  Q2.case({ id: "n14-head-injuries-08", lec: L, ref: "#epidural", src: ["new-neuro-Q5", "new-neuro-Q6", "reviews-neuro-Q14"],
    stem: "<p>Ethan Morrison, 19, was thrown from a car in a high-speed head-on crash. He was found unresponsive beside the road, but in the ambulance he woke up, answered questions, obeyed commands and moved all four limbs. Two hours after the crash he becomes hard to rouse in the ED. His right pupil is 7 mm and non-reactive and his left is 3 mm and reactive. He has a dense left hemiplegia, and his left arm flexes stiffly to pain. BP 166/94, pulse 54, with pauses in his breathing.</p>",
    parts: [
      { type: "sba", ref: "#herniation",
        q: "Which herniation best explains his right pupil and left-sided weakness?",
        options: ["Right uncal herniation", "Left uncal herniation", "Right subfalcine herniation", "Left subfalcine herniation", "Tonsillar herniation"],
        a: 0,
        why: "<b>Uncal (transtentorial) herniation</b> pushes the medial temporal lobe over the edge of the tentorium onto the <b>same-side oculomotor nerve</b>, so the pupil on the side of the mass dilates first (later the eye rests down and out), and onto the cerebral peduncle, whose corticospinal fibres cross lower down, so the weakness is <b>contralateral</b>. A right pupil with a left hemiplegia means a right-sided mass. Subfalcine herniation compresses the anterior cerebral artery and weakens a leg; it doesn't blow a pupil. His BP, pulse and breathing warn that <b>tonsillar herniation</b> may follow, but the tonsils compress the medulla, not the third nerve." },
      { type: "sba", ref: "#epidural",
        add: "<p>He is intubated with in-line stabilization of his neck, the head of the bed is raised and mannitol is running. The STAT CT shows a 3-cm lens-shaped bright collection over the right temporal lobe, beneath a temporal bone fracture, with midline shift.</p>",
        q: "What is the most appropriate next step?",
        options: ["Emergency craniotomy to evacuate the hematoma", "ICU admission and a repeat CT in 24 to 48 hours", "Lumbar puncture to lower the intracranial pressure", "IV dexamethasone to shrink the swelling around the clot", "More mannitol, operating only if the left pupil also dilates"],
        a: 0,
        why: "This is a <b>herniating epidural hematoma</b>, and the treatment is an <b>emergency craniotomy</b> to remove the clot. Any symptomatic epidural goes to surgery (as does an asymptomatic one over 1 cm); only a very small one is watched. Mannitol and head elevation only buy time, and waiting for the second pupil means waiting for brainstem damage. A repeat CT at 24–48 hours is how evolving contusions are followed. A lumbar puncture with a mass lesion can precipitate herniation, and steroids have no role in traumatic brain injury." },
      { type: "sba", ref: "#epidural",
        add: "<p>The clot is removed within the hour, and he is extubated the next day.</p>",
        q: "His mother asks how he is likely to do. Which reply best fits his injury?",
        options: ["A full recovery is likely, because the clot pressed on the brain from outside", "He is likely to stay disabled, because his coma at the scene points to diffuse axonal injury", "He is likely to stay disabled, because a fixed pupil means permanent midbrain damage", "His outlook is the same as an older man's with an acute subdural of the same size", "A full recovery is likely, because the bleed was venous and under low pressure"],
        a: 0,
        why: "An <b>epidural hematoma</b> comes from a contact injury: a fracture tears a dural vessel, and the clot compresses the brain from outside. The brain itself is often little injured, which is why he was <b>lucid</b> at first, and prompt evacuation often brings an <b>excellent recovery</b>. Brief unresponsiveness followed by lucidity argues against diffuse axonal injury, which causes persistent coma. A pupil that dilated from compression can recover once the pressure is relieved. The good outlook is not because the bleed was venous: an epidural is usually <b>arterial</b>, which is why it expands over hours. An <b>acute subdural</b> does worse because the acceleration that tears bridging veins also injures the brain beneath, and age over 65 adds to that." }
    ],
    wrap: "A lucid interval, then a blown pupil and contralateral hemiplegia, is an epidural hematoma herniating the uncus: craniotomy now, and the outlook is often excellent." });

  Q2.sba({ id: "n14-head-injuries-09", lec: L, ref: "#epidural", src: ["workbook-neuro-Q15"],
    q: "<p>Kwame Mensah, 26, was hit with a bottle just above his right ear in a bar fight and fell to the floor. His friends say he was 'out of it' for a few minutes. In the ED he is alert with GCS 15 and a headache. His CT shows a lens-shaped bright collection over the right temporal lobe beneath a fracture of the temporal bone; the collection stops at the suture lines.</p><p>Which vessel is most likely bleeding?</p>",
    options: ["Middle meningeal artery", "Bridging veins between the cortex and a dural sinus", "Pial vessels on the surface of the brain", "A berry aneurysm in the circle of Willis", "Small penetrating arteries deep in the brain"],
    a: 0,
    why: "A <b>lens-shaped (biconvex)</b> collection that stops at the sutures lies between the skull and the dura: an <b>epidural hematoma</b>. The dura is fixed tightly at the sutures, so the blood bulges inward instead of spreading. A fracture across the thin temporal bone near the pterion tears the <b>middle meningeal artery</b>, the commonest source (meningeal veins, diploic veins or a dural sinus can also bleed). Torn <b>bridging veins</b> make a crescent-shaped subdural that crosses sutures. Pial vessels bleed into the sulci, and an aneurysm causes a spontaneous subarachnoid bleed. His spell of confusion, then alertness, may be the start of a lucid interval, so he must be watched closely." });

  Q2.sba({ id: "n14-head-injuries-10", lec: L, ref: "#subdural", src: ["workbook-neuro-Q18"],
    q: "<p>Mateo Rivera, 26, was hit with a bottle just above his right ear in a bar fight and fell to the floor. His friends say he was 'out of it' for a few minutes. In the ED he is alert with GCS 15 and a headache. His CT shows a thin crescent-shaped bright collection spreading over the whole right hemisphere and crossing the suture lines; there is no fracture.</p><p>Which vessel is most likely bleeding?</p>",
    options: ["Middle meningeal artery", "Bridging veins between the cortex and a dural sinus", "Pial vessels on the surface of the brain", "A berry aneurysm in the circle of Willis", "Small penetrating arteries deep in the brain"],
    a: 1,
    why: "A <b>crescent-shaped</b> collection that hugs the whole hemisphere and <b>crosses suture lines</b> lies at the dura–arachnoid interface: an <b>acute subdural hematoma</b>. It comes from <b>bridging veins</b> torn as the brain moves inside the skull in acceleration–deceleration, here the fall to the floor. The middle meningeal artery bleeds between skull and dura, where the sutures hold the dura down and the clot becomes lens-shaped, and it usually needs a fracture, which he doesn't have. Pial vessels cause subarachnoid blood in the sulci. The same blow can cause either bleed: the shape on CT, not the story, tells you which." });

  Q2.pick({ id: "n14-head-injuries-11", lec: L, ref: "#epidural",
    q: "<p>You are the neurosurgery resident on call, reviewing six head-injured adults in the ED tonight.</p><p>Choose the 3 who need an operation to evacuate their clot.</p>",
    options: [
      "Alicia, 34: epidural hematoma 18 mm thick; GCS 15, no deficits",
      "Ben, 29: epidural hematoma 9 mm thick; GCS falling from 15 to 12, left pupil dilating",
      "Gus, 58: large temporal intracerebral hemorrhage with midline shift; GCS falling from 13 to 9",
      "Carl, 41: epidural hematoma 4 mm thick; GCS 15, no deficits",
      "Dana, 38: three small frontal contusions without shift; GCS 14, no deficits",
      "Eli, 47: small deep traumatic intracerebral hemorrhage without shift; GCS 15, no deficits"
    ],
    a: [0, 1, 2],
    why: "Surgery depends on symptoms and size. An <b>epidural hematoma</b> needs evacuation if it is <b>symptomatic</b>, whatever its thickness (Ben: falling GCS and a dilating pupil), or if it is <b>over 1 cm</b> thick even without symptoms (Alicia). Only a very small, asymptomatic one like Carl's is managed conservatively, with close watching and repeat imaging. A traumatic <b>intracerebral hemorrhage</b> needs surgery when it is large with shift, falling consciousness or deficits (Gus), but a small deep one without shift (Eli) is managed without surgery. Small contusions without mass effect (Dana) are watched with a repeat CT, because they evolve." });

  Q2.sba({ id: "n14-head-injuries-12", lec: L, ref: "#subdural", src: ["new-neuro-Q8"],
    img: "assets/images/week-14/head-injuries/asdh-ct.jpg", alt: "Lecture slide with a case summary and an axial non-contrast CT of the head.",
    q: "<p>Gerald Lapointe, 75, slipped on an icy sidewalk and struck his head 90 minutes ago. He was comatose at the scene. In the ED his right pupil is fixed and dilated, and his arms and legs extend stiffly to pain. His family wants full treatment. His CT head is shown.</p><p>What is the most appropriate next step?</p>",
    options: ["Emergency craniotomy to remove the clot", "A repeat CT in 24 to 48 hours to see if it grows", "Burr-hole drainage once the clot liquefies in a few weeks", "IV dexamethasone to reduce the brain swelling", "Observation with hourly neurological checks"],
    a: 0,
    why: "The CT shows a <b>crescent-shaped</b> bright collection along the whole right hemisphere with <b>midline shift</b>: an <b>acute subdural hematoma</b> from bridging veins torn as his head struck the ground. His blown right pupil and extensor posturing mean it is already herniating. Mortality from an acute subdural falls sharply if the clot is removed by <b>craniotomy within 4 hours</b> of the injury, so time is the one factor still in the team's hands (his age and low GCS are not). Burr holes suit a liquefied chronic subdural, not fresh clot. A repeat CT at 24–48 hours is for contusions, and steroids have no role in head injury." });

  Q2.sba({ id: "n14-head-injuries-13", lec: L, ref: "#diffuse", src: ["module-neuro-Q83"],
    q: "<p>Dorothy Bauer, 80, fell backward down her basement stairs and was comatose at the scene. Her CT showed a thin left acute subdural hematoma with slight midline shift, which was evacuated within 3 hours. A week later her GCS is still 6. A repeat CT shows no new blood, no contusions, no swelling and no shift, and an EEG shows diffuse slowing without seizure activity. Her oxygen level and BP never fell.</p><p>What best explains her persistent coma?</p>",
    options: ["Diffuse axonal injury", "Recurrent subdural bleeding", "Non-convulsive seizures", "Contrecoup frontal contusions", "Hypoxic brain injury"],
    a: 0,
    why: "Coma that persists after the clot is gone, with a <b>CT that looks nearly normal</b>, points to <b>diffuse axonal injury</b>. Acceleration–deceleration, the force that tore her bridging veins, also shears axons at the grey–white junction, corpus callosum and dorsolateral pons, and those small lesions are hard to see on CT. That is why an acute subdural so often comes <b>with</b> diffuse axonal injury, and why its mortality comes mostly from the underlying brain injury. The repeat CT excludes recurrent bleeding and contusions, the EEG excludes non-convulsive seizures, and she was never hypoxic. One mechanism often causes several injuries at once, so look for the others." });

  Q2.sba({ id: "n14-head-injuries-14", lec: L, ref: "#ich-contusion", src: ["new-neuro-Q12"],
    q: "<p>Martin Leduc, 43, fell backward off his bike and struck the back of his head on the road; he wasn't wearing a helmet. He was confused at the scene but never lost consciousness. Over the next week his wife says he has become rude and disinhibited, and he complains that his coffee has no smell.</p><p>Which injury best explains this picture?</p>",
    options: ["Contrecoup contusions of the frontal lobes", "Coup contusion of the occipital lobe", "Diffuse axonal injury of the corpus callosum", "Epidural hematoma over the temporal lobe", "Traumatic subarachnoid blood in the basal cisterns"],
    a: 0,
    why: "A blow to the back of the head stops the skull suddenly while the brain keeps moving and strikes the front of the skull: a <b>contrecoup</b> injury, <b>opposite</b> the impact. The frontal poles and orbitofrontal cortex rest on the rough floor of the anterior cranial fossa, so <b>frontal contusions</b> are common, causing <b>personality change and disinhibition</b>, and the olfactory nerves can tear at the cribriform plate, causing <b>loss of smell</b>. A coup contusion lies under the impact (occipital) and would affect vision, not behaviour. Diffuse axonal injury causes coma, and an epidural causes a lucid interval and then decline." });

  Q2.sata({ id: "n14-head-injuries-15", lec: L, ref: "#ich-contusion", src: ["hippo-neuro-Q62"],
    q: "<p>Priya Raman, 52, fell from a step stool and struck her right temple. In the ED she is drowsy but oriented, GCS 14, with no focal deficits. Her CT shows several patchy areas in the right frontal and temporal poles that mix bright and dark densities, with no midline shift and no collection against the skull.</p><p>Which are appropriate now? Select all that apply.</p>",
    options: ["Admit her for frequent neurological observations", "Repeat the CT head in 24 to 48 hours", "Craniotomy to remove the bruised tissue", "IV dexamethasone to reduce the swelling around them", "Discharge home, since the dark areas mean old injury", "Lumbar puncture to look for subarachnoid blood"],
    a: [0, 1],
    why: "Patchy areas that <b>mix bright blood with dark edema and necrosis</b>, usually several and frontal or temporal, are <b>cerebral contusions</b>; a traumatic intracerebral hemorrhage would be a single, well-defined, uniformly bright clot. Contusions <b>evolve</b>: they can swell or bleed later, so she is admitted for <b>neurological observations</b> and gets a <b>repeat CT at 24–48 hours</b>. Small contusions without mass effect don't need surgery; large ones with shift do. The dark areas are fresh edema, not old injury. Steroids have no role in head injury, and a lumbar puncture adds nothing and is risky with a mass lesion." });

  Q2.match({ id: "n14-head-injuries-16", lec: L, ref: "#herniation",
    q: "<p><b>Herniation after head injury.</b> For each patient, choose the structure whose compression best explains the new finding.</p>",
    options: ["Oculomotor nerve", "Abducens nerve", "Cerebral peduncle", "Medulla oblongata", "Anterior cerebral artery", "Posterior cerebral artery"],
    items: [
      { q: "Hamid, 50, has a large right frontal contusion that pushes the midline to the left. Today his left leg is weak, while his left arm and face are normal.", a: 4,
        why: "<b>Subfalcine herniation</b> pushes the cingulate gyrus under the falx, where it can kink the <b>anterior cerebral artery</b>. That artery supplies the medial motor strip for the leg, so the leg is weak and the arm spared; compressing the cerebral peduncle would weaken the arm and leg together." },
      { q: "Joanne, 61, survived a right uncal herniation from an acute subdural hematoma. As she wakes, she bumps into things on her left, and testing shows a left homonymous hemianopia.", a: 5,
        why: "The herniating uncus can trap the <b>posterior cerebral artery</b> against the tentorium, causing an occipital infarct and a contralateral <b>homonymous hemianopia</b>." },
      { q: "Kevin, 24, has a large traumatic hematoma in the posterior fossa. His BP climbs to 224/118, his pulse falls to 42, and his breathing becomes irregular, then stops.", a: 3,
        why: "<b>Tonsillar herniation</b> pushes the cerebellar tonsils through the foramen magnum onto the <b>medulla</b>, giving <b>Cushing's triad</b> (hypertension, bradycardia, irregular breathing or apnea) and then cardiorespiratory arrest." },
      { q: "Sanjay, 48, has diffuse brain swelling after a crash. He is drowsy but complains of double vision when he looks to either side, and neither eye moves fully outward.", a: 1,
        why: "As the brainstem is pushed down, the long, thin <b>abducens nerves</b> are stretched, weakening the lateral rectus on one or both sides: a false localizing sign. An oculomotor palsy would give a dilated pupil and a down-and-out eye." }
    ],
    why: "Descending herniation damages what it pushes against: cranial nerves III, IV and VI, the anterior and posterior cerebral arteries, the brainstem (Duret hemorrhages) and finally the medulla." });

  Q2.case({ id: "n14-head-injuries-17", lec: L, ref: "#concussion", src: ["new-neuro-Q13", "new-neuro-Q14", "new-neuro-Q15"],
    stem: "<p>Amira Saleh, 17, is in Grade 12 and plays competitive soccer. On a hot, humid July afternoon, after feeling well all game, she is struck on the back of the head by a hard-kicked ball. She doesn't lose consciousness, but at once she has a severe headache and nausea and feels 'foggy'. On the sideline 20 minutes later her GCS is 15 and her neurological exam is normal. She has no neck pain or tenderness, her temperature is 37.4 °C and she is drinking well.</p>",
    parts: [
      { type: "sba", ref: "#concussion",
        q: "What is the most likely diagnosis?",
        options: ["Concussion", "Heat exhaustion", "Acute epidural hematoma", "Traumatic subarachnoid hemorrhage", "Diffuse axonal injury"],
        a: 0,
        why: "Symptoms that start <b>the moment she was hit</b>, after feeling well all game, with a normal GCS and no focal signs, are a <b>concussion</b>: a diffuse, mild traumatic brain injury and a <b>clinical diagnosis</b>. Most concussed people never lose consciousness. Heat exhaustion is tempting on a hot day, but it builds over time and doesn't start with a blow. An epidural brings a lucid interval and then decline with focal signs. Traumatic subarachnoid hemorrhage and diffuse axonal injury come with loss of consciousness and coma, not a GCS of 15." },
      { type: "sba", ref: "#management",
        add: "<p>After 48 hours of rest at home her headache is gone. She wants to be back in class on Monday and to play in a tournament on Saturday.</p>",
        q: "What is the most appropriate plan?",
        options: ["A gradual return to school, then a stepwise return to soccer", "Play on Saturday, since she has been symptom-free for 48 hours", "No school or sport until she is 2 weeks symptom-free", "Full-time school and full-contact practice this week", "A stepwise return to soccer first, since exercise speeds recovery"],
        a: 0,
        why: "After <b>24–48 hours of rest</b>, the rule is <b>return to learn before return to play</b>. She goes back to school gradually (part time, easiest classes first, with breaks), and only when she manages school without symptoms does she start the <b>stepwise return to soccer</b>, with medical clearance before full contact. Being symptom-free for 48 hours doesn't let her skip stages, and weeks of rest are no longer advised. Sport never comes before school. If symptoms return at any stage, she drops back a stage." },
      { type: "sba", ref: "#consequences",
        add: "<p>Two months later her headaches come back whenever she studies or tries to run, her concentration is poor and she still can't play. She has had no further hits, and her neurological exam is normal.</p>",
        q: "What is the most likely diagnosis?",
        options: ["Post-concussion syndrome", "Second-impact syndrome", "Chronic traumatic encephalopathy", "Post-traumatic epilepsy", "A missed diffuse axonal injury"],
        a: 0,
        why: "Symptoms lasting beyond <b>4 weeks in a youth</b> (2 weeks in an adult) are <b>post-concussion syndrome</b>; hers have lasted 2 months, with headaches brought on by mental and physical effort. It is commoner after repeated concussions, and permanent removal from play is recommended for a player like her. <b>Second-impact syndrome</b> is brain swelling after a second hit before recovery, and she had no second hit. <b>Chronic traumatic encephalopathy</b> is a degeneration years after many concussions. Post-traumatic epilepsy means seizures, and diffuse axonal injury causes coma from the start." }
    ],
    wrap: "Concussion is a clinical diagnosis: rest 24–48 hours, return to learn before return to play, and symptoms beyond 4 weeks in a teenager are post-concussion syndrome." });

  Q2.sba({ id: "n14-head-injuries-18", lec: L, ref: "#concussion",
    q: "<p>Liam Doucette, 14, a running back, was hit hard in the chest by a tackle. His head snapped back but struck nothing. He wore a helmet and never lost consciousness. Ten minutes later he has a headache, feels dizzy and 'in a fog', and his neurological exam is normal. His father says it can't be a concussion: Liam didn't hit his head, had a helmet on and wasn't knocked out.</p><p>Which reply is most accurate?</p>",
    options: ["He may have one: whiplash alone can shake the brain inside the skull", "He may have one, but only an MRI of the brain can confirm it", "Without loss of consciousness, this is a 'bell-ringer' rather than a concussion", "The helmet protected his brain, so his symptoms come from the neck muscles", "It can't be one without a blow to the head; this is more likely a neck strain"],
    a: 0,
    why: "Concussion comes from <b>rotational acceleration</b> of the brain inside the skull, so <b>no head impact is needed</b>: a hit to the chest can whip the head and brain. <b>Helmets</b> prevent skull fractures and bleeds but <b>don't prevent concussion</b>, and most concussed athletes <b>never lose consciousness</b>. A 'bell-ringer' is a concussion by another name. No imaging test confirms it, MRI included: imaging is normal, and the diagnosis is clinical, from his symptoms after the hit. He should be removed from play and assessed." });

  Q2.pick({ id: "n14-head-injuries-19", lec: L, ref: "#concussion",
    q: "<p>Owen Lavoie, 13, has his second concussion in 6 months after a body check in hockey. He wore a helmet and didn't lose consciousness, and a CT head at another ED was normal. His coach, who is 25, took a similar hit last month and was back on the ice in 10 days. Owen's parents ask why the doctor expects Owen's recovery to take longer.</p><p>Choose the 2 features that best explain a slower recovery.</p>",
    options: ["His age", "His concussion 6 months ago", "Not losing consciousness", "Wearing a helmet", "His normal CT head", "Being body-checked rather than struck on the head"],
    a: [0, 1],
    why: "<b>Young brains recover more slowly</b> than adult ones, and <b>after one concussion</b> the next takes less force to cause and longer to recover from. Owen has both, so a slower recovery than his coach's is expected. Loss of consciousness isn't needed for a concussion, and its absence doesn't promise a quick recovery. A helmet prevents fractures, not concussion. A normal CT is expected, since concussion doesn't show on imaging. A check that whips the head causes concussion as surely as a direct blow." });

  Q2.sata({ id: "n14-head-injuries-20", lec: L, ref: "#diagnosis", src: ["module-neuro-Q85"],
    q: "<p>Dominic Tremblay, 17, a junior hockey player, is checked into the boards and his helmeted head strikes the glass. He doesn't lose consciousness. He skates to the bench with a headache, dizziness and 'seeing stars'. As team physician you find GCS 15, a normal neurological exam and no neck pain. It is the third period and his team is down by a goal.</p><p>Which are appropriate at the rink? Select all that apply.</p>",
    options: ["Remove him from the game and keep him on the bench, checking on him often", "Send him to the ED at once if he becomes drowsy, develops severe neck pain or feels tingling in a limb", "Let him rest alone in the quiet dressing room", "Give ibuprofen for his headache", "Arrange a CT head tonight because the hit was hard", "Let him back on the ice if he is symptom-free after 15 minutes"],
    a: [0, 1],
    why: "<b>Recognize and remove</b>: a suspected concussion is out of play for the day, whatever the score. He stays where staff can <b>watch and recheck him often</b>, not alone in a dressing room where a decline would be missed. The <b>ED triggers</b> are a GCS below 15 or a deteriorating mental state (drowsiness), a possible spinal injury (severe neck pain, limb tingling), and worsening symptoms or new neurological signs. Without them no CT is needed: concussion is a clinical diagnosis and the scan would be normal. Avoid ibuprofen, which can mask a worsening headache. Feeling better after 15 minutes doesn't clear him to return." });

  Q2.sba({ id: "n14-head-injuries-21", lec: L, ref: "#diagnosis", src: ["hippo-neuro-Q63"],
    q: "<p>Aiden Clarke, 15, is tackled in a rugby match and his head hits the ground. He doesn't lose consciousness. On the sideline 10 minutes later he is alert and obeys commands, with a headache and nausea. He knows the score, which half it is and who they are playing. His neurological exam is otherwise normal, and he has no neck pain or tenderness. Over the next 30 minutes his symptoms stay the same.</p><p>What is the most appropriate plan?</p>",
    options: ["Keep him out, watch him and arrange a medical assessment", "Send him to the emergency department now", "Let him return to play once he is symptom-free for 15 minutes", "Order an urgent CT head to look for a bleed", "Two weeks of complete rest in a dark room"],
    a: 0,
    why: "He has a <b>suspected concussion</b>, so he is out of play for the day and needs a <b>medical assessment</b> by a physician or nurse practitioner, even if his symptoms settle. Nothing sends him to the ED: he is fully oriented, so his <b>GCS is 15</b>; his mental state isn't deteriorating, his symptoms aren't worsening, there are no new neurological signs, and nothing suggests a spinal injury. Without those, a CT isn't needed, since concussion is a clinical diagnosis with normal imaging. Returning after 15 minutes symptom-free is never allowed, and weeks of dark-room rest are no longer advised: 24–48 hours of rest, then a gradual return." });

  Q2.sba({ id: "n14-head-injuries-22", lec: L, ref: "#diagnosis", src: ["hippo-neuro-Q63"],
    q: "<p>Aiden Clarke, 15, is tackled in a rugby match and his head hits the ground. He doesn't lose consciousness. On the sideline 10 minutes later he is alert and obeys commands, with a headache and nausea. He can't tell you the score or which half it is, and he asks you the same question three times. His neurological exam is otherwise normal, and he has no neck pain or tenderness. Over the next 30 minutes his symptoms stay the same.</p><p>What is the most appropriate plan?</p>",
    options: ["Keep him out, watch him and arrange a medical assessment", "Send him to the emergency department now", "Let him return to play once he is symptom-free for 15 minutes", "Order an urgent CT head to look for a bleed", "Two weeks of complete rest in a dark room"],
    a: 1,
    why: "Not knowing the score or the half and repeating questions is <b>confused speech, V4</b>, so his <b>GCS is 14</b>. A <b>GCS below 15</b> is one of the reasons to send a concussed athlete to the <b>emergency department</b>, along with a deteriorating mental state, a possible spinal injury, worsening symptoms or new neurological signs. Watching him on the sideline is right only when none of these is present. He must not return to play today, and the ED team decides about a CT. His findings, not the force of the hit, make the difference." });

  Q2.sata({ id: "n14-head-injuries-23", lec: L, ref: "#management",
    q: "<p>Hannah Kim, 15, had a concussion playing volleyball 4 days ago. After 2 days of rest she is symptom-free, and she goes back to school on Monday. Her mother asks what the school should arrange for her first days back.</p><p>Which are appropriate? Select all that apply.</p>",
    options: ["Part-time attendance, starting with her easiest classes", "Permission to leave class and rest if symptoms return", "A lighter homework load", "Full participation in gym class to rebuild her fitness", "Writing all her missed tests in the first week", "Staying home until she has been symptom-free for 2 weeks"],
    a: [0, 1, 2],
    why: "<b>Return to learn</b> comes before return to play, and it is gradual: <b>part-time</b> attendance with the <b>easiest classes first</b>, <b>permission to leave and rest</b> when symptoms flare, <b>limited homework</b> and other accommodations, such as spacing out missed tests. <b>Gym class waits</b> for the return-to-sport steps, and a burst of tests in the first week would overload her. Staying home for two weeks is outdated: 24–48 hours of rest is enough, then a gradual return. If symptoms come back, she steps back a stage." });

  Q2.order({ id: "n14-head-injuries-24", lec: L, ref: "#management",
    q: "<p>Mason Roy, 14, is back at full-time school without symptoms 2 weeks after a hockey concussion. Put the stages of his return to hockey in order.</p>",
    options: [
      "Daily activities that don't bring on symptoms",
      "Light aerobic exercise, such as a stationary bike",
      "Skating drills on his own",
      "Non-contact team practice drills",
      "Full-contact practice after medical clearance",
      "Game play"
    ],
    why: "The <b>return-to-sport</b> strategy has six stages, moving on only while he stays symptom-free (about a week in all): <b>symptom-limited daily activity</b>, <b>light aerobic</b> exercise, <b>sport-specific</b> exercise (skating), <b>non-contact drills</b>, <b>full-contact practice</b> only after <b>medical clearance</b>, then <b>game play</b>. If symptoms return, he drops back a stage. It starts only after return to learn is complete, and it exists to prevent <b>second-impact syndrome</b> from a hit before the brain has recovered." });

  Q2.sba({ id: "n14-head-injuries-25", lec: L, ref: "#consequences", src: ["reviews-neuro-Q16"],
    q: "<p>Jacob Wilson, 15, had his first concussion in a hockey game 3 weeks ago. He still gets headaches by the end of the school day and finds it hard to concentrate, though both are slowly improving. His neurological exam is normal. His mother read that symptoms beyond 2 weeks mean post-concussion syndrome, and asks if he has it.</p><p>Which answer is most accurate?</p>",
    options: ["No: at his age the cut-off is 4 weeks", "Yes: his symptoms have lasted more than 2 weeks", "Yes, and he should give up contact hockey permanently", "No: it only follows a second concussion", "No: it needs an abnormal MRI of the brain"],
    a: 0,
    why: "<b>Post-concussion syndrome</b> means symptoms lasting more than <b>2 weeks in adults</b> but more than <b>4 weeks in youth</b>, because young brains recover more slowly. At 3 weeks and improving, Jacob is still within the expected recovery from a first concussion, which usually takes 1–4 weeks, so he continues his graded return to learn and then to play. If his symptoms persist past 4 weeks, he meets the definition. It is commoner after repeated concussions but doesn't require them, and imaging is normal. Permanent removal from play is considered for persistent symptoms or repeated concussions, not at this point." });

  Q2.sba({ id: "n14-head-injuries-26", lec: L, ref: "#consequences",
    q: "<p>Zach Fortin, 16, had a concussion in a football game on Friday. On Tuesday he still has a headache, but he joins a full-contact practice without telling anyone. After a minor collision he walks off, then collapses within minutes with a rapidly falling GCS and dilated pupils. His CT shows diffuse brain swelling with no large clot.</p><p>Which measure would most likely have prevented this?</p>",
    options: ["Holding contact until he was symptom-free and cleared", "A newer helmet with thicker padding around the temples", "A CT head to confirm healing before he went back to practice", "A neck-strengthening program to steady the head against hits", "Two weeks of strict rest in a dark room after the injury"],
    a: 0,
    why: "Sudden collapse with <b>diffuse cerebral swelling</b> after a minor second hit, while he was still symptomatic from Friday's concussion, is <b>second-impact syndrome</b>. The brain stays vulnerable until it has recovered, which is what the <b>return-to-play protocol</b> protects: no contact until he is symptom-free through return to learn and the graded steps, with medical clearance. Helmets don't prevent concussion, and a CT can't show recovery because it is normal in concussion anyway. Neck strengthening is a primary prevention measure against concussion, but it wouldn't protect an unhealed brain. Long dark-room rest is no longer advised." });

  Q2.sba({ id: "n14-head-injuries-27", lec: L, ref: "#consequences",
    q: "<p>Victor Hale, 58, played professional football for 12 years and had many concussions. Over the past 3 years he has developed memory loss, mood swings, depression and a slow, shuffling gait. His family asks which test could confirm the condition you suspect.</p><p>Which answer is most accurate?</p>",
    options: ["Examination of his brain tissue after death", "An MRI showing frontal and temporal atrophy", "A test showing he carries the APOE risk gene", "Raised tau protein in his spinal fluid", "An EEG showing diffuse slowing"],
    a: 0,
    why: "Dementia, mood change and a movement disorder years after <b>repeated concussions</b> suggest <b>chronic traumatic encephalopathy</b>, a progressive degeneration. It is a <b>neuropathological diagnosis</b>: the <b>tau-positive neurofibrillary tangles</b> that define it are seen only in brain tissue, so it can be confirmed only after death. Atrophy on MRI is non-specific. <b>APOE</b> may raise susceptibility but can't make the diagnosis, and neither spinal fluid nor an EEG confirms it. Tertiary prevention, retiring players after repeated concussions, is how it is prevented." });

  Q2.sba({ id: "n14-head-injuries-28", lec: L, ref: "#consequences",
    q: "<p>Lucas Fournier, 16, has had his third concussion in 18 months while playing hockey; the last one took 3 months to settle. He has now been symptom-free for 6 weeks, is back at full-time school, and asks when he can play again.</p><p>What is the most appropriate advice?</p>",
    options: ["Give up contact hockey for good", "Give up all sport for at least a year", "Return through the usual stepwise protocol once cleared", "Return with a newer helmet with thicker padding", "Return once an MRI of his brain is normal"],
    a: 0,
    why: "After <b>repeated concussions</b>, especially with slow recovery, the advice is <b>permanent removal from contact play</b>. This is <b>tertiary prevention</b>, aimed at long-term problems such as persistent symptoms and chronic traumatic encephalopathy. Each concussion takes less force to cause and longer to recover from, so the stepwise protocol that suits a first concussion isn't enough. A helmet doesn't prevent concussion, and a normal MRI is expected and says nothing about his vulnerability. Stopping all sport goes too far: concussion care is not anti-sport, and teenagers who play sport are far more likely to stay active as adults, so steer him to a non-contact sport." });
})();

/* 14.4 Approach to Headache · Neuro · engine v2 (2026-12-12). Spec: qbank/WRITING.md */
(function () {
  const L = "w14-headache";

  /* ---------- History ---------- */
  Q2.sba({ id: "n14-headache-01", lec: L, ref: "#history",
    q: "<p>Lena, 41, a bank teller, has had migraine since her teens: about two one-sided, throbbing attacks a month. For the past 4 months she has also had a dull, pressing headache on most days, often already there when she wakes. Her neurological exam and fundi are normal. So far you have asked about the nature, intensity, location, duration and onset of the pain.</p><p>Which question from the rest of the pain history is most likely to reveal why her pattern changed?</p>",
    options: ["How often she takes something for the pain", "What she thinks is causing the headaches", "Which activities make the pain worse", "Whether bright light or noise bothers her during the pain", "How much work she has missed because of them"],
    a: 0,
    why: "The <b>Treatment</b> letter of the pain history (what has she tried, and how often) is the one that explains this change. A long-standing migraine sufferer whose headaches turn into a near-daily, dull headache present on waking is the classic story of <b>medication overuse headache</b>, and only a count of medication days will show it. Her own attribution, aggravating factors and light or sound sensitivity describe the pain but don't explain why it changed. Impact (missed work) matters for planning prevention, not for finding the cause. Take the whole NILDOCAAFIAT history: the last letter often holds the answer." });

  /* ---------- SNOOP4: twin pair on the positional flag ---------- */
  Q2.sba({ id: "n14-headache-02", lec: L, ref: "#snoop",
    q: "<p>Hannah, 36, a paralegal, has had a daily headache for 3 weeks, unlike any she has had before. It builds within an hour of getting up, is worst by late afternoon, and eases within 20 minutes of lying flat. Her neurological exam is normal.</p><p>Which mechanism best explains her headache?</p>",
    options: ["Low CSF pressure from a spinal CSF leak", "Raised intracranial pressure", "Rebound from overused pain medication", "Inflammation of the temporal arteries", "Activation of the trigeminal–autonomic reflex"],
    a: 0,
    why: "A headache that is <b>worse upright</b> and relieved within minutes of lying flat is <b>orthostatic</b>: with low CSF pressure the brain sags when she stands and pulls on pain-sensitive structures. Think <b>intracranial hypotension</b> from a CSF leak (after a lumbar puncture, or a spontaneous spinal leak). Raised pressure gives the opposite pattern: worse lying down and on waking. Medication overuse needs a primary headache and frequent acute drugs, and arteritis isn't positional. Trigeminal–autonomic activation gives short one-sided attacks with tearing. A <b>positional</b> headache is a SNOOP4 red flag in either direction." });

  Q2.sba({ id: "n14-headache-03", lec: L, ref: "#snoop",
    q: "<p>Hannah, 36, a paralegal, has had a daily headache for 3 weeks, unlike any she has had before. It is at its worst when she wakes after a night lying flat, and eases within an hour of getting up. Her neurological exam is normal.</p><p>Which mechanism best explains her headache?</p>",
    options: ["Low CSF pressure from a spinal CSF leak", "Raised intracranial pressure", "Rebound from overused pain medication", "Inflammation of the temporal arteries", "Activation of the trigeminal–autonomic reflex"],
    a: 1,
    why: "A new headache that is <b>worst on waking after lying flat</b> and better once upright fits <b>raised intracranial pressure</b>: CSF pressure is higher lying down (and rises with the carbon dioxide retained during sleep). SNOOP4 lists worse lying down as a sign of a mass lesion or raised pressure, so she needs imaging. The opposite pattern, worse upright and relieved by lying down, is <b>low pressure</b> from a CSF leak. Medication overuse headache can also be there on waking, but it needs an underlying primary headache and frequent acute drugs, and she has neither." });

  /* ---------- SNOOP4: red flags (SATA) ---------- */
  Q2.sata({ id: "n14-headache-04", lec: L, ref: "#snoop", src: ["hippo-neuro-Q110"],
    q: "<p>Margaret, 63, a retired teacher, has had headaches for 6 weeks; she rarely had headaches before. The pain came on gradually over a few days, is pressing and on both sides, and acetaminophen takes the edge off. It is worse once she has been up and about and eases when she lies flat. She has had night sweats and has lost 5 kg without trying.</p><p>Which features of her story are red flags for a secondary headache? Select all that apply.</p>",
    options: ["Onset of this headache at age 63", "Worse when upright, eased by lying flat", "Night sweats and unplanned weight loss", "Onset spread over a few days rather than seconds", "Pressing quality on both sides of the head", "Partial relief from acetaminophen"],
    a: [0, 1, 2],
    why: "Three SNOOP4 flags: <b>Older age at onset</b> (over 50: giant cell arteritis, glaucoma, a mass), a <b>Positional</b> headache (worse upright suggests low CSF pressure; worse lying down suggests raised pressure) and <b>Systemic</b> symptoms (night sweats and weight loss: metastasis or infection). A gradual onset is <b>not</b> a flag; the onset flag is a sudden, thunderclap onset. A pressing bilateral quality and partial relief from a simple analgesic don't separate primary from secondary headache, and a response to treatment never excludes a dangerous cause. She needs ESR, CRP and imaging." });

  /* ---------- SNOOP4 secondary causes: dissection ---------- */
  Q2.sba({ id: "n14-headache-05", lec: L, ref: "#snoop", src: ["reviews-neuro-Q29"],
    q: "<p>Tomas, 43, a recreational hockey player, was checked hard into the boards 4 days ago and jarred his neck. Since then he has had a constant ache in the right side of his neck that spreads up behind his right eye and into his face. His wife noticed his right eyelid droops. In dim light the right pupil is 2 mm and the left 4 mm; both react to light. Eye movements, strength and sensation are normal, and he has no tearing or nasal stuffiness.</p><p>What is the most likely diagnosis?</p>",
    options: ["Right carotid artery dissection", "Right-sided cluster headache", "Right posterior communicating artery aneurysm", "Giant cell arteritis", "Subarachnoid hemorrhage"],
    a: 0,
    why: "Neck and face pain after neck trauma with a <b>same-side Horner syndrome</b> (ptosis and a small pupil) is <b>carotid artery dissection</b>: the sympathetic fibres to the eye climb along the wall of the internal carotid, and a tear in the wall stretches them. Cluster headache also gives ptosis and miosis, but in attacks of 15–180 minutes with tearing and restlessness, not a constant ache after an injury. A posterior communicating aneurysm presses on the third nerve and gives a <b>large</b> pupil with eye-movement weakness. Dissection is a vascular secondary headache and can cause a stroke, so he needs urgent vessel imaging." });

  /* ---------- Exam ---------- */
  Q2.sba({ id: "n14-headache-06", lec: L, ref: "#exam",
    q: "<p>Gord, 44, a long-haul truck driver, has had headaches for a year. They are there most mornings when he wakes, dull and on both sides, and fade within an hour of getting up. The pattern hasn't changed. He feels sleepy at red lights, and his partner has moved to the spare room because of his snoring. He rarely takes painkillers. BP 146/90, BMI 39 kg/m², neck circumference 47 cm. Fundi and the neurological exam are normal.</p><p>Which diagnosis best explains his headaches?</p>",
    options: ["Obstructive sleep apnea", "Idiopathic intracranial hypertension", "A slow-growing brain tumour", "Medication overuse headache", "Chronic tension-type headache"],
    a: 0,
    why: "<b>Body habitus</b> is part of the headache exam: obesity with a <b>large neck</b> points to <b>obstructive sleep apnea</b>, which causes dull morning headaches that clear soon after waking, with snoring and daytime sleepiness. A tumour also causes morning headache, but it is <b>progressive</b> and brings vomiting, deficits or papilledema; his pattern is stable and his exam normal. Idiopathic intracranial hypertension needs papilledema. He rarely takes analgesics, so it isn't medication overuse, and tension-type headache doesn't explain the snoring and sleepiness. A sleep study is the next step." });

  /* ---------- Meningitis: twin pair on CT before LP ---------- */
  Q2.sba({ id: "n14-headache-07", lec: L, ref: "#secondary-cases", src: ["new-neuro-Q30", "new-neuro-Q31"],
    q: "<p>Jordan, 21, a university student, is brought to the ED by his roommate. Since yesterday he has had a worsening headache, fever and neck pain, and light hurts his eyes. Today he is confused and hard to wake. T 39.4°C, HR 124, BP 104/62. His neck is stiff. He opens his eyes to voice and follows only one-step commands; he moves all four limbs. Blood cultures are drawn and IV ceftriaxone and vancomycin are given at once.</p><p>What is the most appropriate next step?</p>",
    options: ["CT head, then lumbar puncture if there is no mass effect", "Lumbar puncture now, before any imaging", "MRI with MR venography before deciding on a lumbar puncture", "No lumbar puncture until he has had 48 hours of antibiotics", "EEG to look for nonconvulsive seizures"],
    a: 0,
    why: "Fever, headache, a stiff neck, photophobia and <b>reduced consciousness</b> are <b>bacterial meningitis</b> until proven otherwise, and the antibiotics were rightly given first: they are never delayed for a scan or a tap. A drowsy patient needs a <b>CT head before the LP</b>, because with a mass or raised pressure, removing CSF from below can cause <b>herniation</b>. Going straight to LP is right only when he is alert with normal fundi and no focal deficit. MR venography is for venous sinus thrombosis, and waiting 48 hours would sterilize the cultures without making the tap any safer." });

  Q2.sba({ id: "n14-headache-08", lec: L, ref: "#investigations",
    q: "<p>Jordan, 21, a university student, walks into the ED with his roommate. Since yesterday he has had a worsening headache, fever and neck pain, and light hurts his eyes. T 39.4°C, HR 124, BP 104/62. His neck is stiff. He is fully alert and oriented, his fundi are normal, he has had no seizure, and the neurological exam shows no focal deficit. He takes no medications. Blood cultures are drawn and IV ceftriaxone and vancomycin are given at once.</p><p>What is the most appropriate next step?</p>",
    options: ["CT head, then lumbar puncture if there is no mass effect", "Lumbar puncture now, before any imaging", "MRI with MR venography before deciding on a lumbar puncture", "No lumbar puncture until he has had 48 hours of antibiotics", "EEG to look for nonconvulsive seizures"],
    a: 1,
    why: "This is <b>bacterial meningitis</b> until proven otherwise, and antibiotics went in first, as they should. He is <b>alert</b>, his fundi are normal and he has <b>no focal deficit</b>, so nothing suggests a mass or raised pressure: the <b>lumbar puncture can go ahead now</b> without a CT. Imaging first would only delay the CSF result. The image-first rule applies with papilledema, a focal deficit or reduced consciousness, because taking CSF from below a mass can cause herniation. An alert patient with no papilledema, focal deficit, new seizure or immunocompromise can go <b>straight to LP</b>; a CT is acceptable only if it doesn't delay the antibiotics. MR venography looks for venous thrombosis, and an EEG doesn't diagnose meningitis." });


  /* ---------- Investigations: thunderclap with a normal CT ---------- */
  Q2.sba({ id: "n14-headache-09", lec: L, ref: "#investigations", src: ["reviews-neuro-Q23"],
    q: "<p>Yusuf, 45, an electrician, had a sudden, explosive headache at the back of his head 14 hours ago while carrying a ladder. It peaked within seconds and is still 7/10. He has vomited twice. He is alert, with normal fundi and no focal deficit. A non-contrast CT head done on arrival is reported as normal.</p><p>What is the most appropriate next step?</p>",
    options: ["Lumbar puncture for xanthochromia", "Repeat the CT head the next morning", "MRI brain with gadolinium", "Sumatriptan and review in clinic", "Discharge: a normal CT rules out a bleed"],
    a: 0,
    why: "A <b>thunderclap</b> headache is subarachnoid hemorrhage until proven otherwise. CT is most sensitive on the day of the bleed and loses sensitivity with each passing day, so a normal CT 14 hours out does not exclude it. The next step is a <b>lumbar puncture for xanthochromia</b> (yellow CSF from the breakdown of red cells), done now that the CT shows no mass. A repeat CT tomorrow is <b>less</b> sensitive, not more. Contrast MRI isn't the test for a small bleed, and treating it as migraine risks missing an aneurysm that can rebleed within the first day." });

  /* ---------- Case: subarachnoid hemorrhage ---------- */
  Q2.case({ id: "n14-headache-10", lec: L, ref: "#secondary-cases", src: ["new-neuro-Q27", "new-neuro-Q28", "new-neuro-Q29"],
    stem: "<p>Diane, 52, a librarian with no history of headaches, was lifting a box of books when she felt a sudden, violent pain at the back of her head, “like being hit with a bat”. It was at full strength within seconds. She has vomited twice and light hurts her eyes. In the ED 2 hours later: BP 186/102, HR 92, T 36.9°C. She is alert and oriented, her neck is stiff, and she has no focal deficit.</p>",
    parts: [
      { type: "sba", ref: "#secondary-cases",
        q: "Which single feature of her story makes a bleed the diagnosis to exclude first?",
        options: ["Peak pain within seconds", "Onset while lifting a heavy box", "Vomiting twice since onset", "Light hurting her eyes", "Blood pressure of 186/102"],
        a: 0,
        why: "Pain at <b>maximal intensity within seconds</b> is a <b>thunderclap</b> headache, the sudden-onset “O” of SNOOP4, and it means a <b>bleed</b> until proven otherwise. Onset while lifting (a Valsalva) is a red flag too and fits, but exertion also triggers benign headaches. Vomiting and photophobia occur in migraine. The high blood pressure is common after a subarachnoid bleed (pain and a sympathetic surge) and is a consequence, not the cause." },
      { type: "sba", ref: "#investigations",
        q: "What is the first investigation?",
        options: ["Non-contrast CT head", "Lumbar puncture", "MRI brain with gadolinium", "Catheter cerebral angiography", "ESR and CRP"],
        a: 0,
        why: "Suspected subarachnoid hemorrhage needs an <b>urgent non-contrast CT head</b>: fresh blood is bright on CT, and on the day of the bleed CT finds nearly all of them. If the CT is negative and suspicion stays high, the next step is an <b>LP for xanthochromia</b>, never the LP first. MRI is slower and less available in the ED and adds nothing at this stage. Catheter angiography comes after the bleed is confirmed, to find the aneurysm. ESR and CRP are the giant cell arteritis work-up." },
      { type: "sba", ref: "#secondary-cases", add: "<p>Her CT head is shown.</p>",
        img: "assets/images/week-14/headache/sah-ct.jpg", alt: "Axial non-contrast CT head at the level of the midbrain.",
        q: "Which diagnosis does the CT show?",
        options: ["Aneurysmal subarachnoid hemorrhage", "Hypertensive intracerebral hemorrhage", "Acute subdural hematoma", "Cerebral venous sinus thrombosis", "Normal CT head"],
        a: 0,
        why: "<b>Bright (hyperdense) blood</b> fills the <b>basal cisterns</b> around the midbrain and runs out along both <b>Sylvian fissures</b>: the pattern of <b>aneurysmal subarachnoid hemorrhage</b>, because the circle of Willis sits in those cisterns. A hypertensive bleed is a rounded clot inside the brain (basal ganglia, thalamus), and a subdural is a crescent against the inner skull. Venous thrombosis needs venography. She now needs angiography to find the aneurysm, blood pressure control and neurosurgery, because an untreated aneurysm can rebleed within the first day." },
    ],
    wrap: "Thunderclap headache is subarachnoid hemorrhage until proven otherwise: non-contrast CT first, and an LP for xanthochromia only if the CT is negative." });

  /* ---------- Case: giant cell arteritis ---------- */
  Q2.case({ id: "n14-headache-11", lec: L, ref: "#secondary-cases", src: ["new-neuro-Q33", "new-neuro-Q34", "new-neuro-Q35", "reviews-neuro-Q28"],
    stem: "<p>Rosalind, 74, a retired seamstress, has had a new left temple headache for 2 weeks. Brushing her hair hurts, and her jaw aches after a few minutes of chewing and settles when she stops. Twice this week the vision in her left eye went dark for about a minute and came back. For several months she has been tired, with stiff, aching shoulders every morning. Her left temporal artery is thick, tender and hard to feel pulsing. Visual acuity is 20/30 on the left and 20/20 on the right.</p>",
    parts: [
      { type: "sba", ref: "#secondary-cases",
        q: "Bloods have been sent. What is the most appropriate next step?",
        options: ["Start high-dose prednisone at once", "Start prednisone once a temporal artery biopsy is positive", "Start prednisone if the ESR comes back raised", "Arrange an urgent MRI brain before any treatment", "Start naproxen and review her in a week"],
        a: 0,
        why: "A new temporal headache after 50 with <b>scalp tenderness</b>, <b>jaw claudication</b>, <b>transient vision loss</b>, polymyalgia symptoms and a thickened, tender artery is <b>giant cell arteritis</b>. The blackouts in her left eye mean the eye's blood supply is already threatened, and the loss can become <b>permanent</b>. So <b>high-dose steroids start today</b>, before any result; the biopsy or ultrasound is still arranged, and a few days of steroids don't make it negative. Waiting for the ESR or the biopsy risks blindness. Brain imaging doesn't change management, and an NSAID doesn't treat a vasculitis." },
      { type: "sba", ref: "#secondary-cases",
        add: "<p>She started prednisone the same day. Her ESR is 22 mm/h (0–30) and her CRP is 12 mg/L (under 10).</p>",
        q: "What is the best next step?",
        options: ["Continue prednisone and get a temporal artery biopsy", "Stop prednisone, since a normal ESR rules out the diagnosis", "Stop prednisone and recheck the ESR and CRP in two weeks", "Continue prednisone and treat clinically, with no biopsy", "Switch to methotrexate alone"],
        a: 0,
        why: "<b>A normal ESR does not exclude giant cell arteritis</b>: some patients have near-normal markers, and the biopsy can also be falsely negative because the disease is <b>patchy</b>. With a classic story and threatened vision, steroids continue and the diagnosis is confirmed with a <b>temporal artery biopsy</b> (or ultrasound). Confirmation matters because treatment means months of high-dose glucocorticoids with a slow taper. Stopping prednisone risks permanent blindness, and methotrexate is only a steroid-sparing add-on, never the sole treatment." },
    ],
    wrap: "A new headache after 50 with jaw claudication or visual symptoms is giant cell arteritis: steroids today, then confirm with biopsy or ultrasound; normal markers don't exclude it." });

  Q2.sba({ id: "n14-headache-12", lec: L, ref: "#secondary-cases", src: ["workbook-neuro-Q100"],
    q: "<p>Beatrice, 76, has had 2 weeks of a constant headache over her temples and forehead. Her jaw starts to ache after a minute of chewing steak and settles when she stops. Combing her hair hurts. Aspirin and ibuprofen haven't helped. Her teeth and temporomandibular joints are not tender, and her mouth opens fully.</p><p>Which process best explains her jaw pain?</p>",
    options: ["Inflammation of the arteries supplying the chewing muscles", "Atherosclerotic plaque in the arteries supplying the chewing muscles", "Vasospasm of the arteries supplying the chewing muscles", "Wear-and-tear arthritis of the temporomandibular joint", "Irritation of the mandibular branch of the trigeminal nerve"],
    a: 0,
    why: "<b>Jaw claudication</b> (pain that comes on with chewing and settles with rest) in someone over 50 with a new temporal headache and scalp tenderness is <b>giant cell arteritis</b>. It is a <b>vasculitis</b>: granulomatous inflammation thickens the walls of branches of the external carotid, so the chewing muscles run short of blood when they work, like calf muscles in peripheral arterial disease. It is not atherosclerosis or spasm, which is why it responds to <b>high-dose steroids</b>, started today. A normal joint exam and pain tied to how long she chews, not to jaw position, argue against arthritis or a nerve cause." });

  /* ---------- Case: brain tumour ---------- */
  Q2.case({ id: "n14-headache-13", lec: L, ref: "#secondary-cases", src: ["new-neuro-Q36", "new-neuro-Q37", "new-neuro-Q38"],
    stem: "<p>Victor, 58, an engineer, has had headaches for 2 months that are steadily getting worse. They are worst when he wakes, sometimes with vomiting, and coughing makes them worse. His wife says he has become irritable and forgetful, and last week he had his first-ever seizure. He has smoked for 40 years. When he holds both arms out with eyes closed, the left arm drifts down and turns palm-down. Both optic discs are swollen.</p>",
    parts: [
      { type: "pick", ref: "#secondary-cases",
        q: "Choose the 2 findings that most specifically point to raised intracranial pressure.",
        options: ["Swollen optic discs", "Headache made worse by coughing", "Left arm drifting down and turning in", "First-ever seizure", "Irritability and forgetfulness", "Steady worsening over 2 months", "Long smoking history"],
        a: [0, 1],
        why: "<b>Papilledema</b> is the exam sign of <b>raised intracranial pressure</b>, and a headache made <b>worse by coughing</b> (a Valsalva, which pushes the pressure higher) is its history marker; SNOOP4 ties both to raised pressure. Pronator drift and a new seizure are <b>focal</b> signs of a lesion in the cortex or its pathways, and personality change suggests frontal involvement: they localize a mass but don't measure pressure. A progressive pattern is a red flag for any secondary cause, and smoking raises the chance of metastasis." },
      { type: "sba", ref: "#secondary-cases",
        add: "<p>An urgent MRI brain with contrast shows three ring-enhancing lesions at the junction of grey and white matter in both hemispheres, each with surrounding swelling.</p>",
        q: "Which investigation should come before any brain biopsy?",
        options: ["CT chest, abdomen and pelvis", "Lumbar puncture for CSF cytology", "MR spectroscopy of the largest lesion", "EEG to guide seizure treatment", "Repeat MRI in 3 months to watch growth"],
        a: 0,
        why: "Several <b>ring-enhancing lesions at the grey–white junction</b> in a long-term smoker are <b>metastases</b> until proven otherwise: tumour cells carried in the blood lodge where vessels narrow at that junction. The next step is a <b>CT of the chest, abdomen and pelvis</b> to find the primary (lung is the most likely), It is the <b>least invasive route to a primary</b> and may offer a <b>safer site to biopsy</b> than the brain. A lumbar puncture is unsafe with masses and papilledema. <b>Brain biopsy</b> is done only if no primary is found. Waiting 3 months ignores a progressive, seizure-causing process." },
    ],
    wrap: "Progressive morning headache with vomiting, a first seizure, a focal sign and papilledema means a tumour: urgent MRI with contrast, then CT chest, abdomen and pelvis for a primary." });

  /* ---------- Case: idiopathic intracranial hypertension ---------- */
  Q2.case({ id: "n14-headache-14", lec: L, ref: "#secondary-cases", src: ["new-neuro-Q39", "new-neuro-Q40", "new-neuro-Q41", "reviews-neuro-Q30"],
    stem: "<p>Kayla, 27, a daycare worker, has had a daily headache for 6 weeks. It is all over her head and worse when she lies flat and when she coughs. She hears a “whooshing” in both ears in time with her pulse, and several times a day her vision greys out for a few seconds when she stands up. She has gained 15 kg this year; BMI 37 kg/m². She takes no medications. BP 122/78, T 36.8°C. Both optic discs are swollen with blurred margins. Visual acuity is 20/20 in each eye, and the rest of her neurological exam is normal.</p>",
    parts: [
      { type: "sba", ref: "#secondary-cases",
        q: "What is the most likely diagnosis?",
        options: ["Idiopathic intracranial hypertension", "Thrombosis of the cerebral venous sinuses", "Chronic migraine with visual aura", "Bilateral optic neuritis", "Normal pressure hydrocephalus"],
        a: 0,
        why: "A daily headache <b>worse lying flat and with coughing</b>, <b>pulsatile tinnitus</b>, <b>transient visual obscurations</b> on standing and <b>papilledema</b> with an otherwise normal exam, in a young woman with obesity and recent weight gain, is <b>idiopathic intracranial hypertension</b>. Venous sinus thrombosis can look identical, but she has no clotting risk; it still has to be excluded with imaging. Optic neuritis lowers acuity. Normal pressure hydrocephalus is a disease of older adults (gait, memory, continence) without papilledema, and migraine doesn't swell the discs." },
      { type: "sba", ref: "#investigations",
        q: "Which investigation is needed before a lumbar puncture?",
        options: ["MRI brain with MR venography", "Non-contrast CT head alone", "EEG to look for seizures behind the visual episodes", "Carotid Doppler ultrasound", "No imaging: go straight to lumbar puncture"],
        a: 0,
        why: "Papilledema means <b>raised pressure</b>. Before any LP she needs imaging to exclude a <b>mass</b> (herniation risk) and <b>venous sinus thrombosis</b>, which mimics this picture exactly; that takes an <b>MRI with MR venography</b>, since a plain CT can miss both. Her visual greying on standing is a transient obscuration from swollen discs, not a seizure, and carotid disease doesn't cause papilledema." },
      { type: "sba", ref: "#secondary-cases",
        add: "<p>The MRI shows no mass and the venogram shows no clot. An axial T2 image of her orbits is shown.</p>",
        img: "assets/images/week-14/headache/iih-mri.jpg", alt: "Axial T2 MRI through both orbits, with red and yellow arrows.",
        q: "What do the findings marked by the arrows indicate?",
        options: ["Raised CSF pressure transmitted along the optic nerve sheaths", "Inflammation of both optic nerves", "Tumours behind both globes", "Enlarged eye muscles from thyroid eye disease", "A normal appearance for her age"],
        a: 0,
        why: "The red arrows show <b>flattening of the back of both globes</b> and the yellow arrows <b>widened fluid spaces around both optic nerves</b>: high CSF pressure travels along the optic nerve sheaths and pushes on the back of the eye. These are imaging signs of <b>raised intracranial pressure</b>, part of the IIH picture along with an empty sella and narrowed venous sinuses. Optic neuritis changes the nerve itself, not the fluid around it; thyroid eye disease enlarges the muscles; no mass is seen. With no mass and no clot, the LP can now be done safely." },
      { type: "sba", ref: "#secondary-cases",
        add: "<p>Lumbar puncture: opening pressure 340 mm H₂O (normal under 250); CSF cells, protein and glucose are normal. Her acuity is still 20/20 in each eye.</p>",
        q: "What is the most appropriate first-line management?",
        options: ["Weight loss plus acetazolamide", "Optic nerve sheath fenestration this week", "High-dose oral prednisone", "Sumatriptan when headaches start", "Repeated lumbar punctures as the main treatment"],
        a: 0,
        why: "First-line treatment of <b>idiopathic intracranial hypertension</b> is <b>weight loss</b> and <b>acetazolamide</b> (a carbonic anhydrase inhibitor that lowers CSF production), with <b>close eye follow-up</b>, because the real danger is permanent vision loss. Topiramate is an alternative. Surgery (optic nerve sheath fenestration or shunting) is kept for failing or threatened vision, and her acuity is normal. Steroids are a <b>cause</b> of IIH, not a treatment; repeated taps give only brief relief; a triptan treats migraine, not raised pressure." },
    ],
    wrap: "Obesity, papilledema, pulsatile tinnitus and visual obscurations are IIH: MRI with MR venography before the LP, then weight loss and acetazolamide with eye follow-up." });

  /* ---------- Migraine ---------- */
  Q2.sba({ id: "n14-headache-15", lec: L, ref: "#migraine",
    q: "<p>Sofia, 27, a pharmacy student, has had 7 headaches in the past 6 months. Each starts on one side, throbs, makes her stop studying, and lasts 8–20 hours. Light bothers her during them; she hasn't noticed whether noise does, and she has never been nauseated. Her exam is normal.</p><p>Which additional feature, if present in her attacks, would complete the criteria for migraine without aura?</p>",
    options: ["Sound sensitivity during attacks", "Pain that worsens when she climbs stairs", "Zigzag lines in her vision before the pain", "A mother who also has migraine", "Relief from a triptan taken early"],
    a: 0,
    why: "Think <b>54321</b>: at least 5 attacks (she has 7), lasting 4–72 hours (8–20 h), with at least 2 of 4 pain features (she has three: one-sided, throbbing, disabling), and at least 1 of <b>nausea or vomiting</b>, or <b>photophobia and phonophobia together</b>. Light sensitivity alone doesn't count, so she is missing either nausea or sound sensitivity. Pain worse on stairs adds a fourth pain feature she doesn't need. Zigzag lines would be an aura, a different diagnosis. Family history and a triptan response support migraine but aren't criteria." });

  Q2.sata({ id: "n14-headache-16", lec: L, ref: "#migraine", src: ["hippo-neuro-Q111", "hippo-neuro-Q29"],
    q: "<p>Chloe, 23, a dental student, has migraine. She asks which warning symptoms before an attack are part of her migraine and which should send her to the ED.</p><p>Which of these would fit a typical migraine aura? Select all that apply.</p>",
    options: ["Shimmering zigzag lines that spread across her vision over 10 minutes", "Tingling that creeps from her fingers up to her lips over 15 minutes, then fades", "Trouble finding words that clears completely within 30 minutes", "Fever and confusion along with the headache", "Loss of vision in one eye, complete within a second", "Weakness of one arm that is still there 3 days later"],
    a: [0, 1, 2],
    why: "A migraine aura is a <b>fully reversible</b> neurological symptom that <b>spreads gradually</b> over 5 minutes or more, with each symptom lasting up to 60 minutes. It is most often <b>visual</b> (spreading zigzags), then <b>sensory</b> (tingling that marches up the limb to the face), then <b>language</b>. Symptoms that start in seconds, last beyond an hour, or come with fever or reduced consciousness don't fit an aura: they point to a stroke, a seizure or an infection and need urgent assessment." });

  Q2.order({ id: "n14-headache-17", lec: L, ref: "#migraine",
    q: "<p>Ruth, 31, keeps a diary of one typical migraine attack. Put her notes in the order they occurred.</p>",
    options: ["Yawning, chocolate cravings and a stiff neck", "Shimmering zigzag lines spreading across her vision for 20 minutes", "Throbbing right-sided pain with vomiting, worse climbing stairs", "A drained, foggy feeling with a sore scalp and neck"],
    why: "A migraine attack runs through four phases. The <b>prodrome</b> comes hours to a day or two before: yawning, cravings, neck stiffness, mood change. The <b>aura</b>, when present, is gradually spreading, fully reversible visual or sensory symptoms, each up to an hour. The <b>headache</b> lasts 4–72 hours untreated: one-sided, pulsating, worse with activity, with nausea and light and sound sensitivity. The <b>postdrome</b>, the “migraine hangover”, brings fatigue, brain fog and residual head and neck pain for a day or two." });

  /* ---------- Tension-type ---------- */
  Q2.sba({ id: "n14-headache-18", lec: L, ref: "#tension", src: ["module-neuro-Q120"],
    q: "<p>Marcus, 34, an accountant, has headaches 3–4 times a month, more often at tax time. Each lasts about 4 hours. The pain is across both sides of his forehead, and he can keep working through it. During most attacks bright light bothers him, and about half the time he also feels sick to his stomach. Ibuprofen takes the edge off.</p><p>Which feature most favours migraine over tension-type headache?</p>",
    options: ["Nausea during attacks", "Photophobia during attacks", "Attacks lasting about 4 hours", "Partial relief with ibuprofen", "Attacks brought on by stress"],
    a: 0,
    why: "Tension-type headache allows <b>no nausea or vomiting</b> and <b>no more than one</b> of photophobia or phonophobia. So photophobia alone fits both disorders, but <b>nausea</b> rules tension-type out and pushes toward migraine. Four hours falls inside both duration windows (migraine 4–72 h, tension-type 30 minutes to 7 days). Partial relief from ibuprofen and stress as a trigger are common to both. His bilateral pain and ability to keep working are tension-type features, which is why the nausea is the deciding clue." });

  /* ---------- Matching: recurring headache diagnosis ---------- */
  Q2.match({ id: "n14-headache-19", lec: L, ref: "#tension", src: ["workbook-neuro-Q97", "workbook-neuro-Q98", "reviews-neuro-Q25"],
    q: "<p><b>Recurring headaches.</b> For each patient, choose the most likely diagnosis.</p>",
    options: ["Tension-type headache", "Migraine without aura", "Migraine with aura", "Cluster headache", "Medication overuse headache", "Idiopathic intracranial hypertension", "Giant cell arteritis"],
    items: [
      { q: "Mei, 21, a nursing student, has had a headache on about 12 days a month for 3 months, each lasting about 5 hours, like a tight band around both sides of her head. Climbing stairs doesn't change it. Light sometimes bothers her, sound never does, she has no nausea, and she rarely takes anything for it.", a: 0, ref: "#tension",
        why: "Bilateral, pressing, not worse with activity, no nausea and only one of photophobia or phonophobia is <b>tension-type headache</b>. She rarely uses analgesics, so it isn't medication overuse." },
      { q: "Ingrid, 40, has about 7 attacks a year. Each starts with a shimmering zigzag that spreads across the left half of her vision over 15 minutes and clears within the hour; a one-sided throbbing headache with vomiting follows, and she lies still in a dark, quiet room for most of a day.", a: 2, ref: "#migraine",
        why: "A gradually spreading, fully reversible visual disturbance lasting under an hour, followed by a typical migraine headache, is <b>migraine with aura</b>." },
      { q: "Ann, 34, an HR officer, gets a pounding frontal “sinus” pressure, worse on the right and 6/10, lasting 1–3 days with nausea; it has risen to 8 days a month and is set off by screens and poor sleep. She has no visual or sensory symptoms beforehand and no fever or nasal discharge.", a: 1, ref: "#inperson",
        why: "Pounding, moderate, hours to days, with nausea and clear triggers is <b>migraine without aura</b>; a “sinus headache” with these features is usually migraine." },
      { q: "Donald, 45, smokes and drinks daily. For a month, pain around his left eye has woken him at about 2 am most nights, lasting about 2 hours, with a watering left eye; he paces the hallway until it passes.", a: 3, ref: "#cluster",
        why: "Strictly one-sided orbital pain lasting under 3 hours, at the same time each night, with same-side tearing and restlessness, in a male smoker, is <b>cluster headache</b>." },
    ],
    why: "Side, length, severity, behaviour and the extras (nausea, light and sound sensitivity, aura, autonomic signs) separate the primary headaches." });

  /* ---------- Cluster ---------- */
  Q2.sba({ id: "n14-headache-20", lec: L, ref: "#cluster",
    q: "<p>Rajiv, 31, a line cook who smokes, is in a 5-week bout of attacks of severe pain around his right eye. They wake him at almost exactly 1:30 every night and come with a red, watering right eye and a blocked right nostril. Last spring he had an identical bout that lasted 6 weeks.</p><p>Which structure best explains the clock-like timing of his attacks?</p>",
    options: ["Hypothalamus", "Trigeminal ganglion", "Pterygopalatine ganglion", "Occipital cortex", "Superior cervical ganglion"],
    a: 0,
    why: "This is <b>cluster headache</b>: strictly one-sided orbital pain with same-side tearing and nasal blockage, in nightly attacks during seasonal bouts. Attacks that recur at the same time of night and the same time of year (<b>circadian and circannual</b>) point to the <b>hypothalamus</b>, the body's clock. It switches on the trigeminovascular system (the pain) and the trigeminal–autonomic reflex, whose parasympathetic outflow through the pterygopalatine ganglion causes the tearing and blocked nose. So the trigeminal and pterygopalatine ganglia carry the attack but don't set its timing. The superior cervical ganglion is the sympathetic relay behind a Horner syndrome." });

  Q2.sata({ id: "n14-headache-21", lec: L, ref: "#cluster",
    q: "<p>Dmitri, 38, a welder who smokes a pack a day, has had 3 weeks of attacks of severe left-sided head pain, mostly at night. His sister has migraine and is sure he does too.</p><p>Which features, if present, would favour cluster headache over migraine? Select all that apply.</p>",
    options: ["He paces the room or rocks during an attack", "His left eye waters and his left nostril runs during an attack", "Each attack lasts 45–90 minutes", "He feels sick and wants to lie still in a dark room", "Each attack lasts most of a day", "Zigzag lines in his vision come before the pain"],
    a: [0, 1, 2],
    why: "Both are one-sided and severe; <b>behaviour</b>, <b>duration</b> and <b>autonomic signs</b> separate them. Cluster patients are <b>restless and pace</b>; migraine patients want to lie still in the dark. Cluster attacks last <b>15–180 minutes</b> (up to 8 a day), while migraine lasts 4–72 hours. Cluster brings <b>same-side</b> tearing, red eye, runny or blocked nose, ptosis and miosis. Nausea with light sensitivity and a visual aura are migraine features. His sex and smoking also fit cluster." });

  /* ---------- Medication overuse ---------- */
  Q2.sba({ id: "n14-headache-22", lec: L, ref: "#overuse", src: ["workbook-neuro-Q99"],
    q: "<p>Natasha, 35, a call-centre supervisor, has had migraine for 10 years. For the past 5 months she has woken almost every day with a dull, diffuse headache that feels different from her migraines. She takes an acetaminophen–ibuprofen combination tablet on about 25 days a month, and it barely helps. Her exam, including fundoscopy, is normal.</p><p>What is the most appropriate management?</p>",
    options: ["Stop the daily analgesics and start a migraine preventive", "Switch from the combination tablet to a triptan as needed", "Add codeine to the combination for the worst days", "Take a dose at bedtime so she wakes up pain-free", "Add a morning coffee to clear the waking headache"],
    a: 0,
    why: "A daily, dull headache on waking in someone with migraine who takes simple analgesics on <b>15 or more days a month</b> for more than 3 months is <b>medication overuse headache</b>. It usually settles once the overuse stops, and because she clearly needs more than acute treatment, she should <b>start a preventive</b> at the same time. Switching to a triptan swaps one overused drug for another (triptans cause it from 10 days a month). Codeine, a bedtime dose and caffeine all feed the cycle. Her exam is normal and the overuse explains the change in pattern." });


  /* ---------- Acute migraine treatment ---------- */
  Q2.sba({ id: "n14-headache-23", lec: L, ref: "#acute", src: ["reviews-neuro-Q26"],
    q: "<p>Priya, 25, a nursing student, has typical migraine without aura about twice a month. She waits until she is sure a headache is “a real migraine”, usually 2–3 hours in, then takes ibuprofen; it barely works and she often vomits. She has no heart, vascular, kidney or stomach disease and isn't pregnant.</p><p>What is the best plan for her attacks?</p>",
    options: ["Triptan, NSAID and anti-emetic at onset", "Ibuprofen every 4 hours until the pain settles", "Codeine with acetaminophen once the pain is severe", "Nightly amitriptyline to prevent the attacks", "Verapamil taken at the start of each attack"],
    a: 0,
    why: "Acute migraine treatment works best <b>early</b> in the attack and <b>combined</b>: a triptan with an NSAID, plus an <b>anti-emetic</b> because she vomits (vomiting also stops oral drugs being absorbed). Waiting hours to be sure is why her ibuprofen fails. With no vascular disease, a triptan is safe. Two attacks a month don't call for a preventive such as amitriptyline, and verapamil is the cluster preventive, not an acute drug. Opioid combinations work poorly for migraine and drive medication overuse; acute drugs should be used on fewer than 2–3 days a week." });

  Q2.pick({ id: "n14-headache-24", lec: L, ref: "#acute",
    q: "<p>Doreen, 49, an office manager, has migraine attacks that acetaminophen no longer controls. Her history: Raynaud's phenomenon, a transient ischemic attack 2 years ago, a bleeding peptic ulcer 3 years ago, chronic kidney disease (eGFR 45 mL/min/1.73 m², normal over 60), asthma, and hypertension controlled on ramipril (BP 124/76 today). BMI 33 kg/m².</p><p>Choose the 2 conditions that make a triptan unsafe for her.</p>",
    options: ["Raynaud's phenomenon", "The transient ischemic attack", "The bleeding peptic ulcer", "Chronic kidney disease", "Asthma", "Hypertension controlled on ramipril", "Obesity"],
    a: [0, 1],
    why: "Triptans are <b>5-HT1B/1D agonists</b>, and the 5-HT1B receptors on blood vessels make them <b>vasoconstrictors</b>, so every contraindication is a <b>vascular disease</b>: coronary or cerebrovascular disease (her <b>TIA</b>), <b>Raynaud's</b>, peripheral vascular disease and <b>uncontrolled</b> hypertension. Her blood pressure is controlled, so it isn't a bar. The peptic ulcer and kidney disease are reasons to avoid <b>NSAIDs</b>, not triptans, and asthma and obesity matter for neither. With both classes limited, an anti-emetic and a gepant are worth discussing." });

  /* ---------- Prevention ---------- */
  Q2.sata({ id: "n14-headache-25", lec: L, ref: "#prevention",
    q: "<p>Anika, 36, a project manager, has migraine without aura. Attacks have risen to 6 a month, and she has missed 9 days of work in 3 months despite taking naproxen with sumatriptan early. She now uses one or the other on 3–4 days most weeks. Her father had a stroke at 72, and her attacks usually last about 30 hours.</p><p>Which features of her history are reasons to start a migraine preventive? Select all that apply.</p>",
    options: ["More than 4 attacks a month", "Missing work despite early acute treatment", "Using acute medication on 3–4 days most weeks", "Her father's stroke", "Attacks lasting more than a day", "Her age over 35"],
    a: [0, 1, 2],
    why: "Start prevention when migraine is <b>recurring and disabling despite acute treatment</b> (missed work), when there are <b>more than 4 attacks a month</b>, when acute drugs fail, are contraindicated or cause side effects, and when there is a <b>risk of medication overuse</b>: acute drugs on 3–4 days a week will soon cross the overuse threshold. A family history of stroke, long attacks and her age are not on the list. Choose the drug by side effects, comorbidities and contraindications, and add the SEEDS lifestyle measures." });

  Q2.sba({ id: "n14-headache-26", lec: L, ref: "#prevention", src: ["module-neuro-Q121"],
    q: "<p>Andre, 51, a welder with no drug plan, has migraine that has climbed from 4 to 8 headache days a month over 3 months; rizatriptan helps each attack. He has asthma that needs his puffer most days, type 2 diabetes on metformin, and a BMI of 36 kg/m². BP 128/78.</p><p>Which preventive is the best choice?</p>",
    options: ["Topiramate", "Propranolol", "Amitriptyline", "OnabotulinumtoxinA injections", "Erenumab injections"],
    a: 0,
    why: "He qualifies for prevention (more than 4 attacks a month and rising). Choose by <b>comorbidities and contraindications</b>: <b>topiramate</b> causes weight loss, a bonus at his BMI, and has no problem with asthma or diabetes. Propranolol is relatively contraindicated in <b>asthma</b> (bronchospasm) and in diabetes (it masks hypoglycemia). Amitriptyline causes <b>weight gain</b>. OnabotulinumtoxinA is approved only for chronic migraine (15 or more headache days a month), and CGRP antibodies such as erenumab are costly without drug coverage." });

  /* ---------- Matching: choosing the drug ---------- */
  Q2.match({ id: "n14-headache-27", lec: L, ref: "#prevention", src: ["reviews-neuro-Q27"],
    q: "<p><b>Choosing the drug.</b> For each patient, choose the single best treatment.</p>",
    options: ["Acetazolamide", "Amitriptyline", "High-flow oxygen by non-rebreather mask", "Prednisone", "Propranolol", "Subcutaneous sumatriptan", "Venlafaxine", "Verapamil"],
    items: [
      { q: "Kenji, 36, is in the second week of a cluster bout like the three before it, with nightly attacks of right orbital pain and tearing. He wants a daily medication that will suppress the attacks for the rest of the bout; his ECG is normal.", a: 7, ref: "#cluster-treatment",
        why: "<b>Verapamil</b> is the most used cluster preventive; an ECG is checked because it can slow conduction. Prednisone is only a short bridge." },
      { q: "Frank, 61, has cluster headache and had a coronary stent placed 2 years ago. An attack of left orbital pain with tearing has just started in the ED.", a: 2, ref: "#cluster-treatment",
        why: "Coronary disease rules out every triptan, so the attack is treated with <b>high-flow 100% oxygen</b> by non-rebreather mask." },
      { q: "Lucy, 42, has 6 migraine attacks a month and needs a preventive. She also has untreated moderate depression and anxiety, and she had urinary retention after a short course of amitriptyline for back pain; her blood pressure and weight are normal.", a: 6, ref: "#prevention",
        why: "With depression or anxiety, <b>venlafaxine</b> treats both; tricyclics such as amitriptyline don't treat mood at migraine doses, and hers caused urinary retention." },
      { q: "Omar, 50, has 5 disabling migraine attacks a month and needs a preventive. His blood pressure has been 152/96 at three visits; he takes no other medication and has no asthma or depression.", a: 4, ref: "#prevention",
        why: "With hypertension, a beta-blocker such as <b>propranolol</b> treats both; it is also a first-choice migraine preventive." },
    ],
    why: "Match the drug to the patient: cluster prevention is verapamil, cluster attacks are oxygen or subcutaneous sumatriptan, and migraine prevention follows the comorbidity." });

  /* ---------- Newer treatments ---------- */
  Q2.sba({ id: "n14-headache-28", lec: L, ref: "#new",
    q: "<p>Helen, 58, has migraine without aura, about 3 attacks a month. Twelve months ago she had a heart attack and a coronary stent, and her cardiologist has told her to stop sumatriptan. Naproxen once caused a bleeding stomach ulcer. She wants a tablet she can take at the start of an attack.</p><p>Which acute treatment is the best choice?</p>",
    options: ["Ubrogepant", "Zolmitriptan nasal spray", "Erenumab", "Ketorolac injection", "OnabotulinumtoxinA"],
    a: 0,
    why: "Her two usual acute classes are out. <b>Triptans</b> constrict vessels through 5-HT1B receptors, so <b>coronary disease</b> rules out every triptan by any route, including nasal zolmitriptan. <b>NSAIDs</b> such as ketorolac are avoided after a GI bleed. A <b>gepant</b> (an oral CGRP receptor antagonist) such as <b>ubrogepant</b> is taken as needed, works within hours and doesn't act on vessel serotonin receptors. Erenumab is a CGRP monoclonal antibody for <b>prevention</b>, injected monthly and working over weeks, and onabotulinumtoxinA is prevention for chronic migraine only." });

  Q2.sba({ id: "n14-headache-29", lec: L, ref: "#new",
    q: "<p>Grace, 44, has migraine on 10 headache days a month, 6 of them with migraine features, for over a year. Topiramate, propranolol and amitriptyline have each failed or caused side effects. Her sister's migraines improved with onabotulinumtoxinA, and Grace asks for it.</p><p>Why is onabotulinumtoxinA not an option for her at present?</p>",
    options: ["She has fewer than 15 headache days a month", "She has already tried three oral preventives", "Her migraines come without aura", "She hasn't yet tried a CGRP monoclonal antibody", "It is approved only for cluster headache"],
    a: 0,
    why: "OnabotulinumtoxinA is approved in Canada only to prevent <b>chronic migraine</b>: headache on <b>15 or more days a month</b> for more than 3 months, at least 8 of them migrainous. At 10 headache days a month she has high-frequency <b>episodic</b> migraine, however many oral drugs have failed. Failed preventives, aura and prior CGRP antibodies don't decide eligibility. If she reaches chronic migraine, injections are given every 12 weeks and the response judged over them. For now, a CGRP monoclonal antibody is a reasonable next preventive." });

  /* ---------- Cluster treatment ---------- */
  Q2.sba({ id: "n14-headache-30", lec: L, ref: "#cluster-treatment", src: ["workbook-neuro-Q101"],
    q: "<p>Walter, 52, a retired firefighter, has had a month of right-sided headaches up to five times a day, each lasting about 30 minutes. During them his right eyelid swells and only the right half of his forehead sweats. He has no heart or vascular disease. An attack starts while he is in your office, which has no oxygen supply.</p><p>Which treatment will end this attack fastest?</p>",
    options: ["Subcutaneous sumatriptan", "Oral verapamil", "Oral prednisone", "Oral naproxen with metoclopramide", "Oral sodium valproate"],
    a: 0,
    why: "Strictly one-sided attacks of about 30 minutes, several a day, with <b>same-side autonomic signs</b> (eyelid swelling, forehead sweating) are <b>cluster headache</b>. An attack peaks within minutes, so the treatment must act within minutes: <b>subcutaneous sumatriptan</b> is the most effective option (high-flow oxygen is the other, but there is none here). He has no vascular disease, so a triptan is safe. Verapamil is the preventive and takes weeks; prednisone is a bridge while it takes effect. Oral analgesics and anti-emetics are migraine tools and far too slow for cluster." });

  Q2.sata({ id: "n14-headache-31", lec: L, ref: "#cluster-treatment",
    q: "<p>Rohan, 33, a paramedic, is 1 week into his third cluster bout; the last two lasted about 8 weeks. He has 2–3 attacks a day, each about an hour, mostly at night. His ECG and blood pressure are normal.</p><p>Which belong in his plan now? Select all that apply.</p>",
    options: ["High-flow 100% oxygen by non-rebreather mask for attacks", "Verapamil started now to suppress the bout", "A short course of prednisone while verapamil takes effect", "Oral naproxen at the start of each attack", "Propranolol to suppress the bout", "Amitriptyline at night to suppress the bout"],
    a: [0, 1, 2],
    why: "A cluster plan has three layers. <b>Acute</b>: high-flow 100% oxygen by non-rebreather mask (or subcutaneous sumatriptan), because attacks peak in minutes. <b>Preventive</b>: <b>verapamil</b>, started at the start of a bout (with an ECG, since it can slow conduction). <b>Bridging</b>: prednisone or a nerve block for quick relief early in the bout while verapamil takes weeks to work. Oral NSAIDs are too slow for an attack, and propranolol and amitriptyline are migraine preventives, not cluster ones." });

  /* ---------- Summary ---------- */
  Q2.order({ id: "n14-headache-32", lec: L, ref: "#summary",
    q: "<p>Paula, 45, comes to a headache clinic with years of recurring headaches. Put the steps of the lecture's headache approach in order.</p>",
    options: ["Exclude a secondary headache", "Confirm that it is a primary headache", "Diagnose the specific disorder within that group", "Recognize comorbidities and aggravating factors", "Review past treatment, unmet needs and goals", "Make the treatment plan"],
    why: "The approach runs from danger to plan. First <b>exclude a secondary headache</b> (SNOOP4 and the exam), because that one can kill. Then confirm a <b>primary headache</b> and name the <b>specific disorder</b> (migraine, tension-type, cluster). Then look for <b>comorbidities and aggravating factors</b> (depression, obesity, hypertension, medication overuse), which steer the drug choice. Then assess disability and review what has been tried, what is unmet and her goals; only then make the plan." });

  /* ---------- In-person cases ---------- */
  Q2.sba({ id: "n14-headache-33", lec: L, ref: "#inperson",
    img: "assets/images/week-14/headache/rcvs.jpg", alt: "Two images with arrows: A, an axial non-contrast CT head; B, a lateral catheter cerebral angiogram.",
    q: "<p>Leah, 39, has had four sudden, explosive headaches over 10 days, each peaking within a minute; one came during sex and another while straining. After the first, her CT, CT angiogram and lumbar puncture were all normal. She recently started a decongestant for a cold. Two weeks after the first headache, a repeat CT (A) and a catheter angiogram (B) are done.</p><p>What is the most likely diagnosis?</p>",
    options: ["Reversible cerebral vasoconstriction syndrome", "Aneurysmal subarachnoid hemorrhage", "Cerebral venous sinus thrombosis", "Primary vasculitis of the central nervous system", "Posterior reversible encephalopathy syndrome"],
    a: 0,
    why: "Recurrent <b>thunderclap</b> headaches over days after a normal first work-up, then <b>small convexity (sulcal) bleeds</b> high over the brain on CT (A) and segments of narrowing and widening, a <b>“string of beads”</b>, along several arteries (B), are <b>reversible cerebral vasoconstriction syndrome</b>. The angiogram can be normal at first. An aneurysmal bleed fills the basal cisterns and doesn't recur four times over days. Primary vasculitis builds over weeks to months, not in thunderclaps. Venous thrombosis needs venography, and PRES needs severe hypertension with confusion and visual loss." });

  Q2.sba({ id: "n14-headache-34", lec: L, ref: "#inperson",
    q: "<p>Amira, 29, a flight attendant, has 3 days of a severe, constant headache with vomiting. Today her vision is blurred and she sees double, worse when she looks to the left. Two weeks ago she flew home from Australia, and since then she has been on bed rest with a cast after an ankle fracture. She takes the combined oral contraceptive pill. T 37.1°C. She has bilateral papilledema, and her left eye cannot move fully outward.</p><p>Which investigation will best establish the diagnosis?</p>",
    options: ["CT or MR venography of the head", "Lumbar puncture with opening pressure", "CT angiography of the neck arteries", "Non-contrast CT head alone", "MRI of the orbits"],
    a: 0,
    why: "Headache with <b>raised-pressure signs</b> (vomiting, papilledema, a <b>sixth nerve palsy</b> giving horizontal double vision) in a young woman with <b>clotting risks</b> (a long flight, immobility, the combined pill) is <b>cerebral venous sinus thrombosis</b>: a clot in a sinus blocks venous outflow and CSF absorption, so pressure rises. The diagnosis needs imaging of the veins, <b>CT or MR venography</b>; a plain CT is often normal. An LP would show high pressure but not why, and comes only after imaging. Neck CTA looks for dissection." });


  Q2.sba({ id: "n14-headache-35", lec: L, ref: "#inperson", src: ["new-neuro-Q32"],
    q: "<p>Joseph, 35, has 3 days of fever and headache. His wife says that since yesterday he has been acting strangely, accusing her of hiding things and smelling odours that aren't there. This morning he couldn't find his words and had a generalized seizure; on exam he still has word-finding difficulty. CT head is normal. CSF: glucose 1.2 mmol/L (2.2–3.9), white cells 850/µL (0–5) with 90% neutrophils, protein 2.1 g/L (0.15–0.45). Blood glucose is 6.0 mmol/L.</p><p>Which treatment plan is most appropriate?</p>",
    options: ["Ceftriaxone, vancomycin and acyclovir", "Acyclovir alone", "Ceftriaxone and vancomycin alone", "Ampicillin and gentamicin", "Antibiotics only once the Gram stain is back"],
    a: 0,
    why: "A <b>very low CSF glucose</b> (well under the blood level), hundreds of white cells that are mostly <b>neutrophils</b> and a high protein are <b>bacterial meningitis</b>, so ceftriaxone and vancomycin are needed. But <b>behaviour change, aphasia and a seizure</b> are signs that the <b>brain itself</b> is involved, not just the meninges. Brain-parenchyma signs mean <b>adding acyclovir until herpes simplex encephalitis is excluded</b>, alongside the antibiotics. Acyclovir alone would leave the bacterial infection untreated. Ampicillin covers Listeria in the elderly or immunocompromised, and antibiotics are never held for the Gram stain." });
})();

/* 14.5 Neuropathic Pain · Neuro · engine v2 (2026-12-12). Spec: qbank/WRITING.md */
(function () {
  const L = "w14-neuropathic-pain";

  Q2.sata({ id: "n14-neuropathic-pain-01", lec: L, ref: "#types", src: ["hippo-neuro-Q65"],
    q: "<p>Dorothy Fraser, 69, has type 2 diabetes and osteoarthritis of both knees. Naproxen eases the ache in her knees after a walk, but it has done nothing for the burning and electric jolts in both feet that keep her awake. Her knees are bony with crepitus and no effusion. Pinprick is reduced in both feet up to the ankles. She has not yet tried anything else for her feet.</p><p>Which are reasonable to try now for the pain in her feet? Select all that apply.</p>",
    options: ["Amitriptyline", "Gabapentin", "Capsaicin cream on the feet", "A higher dose of naproxen", "Regular acetaminophen", "Oxycodone"],
    a: [0, 1, 2],
    why: "Dorothy has two different pains. Her knees are <b>nociceptive</b>: tissue injury and inflammation, which simple analgesics such as naproxen treat. Her feet are <b>neuropathic</b>: burning and electric jolts with reduced pinprick from a length-dependent diabetic neuropathy. Nerve pain needs a <b>tricyclic</b> (amitriptyline), an SNRI such as duloxetine, a <b>gabapentinoid</b> (gabapentin, pregabalin) or a <b>topical</b> such as capsaicin or lidocaine. Simple analgesics rarely help neuropathic pain, so <b>more naproxen</b> or acetaminophen adds risk without benefit. <b>Opioids</b> are a last resort, used only when the other classes have failed, and they work less well for nerve pain." });

  Q2.sba({ id: "n14-neuropathic-pain-02", lec: L, ref: "#types",
    q: "<p>Owen Mackenzie, 31, fractured his T6 vertebra in a snowmobile crash a year ago and has a complete spinal cord injury at that level. He now has constant burning and electric pain in both legs and his lower trunk, in skin where he cannot feel pinprick or light touch. He also has an aching right shoulder from wheelchair transfers. Acetaminophen and ibuprofen helped the shoulder but did nothing for his legs.</p><p>Which best describes the pain in his legs?</p>",
    options: ["Central neuropathic pain", "Peripheral neuropathic pain", "Somatic nociceptive pain", "Visceral nociceptive pain", "Complex regional pain syndrome"],
    a: 0,
    why: "Owen's pain sits below the level of a <b>spinal cord</b> injury, in skin he can't feel, and it burns and shoots: this is <b>central neuropathic pain</b>, from damage to the central pathways themselves, in the same family as burning pain after a thalamic stroke. The nerves of his legs are intact, so it isn't <b>peripheral neuropathic</b> pain. His shoulder ache is <b>somatic nociceptive</b> pain from an overused joint, which is why simple analgesics helped it; <b>visceral</b> pain would come from an organ such as an overfull bladder. <b>Complex regional pain syndrome</b> follows a focal limb injury and brings swelling, colour and temperature change in that limb." });

  Q2.sba({ id: "n14-neuropathic-pain-03", lec: L, ref: "#terms", src: ["reviews-neuro-Q37"],
    q: "<p>Agnes Leblanc, 77, had shingles in a band across her right lower ribs four months ago. The rash has healed, but the band still burns. When her family doctor draws a wisp of cotton lightly across the band, she gasps and pulls away. A pin feels sharp there, much as it does on the left, and hurts no more than expected.</p><p>Which term describes what the cotton wisp test shows?</p>",
    options: ["Allodynia", "Hyperpathia", "Dysesthesia", "Paresthesia", "Anesthesia"],
    a: 0,
    why: "A wisp of cotton should never hurt. Pain from a stimulus that isn't painful is <b>allodynia</b>, the classic finding in post-herpetic neuralgia: patients can't bear clothing or bed sheets on the band. <b>Hyperpathia</b> is a different result: a stimulus that should hurt a little, like a pin, hurts far too much, and her pin sensation is normal. <b>Dysesthesia</b> is the spontaneous burning she has at rest, not what the cotton showed. <b>Paresthesia</b> is tingling, and <b>anesthesia</b> is lost sensation. To sort them, ask what the stimulus should feel like." });

  Q2.sba({ id: "n14-neuropathic-pain-04", lec: L, ref: "#terms",
    q: "<p>Bernard Ouellet, 63, has had type 2 diabetes for 15 years and burning feet for two. On examination of his feet, a wisp of cotton feels normal and does not hurt. When a pin is touched lightly to his toes, he jerks his foot away, says the pain is unbearable, and it keeps going for several seconds after the pin is lifted.</p><p>Which term describes what the pin test shows?</p>",
    options: ["Hyperpathia", "Allodynia", "Dysesthesia", "Paresthesia", "Nociceptive pain"],
    a: 0,
    why: "A pin should hurt a little. When it hurts unbearably and the pain lingers, a painful stimulus is causing an exaggerated amount of pain: <b>hyperpathia</b>. It isn't <b>allodynia</b>, because the cotton wisp, which shouldn't hurt, didn't hurt. <b>Dysesthesia</b> describes his spontaneous burning, not the response to the pin, and <b>paresthesia</b> is tingling. It isn't ordinary <b>nociceptive pain</b> either: the response is far out of proportion to the stimulus, the mark of a damaged nerve. Ask what the stimulus should feel like: no pain means allodynia, a little pain means hyperpathia." });

  Q2.match({ id: "n14-neuropathic-pain-05", lec: L, ref: "#causes",
    q: "<p><b>Where the pain comes from.</b> For each patient, choose the most likely source of the neuropathic pain.</p>",
    options: ["Cervical radiculopathy", "Complex regional pain syndrome", "Length-dependent polyneuropathy", "Lumbosacral radiculopathy", "Median neuropathy at the wrist", "Phantom limb pain", "Post-herpetic neuralgia", "Thalamic pain after a stroke", "Trigeminal neuralgia"],
    items: [
      { q: "Tomasz, 46, a furniture mover, has electric pain that shoots from his right buttock down the back of his thigh and calf into the outer sole. Coughing sets it off, and his right ankle reflex is reduced.", a: 3,
        why: "Lancinating pain down one leg, worse with coughing, with a lost ankle reflex is an <b>S1 radiculopathy</b>, usually from a disc herniation. A sciatic nerve injury could hurt in the same leg, but a cough wouldn't trigger it." },
      { q: "Helen, 58, has lightning pains from the left side of her neck down the outside of her arm into her thumb whenever she looks up and turns her head to the left. Her left biceps and brachioradialis reflexes are reduced.", a: 0,
        why: "Shooting pain down one arm into the thumb, provoked by neck extension and rotation, with reduced biceps and brachioradialis reflexes is a <b>C6 cervical radiculopathy</b>. Carpal tunnel also reaches the thumb, but neck movement doesn't provoke it and the reflexes stay normal." },
      { q: "Farida, 54, is receiving paclitaxel for breast cancer. Over 6 weeks she has developed burning and tingling in the toes and soles of both feet, and now in her fingertips.", a: 2,
        why: "Burning that starts in both feet and later reaches the fingertips is <b>length-dependent</b>: the longest nerves fail first. Chemotherapy is a classic cause, along with diabetes and idiopathic small fibre neuropathy." },
      { q: "Gerald, 72, had his left leg amputated below the knee for vascular disease 3 months ago. He wakes at night with burning, cramping pain in his left foot.", a: 5,
        why: "Pain felt in a part that is gone is <b>phantom limb pain</b>. Nerve endings in the stump may contribute, but it likely has a <b>central</b> component: the brain's map of the foot is still there." },
    ],
    why: "Neuropathic pain points to its lesion: both feet first means a length-dependent neuropathy; shooting pain down one limb means a root; a dermatomal band after a rash means post-herpetic neuralgia; brief jolts in one side of the face mean trigeminal neuralgia; one whole side of the body means a central lesion such as the thalamus." });

  Q2.sba({ id: "n14-neuropathic-pain-06", lec: L, ref: "#causes",
    q: "<p>Rosa Ferreira, 71, has long-standing hypertension. Three months ago she had a stroke that left her right side numb; the numbness has partly recovered. Over the past month she has developed constant burning over the whole right side of her body, including the right side of her face, worse with cold and when her clothes rub. Power, reflexes and coordination are normal. Pinprick and temperature sensation are reduced over her right face, arm, trunk and leg.</p><p>Where is the lesion most likely to be?</p>",
    options: ["Left thalamus", "Right thalamus", "Left lateral medulla", "Right lateral medulla", "Left half of the cervical spinal cord"],
    a: 0,
    why: "Burning over the whole right side, <b>face included</b>, with reduced pinprick and temperature and normal power after a stroke is <b>central post-stroke pain</b> from the <b>left thalamus</b>: the thalamus relays sensation from the opposite face and body, and the sensory tracts have crossed below it. A <b>right thalamic</b> lesion would affect the left side. A <b>lateral medullary</b> lesion gives crossed loss: the face on the side of the lesion and the body on the other side. A <b>left cervical cord</b> lesion would spare the face and, as a hemicord lesion, would also weaken her left side. Central pain often appears weeks to months after the stroke, as the numbness recovers." });

  Q2.sba({ id: "n14-neuropathic-pain-07", lec: L, ref: "#evaluate",
    q: "<p>Nadia Haddad, 47, a cashier with hypothyroidism, has had 5 months of burning and tingling in her right thumb, index and middle fingers. It wakes her most nights, and shaking her hand eases it. Tapping over the front of her wrist reproduces the tingling. Strength, reflexes and her neck examination are normal, and there is no muscle wasting in her hand. She has read about nerve pain online and asks for a nerve pain pill.</p><p>What is the most appropriate first step in treating her pain?</p>",
    options: ["A splint worn at night", "Amitriptyline at night", "Pregabalin twice a day", "Duloxetine in the morning", "Carbamazepine twice a day"],
    a: 0,
    why: "Night-waking burning and tingling in the thumb, index and middle fingers, eased by shaking the hand, with tingling on tapping the wrist, is <b>carpal tunnel syndrome</b>: the median nerve compressed at the wrist. When neuropathic pain has a <b>reversible cause</b>, treat the cause first: a <b>wrist splint at night</b> or a steroid injection may relieve the pain. Her sleep is broken by the compression itself, so <b>amitriptyline</b> would only mask it while the nerve stays squeezed. <b>Pregabalin</b> and <b>duloxetine</b> are general neuropathic-pain drugs for when no reversible cause is found, and <b>carbamazepine</b> is the specific drug for trigeminal neuralgia." });

  Q2.sba({ id: "n14-neuropathic-pain-08", lec: L, ref: "#evaluate", src: ["reviews-neuro-Q38"],
    q: "<p>Malcolm Reid, 64, has had 2 months of attacks of stabbing pain in his left lower jaw and cheek. Each attack lasts a few seconds, feels like an electric shock, and is set off by chewing, brushing his teeth or a breeze on his face. Between attacks he is pain-free. His dentist found nothing wrong. Facial sensation, the corneal reflexes, jaw strength and the rest of his neurological examination are normal.</p><p>Which drug is the best first choice?</p>",
    options: ["Carbamazepine", "Pregabalin", "Amitriptyline at bedtime", "Duloxetine", "Lidocaine gel on the cheek"],
    a: 0,
    why: "Seconds-long electric jolts in the <b>maxillary and mandibular divisions</b> of one trigeminal nerve, triggered by chewing, brushing or a breeze, with a normal examination between attacks, is <b>trigeminal neuralgia</b>. It is one of the classic syndromes with its own drug: <b>carbamazepine</b>, a sodium channel blocker that quiets the hyperexcitable nerve. <b>Pregabalin</b> is the first choice for post-herpetic neuralgia, not here, and <b>amitriptyline</b> or <b>duloxetine</b> are general neuropathic-pain drugs for when no specific syndrome is present. A topical such as lidocaine is a general option, not this syndrome's drug. Match the syndrome before reaching for a general drug." });

  Q2.pick({ id: "n14-neuropathic-pain-09", lec: L, ref: "#mechanism",
    q: "<p>Ingrid Johansson, 70, has painful diabetic neuropathy. She is not depressed and sleeps well. Her family doctor shows her a list of drugs that could help and explains that some of them work by raising norepinephrine and serotonin, the transmitters of the brainstem pathways that dampen pain signals in the spinal cord.</p><p>Choose the 2 drugs on the list that work mainly this way.</p>",
    options: ["Amitriptyline", "Duloxetine", "Carbamazepine", "Lidocaine patch", "Capsaicin cream", "Pregabalin", "Oxycodone"],
    a: [0, 1],
    why: "<b>Norepinephrine and serotonin</b> run the descending pathways that inhibit pain in the spinal cord. <b>Amitriptyline</b> (a tricyclic) and <b>duloxetine</b> (an SNRI) block their reuptake, so more is available and more pain is suppressed; that's why they help neuropathic pain in people who aren't depressed. <b>Carbamazepine</b> and <b>lidocaine</b> block the extra sodium channels that damaged nerves make, calming their spontaneous firing. <b>Capsaicin</b> depletes substance P in the skin. Pregabalin is a gabapentinoid that acts on calcium channels, and oxycodone acts on opioid receptors, the last resort here." });

  Q2.sba({ id: "n14-neuropathic-pain-10", lec: L, ref: "#crps", src: ["reviews-neuro-Q40"],
    img: "assets/images/week-14/neuropathic-pain/crps.jpg", alt: "Photographs of the backs and palms of both hands, and a close-up of one fingernail.",
    q: "<p>Lorraine Bouchard, 61, fell on her outstretched left hand 10 weeks ago and had a distal radius fracture treated in a cast. The fracture has healed on x-ray, but since the cast came off her left hand has burned constantly, far more than the injury seemed to warrant, and she can't bear her sleeve brushing it. The left hand feels cooler than the right and she can't make a full fist. Her hands and one of her left fingernails are shown.</p><p>What is the most likely diagnosis?</p>",
    options: ["Complex regional pain syndrome", "Median neuropathy at the wrist", "Cervical radiculopathy", "Length-dependent small fibre neuropathy", "Deep vein thrombosis of the arm"],
    a: 0,
    why: "Burning far worse than the injury explains, lasting past normal healing, with allodynia (a sleeve brushing the hand hurts) and a left hand that is <b>swollen, shiny, discoloured and cool with brittle ridged nails</b> is <b>complex regional pain syndrome</b>: a focal injury followed by chronic pain with <b>inflammatory and autonomic</b> features. A <b>median neuropathy</b> after a radius fracture causes pain and numbness in the thumb, index and middle fingers, without skin, colour and nail changes. A <b>deep vein thrombosis</b> swells and darkens the arm but doesn't cause allodynia or nail changes. A <b>small fibre neuropathy</b> starts in both feet." });

  Q2.sba({ id: "n14-neuropathic-pain-11", lec: L, ref: "#crps", src: ["new-msk-Q275"],
    q: "<p>Margaret Olsen, 67, had open reduction and internal fixation of a right ankle fracture 7 weeks ago. Her pain has grown worse instead of better, and regular acetaminophen and ibuprofen no longer touch it. Her right ankle and foot are swollen, and the skin is glossy, blotchy and purple, and cooler than the left. The bed sheet resting on her foot is agonizing, and a cool draft makes her cry out. She is afebrile and the incision is healed and dry. CRP 6 mg/L (below 10). A Doppler ultrasound of the leg veins is normal, and x-rays show the fracture healing in good position with the hardware intact.</p><p>What is the most appropriate management?</p>",
    options: ["A multidisciplinary pain team", "A long-acting opioid for the pain", "IV antibiotics and a surgical washout", "Therapeutic anticoagulation", "A cast and strict non-weight-bearing"],
    a: 0,
    why: "Worsening pain weeks after surgery, out of proportion to a healing fracture, with swelling, glossy mottled skin, temperature change, <b>allodynia</b> and cold intolerance is <b>complex regional pain syndrome</b>. Treatment is difficult and needs a <b>multidisciplinary pain team</b>, with physiotherapy to keep the limb moving. Each other option treats a nearby diagnosis that her results rule out: <b>antibiotics and washout</b> for deep infection (afebrile, clean wound, normal CRP), <b>anticoagulation</b> for a clot (normal Doppler), and a <b>cast</b> for an unstable fracture (it is healing in position, and immobilizing the limb makes this syndrome worse). A <b>long-acting opioid</b> is a last resort in neuropathic pain, not the plan." });

  Q2.sba({ id: "n14-neuropathic-pain-12", lec: L, ref: "#treatment", src: ["reviews-neuro-Q39"],
    q: "<p>Sandra Kowalczyk, 56, a school bus driver with type 2 diabetes, has 8 months of burning, electric pain in both feet from a length-dependent neuropathy. Over the same months she has lost interest in her garden and her grandchildren, feels hopeless most days and has been tearful; she has no thoughts of self-harm. She sleeps well and says she can't risk feeling drowsy at the wheel. Her drug plan covers every option.</p><p>Which drug is the best choice to start?</p>",
    options: ["Duloxetine", "Amitriptyline", "Pregabalin", "Gabapentin", "Carbamazepine"],
    a: 0,
    why: "Choose the drug by the patient's other problems. Sandra has painful diabetic neuropathy and <b>major depression</b>: <b>duloxetine</b>, an SNRI, treats both. <b>Amitriptyline</b> is also an antidepressant and the cheapest choice, but its main draw is sedation, and a bus driver who already sleeps well can't afford drowsiness at the wheel. <b>Pregabalin</b> and <b>gabapentin</b> treat the pain but not her mood, and they can make her drowsy too. <b>Carbamazepine</b> is the drug for trigeminal neuralgia, not a length-dependent neuropathy. Rule of thumb: depression points to duloxetine; poor sleep or no drug coverage points to amitriptyline." });

  Q2.sba({ id: "n14-neuropathic-pain-13", lec: L, ref: "#treatment",
    q: "<p>Kevin Mulroney, 58, a self-employed roofer with type 2 diabetes, has 8 months of burning, electric pain in both feet from a length-dependent neuropathy. The pain keeps him awake for hours most nights. His mood is good and he enjoys his work. He has no drug plan and pays for his prescriptions himself; money is tight.</p><p>Which drug is the best choice to start?</p>",
    options: ["Amitriptyline", "Duloxetine", "Pregabalin", "Lidocaine patch", "Capsaicin cream"],
    a: 0,
    why: "Kevin's mood is good, so the deciding details are <b>sleep</b> and <b>cost</b>. <b>Amitriptyline</b> is the first choice: its sedation helps the pain that keeps him awake, and it is by far the cheapest neuropathic-pain drug, which matters with no drug plan. <b>Duloxetine</b> would be the pick if he were depressed. <b>Pregabalin</b> works too but costs much more and does nothing special for him. A <b>lidocaine patch</b> or <b>capsaicin cream</b> is a topical option, but both cost more, and capsaicin must be applied three times a day. Choose by co-existing problems first, then by cost." });

  Q2.sba({ id: "n14-neuropathic-pain-14", lec: L, ref: "#treatment",
    q: "<p>Simran Gill, 61, has painful diabetic neuropathy. Gabapentin was started and increased slowly over two months to the highest dose she tolerates, and she has now taken that dose for five weeks. She has had no side effects, but her burning feet are no better at all, and she sleeps poorly because of them. She has no other medical problems, and her drug plan covers most medications.</p><p>What is the best next step?</p>",
    options: ["Switch to amitriptyline", "Add amitriptyline to the gabapentin", "Add oxycodone to the gabapentin", "Keep the same dose and review in two months", "Switch to regular naproxen"],
    a: 0,
    why: "Simran has had a fair trial: gabapentin titrated slowly to her highest tolerated dose and held there for more than a month with no benefit. The rule is <b>one drug at a time</b>: if there is no effect after a month at the top dose, <b>switch</b> to another class rather than adding. <b>Amitriptyline</b> also suits her poor sleep. <b>Adding</b> amitriptyline keeps a drug that has failed and stacks sedating side effects. <b>Oxycodone</b> is a last resort, and <b>naproxen</b> doesn't treat neuropathic pain. Waiting longer at the same dose won't help once a month at the top dose has failed." });

  Q2.order({ id: "n14-neuropathic-pain-15", lec: L, ref: "#treatment",
    q: "<p>Walter Nowak, 66, a retired farmer with type 2 diabetes, comes to his family doctor with burning feet that are spoiling his sleep. Put the steps of managing his pain in order.</p>",
    options: ["Localize the pain: length-dependent or focal, central or peripheral", "Look for a reversible cause or a syndrome with its own drug", "Choose a drug that also helps his sleep, mood or budget", "Increase that drug slowly to the highest dose he tolerates", "Switch to another class if a full trial at that dose brings no benefit"],
    why: "First <b>localize</b>: is the pain length-dependent or focal, central or peripheral, and is there an important neurological diagnosis underneath? Next, look for a <b>reversible cause</b> (carpal tunnel: splint or injection) or a syndrome with its <b>own drug</b> (trigeminal neuralgia: carbamazepine). Only then choose a general drug by his <b>co-existing problems</b> and cost: poor sleep points to amitriptyline. Start <b>one drug</b> and titrate slowly to the highest tolerated dose. If there is no effect after a month at that dose, or side effects come before benefit, <b>switch</b> rather than add." });

  Q2.case({ id: "n14-neuropathic-pain-16", lec: L, ref: "#cases", src: ["module-neuro-Q114", "module-neuro-Q115", "module-neuro-Q116", "module-neuro-Q117"],
    stem: "<p>Evelyn Martin, 65, a retired librarian, sees her family doctor because she can't fall asleep: as soon as she lies down, her toes feel as if they are on fire. The feeling is there during the day too, but milder, and she can ignore it. She has noticed no tingling, and socks and bed sheets don't make it worse. She takes ramipril for hypertension. Her BMI is 33 and her mother had type 2 diabetes. She has never had chemotherapy and drinks alcohol only at holidays.</p>",
    parts: [
      { type: "sata", q: "Which terms describe her pain? Select all that apply.",
        options: ["Neuropathic", "Nociceptive", "Dysesthesia", "Allodynia", "Hyperpathia", "Paresthesia"],
        a: [0, 2],
        why: "“On fire” is a classic <b>neuropathic</b> descriptor, and a spontaneous, unpleasant abnormal sensation is <b>dysesthesia</b>. Nothing touches her to provoke it: socks and sheets don't hurt, so it isn't <b>allodynia</b>, and no painful stimulus is being exaggerated, so it isn't <b>hyperpathia</b>. She has no tingling, so it isn't <b>paresthesia</b>. <b>Nociceptive</b> pain comes from injured tissue, and her toes are not injured." },
      { type: "sba", add: "<p>On examination, power is normal, reflexes are 2+ and symmetric including the ankles, and her gait and coordination are normal. Vibration is normal at both great toes. Pinprick is reduced from the toes to the middle of both feet, on the top and the sole.</p>",
        q: "Where is the lesion?",
        options: ["Length-dependent neuropathy of small fibres only", "Length-dependent neuropathy of large fibres only", "Length-dependent neuropathy of large and small fibres", "Bilateral S1 radiculopathies", "Bilateral tibial neuropathies at the tarsal tunnels", "A syrinx in the centre of the spinal cord"],
        a: 0,
        why: "Loss in both feet from the toes to the midfoot, top and sole, is a stocking pattern: <b>length-dependent</b>. Pinprick is carried by <b>small fibres</b>; vibration and the reflex arc use <b>large myelinated fibres</b>, and both are normal, so only small fibres are affected. Bilateral <b>S1 radiculopathies</b> would drop the ankle reflexes and spare the top of the foot. <b>Tibial nerve</b> lesions at the tarsal tunnel also spare the top of the foot. A <b>syrinx</b> gives a band of loss across a few dermatomes, often with upper motor neuron signs." },
      { type: "sba", q: "Which blood test is most likely to reveal the cause of her neuropathy?",
        options: ["Hemoglobin A1c", "Vitamin B12 level", "Thyroid-stimulating hormone", "Serum protein electrophoresis", "Lyme disease serology"],
        a: 0,
        why: "<b>Diabetes</b> is the commonest cause of a small fibre neuropathy, and her obesity and family history raise her risk, so a <b>hemoglobin A1c</b> is the test most likely to explain it. Without diabetes, most small fibre neuropathies are idiopathic and some are genetic. <b>Vitamin B12 deficiency</b> damages large fibres and the dorsal columns, so it would take vibration sense early, and hers is normal. Thyroid, paraprotein and Lyme tests are far less likely to find the cause in her." },
      { type: "sba", add: "<p>Her hemoglobin A1c is 7.6% (normal below 6.0%), and her family doctor starts treating her new diabetes. Her mood is good, but the burning still keeps her awake most nights.</p>",
        q: "Which is the best treatment to start for her pain?",
        options: ["Amitriptyline at bedtime", "Duloxetine each morning", "Acetaminophen with ibuprofen", "Hydromorphone at bedtime", "Capsaicin cream three times a day"],
        a: 0,
        why: "Besides the pain, her main problem is <b>sleep</b>, so <b>amitriptyline</b> at bedtime is the best start: its sedation helps her sleep, and it is the cheapest option. Duloxetine and gabapentin also work, and <b>duloxetine</b> would be the pick if she were depressed. Simple analgesics such as <b>acetaminophen and ibuprofen</b> rarely help neuropathic pain, and <b>hydromorphone</b> is a last resort. <b>Capsaicin cream</b> is a topical option, but it must be applied three times a day, kept away from the eyes, and does nothing for her sleep." },
    ],
    wrap: "Burning toes at night with stocking pinprick loss but normal vibration and reflexes is a length-dependent small fibre neuropathy, most often from diabetes; treat the pain with a neuropathic drug chosen by her other problems, here amitriptyline for sleep." });

  Q2.case({ id: "n14-neuropathic-pain-17", lec: L, ref: "#cases", src: ["module-neuro-Q118", "module-neuro-Q119"],
    stem: "<p>Victor Almeida, 74, had a painful rash of grouped blisters in a band running from the left side of his upper chest round to his back, below the shoulder blade. It crusted and cleared within two weeks. Six weeks later he has severe jabbing and burning pain in exactly the same band, where the skin shows a few pale scars. The rest of his neurological examination is normal.</p>",
    parts: [
      { type: "sba", q: "Where did the process behind his rash and his pain begin?",
        options: ["A thoracic dorsal root ganglion", "A thoracic ventral root", "The dorsal columns", "The opposite thalamus", "Nerve endings in the skin"],
        a: 0,
        why: "A painful band of blisters from the chest round to the back, followed by pain in exactly the same band, is <b>post-herpetic neuralgia</b>. Varicella zoster lies dormant in a <b>dorsal root ganglion</b> and reactivates there, so the rash and the later pain both follow that ganglion's <b>dermatome</b>. The skin is where the rash shows, not where the virus lives. A ventral root carries motor fibres. A <b>dorsal column</b> lesion affects vibration and position sense below a level, not a single band, and a <b>thalamic</b> lesion gives pain over half the body." },
      { type: "pick", q: "Choose the 3 drugs that are reasonable first treatments for his pain.",
        options: ["Amitriptyline", "Pregabalin", "Gabapentin", "Acyclovir", "Acetaminophen", "Naproxen", "Hydromorphone"],
        a: [0, 1, 2],
        why: "Post-herpetic neuralgia is neuropathic pain, treated with a <b>gabapentinoid</b> (pregabalin or gabapentin, the classic first choices for this syndrome) or a <b>tricyclic</b> such as amitriptyline. <b>Acyclovir</b> shortens an acute shingles attack, but the rash has healed and an antiviral won't treat established nerve pain. <b>Acetaminophen</b> and <b>naproxen</b> rarely help neuropathic pain, and <b>hydromorphone</b> is a last resort, used only when the others fail." },
    ],
    wrap: "Pain in a dermatomal band after shingles is post-herpetic neuralgia: zoster reactivates in a dorsal root ganglion, and the pain is treated with a gabapentinoid or a tricyclic, not simple analgesics, opioids or antivirals." });
})();

/* 14.6 Approach to Sensory Symptoms · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w14-sensory-symptoms";
  Q2.sba({ id: "n14-sensory-symptoms-01", lec: L, ref: "#localize", src: ["hippo-neuro-Q68"],
    q: "A patient presents with a month-long progressive weakness running up from her foot to her knees to the point where she is having trouble walking for long periods of time. You find reduced Achilles and patellar reflexes on physical exam. What is at the top of your differential?",
    options: ["Myasthenia gravis", "Multiple sclerosis", "Guillain Barre syndrome", "Radiculopathy"],
    a: 2, why: "The presentation is consistent with a LMN disease, more specifically a polyneuropathy. The progressive ascending weakness is characteristic of GBS." });

  // note: LETTER REF
  Q2.sba({ id: "n14-sensory-symptoms-02", lec: L, ref: "#localize", src: ["hippo-neuro-Q69"],
    q: "What is the pathophysiology of distal dying back neuropathy?",
    options: ["Degeneration of the distal portion of the axon, progressing proximally", "Degeneration of the distal portion of the axon, progressing distally", "Transient dysfunction of the ion channels", "Degeneration of the neuronal cell body"],
    a: 0, why: "Distal dying back often due to impaired transport down the axon, resulting in degeneration starting from the distal portion of the axon. best describes Wallerian degeneration, “Transient dysfunction of the ion channels” best describes functional block, and “Degeneration of the neuronal cell body” best describes neuronopathy." });

  Q2.sba({ id: "n14-sensory-symptoms-03", lec: L, ref: "#localize", src: ["hippo-neuro-Q94"],
    q: "A 42-year-old woman comes to the physician because of increasing fatigue and difficulty concentrating at work for the past 2 months. She has hypertension and a 22-year history of Crohn disease. She has been hospitalized and treated for acute exacerbations involving strictures multiple times in the past. She has not had significant gastrointestinal symptoms in over a year. Current medications include mesalamine, hydrochlorothiazide, and bisoprolol. Her temperature is 37.2°C, pulse is 72/min, and blood pressure is 140/90 mm Hg. Examination shows pale conjunctivae and a soft abdomen, she has a positive Romberg test, and has been finding herself almost losing balance in the shower and feels unsteady on the stairs, she has 3+ reflexes in Biceps, knee, and Achilles. Rectal examination is unremarkable, and she has no urinary symptoms. Laboratory studies show: Hgb 94, MCV 112, Iron studies normal, TSH normal Further physical evaluation of this patient is most likely to show which of the following findings?",
    options: ["Tarry stools", "Impaired vision in her right eye", "Unexplained weight loss", "Decreased vibration sensation"],
    a: 3, why: "Decreased vibration sensation is a key symptom in vitamin B12 deficiency, given the Chron’s history and the clinical picture it is the most likely diagnosis and the expected exam finding." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "n14-sensory-symptoms-04", lec: L, ref: "#localize", src: ["module-neuro-Q105"],
    q: "A 29 yo administrative assistant complains of numbness and tingling of the hands for the past six months. Her cousin has multiple sclerosis. She has \"googled\" her symptoms and is very worried that she may have multiple sclerosis as well.\nHer symptoms are intermittent, nocturnal and relieved by shaking her hands. Her exam is normal. The MOST appropriate action is to:",
    options: ["Reassure her that this is not MS and investigation not required", "Reassure her that with a normal exam there is no problem with the nervous system.", "Agree that MS is a possibility and discuss a plan of investigation", "Inform her that sensory symptoms are common and rarely life threatening but offer an MRI if she would find this reassuring", "Reassure her that this is not MS, imaging is not necessary but nocturnal wrist splinting might be helpful."],
    a: 4, why: "Intermittent nocturnal hand tingling relieved by shaking is classic carpal tunnel syndrome, and a normal exam is common early on. The right move is confident reassurance that this is not multiple sclerosis plus first-line treatment: a nocturnal wrist splint. A normal exam does not mean the nervous system is fine (the median nerve is compressed), and offering an MRI feeds the worry rather than treating the problem." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "n14-sensory-symptoms-05", lec: L, ref: "#localize", src: ["module-neuro-Q106"],
    q: "A 26 year old female presents to the ER with a 3 day history of tingling in the toes and soles of her feet. Over 48 hrs the sensory symptoms progressed to the knees and started in the fingertips. Today her legs gave out and she fell to the ground. She had a cold 3 weeks ago but is otherwise healthy. Exam was remarkable for proximal and distal weakness of all 4 limbs, areflexia, down going toes and mildly impaired vibration sensation at fingers and toes with normal pinprick appreciation.\nWhich of the following statements regarding localization is the MOST accurate?",
    options: ["The prominent weakness suggests the lesion localizes to muscle", "The pattern of weakness (quadriparesis) makes the cervical cord the most likely localization", "The paresthesias and absent reflexes make peripheral nerve the most likely localization", "In a 26 year old woman, the possibility of multiple sclerosis and a central localization needs consideration", "The acuteness of the presentation makes peripheral neuropathy an unlikely localization."],
    a: 2, why: "Ascending distal paresthesias with proximal and distal weakness, absent reflexes and down-going toes after an infection is the pattern of an acute polyneuropathy — Guillain-Barré syndrome. Areflexia with flexor plantar responses argues against cord and brain, and muscle disease would cause neither sensory symptoms nor areflexia." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "n14-sensory-symptoms-06", lec: L, ref: "#localize", src: ["module-neuro-Q107"],
    q: "A 26 year old female presents to the ER with a 3 day history of tingling in the toes and soles of her feet. Over 48 hrs the sensory symptoms progressed to the knees and started in the fingertips. Today her legs gave out and she fell to the ground. She had a cold 3 weeks ago but is otherwise healthy. Exam was remarkable for proximal and distal weakness of all 4 limbs, areflexia, down going toes and mildly impaired vibration sensation at fingers and toes with normal pinprick appreciation.\nWhich of the following BEST differentiates an acute spinal cord lesion from an acute peripheral nerve lesion?",
    options: ["A truncal sensory level", "Bladder urgency", "Dull aching mid back pain", "Absence of reflexes", "Symmetry of the weakness"],
    a: 0, why: "A truncal sensory level is the signature of a spinal cord lesion; peripheral nerve disease gives length-dependent stocking-glove loss instead. Bladder symptoms, back pain, absent reflexes (spinal shock early on) and symmetric weakness can occur in both, so none of them separates the two reliably." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "n14-sensory-symptoms-07", lec: L, ref: "#localize", src: ["module-neuro-Q108"],
    q: "A 78-year-old retired professor has a several year history of painful, burning feet that interferes with his sleep. No weakness or difficulty walking He experiences brief episodes of light-headedness on getting out of bed in the morning. He has mild urinary hesitancy and constipation. He also complains of shooting pain down the posterior right leg. He has type 2 diabetes mellitus on metformin , hypothyroidism on l-thyroxine. He has known degenerative disc disease and chronic low back pain.\nWhich symptom is LEAST likely to be explained by a diabetic peripheral neuropathy?",
    options: ["Postural lightheadedness", "Painful burning feet", "Urinary hesitancy", "Shooting pain in the posterior right leg", "Constipation"],
    a: 3, why: "Shooting pain down the posterior leg is sciatica from his known lumbar disc disease — an S1 radicular pain, not a neuropathy symptom. Burning feet are the classic painful small-fiber neuropathy complaint, and postural lightheadedness, urinary hesitancy and constipation are features of diabetic autonomic neuropathy." });

  Q2.sata({ id: "n14-sensory-symptoms-08", lec: L, ref: "#localize", src: ["module-neuro-Q109"],
    q: "A 78-year-old retired professor has a several year history of painful, burning feet that interferes with his sleep. No weakness or difficulty walking He experiences brief episodes of light-headedness on getting out of bed in the morning. He has mild urinary hesitancy and constipation. He also complains of shooting pain down the posterior right leg. He has type 2 diabetes mellitus on metformin , hypothyroidism on l-thyroxine. He has known degenerative disc disease and chronic low back pain.\nThe BEST intervention to help his painful burning feet would be:",
    options: ["Ensure tight glucose control, adding insulin if need be", "Prescribe an analgesic", "Prescribe a sleeping pill", "Prescribe an antidepressant", "Prescribe orthotics and regular exercise"],
    a: [1, 3], why: "Only prescribe an analgesic if its for neuropathic pain. Only prescribe an antidepressant if it is a TCA or an SNRI with recognized benefit for neuropathic pain" });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "n14-sensory-symptoms-09", lec: L, ref: "#localize", src: ["module-neuro-Q110"],
    q: "A 41-year-old woman presents with a 3 week history of tingling affecting her lower body, from mid-chest down. Symptoms worsened over 10 days, then leveled off, and now starting to improve. Apart from mild urinary urgency, she noticed no other neurologic symptoms. Two years earlier, she experienced numbness of left arm and face lasting 2 months. She did not seek medical attention at that time as symptoms occurred during a stressful period at work. Symptoms resolved as she settled into her new job, reinforcing this.\nWhich of the following examination findings would be most surprising in this scenario?",
    options: ["A normal neurological examination", "Hyperactive but symmetrical reflexes in the limbs with bilateral Babinski signs", "A sensory level at T6", "A positive Romberg sign", "A stocking distribution of sensory loss with reduced reflexes in the legs"],
    a: 4, why: "Two neurological episodes separated in time and place — arm and face numbness two years ago, now a subacute band of sensory change below the chest with urgency — suggest demyelination affecting the cord. Expected findings: a T6 sensory level, brisk reflexes with Babinski signs, a positive Romberg, or even a normal exam between attacks. A stocking pattern with reduced reflexes is a peripheral neuropathy pattern and would not fit." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "n14-sensory-symptoms-10", lec: L, ref: "#localize", src: ["module-neuro-Q111"],
    q: "A 41-year-old woman presents with a 3 week history of tingling affecting her lower body, from mid-chest down. Symptoms worsened over 10 days, then leveled off, and now starting to improve. Apart from mild urinary urgency, she noticed no other neurologic symptoms. Two years earlier, she experienced numbness of left arm and face lasting 2 months. She did not seek medical attention at that time as symptoms occurred during a stressful period at work. Symptoms resolved as she settled into her new job, reinforcing this.\nIn fact, she had a sensory level to pin at T6 with brisk reflexes in the lower limbs. The best plan for investigation would be:",
    options: ["MRI of the brain, to be done within 6 weeks", "MRI of the spinal cord, to be done urgently", "MRI of the brain and spinal cord, to be done within 6 weeks", "CSF examination for oligoclonal bands, to be done urgently", "MRI of the brain, to be done urgently"],
    a: 2, why: "She has a partial myelitis that is already improving, with a possible earlier attack — suspected demyelination. The plan is MRI of the brain AND spinal cord within weeks: the cord scan characterizes the current lesion and the brain scan looks for dissemination in space. Nothing suggests compression, so emergency imaging is not needed, and CSF for oligoclonal bands comes after the MRI." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "n14-sensory-symptoms-11", lec: L, ref: "#localize", src: ["module-neuro-Q112"],
    q: "A 78 year old man has suffered a hemorrhage affecting his left thalamus. Problems he might expect to contend with as he recovers include:",
    options: ["Clumsiness of his right hand and burning pain on the right side of his body", "Neglect of his right arm and leg, making rehabilitation efforts challenging", "Atrophy of the muscles of his right arm and leg", "Impaired position and vibratory sensation on his left side and impaired pain and temperature sensation on his right side", "Impaired right sided sensation, apathy and impaired judgement"],
    a: 0, why: "A left thalamic hemorrhage impairs sensation on the right side of the body, and thalamic lesions can leave central post-stroke pain — burning in the territory of the sensory loss — plus sensory clumsiness of the hand. Neglect comes from right parietal lesions, muscle atrophy from lower motor neuron damage, and a modality split between opposite sides is a brainstem pattern." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "n14-sensory-symptoms-12", lec: L, ref: "#localize", src: ["module-neuro-Q113"],
    q: "A 52 year old nurse complains of pain in his lower back radiating down his left leg beginning after he transferred a heavy and uncooperative patient. His sensory exam reveals loss of pinprick and temperature over the small toe and the plantar surface of his foot. What other finding would be common in this clinical situation?",
    options: ["A positive Romberg test", "An absent Achilles reflex", "An absent quadriceps reflex", "Difficulty standing on his heels", "Weakness of great toe extension"],
    a: 1, why: "Pinprick loss over the little toe and the sole marks the S1 dermatome: an S1 radiculopathy from his lifting injury. S1 carries the ankle jerk, so an absent Achilles reflex is the expected companion finding. The quadriceps reflex is L3–L4, heel-walking tests L4–L5 dorsiflexion, and great-toe extension is L5." });

  Q2.sba({ id: "n14-sensory-symptoms-13", lec: L, ref: "#localize", src: ["module-neuro-Q296"],
    q: "A 56-year-old woman complains of an uncomfortable sensation in her feet and legs for the past several months. She has not appreciated any change in strength. Which symptom is most consistent with involvement of a large fiber (myelinated) sensory polyneuropathy or dorsal column dysfunction?",
    options: ["burning", "fasciculations", "loss of balance", "orthostatic hypotension", "early satiety"],
    a: 2, why: "Position sensation is one of the large fibre sensations. If position sensation is impaired, the patient will complain of loss of balance." });

  Q2.sba({ id: "n14-sensory-symptoms-14", lec: L, ref: "#localize", src: ["module-neuro-Q298"],
    q: "A 51-year-old surgeon developed the abrupt onset of painful paresthesias in the right face, arm and leg. On exam she had pinprick perception in the right face, arm and leg perceived as much more noxious than expected. Her motor exam was normal. Her MRI revealed a small cavernous hemangioma that had bled. Where was the hemangioma located?",
    options: ["right lateral medulla", "left somatosensory cortex", "right internal capsule", "left cervicomedullary junction", "left thalamus"],
    a: 4, why: "Lesions that cause sensory symptoms do not only cause reduced sensation; sometimes they cause hyperpathia. In this question, there is a hint that this is a small lesion. The best localization is the left thalamus (which also can cause central neuropathic pain with lesions). The right lateral medulla would cause left sided symptoms arm and leg symptoms, and right sided facial sensory symptoms due to the trigeminal tract being affected. A lesion in the left somatosensory cortex would have to be very large to cause face/arm/leg involvement (and we were told it is a small lesion). The right internal capsule lesion would cause left sided symptoms. The left cervicomedullary junction would cause crossed sensory symptoms (ipsilateral face from the descending trigeminal tract and contralateral body)." });

  Q2.sba({ id: "n14-sensory-symptoms-15", lec: L, ref: "#localize", src: ["module-neuro-Q300"],
    q: "A 73 year old man complains of unsteadiness when walking, and has had 3 recent falls. On examination, he is able to stand with his feet together when his eyes are open, but on closing his eyes he sways and has to be caught by the examiner to prevent falling. His problem best localizes to…..",
    options: ["the basal ganglia", "small diameter, unmyelinated peripheral nerves", "the gracile tract of the spinal cord", "the spinothalamic tracts of the spinal cord", "the corticospinal tract"],
    a: 2, why: "Balance which worsens with eyes closed is usually related to position sensation impairment, either due to peripheral nerve pathology or dorsal column pathology. The gracile tract of the spinal cord is part of the dorsal columns. The small diameter unmyelinated nerves carry pain and temperature, not position sensation." });

  Q2.sba({ id: "n14-sensory-symptoms-16", lec: L, ref: "#localize", src: ["module-neuro-Q302"],
    q: "A 48 year old woman complains of pain in her neck radiating into her right arm and hand. Her sensory examination shows loss of pin prick sensation involving her entire 4th and 5th fingers and the ulnar side of her forearm. Which nerve or nerve root is the most likely localization of her problem?",
    options: ["ulnar nerve", "C6 nerve root", "C7 nerve root", "C8 nerve root", "radial nerve"],
    a: 3, why: "Ulnar nerve lesions cause sensory loss on the medial hand and medial fingers, but the forearm should be spared. The C8 dermatome supplies the medial hand AND medial forearm." });

  Q2.sba({ id: "n14-sensory-symptoms-17", lec: L, ref: "#localize", src: ["workbook-neuro-Q132"],
    q: "Which of the following symptoms is most commonly associated with neuropathic pain?",
    options: ["Burning or tingling sensation", "Throbbing or aching pain", "Stabbing or sharp pain", "Dull or heavy pain"],
    a: 0, why: "Neuropathic pain is caused by damage or dysfunction of the nervous system, resulting in abnormal pain signalling. Common characteristics: burning, shooting or stabbing pain, numbness, tingling, and sensitivity to touch or pressure. It may be intermittent or constant, and can be severe and debilitating. It is often chronic and difficult to treat, and is associated with conditions such as diabetic neuropathy, post-herpetic neuralgia and spinal cord injury. Treatment: antidepressants, anticonvulsants and opioids, plus physical therapy and non-pharmacological approaches — see Q40 and Q51 for why antidepressants work." });

  Q2.sba({ id: "n14-sensory-symptoms-18", lec: L, ref: "#localize", src: ["workbook-neuro-Q56"],
    q: "Paresthesias are:",
    options: ["An abnormal sensation, typically tingling or prickling", "For example, when touch is perceived as pain", "Loss of sensation in the distal extremities", "An inability to move a limb"],
    a: 0, why: "The distractors are all real terms with their own names: “For example, when touch is perceived as pain” → dysesthesia (touch perceived as pain) “Loss of sensation in the distal extremities” → could be explained by peripheral neuropathy “An inability to move a limb” → paralysis" });

})();

/* 14.7 Neuroinfections: Meningitis and Encephalitis · Neuro · engine v2 (2026-12-12). Spec: qbank/WRITING.md */
(function () {
  const L = "w14-neuroinfections";

  Q2.sba({ id: "n14-neuroinfections-01", lec: L, ref: "#types",
    q: "<p>Mateo Quispe, 29, moved to Canada from a rural pig-farming area of Bolivia four years ago. Last night he had his first generalized tonic-clonic seizure. In the ED he is back to normal: T 36.8 °C, no headache, neck supple, neurological exam normal. His blood work is normal. A CT head shows many small cysts scattered through both cerebral hemispheres; a few have a bright dot inside, and several older lesions are calcified.</p><p>Which is the most likely cause of his seizure?</p>",
    options: ["Neurocysticercosis", "Multiple bacterial brain abscesses", "Herpes simplex encephalitis", "Cryptococcal meningitis", "Metastatic brain tumours"],
    a: 0,
    why: "Scattered small cysts, some with a bright dot (the tapeworm's head) and some calcified, in a man who grew up where pork tapeworm is endemic is <b>neurocysticercosis</b>, the lecture's example of a <b>parasitic</b> CNS infection and a common cause of seizures worldwide. <b>Bacterial abscesses</b> are fewer and larger, and come with fever and a sick patient. <b>Herpes simplex encephalitis</b> is a viral infection of the temporal lobes with fever, confusion and aphasia. <b>Cryptococcus</b>, the lecture's fungal example, causes a meningitis in the immunocompromised, not cysts. The four kinds are bacterial, viral, fungal and parasitic, and anyone from an endemic area is scanned before a lumbar puncture." });

  Q2.sata({ id: "n14-neuroinfections-02", lec: L, ref: "#presentation",
    q: "<p>Jordan Ellis, 18, lives in a first-year university residence. Since this morning he has had fever, headache, vomiting and aching legs. Now his hands are cold and mottled, and his roommate has noticed purple spots on his shins that don't fade when pressed. He is alert and oriented, and his neck flexes fully without pain. T 39.4 °C, HR 128, BP 92/56, capillary refill 4 seconds.</p><p>Which are appropriate in the next 15 minutes? Select all that apply.</p>",
    options: ["Draw blood cultures", "Give ceftriaxone, vancomycin, acyclovir and dexamethasone", "Give a rapid IV fluid bolus", "Do a lumbar puncture before any antibiotics", "Get a CT head before any antibiotics", "Wait for the CBC and CRP before deciding"],
    a: [0, 1, 2],
    why: "Fever, vomiting, cold mottled hands, a low BP and a <b>non-blanching rash</b> in a student living in residence is meningococcal disease (<b>Neisseria meningitidis</b>) with sepsis until proven otherwise. The classic triad of fever, altered awareness and neck stiffness is often incomplete: <b>any one</b> of them in a suspicious story is enough, so his supple neck doesn't lower the urgency. Draw <b>blood cultures</b>, give the <b>empiric order</b> with dexamethasone at once, and treat the shock with <b>IV fluid</b>. The lumbar puncture and any scan come after treatment, never before it, and blood tests that take an hour can't change the decision." });

  Q2.sba({ id: "n14-neuroinfections-03", lec: L, ref: "#presentation",
    q: "<p>Leila Haddad, 37, takes prednisone and azathioprine after a kidney transplant. She has had a headache and vomiting since yesterday, and today she is drowsy and keeps her eyes shut against the light. She opens her eyes to voice and answers slowly but correctly. Her neck is painful to flex. T 37.0 °C, HR 104, BP 128/80. Her optic discs look normal and she moves all four limbs equally.</p><p>What is the most appropriate next step?</p>",
    options: ["Cultures, empiric treatment, CT, then lumbar puncture", "Lumbar puncture now: her discs and limbs are normal", "CT and lumbar puncture first, then treat if the CSF is abnormal", "Analgesia and an antiemetic, since she has no fever", "Blood cultures, then a lumbar puncture before any treatment"],
    a: 0,
    why: "Headache, vomiting, photophobia, drowsiness and a painful neck are meningitis until proven otherwise, <b>even without a fever</b>: immunosuppressed patients may not mount one, so a normal temperature must not talk you out of it. Follow the order of events: blood cultures, the empiric order at once (with <b>ampicillin</b> for Listeria, because she is immunocompromised), then a <b>CT before the lumbar puncture</b>, because being <b>immunocompromised</b> and drowsy are both PUNISH flags. Normal discs and limbs don't clear her for a tap without a scan. Scanning and tapping before treating delays antibiotics, and calling it a viral illness because she is afebrile is the classic miss." });

  Q2.sata({ id: "n14-neuroinfections-04", lec: L, ref: "#presentation",
    q: "<p>Gordon Pike, 68, is brought in by his daughter after two days of fever and headache. T 38.6 °C. You are deciding whether he has meningitis alone or an encephalitis as well.</p><p>Which findings would point to encephalitis? Select all that apply.</p>",
    options: ["He can't name a pen or a watch", "A seizure that starts with jerking of his right hand", "He can't recall any of three words after five minutes", "Pain and resistance when his neck is flexed", "Photophobia and vomiting", "A non-blanching rash on his legs"],
    a: [0, 1, 2],
    why: "Encephalitis inflames the brain tissue itself, so it adds <b>cortical signs</b> to fever and headache: <b>aphasia</b> (trouble naming, repeating or understanding), <b>memory loss</b>, <b>focal seizures</b> and other focal deficits. Neck stiffness, photophobia and vomiting come from inflamed meninges and fit meningitis; neck stiffness is not typical of herpes simplex encephalitis. A non-blanching rash points to Neisseria meningitidis, a meningitis. At the bedside the two overlap, and some patients have both (meningoencephalitis), which is why acyclovir goes in with the antibiotics until the CSF sorts them out." });

  Q2.order({ id: "n14-neuroinfections-05", lec: L, ref: "#workup",
    q: "<p>Dale Hutchins, 55, a long-haul trucker, is found unresponsive at the foot of his basement stairs; his wife says he had been feverish and unwell all day. In the ED: T 39.1 °C, HR 118, BP 96/60, GCS 8, neck stiff. His airway has been secured and he is on oxygen.</p><p>Put the next steps of his care in order.</p>",
    options: ["Draw blood cultures", "Give the empiric antibiotics, acyclovir and dexamethasone", "CT head", "Lumbar puncture", "Adjust the antibiotics to the CSF results"],
    why: "The lecture's order of events: <b>blood cultures</b> first (quick, and they may grow the organism), then the <b>empiric order</b> at once: ceftriaxone, vancomycin, ampicillin (he is over 50), acyclovir and dexamethasone. Then a <b>CT head</b>, because he is unconscious (a PUNISH flag, and an unwitnessed fall adds a reason), then the <b>lumbar puncture</b>, then <b>adjust</b> the antibiotics to the CSF. Never hold treatment for the CT or the tap: reduced consciousness, fever and a sepsis picture make bacterial meningitis the worry, and every hour of delay worsens the outcome." });

  Q2.pick({ id: "n14-neuroinfections-06", lec: L, ref: "#workup",
    q: "<p>It is a busy night in the ED. Seven adults with suspected meningitis have had blood cultures and are on the empiric order. None has been scanned yet.</p><p>Choose the 3 patients who must have a CT head before their lumbar puncture.</p>",
    options: ["Aisha, 32, whose optic discs can't be seen because she can't tolerate the light", "Ben, 41, who had a first seizure four days ago and is normal now", "Carla, 36, on chemotherapy for breast cancer", "Dev, 24, with a fever of 40.1 °C, HR 130 and a petechial rash", "Elena, 29, with severe photophobia, vomiting and a very stiff neck", "Farid, 45, with migraines since his teens, otherwise well", "Gina, 19, alert, with sharp discs and a normal neurological exam"],
    a: [0, 1, 2],
    why: "<b>PUNISH</b> lists the reasons the scan must come first, because a mass or raised pressure could make the brain herniate when CSF is drained from below: <b>P</b>apilledema, or fundi you can't see well (Aisha: an unseen disc is not a normal disc), <b>U</b>nconscious or reduced awareness, <b>N</b>eurological deficit, <b>I</b>mmunocompromised (Carla, who may hide signs), <b>S</b>eizure within the past week (Ben), and <b>H</b>istory of CNS disease such as a mass, stroke or focal infection. Migraine isn't that kind of history. High fever, sepsis, a rash and a very stiff neck make meningitis more likely, but none predicts a mass." });

  Q2.sba({ id: "n14-neuroinfections-07", lec: L, ref: "#workup",
    q: "<p>You are the doctor at a nursing station in a remote northern community; the nearest CT scanner is a two-hour flight away. Tanya Moreau, 26, has had a day of fever, headache and a stiff neck. T 38.7 °C, HR 108, BP 118/74. She is alert and fully oriented, her optic discs are sharp, her neurological exam is normal, and she has had no seizure. She is healthy and takes no medications.</p><p>Blood cultures are drawn. What is the most appropriate next step?</p>",
    options: ["Empiric treatment now, then a lumbar puncture here", "Empiric treatment now, then CT before any lumbar puncture", "Transfer for CT first, then start the empiric order", "Lumbar puncture first, then treatment once the gram stain is read", "Oral antibiotics and review at the station tomorrow"],
    a: 0,
    why: "Tanya has suspected bacterial meningitis but <b>no PUNISH flag</b>: sharp discs, full alertness, no deficit, no seizure, a normal immune system and no brain disease. So a scan isn't needed before the tap, and with no scanner nearby, flying her out first would only delay the diagnosis. Start the <b>empiric order now</b>, then do the <b>lumbar puncture here</b>. Where CT is easy to get, most patients are scanned anyway, but it is not required. The tap never comes before treatment, a flight is no reason to hold antibiotics, and oral antibiotics have no place in meningitis." });

  Q2.sba({ id: "n14-neuroinfections-08", lec: L, ref: "#cases", src: ["new-neuro-Q62"],
    q: "<p>You are working at a nursing station in a remote community with no CT scanner; the nearest one is a flight away. Ray Delorme, 44, a hydro lineman, has had two days of headache and a stiff neck, and today he is drowsy. T 38.4 °C. He is stuporous and combative, his neck is rigid, and his right arm and leg are mildly weak. While you examine him, his right hand starts jerking and the seizure spreads to both sides.</p><p>The seizure has stopped, his airway is protected and blood cultures are drawn. What is the most appropriate next step?</p>",
    options: ["Empiric treatment now, then a lumbar puncture here", "Empiric treatment now, then CT before any lumbar puncture", "Transfer for CT first, then start the empiric order", "Lumbar puncture first, then treatment once the gram stain is read", "Oral antibiotics and review at the station tomorrow"],
    a: 1,
    why: "Reduced consciousness, a <b>focal deficit</b> and a <b>seizure</b> are three PUNISH flags: he could have an abscess, a mass or raised pressure, and a tap could make him herniate. So the lumbar puncture waits for a scan, but the treatment doesn't: start the <b>empiric order now</b> (with acyclovir, since his deficit and seizure suggest the brain itself is involved) and <b>transfer for CT or MRI</b>. Flying him out before treating delays antibiotics by hours, and tapping before imaging is unsafe. His picture is bacterial meningitis with encephalitis (meningoencephalitis) and a focal to bilateral seizure." });

  Q2.sba({ id: "n14-neuroinfections-09", lec: L, ref: "#workup", src: ["workbook-neuro-Q95"],
    q: "<p>Noah, 7 weeks old, has had three days of vomiting, loose stools and a runny nose. Yesterday he was hard to wake for feeds, and this morning his parents could not wake him at all. T 39.1 °C, HR 192, capillary refill 4 seconds. He responds only to pain, with a weak cry, and his fontanelle is full. A fluid bolus is running.</p><p>What is the most appropriate plan for his lumbar puncture?</p>",
    options: ["Defer it; give antibiotics now and tap once he is stable", "Do it now, since every febrile infant this young needs one", "Do it now, then antibiotics once the gram stain is read", "Skip it: the vomiting and loose stools point to gastroenteritis", "Do it after a CT head, holding antibiotics until then"],
    a: 0,
    why: "Meningitis in a young infant is non-specific (vomiting, loose stools, poor feeding, sleepiness), so suspect it in any febrile baby who is hard to wake; gastroenteritis doesn't explain a baby who can't be roused. But Noah responds only to pain, is shocked and has a full fontanelle: <b>reduced consciousness</b> and possible raised pressure make a tap unsafe right now, just as the PUNISH rule says for adults. So: blood cultures, <b>IV antibiotics immediately</b>, resuscitation, and the <b>lumbar puncture once he is stable</b> (imaged first if needed). A tap belongs in a febrile young infant's work-up, but never ahead of treatment in one who can't be woken, and neither the tap nor a scan should hold antibiotics." });

  Q2.sba({ id: "n14-neuroinfections-10", lec: L, ref: "#lp",
    q: "<p>Marguerite Fortin, 66, has had three days of fever and headache. Today she can't find her words and calls her daughter by the wrong name. T 38.3 °C. CSF: red cells 74 ×10⁶/L in tube 1 and 69 ×10⁶/L in tube 4 (0); white cells 210 ×10⁶/L (0–5), mostly lymphocytes; glucose 3.6 mmol/L with serum glucose 6.0 mmol/L; protein 1.4 g/L (0.25–0.45); gram stain negative.</p><p>What best explains the red cells in her CSF?</p>",
    options: ["Small bleeds in inflamed, necrotic temporal lobes", "Needle trauma to a spinal vein during the lumbar puncture", "A ruptured berry aneurysm at the circle of Willis", "Vasculitis of the meningeal vessels in bacterial meningitis", "Bleeding into a metastasis near the ventricles"],
    a: 0,
    why: "Red cells that stay the same from tube 1 to tube 4 are <b>really in the CSF</b>; a <b>traumatic tap</b> puts blood in the first tube that clears by the last, which is why the count is done twice. With fever, <b>aphasia</b>, a lymphocytic CSF, a normal glucose ratio (0.6) and a high protein, the source is <b>herpes simplex encephalitis</b>, whose necrotic temporal lobes leak small amounts of blood. A ruptured aneurysm also gives non-clearing blood, but with a thunderclap headache, far more red cells and no fever. Bacterial meningitis would give neutrophils and a low glucose ratio." });

  Q2.sba({ id: "n14-neuroinfections-11", lec: L, ref: "#csf", src: ["reviews-neuro-Q32"],
    q: "<p>Errol Baptiste, 49, has type 2 diabetes and has been unwell for two days with fever, headache and vomiting. He is alert, his neck is stiff, and his exam is otherwise normal. He received the empiric order an hour before his lumbar puncture. CSF: opening pressure 27 cm H₂O (≤25), slightly cloudy; white cells 340 ×10⁶/L (0–5), mixed neutrophils and lymphocytes; protein 1.1 g/L (0.25–0.45); glucose 4.1 mmol/L (2.2–4.4); gram stain negative. Serum glucose at the time of the tap is 18.6 mmol/L (3.6–7.8).</p><p>Which diagnosis do these results favour?</p>",
    options: ["Bacterial meningitis", "Aseptic (viral) meningitis", "Herpes simplex encephalitis", "Traumatic tap", "Subarachnoid hemorrhage"],
    a: 0,
    why: "<b>Read the ratio, not the number.</b> His CSF glucose sits inside the normal range, but CSF glucose follows blood glucose, and his serum glucose is 18.6: the ratio is about <b>0.22</b>, far below the normal 0.6 and under the 0.4 cut-off for <b>bacterial meningitis</b>. With raised pressure, a cloudy CSF, a high protein and hundreds of cells, that is the diagnosis, and a negative gram stain (after an antibiotic dose) doesn't exclude it. <b>Aseptic meningitis</b> has a normal ratio and a modest lymphocytic count. Herpes simplex encephalitis would add confusion or aphasia. That's why serum glucose is drawn at the time of the tap." });

  Q2.sba({ id: "n14-neuroinfections-12", lec: L, ref: "#csf",
    q: "<p>Hailey Simard, 23, has type 1 diabetes and has had two days of fever, headache, photophobia and vomiting, so she has barely eaten. She is alert, her neck is mildly stiff, and her exam is otherwise normal. She received the empiric order an hour before her lumbar puncture. CSF: opening pressure 19 cm H₂O (≤25), clear; white cells 60 ×10⁶/L (0–5), mostly lymphocytes; protein 0.6 g/L (0.25–0.45); glucose 2.0 mmol/L (2.2–4.4); gram stain negative. Serum glucose at the time of the tap is 3.2 mmol/L (3.6–7.8).</p><p>Which diagnosis do these results favour?</p>",
    options: ["Bacterial meningitis", "Aseptic (viral) meningitis", "Herpes simplex encephalitis", "Traumatic tap", "Subarachnoid hemorrhage"],
    a: 1,
    why: "Her CSF glucose is below the normal range, which tempts you toward bacterial meningitis, but her <b>blood glucose is low too</b>: she has barely eaten while taking insulin. The ratio is 2.0 / 3.2, about <b>0.6</b>, which is normal. With a normal pressure, clear CSF, a modest <b>lymphocytic</b> count, a mildly raised protein and a negative gram stain, this is the <b>aseptic (viral) meningitis</b> pattern. She stays on the empiric order until the cultures are back, but the CSF is reassuring. Bacterial meningitis would give a cloudy CSF, a high pressure, hundreds to thousands of neutrophils and a ratio under 0.4. Her normal exam argues against encephalitis." });

  Q2.match({ id: "n14-neuroinfections-13", lec: L, ref: "#organisms", src: ["hippo-neuro-Q91"],
    q: "<p><b>Which organism?</b> For each patient with meningitis, choose the most likely organism.</p>",
    options: ["Escherichia coli", "Group B streptococcus", "Haemophilus influenzae type b", "Listeria monocytogenes", "Neisseria meningitidis", "Pseudomonas aeruginosa", "Staphylococcus aureus", "Streptococcus pneumoniae"],
    items: [
      { q: "Anika, 19, a first-year student in residence, has a day of fever, headache and a stiff neck. CSF gram stain: gram-negative, kidney-shaped diplococci.", a: 4,
        why: "Gram-negative, kidney-shaped <b>diplococci</b> are <b>Neisseria meningitidis</b>, which spreads in residences and dormitories. Streptococcus pneumoniae is the gram-positive, lancet-shaped diplococcus." },
      { q: "Bernard, 71, takes prednisone for polymyalgia rheumatica and has a day of fever and confusion. CSF gram stain: gram-positive rods.", a: 3,
        why: "Gram-positive <b>rods</b> in someone over 50 or immunosuppressed are <b>Listeria monocytogenes</b>, which ceftriaxone misses; that's why ampicillin is in his order." },
      { q: "Ivy, 10 days old, was born after prolonged rupture of the membranes. She is feeding poorly and her temperature is 38.6 °C. CSF gram stain: gram-negative rods.", a: 0,
        why: "Neonates pick up <b>Escherichia coli</b> and group B streptococcus passing through the birth canal. Gram-negative rods make it E. coli; group B streptococcus is a gram-positive coccus." },
      { q: "Kai, 16 months, whose parents declined all routine vaccines, has a day of fever and irritability and cries when his neck is bent. CSF gram stain: small gram-negative coccobacilli.", a: 2,
        why: "Gram-negative <b>coccobacilli</b> in an unvaccinated toddler are <b>Haemophilus influenzae type b</b>, a cause that has fallen sharply since the vaccine." },
      { q: "Rosa, 52, had a craniotomy for a meningioma eight days ago and now has fever, headache and a stiff neck. CSF gram stain: gram-positive cocci in clusters.", a: 6,
        why: "After neurosurgery the organisms shift to skin and hospital flora. Gram-positive cocci in <b>clusters</b> are <b>Staphylococcus aureus</b>; Pseudomonas, the other post-operative cause, is a gram-negative rod." },
    ],
    why: "Two things name the organism: who the patient is (age, immune status, vaccines, recent neurosurgery) and the gram stain's colour and shape. Adults: pneumococcus (gram-positive diplococci), meningococcus (gram-negative diplococci) and Haemophilus (gram-negative coccobacilli). Over 50 or immunocompromised: Listeria (gram-positive rods). Neonates: E. coli and group B streptococcus. After neurosurgery: staphylococci and Pseudomonas." });

  Q2.sba({ id: "n14-neuroinfections-14", lec: L, ref: "#organisms",
    img: "assets/images/week-14/neuroinfections/strep-gram.jpg", alt: "Gram stain of the CSF at high magnification",
    q: "<p>Henrik Larsen, 67, a retired electrician, has had a day of fever, headache and increasing drowsiness. His neck is stiff and he has no rash. He is on the empiric order, including ampicillin. His CSF is cloudy, and its gram stain is shown.</p><p>Which organism is most likely?</p>",
    options: ["Streptococcus pneumoniae", "Neisseria meningitidis", "Listeria monocytogenes", "Staphylococcus aureus", "Haemophilus influenzae type b"],
    a: 0,
    why: "The stain shows <b>purple (gram-positive) cocci in pairs</b>, slightly elongated and pointed (<b>lancet-shaped diplococci</b>), among pink neutrophils: <b>Streptococcus pneumoniae</b>, still the commonest cause of adult bacterial meningitis. <b>Neisseria meningitidis</b> is also a diplococcus, but gram-negative (pink) and kidney-shaped; the colour is the trap. <b>Listeria</b>, the reason he is on ampicillin at 67, is a gram-positive rod. Staphylococcus aureus forms clusters, and Haemophilus influenzae is a small gram-negative coccobacillus. Pneumococcus is also the organism in which dexamethasone helps most." });

  Q2.sba({ id: "n14-neuroinfections-15", lec: L, ref: "#treatment", src: ["reviews-neuro-Q31", "workbook-neuro-Q139"],
    q: "<p>Walter Brennan, 76, lives alone and is otherwise well. His neighbour finds him feverish and confused, with a stiff neck. In the ED, blood cultures are drawn, and the resident writes for IV ceftriaxone, vancomycin and acyclovir, with dexamethasone given just before the first dose.</p><p>Which organism does this order still fail to cover?</p>",
    options: ["Listeria monocytogenes", "Ceftriaxone-resistant Streptococcus pneumoniae", "Neisseria meningitidis", "Herpes simplex virus", "Methicillin-resistant Staphylococcus aureus"],
    a: 0,
    why: "Every adult with suspected bacterial meningitis gets <b>ceftriaxone</b> (Haemophilus, meningococcus, susceptible pneumococcus, methicillin-sensitive Staphylococcus aureus), <b>vancomycin</b> (ceftriaxone-resistant pneumococcus and methicillin-resistant Staphylococcus aureus), <b>acyclovir</b> (herpes simplex until it's excluded) and <b>dexamethasone</b>. Over 50 or immunocompromised, add <b>ampicillin</b> for <b>Listeria monocytogenes</b>, a gram-positive rod that ceftriaxone doesn't cover. At 76 Walter needs it. Each of the other organisms is already covered by a drug in his order." });

  Q2.sba({ id: "n14-neuroinfections-16", lec: L, ref: "#treatment",
    q: "<p>Priya Natarajan, 30, is in the ED with fever, headache, a stiff neck and drowsiness. Blood cultures are drawn and the nurse is about to hang the first dose of ceftriaxone. The senior resident asks for the dexamethasone to go in first, or at least alongside it, rather than later in the day.</p><p>What is the reason for this timing?</p>",
    options: ["To blunt the inflammation set off when bacteria die", "To help ceftriaxone cross the blood–brain barrier into the CSF", "To prevent an adrenal crisis while she is septic and vomiting", "To shrink any abscess before the CT is done", "To lower the CSF pressure before the lumbar puncture"],
    a: 0,
    why: "Much of the brain damage in bacterial meningitis comes from the body's <b>inflammatory response</b>, and it flares when antibiotics kill bacteria and release their contents. Dexamethasone given <b>with or just before the first antibiotic dose</b> blunts that surge, cutting death and disability, most clearly in <b>Streptococcus pneumoniae</b>; given hours later, it misses the moment. You don't know the organism yet, so everyone with suspected bacterial meningitis gets it. Steroids don't help antibiotics into the CSF (if anything they tighten the barrier), and they aren't given here for the adrenals, an abscess or the opening pressure." });

  Q2.sba({ id: "n14-neuroinfections-17", lec: L, ref: "#complications",
    q: "<p>Bao Tran, 24, is recovering on the ward from pneumococcal meningitis. On day 6 he says his phone sounds dead when he holds it to his left ear. A vibrating tuning fork on his forehead is heard in the right ear, and air conduction is louder than bone conduction in both ears. His ear canals and eardrums look normal.</p><p>What is the most likely cause of his hearing loss?</p>",
    options: ["Left vestibulocochlear nerve damage from the meningitis", "Fluid in the left middle ear left behind by the infection", "A pontine stroke from vasculitis of the basilar artery", "Hydrocephalus stretching the auditory pathways", "A left temporal lobe abscess pressing on the auditory cortex"],
    a: 0,
    why: "His tuning-fork tests show a <b>left sensorineural loss</b>: the Weber goes to the good (right) ear, and air conduction still beats bone conduction on both sides. Middle-ear fluid would cause a conductive loss, sending the Weber to the left and reversing the Rinne there, and his eardrums are normal. Cranial nerves cross the inflamed subarachnoid space, so <b>cranial nerve palsies</b> are a recognised complication, and the <b>vestibulocochlear nerve</b> (cranial nerve VIII) causing <b>deafness</b> is the classic one. A brainstem stroke would bring other brainstem signs, and one temporal lobe lesion doesn't deafen one ear, because each ear projects to both hemispheres." });

  Q2.case({ id: "n14-neuroinfections-18", lec: L, ref: "#cases", src: ["new-neuro-Q60", "new-neuro-Q61", "workbook-neuro-Q96", "module-neuro-Q138", "workbook-neuro-Q94", "workbook-neuro-Q139"],
    stem: "<p>Sofia Marchetti, 31, a daycare worker, has had two days of fever, chills, a generalized headache and a stiff neck. She is healthy and takes no medications. In the ED she is irritable but alert and fully oriented. T 39.0 °C, HR 112, BP 116/70. Her neck resists passive flexion, her optic discs are sharp, she has no rash, and her neurological exam is normal. Blood WBC 23.5 ×10⁹/L (4.0–11.0). Blood cultures have been drawn.</p>",
    parts: [
      { type: "sata", ref: "#treatment",
        q: "Which drugs belong in her initial order? Select all that apply.",
        options: ["Ceftriaxone", "Vancomycin", "Ampicillin", "Acyclovir", "Dexamethasone", "Amoxicillin"],
        a: [0, 1, 3, 4],
        why: "Write the order before the CT or lumbar puncture. Every adult with suspected bacterial meningitis gets <b>ceftriaxone</b>, <b>vancomycin</b> (for ceftriaxone-resistant pneumococcus), <b>acyclovir</b> (herpes simplex encephalitis can't be excluded yet) and <b>dexamethasone</b> with or before the first dose. <b>Ampicillin</b> is added for Listeria only over 50 or immunocompromised; she is 31 and healthy. <b>Amoxicillin</b> is an oral drug with no place in the empiric order. Don't drop acyclovir because she looks like a meningitis: at the door you can't tell, and you narrow once the CSF is back." },
      { type: "sba", ref: "#csf",
        add: "<p>Her CT head is normal and a lumbar puncture is done. CSF: opening pressure 34 cm H₂O (≤25), cloudy; white cells 9,600 ×10⁶/L (0–5), 92% neutrophils; protein 2.6 g/L (0.25–0.45); glucose 1.3 mmol/L (2.2–4.4) with serum glucose 6.2 mmol/L; gram stain shows gram-negative diplococci.</p>",
        q: "Which organism is most likely?",
        options: ["Neisseria meningitidis", "Streptococcus pneumoniae", "Haemophilus influenzae type b", "Listeria monocytogenes", "Escherichia coli"],
        a: 0,
        why: "Her CSF is the <b>bacterial pattern</b>: high pressure, cloudy, thousands of <b>neutrophils</b>, a high protein and a glucose ratio of about <b>0.2</b>. Gram-negative diplococci are <b>Neisseria meningitidis</b>, which spreads among people in close quarters and can cause a rash, though she has none. <b>Streptococcus pneumoniae</b> is also a diplococcus, but gram-positive and lancet-shaped, so the stain's colour is what separates them. Haemophilus influenzae is a gram-negative coccobacillus, Listeria a gram-positive rod, and E. coli a gram-negative rod of neonates." },
      { type: "sba", ref: "#complications",
        add: "<p>She improves over two days. On day 4 she becomes drowsy and starts vomiting again. A repeat CT head shows enlarged lateral and third ventricles, with no mass and no infarct.</p>",
        q: "What best explains this change?",
        options: ["Pus blocking the flow and absorption of CSF", "Shrinkage of brain tissue after neuronal death", "Overproduction of CSF by inflamed choroid plexus", "Cerebral venous thrombosis from dehydration", "Brain herniation caused by the lumbar puncture"],
        a: 0,
        why: "New drowsiness and vomiting with enlarged ventricles is <b>hydrocephalus</b>, a complication of meningitis: inflammatory exudate blocks the CSF pathways and the arachnoid granulations that absorb CSF, so the ventricles back up under pressure. It needs urgent neurosurgical review. Ventricles enlarged by brain shrinkage don't come with rising pressure a few days into an illness. Inflamed choroid plexus doesn't overproduce CSF enough to do this. Herniation after a tap happens within hours and shows a mass effect, not big ventricles. The other complications to watch for are sepsis, cranial nerve palsies, vasculitic stroke, abscess and seizures." },
    ],
    wrap: "Fever, headache and a stiff neck in a healthy adult: blood cultures, the full empiric order with dexamethasone, then CT and tap; a neutrophilic CSF with a low glucose ratio and gram-negative diplococci is meningococcus; then watch for hydrocephalus, cranial nerve palsies, stroke and abscess." });

  Q2.case({ id: "n14-neuroinfections-19", lec: L, ref: "#hsv", src: ["new-neuro-Q59", "reviews-neuro-Q33"],
    stem: "<p>Ramón Castillo, 63, moved to Canada from rural Guatemala nine years ago. His wife brings him to the ED after two days of fever and headache. This morning he put his shirt on inside out and wandered out of the house, and his speech stopped making sense: it is fluent but full of wrong and made-up words. He can't name a pen, repeat a sentence or follow a one-step command. T 38.5 °C, HR 102, BP 138/82. His neck is supple, his optic discs are sharp, he moves all limbs equally, and he has no rash.</p>",
    parts: [
      { type: "sba", ref: "#presentation",
        q: "Which diagnosis best explains his presentation?",
        options: ["Herpes simplex encephalitis", "Bacterial meningitis", "Aseptic (viral) meningitis", "Neurocysticercosis with seizures", "Left middle cerebral artery stroke"],
        a: 0,
        why: "Fever and headache plus <b>cortical signs</b> (a fluent aphasia with poor naming, repetition and comprehension, and strange behaviour) is the <b>encephalitis syndrome</b>, and its commonest and most important cause is <b>herpes simplex</b>, which favours older adults and the temporal lobes. A supple neck argues against bacterial meningitis, and aseptic meningitis leaves the neurological exam normal. A <b>left middle cerebral artery stroke</b> causes this kind of aphasia, but suddenly and without fever, usually with right-sided weakness. Coming from an area where neurocysticercosis is endemic is a reason to scan before the tap, but cysts don't explain two days of fever with an aphasia." },
      { type: "sba", ref: "#workup",
        add: "<p>Blood cultures are drawn. A CT head is booked before the lumbar puncture.</p>",
        q: "What is the most appropriate step now?",
        options: ["Start IV acyclovir with the antibiotics and dexamethasone now", "Start IV acyclovir once the CSF herpes simplex PCR is positive", "Start IV acyclovir once an MRI shows temporal lobe change", "Give antibiotics now and add acyclovir if the gram stain is negative", "Hold all treatment until the CT and lumbar puncture are done"],
        a: 0,
        why: "Suspect it, treat it. Herpes simplex destroys the temporal lobes quickly, and <b>early acyclovir</b> is the only thing that limits the damage, so it starts <b>on suspicion</b>, together with the antibiotics and dexamethasone, because bacterial meningitis isn't excluded yet. The PCR is slow and the MRI takes time; waiting for either costs brain. A negative gram stain doesn't diagnose herpes either. Holding everything for the scan and tap breaks the order of events: cultures, treat, scan, tap. He does need the CT first, because his aphasia is a focal deficit and he comes from an area where neurocysticercosis is endemic." },
      { type: "sba", ref: "#hsv",
        add: "<p>His CT head is normal. An MRI the next morning shows high T2 signal and swelling in both mesial temporal lobes, worse on the left. CSF: white cells 160 ×10⁶/L (0–5), mostly lymphocytes; red cells 60 ×10⁶/L in both tube 1 and tube 4; glucose 3.8 mmol/L with serum glucose 6.4 mmol/L; protein 1.5 g/L (0.25–0.45); gram stain negative.</p>",
        q: "Which test confirms the diagnosis?",
        options: ["CSF herpes simplex PCR", "Electroencephalogram", "Brain biopsy of the temporal lobe", "Viral culture of the CSF", "MRI with gadolinium contrast"],
        a: 0,
        why: "His MRI and CSF fit herpes simplex encephalitis: mesial temporal change, a lymphocytic CSF with red cells that don't clear, a normal glucose ratio and a high protein. But the <b>confirming test is the CSF herpes simplex PCR</b>, sent with the microbiology tube. The <b>EEG</b> (temporal spikes or seizures) and the MRI support the diagnosis without proving it. <b>Brain biopsy</b> is kept for when nothing else gives the answer. Viral culture of the CSF is rarely positive in this disease. The PCR is slow, so acyclovir carries on while you wait." },
      { type: "pick", ref: "#hsv",
        add: "<p>The pharmacist calls about his acyclovir. He weighs 112 kg and is 175 cm tall.</p>",
        q: "Choose the 2 factors that should guide his acyclovir dosing and monitoring.",
        options: ["His ideal body weight", "His kidney function", "His actual body weight", "His liver enzymes", "The CSF herpes simplex PCR result", "His CSF white cell count", "His age"],
        a: [0, 1],
        why: "IV acyclovir is weight-based on <b>ideal body weight</b>, not actual weight, so a heavy patient isn't overdosed; the order system or pharmacist works it out. It is <b>renally cleared</b> and can crystallize in the kidneys, so you check kidney function before and during treatment and adjust. The PCR result decides how long to continue, not the dose, and you never wait for it to start. Liver enzymes, the CSF count and his age don't set the dose." },
    ],
    wrap: "Fever with aphasia and odd behaviour is herpes simplex encephalitis until proven otherwise: start acyclovir on suspicion, scan before the tap when there's a focal deficit, confirm with the CSF PCR, and dose on ideal body weight while watching the kidneys." });

  Q2.sba({ id: "n14-neuroinfections-20", lec: L, ref: "#hsv", src: ["new-neuro-Q64"],
    img: "assets/images/week-14/neuroinfections/hsv-mri.jpg", alt: "Axial and coronal T2-weighted MRI of the brain",
    q: "<p>Derek Lam, 47, an accountant, has had three days of fever and headache. This morning his colleagues found him in the office parking garage, unable to find his car, and his emails were gibberish. In the ED he is drowsy and too sleepy to test his language properly. T 38.2 °C, mild neck stiffness, no rash, no limb weakness. His CT head is normal. His MRI is shown.</p><p>Which CSF result would best fit the diagnosis this MRI suggests?</p>",
    options: ["Lymphocytes, non-clearing red cells, normal glucose ratio", "Neutrophils, a glucose ratio of 0.2, gram-positive diplococci", "Normal cells, protein and glucose; gram stain negative", "Red cells clearing by tube 4, no white cells, normal glucose", "Neutrophils, glucose ratio 0.3, gram-negative diplococci"],
    a: 0,
    why: "The MRI shows <b>bright, swollen temporal lobes on both sides</b>, worse on one: in a febrile, drowsy patient that is <b>herpes simplex encephalitis</b> until proven otherwise; CT is often normal early, as here. Its CSF is <b>lymphocytic</b> with a <b>normal glucose ratio</b>, a high protein and often <b>red cells that persist</b> to the last tube, from small bleeds in the necrotic temporal lobes. Neutrophils with a low glucose ratio and bacteria on the stain are bacterial meningitis, which wouldn't light up the temporal lobes. A normal CSF doesn't fit this much inflammation, and red cells that clear are a traumatic tap. Confirm with the CSF PCR, but give acyclovir first." });

  Q2.sba({ id: "n14-neuroinfections-21", lec: L, ref: "#aseptic", src: ["new-neuro-Q63"],
    q: "<p>Kenji Watanabe, 20, a university student, has two days of muscle aches, headache and a stiff neck. T 37.9 °C. He is alert and mildly irritable, and his neurological exam and fundi are normal. Blood WBC 11.8 ×10⁹/L (4.0–11.0). He was given the empiric order and then had a lumbar puncture. CSF: clear; opening pressure 18 cm H₂O (≤25); white cells 45 ×10⁶/L (0–5), mostly lymphocytes; protein 0.42 g/L (0.25–0.45); glucose 3.4 mmol/L with serum glucose 5.1 mmol/L; gram stain negative. Forty-eight hours later the CSF culture has no growth and he feels better.</p><p>What is the most appropriate next step?</p>",
    options: ["Discuss with infectious diseases and stop the antibiotics", "Continue the full antibiotic course, as for bacterial meningitis", "Repeat the lumbar puncture to confirm the count is falling", "Switch to oral antibiotics and discharge him", "MRI of the brain before deciding on treatment"],
    a: 0,
    why: "His story and CSF are <b>aseptic (viral) meningitis</b>: a low-grade fever, mild meningeal signs, a normal exam, and a clear CSF with a normal pressure, a modest <b>lymphocytic</b> count, a normal protein, a normal glucose ratio (about 0.7) and a negative gram stain. The lecture's path: treat as bacterial until proven otherwise; once the gram stain and culture are negative and the CSF is reassuring, <b>talk to infectious diseases and stop the antibiotics</b>; then rest, hydration and recovery. A full bacterial course treats an infection he doesn't have, and a repeat tap or an MRI adds nothing in a man who is improving." });

  Q2.sba({ id: "n14-neuroinfections-22", lec: L, ref: "#csf",
    q: "<p>Fatima Rahimi, 41, has had a day of fever, headache and neck stiffness. She is alert, with a normal neurological exam and fundi. She was given the empiric order before her lumbar puncture. Six hours later the CSF results are back: clear; white cells 65 ×10⁶/L (0–5), 60% lymphocytes; protein 1.3 g/L (0.25–0.45); glucose 2.9 mmol/L with serum glucose 5.6 mmol/L; gram stain negative. The culture is pending.</p><p>What is the most appropriate plan?</p>",
    options: ["Continue the full empiric order until the culture is back", "Stop the antibiotics, since the gram stain is negative", "Stop everything except the acyclovir", "Stop the antibiotics and dexamethasone, keeping IV fluids running", "Repeat the lumbar puncture now to see whether the count is rising"],
    a: 0,
    why: "These results aren't clear-cut. A modest, mixed count could be viral, but the <b>protein is well above 1 g/L</b>, she had antibiotics before the tap, and early or partly treated bacterial meningitis can look like this; a negative gram stain doesn't exclude it. The rule: results that aren't clear-cut are <b>treated until infection is ruled out</b>, so the full empiric order continues until the culture (and the herpes simplex PCR) are back. Stopping antibiotics on a negative gram stain is the classic error. Keeping only acyclovir assumes herpes, which her normal exam doesn't suggest, and a repeat tap tonight wouldn't change what you do." });
})();

/* 14.8 Approach to Seizures and Epilepsy · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w14-seizures";
  Q2.sba({ id: "n14-seizures-01", lec: L, ref: "#classification", src: ["hippo-neuro-Q72"],
    q: "Which of the following is NOT diagnostic of epilepsy?",
    options: ["At least 2 unprovoked seizures within 24hrs", "One unprovoked seizure and an abnormal investigation that indicates high risk of recurrence", "Diagnosis of an epileptic syndrome", "One unprovoked seizure and a probability of further seizures occurring over the next 10 years"],
    a: 0, why: "Multiple seizures occurring within 24hrs could be indicative of a common unknown provoking factor and would not be diagnostic. At least 2 unprovoked seizures more than 24hrs apart would be a diagnostic criteria of epilepsy." });

  Q2.sba({ id: "n14-seizures-02", lec: L, ref: "#classification", src: ["hippo-neuro-Q73"],
    q: "What is the difference between epileptic and non-epileptic seizures?",
    options: ["Epileptic seizures are due to an epilepsy disorder while non-epileptic seizures are not", "Epileptic seizures have a motor component while non-epileptic seizures do not", "Epileptic seizures are recurring while non-epileptic seizures are not", "Epileptic seizures have an abnormal EEG finding while non-epileptic seizures do not"],
    a: 3, why: "This is the definition of epileptic and non-epileptic seizures." });

  // note: LETTER REF
  Q2.sata({ id: "n14-seizures-03", lec: L, ref: "#classification", src: ["module-neuro-Q134"],
    q: "A patient presents with a history of 2 seizures occurring on the same day. Imaging (MRI) and EEG were unremarkable. Does the patient have epilepsy? Does this presentation warrant the initiation of anti-seizure medications?\nWhich of the following 2 contexts are not consistent with a provoked seizure?",
    options: ["alcohol withdrawal", "hypoglycemia", "acute brain trauma", "remote stroke", "neurocysticercosis"],
    a: [3, 4], why: "Alcohol withdrawal and hypoglycemia are reversible factors that otherwise are not associated with an enduring risk of recurrent seizure. Acute brain trauma does not predict long term epilepsy whereas remote brain injuries (remote brain trauma or remote stroke) is associated with an increased risk of recurrent seizures. Neurocysticercosis is an infectious structural lesion that is related to unprovoked seizures. From the module: No, the patient does not fulfill the criteria for the diagnosis of epilepsy. No, this presentation does not warrant the initiation of anti-seizure medications. Rationale: a) The definition of epilepsy includes: 2 unprovoked seizures (occurring greather than 24 hours apart); 1 unprovoked seizure and an abnormality consistent with an epileptigenic focus on MRI or EEG; or the presentation compatible with an epilepsy syndrome. b) given the estimated risk of recurrence is less than 60%, the initiation of anti-seizure medications is not warranted." });

  Q2.case({ id: "n14-seizures-04", lec: L, ref: "#classification", src: ["new-neuro-Q45", "new-neuro-Q46"],
    stem: "A 25 year old female presents to the emergency department with a first seizure (described as generalized tonic-clonic by co-workers who found patient in the breakroom already in the midst of a seizure – the onset was not seen).",
    parts: [
      { type: "sba", ref: "#classification",
        q: "How would you classify this seizure?",
        options: ["Focal aware seizure", "Focal seizure with impaired awareness", "Focal to bilateral tonic-clonic seizure", "Seizure with generalized onset", "Seizure with unknown onset"],
        a: 4, why: "The lecture bolds e). The co-workers found her already in the midst of a tonic-clonic seizure, so nobody saw how it began: it may have started focally and spread (focal to bilateral tonic-clonic) or been generalized from the start. A seizure whose onset was not seen is classified as unknown onset (here unknown onset, motor), whatever it looked like once it was witnessed." },
      // flag: The key stands. 08 - Approach to Seizures lists the seizure risk factors as febrile seizures or childhood epilepsy, significant head trauma, past meningitis or encephalitis, and a family history (C). Alcohol, glucose and sodium are triggers of a provoked seizure, and migraine is a comorbidity. Those triggers do cause seizures, so the stem now asks for lasting risk factors only. Reader report #308.
      { type: "sba", ref: "#classification",
        q: "Which option lists 4 risk factors for epilepsy? Count only lasting risk factors, not the transient triggers of a provoked seizure.",
        options: ["Febrile seizures · head trauma · alcohol withdrawal · family history", "Childhood epilepsy · migraine · meningitis · low blood sodium", "Febrile seizures · head trauma · encephalitis · family history", "Head trauma · hypoglycemia · meningitis · childhood epilepsy"],
        a: 2, why: "The lecture lists the seizure risk factors: a history of febrile seizures or childhood epilepsy, of significant head trauma, of CNS infections (meningitis, encephalitis), and a family history of seizures or epilepsy. “Febrile seizures · head trauma · alcohol withdrawal…”, “Childhood epilepsy · migraine · meningitis · low blo…” and “Head trauma · hypoglycemia · meningitis · childhood…” each slip in something that is not a risk factor for epilepsy: alcohol withdrawal, low sodium and hypoglycemia are the transient triggers of a provoked seizure, and migraine is listed as a comorbidity of epilepsy, not a cause." },
    ],
  });

  // note: LETTER REF
  Q2.sba({ id: "n14-seizures-05", lec: L, ref: "#classification", src: ["new-neuro-Q47"],
    q: "A 25 year old female presents to the emergency department with a first seizure (described as generalized tonic-clonic by co-workers who found patient in the breakroom already in the midst of a seizure – the onset was not seen). The patient's laboratory investigations were normal and the CT head was reported as being unremarkable.\nWould you start this patient on anti-seizure medications?",
    options: ["No; treat the underlying cause, as for a provoked seizure", "Discuss the options with her, as for one unprovoked seizure", "Yes; recommend treatment, since the seizure was generalized", "Yes; start treatment at once as a neurologic emergency"],
    a: 1, why: "The lecture answers with its \"to treat or not to treat\" the lecture: treatment follows the risk of recurrence, with 60% as the threshold for treatment. Normal labs and a normal CT leave no provoking cause, so this is a single unprovoked seizure, and for that the lecture says discuss options with the patient. Her MRI and EEG are still to come. “No; treat the underlying cause, as for a provoked se…” is for non-epileptic events and provoked seizures, and nothing provoked this one. “Yes; recommend treatment, since the seizure was gene…”: treatment is recommended for recurrent unprovoked seizures / epilepsy, not because of how the seizure looked (and its onset was not even seen). “Yes; start treatment at once as a neurologic emergency” is the rule for status epilepticus." });

  Q2.sba({ id: "n14-seizures-06", lec: L, ref: "#classification", src: ["new-neuro-Q48"],
    q: "A 25 year old female presents to the emergency department with a first seizure (described as generalized tonic-clonic by co-workers who found patient in the breakroom already in the midst of a seizure – the onset was not seen). Her laboratory investigations and CT head were unremarkable. The patient was scheduled for out-patient MRI head and EEG. The patient was assessed in follow-up clinic. The patient has remained seizure free. The MRI demonstrates evidence of an arterial-venous malformation (AVM) in the left temporal lobe and the EEG demonstrates slowing and an epileptiform discharge from the same region.\nDoes this patient have epilepsy?",
    options: ["No; she needs a second unprovoked seizure over 24 hours apart", "No; a seizure caused by the malformation counts as provoked", "Not yet; it is epilepsy only if the seizure lasted 5 minutes", "Yes; one unprovoked seizure with a ≥ 60% recurrence risk"],
    a: 3, why: "The lecture answers with the operational definition of epilepsy, which is met by any one of: two unprovoked seizures more than 24 hours apart; one unprovoked seizure and a probability of further seizures of at least 60% over the next 10 years; or an epilepsy syndrome. A structural lesion (the AVM) and epileptiform activity on EEG both raise the recurrence risk, and here they sit in the same region, so she meets the second criterion after a single seizure. “No; she needs a second unprovoked seizure over 24 ho…”: a second seizure is only one of the three routes to the diagnosis. “No; a seizure caused by the malformation counts as p…”: a remote structural abnormality is an \"enduring epileptogenic abnormality\", which makes a seizure unprovoked; provoked means a transient factor acting on an otherwise normal brain. “Not yet; it is epilepsy only if the seizure lasted 5…”: duration plays no part in the definition." });

  Q2.sba({ id: "n14-seizures-07", lec: L, ref: "#classification", src: ["new-neuro-Q49"],
    q: "A 25 year old female with an arterial-venous malformation in the left temporal lobe and an epileptiform discharge from the same region has been diagnosed with epilepsy. You have decided to start this patient on an anti-seizure medication.\nList 3 considerations that you will need to take into account when deciding which medication you will consider initiating?",
    options: ["Side effects · interactions with other medications · pregnancy and teratogenicity", "Side effects · the seizure's duration · her score on the Glasgow Coma Scale", "Cost and coverage · the size of the malformation · the time of her last meal", "Interactions with other medications · her blood glucose · whether a witness saw it"],
    a: 0, why: "The lecture answers with its treatment considerations the lecture: monotherapy vs polytherapy · treatment of other comorbidities (headache, mood stability) · side effects · dose tolerance and range · non-compliance · monitoring blood levels · titration, cross-titration and weaning · interactions with other medications · cost and drug coverage · special populations: age, and women: pregnancy, teratogenicity. For a 25-year-old woman, teratogenicity is the one most specific to her. “Side effects · the seizure's duration · her score on…”, “Cost and coverage · the size of the malformation · t…” and “Interactions with other medications · her blood gluc…” each pair one real consideration with things the lecture does not list and that do not bear on the choice of drug." });

  // note: LETTER REF; FLAG: the lecture bolds both b) and d). d) contains b), so the key is taken as d); the extra bold on b) reads as emphasis on the referral.
  Q2.sba({ id: "n14-seizures-08", lec: L, ref: "#classification", src: ["new-neuro-Q50"],
    q: "A 25 year old female with epilepsy (a left temporal arterial-venous malformation with an epileptiform discharge from the same region) was started on an anti-seizure medication. The patient has had breakthrough seizures despite attempting 2 different medications at therapeutic doses for considerable lengths of time.\nWhat is the next step in management?",
    options: ["Attempt a third anti-seizure medication", "Make a referral to a comprehensive epilepsy centre", "Arrange vagus nerve stimulation", "a & b", "a, b & c"],
    a: 3, why: "The lecture bolds d) (a & b). Two tolerated, appropriately chosen drugs have failed at therapeutic doses, which is the definition of drug-resistant epilepsy, and the lecture's pathway sends it to a comprehensive epilepsy centre, which confirms the diagnosis, rules out pseudoresistance and starts the presurgical evaluation. A further drug can be tried meanwhile. “Arrange vagus nerve stimulation”: vagus nerve stimulation is the centre's decision at the end of that workup, kept for seizures with a generalized onset or more than 2 foci; her seizures come from one temporal focus, which points to resection rather than stimulation." });

  // flag: Built from the Schulich Reviews high-yield slide on definition of epilepsy; checked against the upper-year note for Week 14 08 - Approach to Seizures.
  Q2.sba({ id: "n14-seizures-09", lec: L, ref: "#classification", src: ["reviews-neuro-Q35"],
    q: "A 30-year-old has a first unprovoked seizure. The EEG shows epileptiform discharges, putting his recurrence risk at 60% or more over 10 years. Which statement is correct?",
    options: ["Not epilepsy until a second seizure", "Provoked seizure; no diagnosis", "Not epilepsy unless MRI is abnormal", "Epilepsy, given the ≥60% risk", "Epilepsy only if it lasted over 5 min"],
    a: 3, why: "Epilepsy is any of: 2 unprovoked seizures more than 24 h apart; 1 unprovoked seizure with a recurrence risk of 60% or more over 10 years (such as epileptiform EEG or a structural MRI lesion); or an epilepsy syndrome." });

  // flag: Built from the Schulich Reviews high-yield slide on provoked vs unprovoked seizure; checked against the upper-year note for Week 14 08 - Approach to Seizures.
  Q2.sba({ id: "n14-seizures-10", lec: L, ref: "#classification", src: ["reviews-neuro-Q36"],
    q: "A 50-year-old with severe hyponatremia (Na 118) has a generalized tonic-clonic seizure. His brain MRI is normal. How is this seizure classified?",
    options: ["Unprovoked seizure", "Epilepsy", "Status epilepticus", "Febrile seizure", "Provoked seizure"],
    a: 4, why: "A provoked seizure is a transient factor (fever, glucose, Na, alcohol) acting on an otherwise normal brain. Without the trigger it would not have happened. An unprovoked seizure has an enduring cause such as a tumour, old stroke or trauma." });

  Q2.sba({ id: "n14-seizures-11", lec: L, ref: "#classification", src: ["reviews-neuro-Q8"],
    q: "81M brought into ER by daughter. Had an episode of right face and arm jerking that lasted about 5 mins and then went away. Was fully aware throughout. What investigations should you order?",
    options: ["CT head, CBC, lytes, glucose", "CT head, EEG, INR/PTT", "MRI head, EEG, CBC", "MRI head, lytes, glucose"],
    a: 0, why: "The deck gives no explanation. Reasoning ours, checked against Approach to Seizures and the in-class seizure session: this is a focal aware seizure in an older adult. In the ED, order electrolytes and glucose (provoked causes) and a CT head for a structural lesion. EEG and MRI are part of the workup but done as outpatients." });

  Q2.sba({ id: "n14-seizures-12", lec: L, ref: "#classification", src: ["workbook-neuro-Q117"],
    q: "Gerry, a 36-year-old carpenter, is brought to the ER by a friend of his, Joe. Joe explains that he and Gerry were working on a project when Gerry suddenly lost consciousness and started to jerk about wildly on the floor while turning blue. This lasted for about 15 seconds before Gerry's breathing returned to normal and he regained consciousness. Gerry says he feels fine now, but he's tired and a bit confused. He has no memory of the episode. What kind of seizure did Gerry just suffer?",
    options: ["Atonic seizure", "Myoclonus", "Tonic-clonic convulsion", "Absence seizure"],
    a: 2, why: "In a tonic-clonic convulsion (\"grand mal\") the person loses consciousness suddenly, sometimes with a cry, and the body stiffens into tonic extensor rigidity. Breathing stops and the patient becomes cyanotic — the \"turning blue\" in the stem. A clonic phase of rhythmic muscular contraction follows. Injury, tongue biting and urinary incontinence may occur. Afterwards the patient may be confused, drowsy or tired, with headache or muscle aches, and on exam bilateral neurologic deficits such as Babinski responses and hyperactive reflexes temporarily persist. The patient has amnesia for the seizure and no memory of an aura." });

  Q2.sba({ id: "n14-seizures-13", lec: L, ref: "#classification", src: ["workbook-neuro-Q118"],
    q: "A mother brings in her 3-year old son Jake to the ED. She reports witnessing Jake have a seizure early today. Upon taking a further history, you ask Jake's mother to describe the seizure. She responds: \"he suddenly seemed to lose consciousness, he arched his back and clenched his teeth and he had weird jerking movements back and forth.\" She further went on to detail that the seizure lasted somewhere between 5-10 minutes. There is no history of seizures and Jake is not on any medication. HR 100, RR 25, BP 106/61, T 38.5. Physical exam is unremarkable with no abnormal findings on the neurological exam. Currently, Jake appears well with no indications he is in a post-ictal state. What is the likely diagnosis?",
    options: ["Myoclonic seizure", "Atonic seizure", "Complex febrile seizure", "Absence seizure", "Simple febrile seizure"],
    a: 4, why: "Simple vs. complex is the whole question: Simple febrile seizure Complex febrile seizure Type generalized tonic-clonic generally partial or focal in onset Duration < 15 minutes ← Jake's 5-10 min > 15 minutes Number in 24 h one multiple Age 6 months - 6 years ← Jake is 3 — Neuro status normal developmental delay or neuro deficits may be present Family history may or may not be present includes nonfebrile seizures Disposition awake and alert → discharge with close pediatrician follow-up admit with investigations; usually post-ictal Jake is generalized, brief, singular, in the right age band, neurologically normal and not post-ictal → simple. The other two seizure types for contrast: absence seizures — momentary lapses in awareness, staring, rhythmic blinking, often small clonic jerks, no postictal period. Myoclonic — rapid, recurrent, brief muscle jerks, bilateral/synchronous/asynchronous or unilateral, without loss of consciousness." });

  // note: LETTER REF
  Q2.sba({ id: "n14-seizures-14", lec: L, ref: "#classification", src: ["workbook-neuro-Q119"],
    q: "Typical febrile seizures present with all of the following, except?",
    options: ["Previously no developmental delays", "Seizure lasting less than 15min", "History of similar event in the last 24 hours", "No focal neurological signs", "Fever of any grade", "No increased risk of developmental delay after the event"],
    a: 2, why: "The general course of a typical febrile seizure : Child is usually 6 months - 6 years old No neurological abnormalities prior to the seizure Develops a fever of ANY grade Seizure of less than 15 min after fever onset (generalized, tonic-clonic) Fever resolves with no neurological abnormalities The child does not have another seizure within 24 hours of the first If the child has another seizure within 24 hours, it is a Complex Febrile Seizure, and requires further investigation — which is exactly why “History of similar event in the last 24 hours” is the exception." });

  Q2.sba({ id: "n14-seizures-15", lec: L, ref: "#classification", src: ["workbook-neuro-Q133"],
    q: "A 35-year-old patient presents to the emergency department with a history of recurrent episodes of uncontrolled muscle spasms that involve the whole body. During the episodes, the patient has a loss of consciousness and urinary incontinence. Which of the following types of seizure is the most likely diagnosis for this patient?",
    options: ["Generalized tonic-clonic seizure", "Absence seizure", "Syncope", "Myoclonic seizure"],
    a: 0, why: "A generalized tonic-clonic seizure affects the whole brain and produces loss of consciousness, uncontrolled muscle spasms and urinary incontinence — all three given here. Absence — brief lapses of consciousness with subtle movements such as blinking Myoclonic — sudden, brief muscle contractions Syncope — does not involve the characteristic muscle spasms and loss of consciousness pattern of a tonic-clonic seizure" });

  // flag: The key reads: "137. Answer: C. Status epilepticus. Febrile status epilepticus is a medical emergency... It is defined as a febrile seizure that lasts longer than 15 minutes, occurs more than once within 24 hours, or is focal in nature. Simple febrile seizures are typically brief and generalized... Complex febrile seizures may involve longer duration, focal features, or multiple episodes within 24 hours."
  // The key states the stem's definition twice — once for "febrile status epilepticus" and once for "complex febrile seizure". But that triad is the standard definition of a complex febrile seizure , and it is exactly what this section's own Q118 and Q119 teach. Status epilepticus is a seizure lasting ≥5 minutes (or recurrent seizures without recovery between them) — a different entity that is not febrile-specific. Answer B.
  // The key also invents a fourth term, "febrile focal seizures involve only one part of the body and may be a sign of an underlying neurological condition", which is not standard nomenclature.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 08 - Approach to Seizures , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sba({ id: "n14-seizures-16", lec: L, ref: "#classification", src: ["workbook-neuro-Q137"],
    q: "What is the term used to describe a type of febrile seizure that lasts longer than 15 minutes, occurs more than once within 24 hours, or is focal in nature?",
    options: ["Simple febrile seizure", "Complex febrile seizure", "Status epilepticus", "Febrile focal seizure"],
    a: 1, why: "The workbook prints “Status epilepticus”, but by its own account the answer is “Complex febrile seizure”. From Summary Notes - Neuro. The stem's triad - ≥ 15 minutes, more than one seizure in 24 hours, or focal onset - is the notes' definition of a complex febrile seizure , set against the simple febrile seizure (generalized, < 15 minutes, one in 24 hours, drowsiness under 30 minutes, no workup). Complex ones matter because they warrant MRI or CT and carry a higher epilepsy risk. “Simple febrile seizure” fails: simple is the opposite on every criterion. “Status epilepticus” fails: status epilepticus is defined by duration alone (the notes give benzodiazepines from 5 minutes), is not specific to fever, and has no \"focal\" or \"twice in 24 hours\" criterion. “Febrile focal seizure” fails: \"febrile focal seizure\" is not a category - focality is one of the three criteria that make a seizure complex ." });

})();

/* 14.9 Approach to Altered Level of Consciousness · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w14-consciousness";
  // SKIPPED (pairing/unkeyed/free): new-neuro-Q194, new-neuro-Q42, new-neuro-Q43, new-neuro-Q44
  // flag: The source printed this question with its options missing, so all four choices were blank. The options are written for the bank around the source's key (B). 01 - Approach to Head Injuries: no eye opening is E1, no verbal response is V1, and flexion to pain is M3, a GCS of 5. Reader reports #391, #360.
  Q2.sba({ id: "n14-consciousness-01", lec: L, ref: "#components", src: ["hippo-neuro-Q70"],
    q: "A patient was involved in a MVA and fell into unconsciousness at the scene. Upon examination, you find that they are not able to open their eyes, have no verbal communication, but are able to flex their arm towards a painful stimulus. What is the GCS score for this patient?",
    options: ["3", "5", "6", "8"],
    a: 1, why: "No eye opening or verbalization is a 1 for each category. Flexion towards painful stimuli is an abnormal flexion response, which is a 3 for the motor response category. The total is 1 + 1 + 3 = 5." });

  // note: LETTER REF; FLAG: The key stands. 07 - Approach to Altered Level of Consciousness: decorticate (flexor) posturing means a lesion above the red nucleus, in the midbrain or above, so option A (the cerebral cortex) was also right. The options now name levels relative to the red nucleus, so only B fits. Reader report #393.
  Q2.sba({ id: "n14-consciousness-02", lec: L, ref: "#components", src: ["hippo-neuro-Q71"],
    q: "You are evaluating a patient during your morning rounds. They are unconscious, and because you haven’t yet reviewed their chart, you are unaware of the cause. However, you observe that they are lying with straight legs but bent elbows and wrists. You can thus surmise that the lesion is likely:",
    options: ["Within the cerebellum", "Above the red nucleus (the midbrain or higher)", "Below the red nucleus (the lower brainstem)", "Within the spinal cord"],
    a: 1, why: "Straight legs with bent elbows and wrists is a decorticate response (flexor posturing), which points to a lesion above the red nucleus, within the midbrain or above. That includes the cortex, which is why the answer names a level rather than one structure. Extensor (decerebrate) posturing points below the red nucleus (“Below the red nucleus (the lower brainstem)”: . A cerebellar or spinal cord lesion (“Within the cerebellum”, “Within the spinal cord”: does not cause this posturing." });

  Q2.sba({ id: "n14-consciousness-03", lec: L, ref: "#components", src: ["hippo-neuro-Q80"],
    q: "What is the primary method used to diagnose cerebral palsy?",
    options: ["MRI", "CT scan", "Physical examination", "Genetic testing"],
    a: 2, why: "Cerebral palsy is primarily diagnosed through a physical examination, during which a doctor will observe the individual's movements and muscle tone, and may also conduct tests of their reflexes and sensory abilities. CP can only be diagnosed after the patient is 2 years old. The physical examination may be supplemented with imaging tests, such as an MRI or CT scan, to assess the brain and spinal cord for any structural abnormalities. However, the physical examination is the primary method used to diagnose cerebral palsy." });

  // flag: Built from the Schulich Reviews high-yield slide on posturing; checked against the upper-year note for Week 14 07 - Approach to Altered Level of Consciousness and Week 14 01 - Approach to Head Injuries.
  Q2.sba({ id: "n14-consciousness-04", lec: L, ref: "#components", src: ["reviews-neuro-Q15"],
    q: "A comatose patient responds to a sternal rub by stiffly extending both arms and both legs, with the arms straight and parallel to the body. What is this response called?",
    options: ["Decorticate response", "Flexion withdrawal to pain", "Localizing to pain", "Decerebrate response"],
    a: 3, why: "Decerebrate = extension of the upper and lower limbs (\"deCEErebrate\"; the review localizes it to the midbrain or pons). Decorticate = flexion of the arms toward the chest (the review localizes it above, to the cerebral hemisphere or cervical tract)." });

  Q2.sba({ id: "n14-consciousness-05", lec: L, ref: "#components", src: ["workbook-neuro-Q120"],
    q: "Which of the following is NOT a clinical feature of tonsillar herniation?",
    options: ["Respiratory irregularities", "Decreased level of consciousness", "Neck stiffness", "Upward gaze impairment"],
    a: 3, why: "Tonsillar herniation results from raised intracranial pressure driving the cerebellar tonsils through the foramen magnum, affecting the lower brainstem and upper cervical cord. Its features map onto the structures compressed: decreased level of consciousness ← midbrain compression flaccid paralysis ← corticospinal tract compression neck stiffness ← tonsillar impaction respiratory irregularities ← medullary respiratory centres blood pressure instability ← medullary cardiovascular centres Upward gaze impairment belongs to central tentorial herniation, where the diencephalon is displaced through the tentorial notch and the superior colliculi are compressed." });

  // flag: This question has no answer options in the PDF — it is open-ended. The key nonetheless reads "Answer: A". Taking the scale at face value, the score is 4, so presumably A was intended to be "4" in an earlier edition that had options.; FLAG: The source asks this as a write-in, which the bank could not score, so it is now multiple choice. The keyed option is the source's own answer; the other options were written for the bank.
  Q2.sba({ id: "n14-consciousness-06", lec: L, ref: "#components", src: ["workbook-neuro-Q122"],
    q: "A patient fell while rock climbing. When you apply a deep sternal rub, he extends his arms and legs and shows no other response. What is his Glasgow Coma score?",
    options: ["3", "4", "5", "6", "8"],
    a: 1, why: "GCS 4 — Eyes 1, Verbal 1, Motor 2 (extension / decerebrate posturing, and \"no other response\"). The Glasgow Coma Scale , used in patients with a decreased level of consciousness to assess severity of injury and neurological prognosis: Eyes open Verbal response Motor response 4 — spontaneously 5 — answers questions appropriately 6 — obeys command 3 — by voice 4 — confused/disoriented 5 — localizes to pain 2 — to pain 3 — inappropriate words 4 — withdraws from pain 1 — no response 2 — incomprehensible sounds 3 — flexion (decorticate) 1 — no verbal response 2 — extension (decerebrate) 1 — no response Severity: Mild 13-15, Moderate 9-12, Severe 8 and below — the key's mnemonic: \"GCS of 8… intubate!\"" });

  Q2.sba({ id: "n14-consciousness-07", lec: L, ref: "#components", src: ["workbook-neuro-Q59"],
    q: "Full consciousness requires:",
    options: ["Cerebral cortical activity", "Functional ascending reticular activating system (RAS)", "Cognitive awareness", "Both a) and b)", "All of the above"],
    a: 4, why: "The three are nested, not parallel, which is why \"all of the above\" rather than \"both a and b\": full consciousness involves cognitive awareness, which requires cerebral cortical activity; and a functional ascending RAS determines wakefulness/arousability, which is a component of alertness, which is a prerequisite for awareness." });

  Q2.sba({ id: "n14-consciousness-08", lec: L, ref: "#components", src: ["workbook-neuro-Q60"],
    q: "You are assessing a comatose patient. His eyes open spontaneously, you cannot elicit a verbal response and he exhibits abnormal flexion (decorticate response) to pain. What is his GCS score?",
    options: ["5", "6", "7", "8", "9"],
    a: 3, why: "8. Eyes 4 (spontaneous) + Verbal 1 (no response) + Motor 3 (abnormal flexion / decorticate) = 8. See the full scale at Q122, and note the mnemonic there: \"GCS of 8… intubate!\" See Glasgow Coma Scale ." });

})();

/* 14.10 Neurosurgical Emergencies · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w14-neurosurgical-emergencies";
  // SKIPPED (pairing/unkeyed/free): new-neuro-Q51, new-neuro-Q52, new-neuro-Q53, new-neuro-Q54, new-neuro-Q56, new-neuro-Q58
  Q2.sba({ id: "n14-neurosurgical-emergencies-01", lec: L, ref: "#exam", src: ["hippo-neuro-Q67"],
    q: "What is the appropriate management for an acute hydrocephalus?",
    options: ["External ventricular drainage", "Ventriculoperitoneal shunt", "Mannitol", "Decadron"],
    a: 0, why: "Ventriculoperiotoneal shunt is for chronic hydrocephalus, the other two are medical modalities for decompression only (vs. drainage)." });

  Q2.sba({ id: "n14-neurosurgical-emergencies-02", lec: L, ref: "#exam", src: ["new-neuro-Q55"],
    q: "43 yo female with migraines, a sudden explosive headache unlike any other, vomiting, photophobia, BP 160/90, GCS 15, a possible retinal hemorrhage and a stiff neck. Imaging shows a subarachnoid hemorrhage from a ruptured aneurysm.\nIs this an emergency?",
    options: ["Yes; re-rupture is 6% on day 1, 50% by 6 months", "No; with GCS 15 she can be repaired electively", "No; once the headache settles the risk has passed", "Yes; but only because her blood pressure is raised"],
    a: 0, why: "The lecture answers its own question with the natural history of ruptured cerebral aneurysms: 50% death and 75% disability with a single hemorrhage, and a re-rupture rate of 6% on the first day, 20% at 2 weeks and 50% at six months. If treatment is decided, early repair is imperative. “No; with GCS 15 she can be repaired electively” and “No; once the headache settles the risk has passed”: a good GCS predicts a good outcome if she is treated (outcome depends on presenting neurological status), but treatment protects only against the next hemorrhage, and that risk is highest in the first days. “Yes; but only because her blood pressure is raised”: the emergency is the re-rupture risk, not the blood pressure." });

  Q2.sba({ id: "n14-neurosurgical-emergencies-03", lec: L, ref: "#exam", src: ["new-neuro-Q57"],
    q: "69 yo right-handed woman with 4 weeks of progressive word-finding difficulty, slurred speech and a clumsy right hand, then a 12 hr rapid decline in level of consciousness. She is somnolent, E1V2M4, flexes right, withdraws left, pupils equal and reactive.\nNext step",
    options: ["Imaging first, then intubation if her GCS falls further", "Mannitol and dexamethasone before anything else", "Intubation to protect the airway, as her GCS is under 9", "Urgent resection of the lesion before any medical treatment"],
    a: 2, why: "The lecture: \"Intubate for GCS < 9 for airway protection\". Her GCS is 1 + 2 + 4 = 7. Imaging follows, then medical decompression (Decadron 10 mg IV, mannitol 300 cc 20% IV push), which brought her back to GCS 15, and resection 72 hours later. “Imaging first, then intubation if her GCS falls further”: she is already below the threshold. “Mannitol and dexamethasone before anything else”: those come after the airway and the scan. “Urgent resection of the lesion before any medical tr…”: she was operated on 72 hours later, once medical treatment had stabilised her." });

  Q2.sba({ id: "n14-neurosurgical-emergencies-04", lec: L, ref: "#exam", src: ["reviews-neuro-Q10"],
    q: "7M complains of severe headache and his parents noticed that he had been walking “funny”. His parents were worried because 2 months earlier the boy had been treated for meningitis but had seemed to fully recover. He and his parents deny any recent fever or chills. Diagnostic tests reveal he has increased ICP. What is his most likely diagnosis?",
    options: ["Encephalitis", "Intracranial hypertension", "Cerebellar tumour", "Hydrocephalus"],
    a: 3, why: "The deck's notes: a random curveball; the buildup of CSF raises pressure on the cerebellum (gait). Meningitis is a generalized cause of raised ICP, and hydrocephalus (abnormal CSF buildup in the ventricles) compresses the brain from inside. No fever argues against a new infection." });

  // flag: Built from the Schulich Reviews high-yield slide on epidural hematoma; checked against the upper-year note for Week 14 10 - Neurosurgical Emergencies and Week 12 08 - Anatomy of the Cranial Cavity.
  Q2.sba({ id: "n14-neurosurgical-emergencies-05", lec: L, ref: "#exam", src: ["reviews-neuro-Q12"],
    q: "A 22-year-old is hit on the side of the head near the temple by a baseball. He is knocked out briefly, talks normally for an hour, then becomes drowsy. CT shows a convex, lens-shaped hyperdense collection. What is the most likely source of the bleeding?",
    options: ["Middle meningeal artery", "Bridging veins", "Pial vessels", "Middle cerebral artery branch", "Dural venous sinus"],
    a: 0, why: "An epidural hematoma: a contact injury over the pterion tears the middle meningeal artery (about 50% of epidurals). The review's classic story is a brief loss of consciousness, a lucid interval, then decline as blood accumulates. The dura is tightly attached to the skull, so the clot is convex. Bridging veins give a subdural; pial vessels give a traumatic SAH." });

  // flag: Built from the Schulich Reviews high-yield slide on subdural hematoma; checked against the upper-year note for Week 14 10 - Neurosurgical Emergencies and Week 12 08 - Anatomy of the Cranial Cavity.
  Q2.sba({ id: "n14-neurosurgical-emergencies-06", lec: L, ref: "#exam", src: ["reviews-neuro-Q13"],
    q: "An 80-year-old man with alcohol use disorder falls at home. Over the next several days he becomes gradually more confused. CT shows a crescent-shaped, concave collection over the left hemisphere. What is the mechanism of the bleed?",
    options: ["Ruptured berry aneurysm", "Torn bridging veins", "Torn middle meningeal artery", "Hypertensive arteriopathy", "Shearing of axons"],
    a: 1, why: "A subdural hematoma: acceleration/deceleration shears the bridging veins that drain into the dural sinuses. Venous, low-pressure bleeding builds slowly, so symptoms come on gradually, and the blood spreads out into a concave crescent. The review adds elderly and alcoholic patients as the classic group." });

  // flag: Built from the Schulich Reviews high-yield slide on mannitol vs dexamethasone; checked against the upper-year note for Week 14 10 - Neurosurgical Emergencies.
  Q2.sba({ id: "n14-neurosurgical-emergencies-07", lec: L, ref: "#exam", src: ["reviews-neuro-Q17"],
    q: "A patient with a large metastatic brain tumour has headache and drowsiness. MRI shows extensive vasogenic edema around the lesion. Which drug reduces this edema by restoring the blood-brain barrier in the tumour vessels?",
    options: ["Dexamethasone", "Mannitol", "Acetazolamide", "Hypertonic saline", "Levetiracetam"],
    a: 0, why: "Dexamethasone restores the BBB in leaky tumour vessels, shrinking the surrounding vasogenic edema and the effective tumour size. Mannitol and hypertonic saline work osmotically and need an intact BBB." });

  // flag: Built from the Schulich Reviews high-yield slide on hydrocephalus; checked against the upper-year note for Week 14 10 - Neurosurgical Emergencies.
  Q2.sba({ id: "n14-neurosurgical-emergencies-08", lec: L, ref: "#exam", src: ["reviews-neuro-Q18"],
    q: "A child with acute hydrocephalus has rising intracranial pressure, and CSF must be diverted today. What is the usual short-term option?",
    options: ["Ventriculoperitoneal (VP) shunt", "External ventricular drain", "Serial lumbar punctures", "Oral acetazolamide", "Decompressive craniectomy"],
    a: 1, why: "Short term: an external ventricular drain. Long term: a VP (cerebral) shunt. Untreated, hydrocephalus can herniate the brain, which is fatal." });

})();

/* 14.11 Potential for Recovery in the Nervous System · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w14-nerve-regeneration";
  Q2.sba({ id: "n14-nerve-regeneration-01", lec: L, ref: "#axotomy",
    q: "Liam's ulnar nerve was cleanly cut at the wrist. Over the next weeks, what happens to the axon segment distal to the cut?",
    options: ["It degenerates: myelin breaks into ovoids and the target muscle begins to atrophy", "It survives on local Schwann cell support until the proximal stump reconnects", "It conducts more slowly but keeps the muscle alive indefinitely", "It regrows backward toward the cell body", "It is taken over by the nearest intact nerve within days"],
    a: 0, why: "The distal segment is cut off from its cell body, which makes the proteins it needs, so it undergoes Wallerian degeneration: the axon fragments, its myelin breaks into ovoids, and the denervated muscle atrophies. The empty Schwann cell tubes that remain become the scaffold the regrowing proximal sprouts will follow." });

  Q2.sba({ id: "n14-nerve-regeneration-02", lec: L, ref: "#axotomy",
    q: "A biopsy-level look at a motor neuron whose axon was recently cut shows the cell body swollen with its Nissl substance dispersed to the edges. What does this appearance mean?",
    options: ["The neuron is ramping up protein production to rebuild its axon", "The neuron is undergoing apoptosis", "A virus has infected the cell body", "The neuron has lost its blood supply", "Nothing: this is the normal appearance of motor neurons"],
    a: 0, why: "Swelling of the cell body with dispersal of the Nissl substance is central chromatolysis. Far from dying, the neuron is reorganizing to manufacture the cytoskeleton and membrane needed to regrow the axon — a sign of attempted repair that follows axotomy." });

  Q2.sba({ id: "n14-nerve-regeneration-03", lec: L, ref: "#axotomy",
    q: "Regenerating sprouts from a cut peripheral nerve do not wander randomly. What guides them back toward their target?",
    options: ["Trophic factors, extracellular matrix proteins such as laminin, and the empty Schwann cell tubes", "Electrical fields generated by the denervated muscle", "The pull of the atrophying muscle on the nerve stump", "Pressure gradients in the endoneurial fluid", "Macrophages that physically drag the growth cones"],
    a: 0, why: "Growth cones are guided chemically and mechanically: trophic factors such as nerve growth factor attract them, extracellular matrix molecules such as laminin support their growth, and the vacated Schwann cell tubes channel them down the old path. This is why a clean cut with closely apposed stumps regrows best, and why surgeons bring the ends together." });

  Q2.sba({ id: "n14-nerve-regeneration-04", lec: L, ref: "#axotomy",
    q: "Six months after a severe Bell's palsy, Gloria's eye closes whenever she smiles, and her eye waters when she eats. What explains these new symptoms?",
    options: ["Regenerating facial nerve sprouts grew down the wrong Schwann tubes to the wrong targets", "The facial palsy is relapsing", "A tumour is compressing the facial nerve at the stylomastoid foramen", "Her other facial nerve is now overactive", "The eye muscles have contractured from disuse"],
    a: 0, why: "After the facial nerve degenerates, regrowing sprouts can enter the wrong tubes: fibres meant for the mouth reach the eyelid (smiling closes the eye — synkinesis) and fibres meant for salivary glands reach the lacrimal gland (crocodile tears while eating). Misdirection, not re-injury, is the mechanism." });

  Q2.sba({ id: "n14-nerve-regeneration-05", lec: L, ref: "#axotomy",
    q: "Theo had a crush amputation of two fingers in a press. A year later there is an exquisitely tender lump at the stump that shoots electricity when touched. What is it?",
    options: ["A traumatic neuroma: regenerating sprouts trapped in scar", "A glomus tumour", "Chronic osteomyelitis of the stump", "Complex regional pain syndrome type I", "A foreign-body granuloma"],
    a: 0, why: "When regenerating sprouts cannot find Schwann tubes — after a crush, maceration or amputation — they grow into the scar and ball up as a traumatic neuroma: a tender nodule that fires on touch. The same process between the third and fourth metatarsals, from chronic microtrauma, is Morton's neuroma." });

  Q2.sba({ id: "n14-nerve-regeneration-06", lec: L, ref: "#axotomy",
    q: "In Aguayo's Montreal experiments, axons from the central nervous system grew long distances into a peripheral nerve graft. What did this prove?",
    options: ["CNS neurons can regrow; the adult CNS environment is what blocks them", "CNS and PNS neurons are interchangeable", "Schwann cells migrate into the CNS after injury", "Central axons regrow only in cold-blooded animals", "The blood-brain barrier prevents all CNS regrowth"],
    a: 0, why: "Given a peripheral environment, central axons grew — so the failure of CNS regeneration is not an intrinsic inability of the neurons. The adult CNS environment, including proteins of mature central myelin, inhibits growth. The clinical consequence: the CNS compensates mainly through plasticity rather than regrowth." });
})();
