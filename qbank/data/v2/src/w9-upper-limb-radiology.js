/* 9.1 Upper Limb Radiology · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w9-upper-limb-radiology";
  Q2.sba({ id: "m9-upper-limb-radiology-01", lec: L, ref: "#basics", src: ["new-msk-Q14"],
    q: "A patient presents with a large swelling at the elbow. On the lateral elbow radiograph the osseous structures are normal, and there is a well-defined, low-density oval mass within the soft tissues, causing anterior displacement of the overlying soft tissues. Which of the following is the most likely diagnosis?",
    options: ["Joint effusion", "Olecranon bursa swelling", "Giant cell tumour of bone", "Lipoma"],
    a: 3, why: "The module's own reveal (page 46): based on its low density and well-defined appearance, the mass was suspected to be a large lipoma, later confirmed with CT or MRI. Its lesson is that normal-looking bones do not exclude pathology, so the soft tissues must always be checked. Joint effusion shows as the posterior fat pad sign (a visible posterior fat pad, always abnormal) inside the joint, not as a soft-tissue mass displacing tissue anteriorly. Olecranon bursa swelling sits over the posterior olecranon (the bursa swells with inflammation or bleeding), not in the anterior soft tissues. Giant cell tumour of bone is a lesion of the bone itself: an expanded bone with a large lytic lesion and thinned cortex (the module's example is in the distal radius). Here the bones are normal." });

  Q2.sba({ id: "m9-upper-limb-radiology-02", lec: L, ref: "#basics", src: ["new-msk-Q97"],
    q: "<p>A 22-year-old volleyball player has an AP film of the shoulder that shows the humeral head out of the glenoid.</p><p>Which view must also be taken before you can say which way it has dislocated?</p>",
    options: ["A Grashey view", "A repeat AP view", "A scapular Y view", "A clavicle series"],
    a: 2,
    why: "The session's films are missing a view, and its point is that the scapular Y view is what shows the dislocation is anterior. The lecture: you need more than one view to tell the direction, and the Y-view tells anterior (humeral head under the coracoid) from posterior (farther from it). The Grashey view is part of the standard shoulder series, but the lecture gives the job of setting the direction to the Y-view. A second AP shows the same single plane again. The injury is at the glenohumeral joint; nothing points to the clavicle." });

  Q2.sba({ id: "m9-upper-limb-radiology-03", lec: L, ref: "#elbow",
    q: "Noah, 6, fell from monkey bars onto his outstretched arm. His lateral elbow x-ray shows no fracture line, but a dark lucent triangle is visible behind the distal humerus. What does this mean?",
    options: ["A joint effusion: assume a supracondylar fracture", "Normal: the posterior fat pad is always visible in children", "A radial head dislocation", "Osteomyelitis", "A normal growth plate"],
    a: 0, why: "A small anterior fat pad is normal, but any visible posterior fat pad is abnormal: an effusion has lifted it out of the olecranon fossa, usually from a fracture. In a child that means a supracondylar fracture; in an adult, a radial head or neck fracture — even when no fracture line is visible." });

  Q2.sba({ id: "m9-upper-limb-radiology-04", lec: L, ref: "#elbow",
    q: "On a lateral elbow x-ray after a fall, the line drawn along the anterior cortex of the humerus passes in front of the capitellum instead of through its middle third. What is suspected?",
    options: ["A supracondylar fracture", "A radial head dislocation", "A normal variant", "An olecranon fracture pulled apart by the triceps", "Lateral epicondylitis"],
    a: 0, why: "The anterior humeral line should pass through the middle of the capitellum. If the capitellum lies behind it — the line passes anteriorly — the distal fragment has tipped back: a supracondylar fracture. The radiocapitellar line, along the radial shaft, checks for radial head dislocation instead." });

  Q2.sba({ id: "m9-upper-limb-radiology-05", lec: L, ref: "#elbow",
    q: "On every view of Marta's elbow, a line drawn down the middle of the radial shaft misses the centre of the capitellum. What is the diagnosis?",
    options: ["Radial head dislocation", "Displaced supracondylar fracture", "Joint effusion only", "Coronoid fracture", "Normal"],
    a: 0, why: "The radiocapitellar line should hit the centre of the capitellum on every view. If it misses, the radial head is dislocated. Look for an associated ulnar shaft fracture — together they make a Monteggia injury." });

  Q2.sba({ id: "m9-upper-limb-radiology-06", lec: L, ref: "#wrist",
    q: "On a PA wrist x-ray after a fall, the three smooth arcs traced along the carpal rows show a step at the lunate. What does this mean?",
    options: ["A carpal injury such as a lunate or perilunate dislocation", "Normal variation in carpal alignment", "Early osteoarthritis between the scaphoid and the trapezium", "A distal radius fracture only, with a normal carpus", "Ulnar styloid fracture"],
    a: 0, why: "Trace the three Gilula arcs — the proximal and distal surfaces of the proximal row and the proximal surface of the distal row. They should be smooth; any break, step or widened gap means a carpal injury, classically a lunate or perilunate dislocation, which is easy to miss on a quick look." });
})();
