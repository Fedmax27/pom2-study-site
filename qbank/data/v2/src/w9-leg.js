/* 9.7 Anatomy of the Leg · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w9-leg";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q287
  // note: LETTER REF; FLAG: The source keyed A, B, D, E; the bank now scores C.
  // The stem asks which option is not recommended, but the bank keyed the four recommended measures as select-all. 08 - Anatomy of the Leg (Week 9) teaches varicose veins and laser therapy, and venous return by the musculovenous pump; a hot soak dilates the veins further, so C is the one answer. Re-filed to Week 9 with that lecture. Reader report #399.
  Q2.sba({ id: "m9-leg-01", lec: L, ref: "#osteology", src: ["hippo-msk-Q43"],
    q: "You are a family medicine resident seeing Kavi, 58 years old, who complains to you about pain in their legs. They have aching pain in both legs that sometimes feels itchy. Kavi works in customer service and finds the pain to be worse after a long shift standing. On physical exam, you see dilated, tortuous veins on both legs. Which of the following is not recommended for Kavi?",
    options: ["Daily exercise", "Compression stockings", "Daily hot water soak", "Laser therapy", "Daily elevation of the legs"],
    a: 2, why: "Kavi has varicose veins. 08 - Anatomy of the Leg (Week 9): the great saphenous vein and its tributaries dilate until the valve cusps no longer close, so blood pools in the superficial veins of the posteromedial leg. The measures that help venous return are recommended: daily exercise works the musculovenous pump, compression stockings and leg elevation (“Daily elevation of the legs”) help blood back toward the heart, and laser therapy is the lecture's treatment, where heat damages the vein and scar tissue closes it. A daily hot water soak dilates the veins further and worsens the pooling, so it is the one not recommended." });

  Q2.sba({ id: "m9-leg-02", lec: L, ref: "#osteology",
    q: "After a fibular neck fracture from a hockey slash, Mateo, 20, cannot lift his foot, which slaps when he walks, and the top of his foot is numb. Which nerve is injured?",
    options: ["Common fibular nerve", "Tibial nerve in the popliteal fossa", "Sural nerve", "Saphenous nerve", "Femoral nerve"],
    a: 0, why: "The common fibular nerve winds around the fibular neck just under the skin — the leg's most exposed nerve. Injury knocks out both its branches: deep fibular (dorsiflexion → foot drop, first web space sensation) and superficial fibular (eversion, dorsum of the foot). The tibial nerve serves plantarflexion and the sole." });

  Q2.sba({ id: "m9-leg-03", lec: L, ref: "#osteology",
    q: "Dani, 17, rolls her ankle into inversion at volleyball and has pain at the lateral mid-foot. The x-ray shows a small fragment pulled off the tuberosity of the fifth metatarsal. Which muscle avulsed it?",
    options: ["Fibularis brevis", "Fibularis longus", "Extensor digitorum longus", "Tibialis anterior", "Abductor digiti minimi"],
    a: 0, why: "Fibularis brevis inserts on the tuberosity of the fifth metatarsal. A sudden forced inversion makes it contract hard against the motion, and in adolescents the tendon can win, pulling its insertion off. Fibularis longus dives under the foot to the first metatarsal and medial cuneiform instead." });

  Q2.sba({ id: "m9-leg-04", lec: L, ref: "#osteology",
    q: "A physiotherapist wants to isolate Ravi's soleus from his gastrocnemius after an Achilles repair. Which exercise does it?",
    options: ["Calf raises with the knee bent (seated)", "Calf raises with the knee straight (standing)", "Resisted dorsiflexion", "Resisted eversion", "Straight-leg raises with the knee locked in extension"],
    a: 0, why: "Gastrocnemius crosses the knee, so it can only plantarflex powerfully when the knee is straight; bending the knee slackens it. Seated, bent-knee calf raises therefore leave the work to soleus, the endurance plantarflexor, which crosses only the ankle. A standing calf raise is the gastrocnemius version." });

  Q2.sba({ id: "m9-leg-05", lec: L, ref: "#osteology",
    q: "Behind the medial malleolus, a surgeon opening the tarsal tunnel finds several structures. From front to back, which comes first?",
    options: ["Tibialis posterior tendon", "Tibial nerve", "Posterior tibial artery", "Flexor hallucis longus tendon", "Flexor digitorum longus tendon"],
    a: 0, why: "The tarsal tunnel order is 'Tom, Dick, And Not Harry': Tibialis posterior first, then flexor Digitorum longus, posterior tibial Artery (with veins), tibial Nerve, and flexor Hallucis longus most posterior. Tibialis posterior hugs the malleolus, which is why its tendon dislocates there and why the pulse and nerve sit further back." });
  Q2.sba({ id: "m9-leg-06", lec: L, ref: "#osteology", src: ["new-msk-Q287"],
    q: "<p>A 22-year-old collided with a friend while snowboarding. Since then he trips over his right foot and cannot lift the toes of his right foot well.</p><p>Which muscles are implicated?</p>",
    options: ["Gastrocnemius, soleus and plantaris", "Tibialis posterior, flexor digitorum longus and flexor hallucis longus", "Tibialis anterior, extensor digitorum longus and extensor hallucis longus", "Gluteus medius and gluteus minimus"],
    a: 2, why: "Slides (Martin, Anatomy of the Leg, \"Muscles: Anterior Compartment\"): four muscles, \"primarily responsible for dorsiflexion of the ankle\", \"all innervated by: Deep Fibular Nerve\": tibialis anterior (L4 & L5), extensor digitorum longus with fibularis tertius (extends the lateral four digits) and extensor hallucis longus (L5, extends the great toe). Slides (Payne, \"Case: Foot Drop\"): \"Foot drop = dorsiflexion weakness\". The gait descriptions (slapping foot, high steppage) are not on the slides. A Slides: the superficial posterior compartment plantarflexes, all on the tibial nerve. B Slides: the deep posterior compartment is also tibial nerve and passes under the flexor retinaculum. D Slides (Gluteal Region): gluteus medius and minimus abduct the thigh and stabilize gait (superior gluteal nerve); they do not lift the toes." });
})();
