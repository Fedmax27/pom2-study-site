/* 9.5 Clinical Approach to Hip Pain · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w9-hip-pain";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q118, new-msk-Q119, new-msk-Q132, new-msk-Q133, new-msk-Q151, new-msk-Q194, new-msk-Q195, new-msk-Q221
  Q2.sba({ id: "m9-hip-pain-01", lec: L, ref: "#where", src: ["hippo-msk-Q25"],
    q: "Which of the following is NOT a feature of hip osteoarthritis?",
    options: ["Presence of osteophytes and narrowing of joint space on xray is required for diagnosis", "Pain is worse with prolonged activity", "When asked to identify the pain, patient may grip the affected hip just above the greater trochanter between the thumb and index finger, in what is known as a positive “C” sign", "Most commonly presents in adults over 50 and classically affects more females than males"],
    a: 0, why: "These changes may be present on Xray and may be used to support the diagnosis of hip OA, however, it is possible to make this diagnosis on the basis of clinical presentation alone. Thus they are not required for diagnosis. All the other statements are true." });

  // flag: The notes' answer labels this answer "a)", but the text it gives is option c) in the question. The key here follows the text, not the letter.
  Q2.sba({ id: "m9-hip-pain-02", lec: L, ref: "#where", src: ["new-msk-Q15"],
    q: "A 65 year-old male presents to your clinic with a 2-year history of intermittent hip pain which localizes to the groin. He has not tried any specific therapy to date. After taking a careful history and doing a thorough physical examination, you determine the most likely diagnosis is osteoarthritis of the hip. The patient asks if he should have an MRI to confirm the diagnosis. What should you tell him?",
    options: ["Of course! MRI is the best test for arthritis!", "Well… we should do an x-ray and CT scan instead, because they’re better at looking at bones!", "Let’s start with an x-ray, it’s great at looking at bones and will help confirm my diagnosis!", "Instead of an MRI, we should get an US! It’s faster to get so you won’t have to wait as long!"],
    a: 2, why: "\"Let's start with an x-ray, it's great at looking at bones and will help confirm my diagnosis!\" MRI is not required to confirm the diagnosis of arthritis; it comes with a lengthy waitlist and adds no benefit in confirming the diagnosis. X-ray and CT are better at looking at bones, but CT carries much more radiation, and arthritis can be confidently confirmed on X-ray. Ultrasound is a poor modality for assessing arthritis, especially in a deep joint like the hip." });

  // flag: The source offers two choices, so this is banked with A and B only; the key's position is fixed by the source.
  Q2.sba({ id: "m9-hip-pain-03", lec: L, ref: "#where", src: ["new-msk-Q16"],
    q: "You are seeing a 71 year-old female with lateral hip pain. You can’t seem to decide whether the history is more in keeping with GTPS or hip OA. The patient then tells you she has absolutely no difficulties getting her socks on in the morning when she’s sitting down. Which one seems more likely now?",
    options: ["GTPS", "Hip OA"],
    a: 0, why: "GTPS (greater trochanteric pain syndrome). Putting socks on in a seated position needs hip flexion and external rotation (basically the FABER test), so it is commonly uncomfortable with hip osteoarthritis. People with GTPS normally have a relatively pain-free hip range of motion, so socks are not a problem, unless they are standing: a single-leg stance needs the hip abductors (gluteus medius and minimus) to stay upright, those usually have some tendinopathy in GTPS, and using them hurts." });

  // flag: Built from the Schulich Reviews high-yield slide on greater trochanteric pain syndrome; checked against the upper-year note 05 - Clinical Approach to Hip Pain.
  Q2.sba({ id: "m9-hip-pain-04", lec: L, ref: "#where", src: ["reviews-msk-Q23"],
    q: "A 58-year-old postmenopausal woman has lateral hip pain that is worst lying on that side at night. She can put her socks on without difficulty. She is tender over the greater trochanter and Ober test is positive. What is the most likely diagnosis?",
    options: ["Hip osteoarthritis", "Tear of the acetabular labrum from FAI", "Greater trochanteric pain syndrome", "Piriformis syndrome", "Meralgia paresthetica"],
    a: 2, why: "GT pain syndrome (gluteus medius/minimus tendinopathy ± bursitis): lateral hip pain, can't lie on that side, tender greater trochanter, positive Ober test, a clinical diagnosis. Asking about socks helps: trouble putting socks on points to hip arthritis, which gives anterior/groin pain and lost internal rotation." });

})();
