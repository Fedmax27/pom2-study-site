/* 7.4 Clinical Approach to Osteology & Joints of the Proximal Upper Extremity · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w7-proximal-upper-extremity";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q114, new-msk-Q120, new-msk-Q141, new-msk-Q142, new-msk-Q143, new-msk-Q184, new-msk-Q185, new-msk-Q186, new-msk-Q201, new-msk-Q6, new-msk-Q7, new-msk-Q8, new-msk-Q9
  Q2.sba({ id: "m7-proximal-upper-extremity-01", lec: L, ref: "#girdle", src: ["hippo-msk-Q12"],
    q: "A 45-year old patient presents to your clinic with left shoulder stiffness that started suddenly 2 weeks ago. After doing a thorough physical exam, you observe that the patient has a globally restricted range of motion. The patient has T2DM but is otherwise healthy with no previous medical history. What is the most likely diagnosis?",
    options: ["Adhesive capsulitis", "Osteoarthritis", "Shoulder dislocation", "None of the above"],
    a: 0, why: "Given the globally restricted range of motion and the patient’s history of T2DM, adhesive capsulitis (frozen shoulder) is the most likely diagnosis here" });

  Q2.sba({ id: "m7-proximal-upper-extremity-02", lec: L, ref: "#girdle", src: ["hippo-msk-Q3"],
    q: "Which of the following is NOT a typically radiographical finding for degenerative shoulder arthritis?",
    options: ["Non-uniform narrowing of joint space", "Cyst", "Osteophytes", "Erosion"],
    a: 3, why: "Erosions are typically found in inflammatory arthritis. Asymmetric joint space narrowing, osteophytes, cycs and subchondral sclerosis are the typical radiological findings for degenerative (non-inflammatory) arthritis." });

  Q2.sba({ id: "m7-proximal-upper-extremity-03", lec: L, ref: "#girdle", src: ["module-msk-Q42"],
    q: "A 24 year old female comes into your clinic with pain over the left shoulder after she was checked into the boards while playing hockey. Her pain is directly over the AC joint when you examine her. Her X-ray is below. What treatment do you recommend?",
    options: ["Referral to orthopedics for surgical management", "Conservative management with sling, ice, analgesia and early exercises"],
    a: 1, why: "The AC joint is essentially congruent (perhaps some mild upward migration). You will NOT be asked to distinguish between all types on X-rays, but should be familiar with what features would lead you to think the patient needs a surgery, largely significant dislocation or compromise." });

  Q2.sba({ id: "m7-proximal-upper-extremity-04", lec: L, ref: "#girdle", src: ["module-msk-Q44"],
    q: "You are seeing a patient in your clinic who is complaining of generalized shoulder discomfort. She tells you that she has dislocated her shoulder at least a dozen times in her life and she feels like it's very unstable. Sometimes it just pops out on its own if she positions the arm in the wrong way. She'd like to prevent re-dislocation but has never tried any treatment. She also has a history of dislocating her other shoulder at least 3 times. What type of treatment pathway would you most likely recommend for her?",
    options: ["Non-surgical", "Surgical"],
    a: 0, why: "In patients who have recurrent atraumatic dislocations and generalized joint laxity (as demonstrated by her history of dislocating both joints multiple times), the treatment of choice is usually non-surgical and focused on physiotherapy (strengthening the muscular/proprioceptive inputs to shoulder stability)" });

  Q2.sba({ id: "m7-proximal-upper-extremity-05", lec: L, ref: "#girdle", src: ["new-msk-Q96"],
    q: "A 22-year-old student is seen in the ER hours after colliding with another player during a volleyball game, his arm extended for a spike. The pain is diffuse around the shoulder (\"it just hurts\"), worse with any movement, and he is holding the arm against his body. He is clearly very uncomfortable and very protective of the arm. The shoulder is sore all round, with a change in its contour. He will not let you move the shoulder; the elbow, wrist and hand move normally. He cannot tolerate special tests.\nWhich of the following is the most likely diagnosis?",
    options: ["Fracture of the surgical neck of the humerus", "Anterior glenohumeral dislocation", "Posterior glenohumeral dislocation", "Acromioclavicular joint separation"],
    a: 1, why: "The session's films show an anterior dislocation, \"which you already assumed, but you can never assume\". Over 90% of shoulder dislocations are anterior, and a traumatic dislocation is anterior far more often than posterior; a change in contour and an arm held against the body fit a humeral head that has left the glenoid. A surgical neck fracture is the injury of a low-energy fall onto the hand in an older patient with osteoporosis. Posterior dislocation is the rare direction, and only the Y-view proves which one it is. An AC separation is graded by how far the joint is displaced; it is the glenohumeral joint whose contour changes when the humeral head leaves the glenoid." });

  Q2.sba({ id: "m7-proximal-upper-extremity-06", lec: L, ref: "#girdle", src: ["new-msk-Q99"],
    q: "The 22-year-old volleyball player's anterior dislocation has been reduced and his axillary nerve injury documented.\nWhich complication is he at particular risk of because of his age?",
    options: ["Rotator cuff tear", "Adhesive capsulitis", "Shoulder osteoarthritis", "Recurrent dislocation"],
    a: 3, why: "The session's list of complications: nerve injury (axillary most often), recurrent dislocation, \"especially in the young!\", fractures of the humerus or glenoid, and rotator cuff tear, \"especially in older patients\". The lecture's treatment of traumatic instability adds that young or recurrent dislocators often go on to surgery. A cuff tear is the complication of the older dislocator. “Adhesive capsulitis”. Neither is on the session's list of complications of a dislocation." });

  // flag: Built from the Schulich Reviews high-yield slide on inflammatory versus non-inflammatory shoulder arthritis; checked against the upper-year note 05.2 - Clinical Approach to Osteology and Joints of the Proximal Upper Extremity.
  Q2.sba({ id: "m7-proximal-upper-extremity-07", lec: L, ref: "#girdle", src: ["reviews-msk-Q6"],
    q: "A 58-year-old woman has deep aching shoulder pain. Active range of motion is reduced but passive range is full, and rotator cuff strength is poor. X-ray shows symmetric joint space loss, erosions and osteopenia. What is the most likely diagnosis?",
    options: ["Inflammatory shoulder arthritis", "Primary glenohumeral osteoarthritis", "Adhesive capsulitis", "AC joint osteoarthritis", "Post-traumatic arthritis"],
    a: 0, why: "Passive ROM separates the two: inflammatory arthritis loses active but not passive motion and has weak cuff muscles, with symmetric joint space, erosions and osteopenia on x-ray (reverse arthroplasty if surgery). Non-inflammatory (OA, post-traumatic) loses both active and passive motion with strength intact and an asymmetric joint space with osteophytes. Adhesive capsulitis has a normal x-ray." });

  // flag: Built from the Schulich Reviews high-yield slide on adhesive capsulitis; checked against the upper-year note 05.2 - Clinical Approach to Osteology and Joints of the Proximal Upper Extremity.
  Q2.sba({ id: "m7-proximal-upper-extremity-08", lec: L, ref: "#girdle", src: ["reviews-msk-Q7"],
    q: "A 52-year-old woman with type 2 diabetes had several months of shoulder pain, and now the shoulder is stiff. Active and passive motion are globally restricted in every direction. Shoulder x-ray is normal. What is the most likely diagnosis?",
    options: ["Glenohumeral osteoarthritis", "Adhesive capsulitis", "Full-thickness rotator cuff tear", "Inflammatory shoulder arthritis", "Calcific tendinitis"],
    a: 1, why: "Adhesive capsulitis: 40s-50s, diabetes (affects ~20% of patients with diabetes), spontaneous onset, global loss of active AND passive motion, and a normal x-ray. It runs freezing, frozen, thawing. Osteoarthritis also loses passive motion but shows osteophytes and joint space loss; cuff disease preserves passive motion." });

  // flag: Built from the Schulich Reviews high-yield slide on AC joint separation grading; checked against the upper-year note 05.2 - Clinical Approach to Osteology and Joints of the Proximal Upper Extremity.
  Q2.sba({ id: "m7-proximal-upper-extremity-09", lec: L, ref: "#girdle", src: ["reviews-msk-Q8"],
    q: "A 24-year-old cyclist falls onto the point of his shoulder. He has a prominent distal clavicle, and x-ray confirms a grade III acromioclavicular separation. What is the most appropriate management?",
    options: ["Open reduction and internal fixation", "Reverse shoulder arthroplasty", "Sling, analgesia and early exercise", "Closed reduction under sedation", "Arthroscopic debridement"],
    a: 2, why: "AC separation follows a fall onto the shoulder (acromion driven down, clavicle up). Grades I-III are managed non-surgically with education, a sling, local analgesia/ice and early exercise; grades IV and V go to surgery." });

  // flag: Built from the Schulich Reviews high-yield slide on atraumatic shoulder instability; checked against the upper-year note 05.2 - Clinical Approach to Osteology and Joints of the Proximal Upper Extremity.
  Q2.sba({ id: "m7-proximal-upper-extremity-10", lec: L, ref: "#girdle", src: ["reviews-msk-Q9"],
    q: "A 19-year-old woman has recurrent episodes of both shoulders \"slipping\" with everyday tasks. There was no injury. Exam shows multidirectional laxity and poor scapular motor control. What is the first-line treatment?",
    options: ["Arthroscopic Bankart labral repair", "Inferior capsular shift", "Closed reduction", "Physiotherapy and strengthening", "Sling immobilization"],
    a: 3, why: "Atraumatic instability (\"born loose\") is multidirectional, often bilateral, with poor motor control, and is treated with physiotherapy and muscle strengthening rather than surgery. Traumatic instability (\"torn loose\") is almost always anterior and is more often treated surgically." });

  // note: LETTER REF
  Q2.sba({ id: "m7-proximal-upper-extremity-11", lec: L, ref: "#girdle", src: ["workbook-msk-Q40"],
    q: "An elderly man comes to the emergency department complaining of shoulder pain after a fall. Upon physical exam you note decreased range of motion. When you lift his arm vertically above his head and then ask him to slowly lower it back down to his side you note that his arm is controlled at first and then drops abruptly to his side. What is the diagnosis?",
    options: ["Arthritis", "Tendonitis", "Shoulder dislocation", "Rotator cuff injury", "Thoracic outlet syndrome"],
    a: 3, why: "This is the Drop Arm test, a classic test for rotator cuff injury (the other is the empty can test). The arm falls because of a supraspinatus tear. “Shoulder dislocation” is excluded by the manoeuvre itself: with a shoulder dislocation you would not be able to lift the man's arm completely above his head in the first place. See rotator cuff tendinopathy and rotator cuff muscles ." });

  Q2.sba({ id: "m7-proximal-upper-extremity-12", lec: L, ref: "#girdle", src: ["workbook-msk-Q69"],
    q: "Which ligaments are damaged during a separated or sprung shoulder?",
    options: ["Acromioclavicular, coracohumeral, coracoacromial", "Acromioclavicular, trapezoid, conoid, coracoacromial", "Coracoacromial, coracohumeral, coracoclavicular", "Acromioclavicular, coracohumeral, trapezoid, conoid", "Coracoacromial, coracohumeral, acromioclavicular, trapezoid"],
    a: 1, why: "In a typical shoulder separation, the ligaments that may be damaged are the acromioclavicular, the coracoclavicular (trapezoid and conoid) and/or the coracoacromial. The discriminator across the options is the coracohumeral ligament, which appears in “Acromioclavicular, coracohumeral, coracoacromial”, “Coracoacromial, coracohumeral, coracoclavicular”, “Acromioclavicular, coracohumeral, trapezoid, conoid” and “Coracoacromial, coracohumeral, acromioclavicular, tr…” and is not part of the injury — the trapezoid and conoid are the coracoclavicular ligament, which is what makes “Acromioclavicular, trapezoid, conoid, coracoacromial” complete." });

  Q2.sba({ id: "m7-proximal-upper-extremity-13", lec: L, ref: "#girdle", src: ["workbook-msk-Q70"],
    q: "The anatomical neck of the humerus is located _________ and the surgical neck of the humerus is located ________. The bony landmark between the two heads is called the ________.",
    options: ["Distally, proximally, greater tubercle", "Proximally, distally, greater tubercle", "Distally, proximally, deltoid tuberosity", "Proximally, distally, deltoid tuberosity"],
    a: 1, why: "Anatomical neck = proximal; surgical neck = distal; landmark between = greater tubercle. The surgical neck is much more frequently fractured — which is where its name comes from." });

  Q2.sba({ id: "m7-proximal-upper-extremity-14", lec: L, ref: "#girdle", src: ["workbook-msk-Q76"],
    q: "What is it called when there is partial but incomplete separation of joints in the shoulder where joint articulating surfaces are misaligned?",
    options: ["Apprehension", "Subluxation", "Demi-dislocation", "Dislocation"],
    a: 1, why: "The three real terms, all defined against each other: Apprehension — the fear that the shoulder will subluxate or dislocate, which may prevent full participation in work or sport Subluxation — partial but incomplete dislocation; articulating surfaces misaligned Dislocation — complete separation of the joint's articulating surfaces \"Demi-dislocation\" is not a term. See glenohumeral joint ." });

})();
