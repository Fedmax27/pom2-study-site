/* 8.8 Clinical Approach to the Wrist & Hand, Part 1 · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w8-wrist-and-hand-1";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q10, new-msk-Q11, new-msk-Q12, new-msk-Q13
  Q2.sba({ id: "m8-wrist-and-hand-1-01", lec: L, ref: "#joints", src: ["hippo-msk-Q7"],
    q: "A patient has recently suffered from a mid-shaft humorous facture. Which of the following complications is the LEAST concerned of?",
    options: ["Malunion of humerus", "Nonunion of humerus", "Radial nerve injury", "Median nerve injury"],
    a: 3, why: "Radial nerve is more prone to injury during humerus fracture due to its close proximity to the bone. Malunion and nonunion are the common complications that should be watched for with all fractures." });

  // note: WHY SHORT/EMPTY; FLAG: The student notes give no rationale for this question.
  Q2.sba({ id: "m8-wrist-and-hand-1-02", lec: L, ref: "#joints", src: ["module-msk-Q76"],
    q: "While picking up trash, a 18 year old girl, slices the palm of her hand resulting in a lesion of only her recurrent median nerve. Which of the following movements of the thumb would she lose?",
    options: ["Abduction", "Adduction", "Flexion of the distal phalanx", "Opposition"],
    a: 3, why: "The recurrent branch of the median nerve supplies the thenar muscles: opponens pollicis, abductor pollicis brevis and the superficial head of flexor pollicis brevis. Opposition is lost outright. Abduction is partly rescued by abductor pollicis longus (radial nerve), adduction is ulnar (adductor pollicis), and flexion of the distal phalanx is flexor pollicis longus, whose anterior interosseous supply leaves the median nerve in the forearm, not the palm." });

  // flag: Built from the Schulich Reviews high-yield slide on occult scaphoid fracture; checked against the upper-year note 08.2 - Clinical Approach to the Wrist and Hand - PART 1.
  Q2.sba({ id: "m8-wrist-and-hand-1-03", lec: L, ref: "#joints", src: ["reviews-msk-Q18"],
    q: "A 20-year-old man falls onto his outstretched hand. He has swelling and tenderness in the anatomical snuffbox. Wrist and scaphoid x-rays are normal. What is the most appropriate management?",
    options: ["Reassure him that it is a sprain", "Open reduction and screw fixation", "Immobilize and arrange CT or MRI", "Wrist fusion", "Tensor bandage and NSAIDs only"],
    a: 2, why: "The scaphoid is the most commonly fractured carpal bone and x-rays can look normal. Its blood supply is retrograde, so a missed fracture risks non-union and osteonecrosis. If FOOSH plus swelling and tenderness, treat it as fractured and follow up with CT or MRI." });

  // flag: Built from the Schulich Reviews high-yield slide on scaphoid fracture management; checked against the upper-year note 08.2 - Clinical Approach to the Wrist and Hand - PART 1.
  Q2.sba({ id: "m8-wrist-and-hand-1-04", lec: L, ref: "#joints", src: ["reviews-msk-Q19"],
    q: "A 24-year-old woman has a scaphoid fracture after a fall. CT shows a displaced fracture through the proximal pole. What is the most appropriate management?",
    options: ["Short-arm cast alone", "Closed reduction and casting", "Primary wrist fusion", "Surgical fixation", "Removable splint and early motion"],
    a: 3, why: "Undisplaced and distal-pole scaphoid fractures are casted. Displaced and proximal-pole fractures go to surgery (screw fixation), because the retrograde blood supply leaves the proximal pole prone to non-union and osteonecrosis." });

  Q2.case({ id: "m8-wrist-and-hand-1-05", lec: L, ref: "#distal-radius",
    stem: "Margaret, 68, slipped on ice and fell onto her outstretched right hand. Her wrist is swollen with a 'dinner fork' deformity. The x-ray shows a distal radius fracture.",
    parts: [
      { type: "sba", ref: "#distal-radius",
        q: "Which three features of the x-ray decide whether the reduction is acceptable?",
        options: ["Tilt, length and articular step", "Soft-tissue swelling, bone density and fat pads", "The scaphoid, lunate and capitate", "Ulnar styloid, radial styloid and carpal arcs only", "Callus, periosteal reaction and sclerosis"],
        a: 0, why: "Read a distal radius fracture for three things. Crooked: normal tilt is about 12° palmar, and dorsal tilt past neutral harms forearm rotation. Short: the radius should sit slightly longer than the ulna, or the ulna jams into the carpus. Smooth: an articular step over 1 mm leads to arthritis." },
      { type: "sba", ref: "#distal-radius",
        q: "Her reduction ends with acceptable alignment. How should she be immobilized?",
        options: ["A well-molded cast with three-point pressure that is not tight", "A tight circumferential cast to prevent any slip", "No immobilization, early movement only", "A sling alone", "An above-elbow cast with the wrist in full flexion"],
        a: 0, why: "After analgesia (a hematoma block) and closed reduction — traction, exaggerate the deformity, then correct — a three-point–molded cast holds the reduction; it must not be tight, because the wrist keeps swelling. If the reduction fails or slips, surgery is next, followed by rehab." }
    ],
    wrap: "Distal radius: check crooked, short and smooth; reduce, mold a cast that isn't tight, operate if it fails — and remember treatment is age-dependent." });

  Q2.sba({ id: "m8-wrist-and-hand-1-06", lec: L, ref: "#scaphoid-imaging",
    q: "Ali, 19, fell on his outstretched hand playing basketball. He is tender in the anatomical snuffbox, but his wrist x-rays, including scaphoid views, are normal. What is the right management?",
    options: ["Treat as a scaphoid fracture: thumb spica cast, then CT or MRI", "Reassure him: scaphoid views are sensitive, so a normal x-ray excludes a fracture", "Repeat the x-ray in 6 months", "Immediate surgical fixation", "A wrist splint, and only if pain persists beyond a month, a repeat x-ray"],
    a: 0, why: "Snuffbox tenderness with a normal x-ray is treated as a scaphoid fracture: early fractures often don't show. Cast, then CT or MRI to confirm. Missing it matters because the scaphoid's blood supply enters distally, so waist and proximal-pole fractures risk nonunion and osteonecrosis." });

  Q2.sba({ id: "m8-wrist-and-hand-1-07", lec: L, ref: "#central",
    q: "A deep laceration in the palm damages the deep branch of the ulnar nerve. Which test will be weak?",
    options: ["Spreading the fingers apart and squeezing a card between them", "Opposing the tip of the thumb to the tip of the little finger firmly", "Flexing the tip of the thumb", "Extending the wrist", "Abducting the thumb away from the palm"],
    a: 0, why: "The deep branch of the ulnar nerve supplies the interossei — the palmar interossei adduct (PAD) and the dorsal interossei abduct (DAB) relative to the middle finger — plus adductor pollicis, the hypothenar muscles and the medial two lumbricals. Thumb opposition and abduction are the recurrent median branch; thumb tip flexion is the anterior interosseous nerve; wrist extension is radial." });
  Q2.sba({ id: "m8-wrist-and-hand-1-08", lec: L, ref: "#joints", src: ["new-msk-Q10"],
    q: "A distal radius fracture: on the lateral X-ray the joint surface is tilted 20° dorsally (a normal wrist has about 12° of palmar tilt). What is the next step in management?",
    options: ["Wrist fusion for radiocarpal arthritis", "Closed reduction under adequate analgesia", "Cast in the position found, then rehabilitate", "Open reduction internal fixation first"],
    a: 1, why: "The lecture follows this fracture from \"Is it Crooked? 20 deg DF\" through adequate analgesia (hematoma block, regional anaesthesia or conscious sedation), traction and closed reduction to an acceptable result. Its treatment principles put closed reduction second, after age, and surgical reduction only if reduction is inadequate, so open fixation is not the first step. Casting it as it lies leaves it crooked, which alters distal radio-ulnar joint motion and restricts forearm rotation. Fusion is the treatment for radiocarpal arthritis from a joint surface left uneven, not for a fresh fracture. (Reasoning written from the lecture's sequence; the lecture itself poses no question.)" });

  Q2.sba({ id: "m8-wrist-and-hand-1-09", lec: L, ref: "#joints", src: ["new-msk-Q11"],
    q: "A distal radius fracture that enters the joint has been treated by closed reduction, but the X-ray still shows a step in the joint surface. What is the next step in management?",
    options: ["Recast it with a tighter three-point mould and recheck", "Accept the step and begin rehabilitation", "Open reduction internal fixation or external fixation", "Wrist fusion now, to prevent arthritis"],
    a: 2, why: "After \"Still not smooth\" the lecture goes to open reduction internal fixation or external fixation, and its summary says \"if reduction is inadequate: surgical reduction\". A step of more than 1 mm is associated with post-traumatic arthrosis, so accepting it is wrong. A tighter cast cannot reduce the joint surface, and \"well molded doesn't mean TIGHT\". Fusion treats the radiocarpal arthritis that follows an uneven joint; it is not used to prevent it. (Reasoning written from the lecture's sequence.)" });

  Q2.sba({ id: "m8-wrist-and-hand-1-10", lec: L, ref: "#joints", src: ["new-msk-Q12"],
    q: "CASE 2: a 25-year-old man. His PA and lateral wrist X-rays and a CT of the wrist are shown; the CT shows an undisplaced fracture line through the scaphoid. What management does the lecture show for him?",
    options: ["Operative fixation through a volar approach", "Closed reduction under a hematoma block", "Wrist fusion to prevent late arthrosis", "Cast until the fracture unites"],
    a: 3, why: "The lecture follows the case with \"Features of a Good Cast\" and \"8 Weeks Post Injury: Casted - CT Scan: Healed fracture\", matching its rule: undisplaced or distal → cast until union; displaced or proximal → surgery. Operative fixation through a volar approach is for the displaced proximal pole fracture of Case 3. Closed reduction under a hematoma block is the distal radius technique and has nothing to reduce in an undisplaced fracture. Fusion is not a treatment for a fresh scaphoid fracture; late arthrosis is a complication. The case also shows the lecture's \"be SUSPICIOUS\" point: the fracture was confirmed on CT. (Reasoning written from the lecture's sequence.)" });

  Q2.sba({ id: "m8-wrist-and-hand-1-11", lec: L, ref: "#joints", src: ["new-msk-Q13"],
    q: "CASE 3: the wrist X-ray and CT show a displaced fracture of the proximal pole of the scaphoid. What management does the lecture show?",
    options: ["Operative fixation through a volar approach", "Cast until the fracture unites on CT", "Treat as fractured, then repeat the imaging", "Closed reduction and a well-moulded three-point cast"],
    a: 0, why: "The lecture follows the case with \"Operative Treatment of Scaphoid Fractures - volar approach\" and a post-op X-ray showing the screw: displaced or proximal pole → surgery. A cast until union is for undisplaced or distal-pole fractures (Case 2). \"Treat as fractured, then CT or MRI\" is the plan for a suspected fracture with normal X-rays; here the fracture is already seen. Closed reduction and a three-point mould cast is the distal radius treatment. (Reasoning written from the lecture's sequence.)" });
})();
