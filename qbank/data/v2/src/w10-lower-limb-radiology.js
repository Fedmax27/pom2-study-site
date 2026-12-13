/* 10.1 Lower Limb Radiology · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w10-lower-limb-radiology";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q271, new-msk-Q273
  Q2.sata({ id: "m10-lower-limb-radiology-01", lec: L, ref: "#basics", src: ["hippo-msk-Q37"],
    q: "Why is it important to have multiple Xray views when assessing a fracture? (select all that apply)",
    options: ["To pick up microfractures that may only be seen in one view", "To differentiate between a transverse and linear fracture", "To assess whether an oblique fracture is actually a spiral fracture", "To check whether tendons are involved in an avulsion fracture", "To confirm a rotational fracture"],
    a: [0, 2, 4], why: "Some microfractures may only be seen in one view. A transverse and linear fracture are very different, and can be differentiated from a single view. A spiral fracture may look like an oblique fracture in one view, so it is important to obtain another view to differentiate the two. Tendons cannot be seen well on Xrays. Rotational fractures usually need two views to look at joints proximally and distally to interpret the degree and type of rotation." });

  Q2.sba({ id: "m10-lower-limb-radiology-02", lec: L, ref: "#basics",
    q: "Aiden, 24, twisted his knee skiing. The lateral x-ray shows a horizontal fat-fluid level in the suprapatellar recess, but no fracture line. How do you read this?",
    options: ["An intra-articular fracture is present even though no line is visible", "A simple effusion from a sprain", "Normal fat pad appearance", "Septic arthritis until proven otherwise", "Patellar tendon rupture"],
    a: 0, why: "A fat-fluid level (lipohemarthrosis) means marrow fat has leaked into the joint, and marrow fat only escapes through a break in the bone: an intra-articular fracture is there whether or not you can see its line. The next step is CT or careful further views, not reassurance." });

  Q2.sba({ id: "m10-lower-limb-radiology-03", lec: L, ref: "#basics",
    q: "On an AP pelvis after a fall, Greta's right side shows a step in Shenton's line; the left is smooth. What does the broken line indicate?",
    options: ["A femoral neck fracture", "Osteoarthritis of the hip", "A pubic ramus fracture", "Developmental dysplasia of the hip", "A normal variant of no significance"],
    a: 0, why: "Shenton's line runs smoothly from the inferior border of the superior pubic ramus along the inferomedial femoral neck. A step or break in it after trauma means the femoral neck has lost its normal relationship — a femoral neck fracture — even when the fracture itself is hard to see on the AP view." });

  Q2.sba({ id: "m10-lower-limb-radiology-04", lec: L, ref: "#basics",
    q: "A routine knee film in Jonah, 16, shows a well-corticated separate fragment at the superolateral corner of the patella. He has no pain there. What is it?",
    options: ["A bipartite patella, a normal variant", "An acute patellar fracture", "An osteochondral loose body", "A patellar tumour", "Myositis ossificans"],
    a: 0, why: "A smooth, corticated fragment exactly at the superolateral patella is a bipartite patella — an ossification centre that never fused, present in a few percent of knees and usually symptomless. An acute fracture has sharp, uncorticated edges, hurts, and rarely picks that classic corner." });

  Q2.sba({ id: "m10-lower-limb-radiology-05", lec: L, ref: "#basics",
    q: "Edith, 70, has activity-related knee pain. Her standing film shows narrowing of the medial joint space, whitening of the bone just under it, and small bony spurs at the joint margins. What is the triad?",
    options: ["Osteoarthritis: joint-space narrowing, subchondral sclerosis, marginal osteophytes", "Rheumatoid arthritis: erosions, osteopenia, symmetric narrowing", "Gout: punched-out erosions with overhanging edges", "Septic arthritis: joint destruction and gas", "Osteoporosis: thin cortices and insufficiency fracture"],
    a: 0, why: "Narrowed joint space (lost cartilage), subchondral sclerosis (bone reinforcing under load) and marginal osteophytes are the plain-film triad of osteoarthritis at any joint. Contrast an enthesophyte — new bone where a tendon or ligament attaches — with an osteophyte, which sits at the joint margin." });
})();
