/* Clinical disease set: Endocrinology. POM2 originals (2026-12): diagnosis, next step and treatment.
   The right option is written first; the engine shuffles. Check with: node qbank/tools/check_clinical.js */
(function () {
  const id = (n) => "clin-endo-" + n;
  const sba = (n, lec, ref, q, options, why) => Q2.sba({ id: id(n), lec, ref, set: "clinical", q, options, a: 0, why });
  const T2 = "w1-t2dm-diagnosis-epidemiology", CX = "w1-acute-chronic-complications", GL = "w1-glucose-lowering-drugs";
  const TH = "w2-thyroid-dysfunction", CA = "w2-parathyroid-calcium-disorders", ND = "w2-thyroid-nodule-pathology", BN = "w2-metabolic-bone-disease", OP = "w2-osteoporosis";
  const AD = "w3-adrenal-gland", PI = "w3-pituitary", PU = "w3-puberty-abnormalities", GR = "w3-growth-disorders";

  /* ---------------- diabetes */
  Q2.match({ id: id("01"), lec: T2, ref: "#t1-vs-t2-nuance", set: "clinical",
    q: "<p><b>What kind of diabetes is it?</b> For each patient, choose the most likely type.</p>",
    options: ["Type 1 diabetes", "Type 2 diabetes", "Latent autoimmune diabetes in adults", "Monogenic diabetes (MODY)", "Pancreatogenic diabetes", "Steroid-induced diabetes", "Diabetes from hemochromatosis"],
    items: [
      { q: "Noor, 22, is slim. Her fasting glucose has been 6.8–7.4 mmol/L for years without treatment. Her mother and grandfather have the same mild, stable pattern. Autoantibodies are negative.", a: 3, why: "Mild, stable hyperglycemia across <b>three generations</b> with no antibodies points to a single-gene (autosomal dominant) cause." },
      { q: "Karl, 46, is lean and has Hashimoto's thyroiditis. He was treated as type 2, but tablets stopped working within a year. Anti-GAD is positive.", a: 2, why: "Adult onset, a lean build, another autoimmune disease and <b>anti-GAD</b> mean slow autoimmune beta-cell loss. He needs insulin." },
      { q: "Denis, 54, has long-standing alcohol use, chronic epigastric pain, greasy stools and new hyperglycemia with frequent lows on insulin.", a: 4, why: "Chronic pancreatitis destroys the whole islet. Losing <b>glucagon</b> as well as insulin makes hypoglycemia common, and the steatorrhea shows exocrine failure." },
      { q: "Paul, 51, has diabetes, bronze skin, aching second and third knuckles, low libido and a raised ferritin.", a: 6, why: "Iron deposits in the pancreas, skin, joints, pituitary and liver. Check <b>transferrin saturation</b> and HFE genotype; treatment is phlebotomy." }
    ], why: "Question the label \"type 2\" when the patient is lean, has other autoimmune disease, has a strong family pattern or has another organ involved." });

  Q2.match({ id: id("02"), lec: CX, ref: "#neuropathy", set: "clinical",
    q: "<p><b>Complications of long-standing diabetes.</b> For each patient, choose the best diagnosis.</p>",
    options: ["Gastroparesis", "Impaired awareness of hypoglycemia", "Diabetic amyotrophy", "Charcot arthropathy", "Microvascular third nerve palsy", "Osteomyelitis", "Cardiac autonomic neuropathy"],
    items: [
      { q: "Rita, 58, feels full after a few bites and vomits food eaten hours earlier. Her glucose drops soon after meals, then climbs late.", a: 0, why: "Vagal neuropathy delays emptying, so insulin acts <b>before</b> the food is absorbed. Confirm with a gastric emptying study once obstruction is excluded." },
      { q: "Omar, 63, had weeks of severe pain in one thigh, and now has quadriceps wasting, a lost knee reflex and weight loss.", a: 2, why: "Diabetic <b>lumbosacral radiculoplexus neuropathy</b>: painful, asymmetric and proximal, unlike the usual stocking-glove pattern. Most improve slowly." },
      { q: "Lise, 60, has a painless, warm, swollen midfoot with a collapsing arch. The skin is intact and her CRP is normal.", a: 3, why: "Loss of protective sensation leads to repeated unnoticed injury. Intact skin and normal CRP argue against bone infection. <b>Offload the foot</b> now." },
      { q: "Ahmed, 66, has sudden double vision with a drooping lid. The eye sits down and out, and the pupils are equal and reactive.", a: 4, why: "A small-vessel infarct hits the core of CN III and usually <b>spares the pupil</b> fibres on its surface. A dilated pupil would suggest an aneurysm." }
    ], why: "Diabetic neuropathy is not only numb feet: think autonomic, proximal and cranial nerve patterns too." });

  sba("03", CX, "#lyte-pearls",
    "<p>Mia, 19, has diabetic ketoacidosis: glucose 28 mmol/L, pH 7.12, potassium 2.9 mmol/L (3.5–5.0). IV saline is running and she is passing urine.</p><p>What should happen next?</p>",
    ["Replace potassium before any insulin", "Start the insulin infusion straight away", "Give IV sodium bicarbonate", "Start insulin and potassium at the same time", "Switch the saline to 5% dextrose"],
    "Insulin drives potassium into cells. Starting it at 2.9 can cause a <b>fatal arrhythmia</b>, so correct the potassium first (above about 3.3) and then start insulin. DKA patients are short of total body potassium even when the level is normal. Bicarbonate also lowers potassium and is reserved for extreme acidosis. Dextrose is added later, once glucose has fallen.");

  sba("04", CX, "#dka-presentation",
    "<p>Victor, 57, is being treated for diabetic ketoacidosis. He now has facial pain, swelling around the right eye, double vision and a black crust inside his nose.</p><p>What is the most appropriate management?</p>",
    ["Amphotericin B and urgent surgical debridement", "Oral amoxicillin-clavulanate and review in 2 days", "IV acyclovir and an ophthalmology visit", "High-dose prednisone and a temporal artery biopsy", "Nasal steroid spray and saline rinses"],
    "A black eschar with orbital signs in ketoacidosis is <b>mucormycosis</b>, a fungus that invades vessels and spreads to the orbit and brain. It needs antifungal therapy, <b>urgent debridement</b> and correction of the acidosis. Bacterial sinusitis doesn't usually cause tissue necrosis, and steroids would make it worse. IV acyclovir treats shingles around the eye, which causes blisters rather than dead tissue.");

  sba("05", GL, "#sulfonylureas",
    "<p>Stella, 81, has type 2 diabetes treated with glyburide, and chronic kidney disease. She has eaten little for 2 days and is found confused with a glucose of 2.1 mmol/L. After IV dextrose she is alert, with a glucose of 8.4 mmol/L, and wants to go home.</p><p>What is the best plan?</p>",
    ["Admit her and keep checking her glucose", "Discharge her after a meal, on half the dose", "Discharge her with a glucagon kit", "Give one dose of glucagon, then discharge her", "Switch her to metformin and discharge her"],
    "Glyburide keeps driving insulin release, and its active products <b>build up in kidney disease</b>, so her glucose can crash again for a day or more. The dextrose itself also triggers more insulin. She needs observation with regular glucose checks; <b>octreotide</b> helps if lows keep returning. Glucagon works poorly after days of little food, because liver glycogen is low. Stop glyburide for good and choose a drug with a low risk of hypoglycemia that suits her kidney function.");

  /* ---------------- thyroid */
  Q2.match({ id: id("06"), lec: TH, ref: "#thyrotoxicosis-differential", set: "clinical",
    q: "<p><b>All of these patients have a low TSH and a high free T4.</b> Choose the most likely cause for each.</p>",
    options: ["Graves disease", "Toxic multinodular goitre", "Toxic adenoma", "Subacute (de Quervain) thyroiditis", "Postpartum thyroiditis", "Exogenous thyroid hormone", "hCG-driven thyrotoxicosis"],
    items: [
      { q: "Hana, 31, had a baby 3 months ago. She has palpitations, no eye signs, a painless, normal-sized gland and no TSH-receptor antibodies. She takes no medications.", a: 4, why: "Painless release of stored hormone within a year of birth. A <b>hypothyroid phase</b> often follows, so recheck in 4–8 weeks. New Graves disease is the main alternative, which is why the antibody test helps." },
      { q: "Tom, 45, had a cold 2 weeks ago. His thyroid is exquisitely tender, he is febrile and his ESR is 78 mm/h (0–15).", a: 3, why: "Pain, a recent viral illness and a high ESR are typical. Treat with an <b>NSAID and beta-blocker</b>; antithyroid drugs don't help because no excess hormone is being made." },
      { q: "Sonia, 28, has a diffuse goitre with a bruit, gritty eyes with lid swelling and raised thickened skin over her shins.", a: 0, why: "Orbitopathy and <b>pretibial myxedema</b> occur in Graves and not in the other causes. TSH-receptor antibodies confirm it." },
      { q: "Bea, 40, is a personal trainer who takes a \"metabolism\" supplement. Her gland is small, uptake is low and thyroglobulin is undetectable.", a: 5, why: "Low uptake has two main causes: thyroiditis (thyroglobulin <b>high</b>) and swallowed hormone (thyroglobulin <b>low</b>)." }
    ], why: "Sort thyrotoxicosis by uptake: high means the gland is overproducing; low means leakage or an outside source." });

  sba("07", TH, "#hyper-treatment",
    "<p>Amal, 33, started methimazole for Graves disease 6 weeks ago. She calls the clinic with a fever of 39.1 °C, a severe sore throat and mouth ulcers.</p><p>What should she be told?</p>",
    ["Stop methimazole and have an urgent CBC today", "Keep taking it and book a throat swab", "Halve the dose until the fever settles", "Switch to propylthiouracil tonight", "Take acetaminophen and call if it lasts 3 days"],
    "Fever with a sore throat on a thionamide is <b>agranulocytosis</b> until a neutrophil count says otherwise. Stop the drug and check today; a low count needs admission and broad-spectrum antibiotics. Propylthiouracil can do the same thing, so switching is unsafe. Everyone starting these drugs should hear this warning. Waiting or halving the dose risks overwhelming sepsis within hours.");

  Q2.case({ id: id("08"), lec: TH, ref: "#hyper-treatment", set: "clinical",
    stem: "<p>Gloria, 49, stopped her methimazole 2 months ago. Two days after emergency gallbladder surgery she is agitated and jaundiced, with vomiting, temperature 40.1 °C, heart rate 158 (atrial fibrillation) and BP 104/60. She has a goitre and lid lag.</p>",
    parts: [
      { type: "sba", q: "What is the most likely diagnosis?", options: ["Thyroid storm", "Malignant hyperthermia", "Pheochromocytoma crisis", "Alcohol withdrawal", "Serotonin syndrome"], a: 0, why: "Untreated Graves plus a trigger (surgery), with <b>high fever, delirium, tachyarrhythmia and gut or liver dysfunction</b>, is thyroid storm. It is a clinical diagnosis: don't wait for hormone levels. Malignant hyperthermia starts during or just after anesthesia, with rigidity." },
      { type: "sba", add: "<p>In the ICU she is given a beta-blocker, hydrocortisone and propylthiouracil.</p>", q: "Which drug should be added an hour later to stop her thyroid releasing stored hormone?", options: ["Potassium iodide", "Radioactive iodine", "Aspirin", "Liothyronine", "Cabergoline"], a: 0, why: "A large dose of stable iodine <b>blocks hormone release</b> within hours. It must follow the thionamide: given first, it supplies raw material for more hormone. Radioactive iodine takes weeks to work and can release more hormone at first. <b>Aspirin</b> displaces thyroid hormone from its binding proteins, so use acetaminophen for the fever. Hydrocortisone lowers T4-to-T3 conversion." }
    ], wrap: "Thyroid storm: treat on suspicion, thionamide before iodine, and look for the trigger." });

  sba("09", TH, "#hypo-treatment",
    "<p>Ingrid, 78, is brought in from a cold house, drowsy, with temperature 33.8 °C, heart rate 44, puffy face, sodium 124 mmol/L (135–145) and a thyroidectomy scar.</p><p>Along with IV levothyroxine, which drug should she get now?</p>",
    ["IV hydrocortisone", "IV atropine", "IV naloxone", "IV furosemide", "Oral fludrocortisone"],
    "This is <b>myxedema coma</b>. Give stress-dose hydrocortisone until adrenal insufficiency is excluded, because thyroid hormone speeds up cortisol clearance and can trigger an <b>adrenal crisis</b>. Warm her passively, support breathing and look for infection. Atropine and furosemide chase the slow heart rate and puffiness, which are caused by the missing thyroid hormone and improve once it is replaced.");

  sba("10", TH, "#hypo-treatment",
    "<p>Dana, 36, has new hypothyroidism (TSH 14 mIU/L, 0.3–4.0). She also mentions 5 kg of weight loss, dizziness on standing, salt craving and darker skin creases.</p><p>What is the most important step before starting levothyroxine?</p>",
    ["Measure a morning cortisol and ACTH", "Order a thyroid ultrasound", "Repeat the TSH in 6 weeks", "Check thyroid peroxidase antibodies", "Arrange a radioiodine uptake scan"],
    "Weight <b>loss</b>, postural dizziness and pigmentation don't fit hypothyroidism alone. She may have <b>Addison disease with autoimmune thyroid disease</b> (autoimmune polyglandular syndrome type 2). Levothyroxine given first can bring on an adrenal crisis. Untreated Addison disease can itself raise TSH. The other tests don't affect her immediate safety. Thyroid antibodies would probably be positive, but they would only explain the thyroid half of the picture.");

  sba("11", TH, "#function-tests",
    "<p>Walter, 71, is in the ICU with septic shock. He has no thyroid history or goitre. TSH is 0.4 mIU/L (0.3–4.0), free T4 is low-normal and T3 is clearly low.</p><p>What is the best plan?</p>",
    ["Repeat the tests after he recovers", "Start low-dose levothyroxine now", "Start liothyronine (T3)", "Order a pituitary MRI", "Start methimazole"],
    "Severe illness cuts T4-to-T3 conversion, so <b>T3 falls first</b>: non-thyroidal illness (sick euthyroid) syndrome. Treating the numbers hasn't been shown to help. Recheck weeks after recovery. Only test thyroid function in the ICU when you truly suspect thyroid disease. Levothyroxine and T3 have been tried in the ICU without benefit. A pituitary cause is unlikely with no headache, visual loss or earlier hormone symptoms.");

  sba("12", TH, "#hyper-treatment",
    "<p>Marek, 44, smokes. He has Graves disease with active, moderate eye disease: proptosis, lid swelling and double vision.</p><p>Which treatment for his thyroid is most likely to make his eyes worse?</p>",
    ["Radioiodine", "Methimazole", "Total thyroidectomy", "Propranolol", "Propylthiouracil"],
    "<b>Radioiodine</b> releases thyroid antigen and can flare orbitopathy, most of all in smokers. In active moderate disease, choose a thionamide or surgery. Stopping smoking is the strongest thing he can do himself, and post-treatment hypothyroidism should also be avoided. Beta-blockers only control symptoms. Methimazole and propylthiouracil don't affect the eyes directly, and thyroidectomy is safe for them. Covering radioiodine with prednisone is an option only when the eye disease is mild.");

  Q2.match({ id: id("13"), lec: ND, ref: "#aggressive", set: "clinical",
    q: "<p><b>Thyroid cancers.</b> For each patient, choose the most likely diagnosis.</p>",
    options: ["Papillary carcinoma", "Follicular carcinoma", "Medullary carcinoma", "Anaplastic carcinoma", "Primary thyroid lymphoma", "Toxic adenoma"],
    items: [
      { q: "Yuki, 35, has a 2 cm nodule and a firm lateral neck node. Biopsy shows overlapping cleared nuclei with grooves and psammoma bodies.", a: 0, why: "The commonest type. It spreads to <b>neck nodes</b> and still has an excellent outlook." },
      { q: "Ian, 42, has a nodule, flushing and diarrhea. His father died during surgery from a \"blood pressure crisis\".", a: 2, why: "C cells make <b>calcitonin</b>. The father's story suggests pheochromocytoma, so test for RET (MEN 2) and check metanephrines before surgery." },
      { q: "Agnes, 79, has a rock-hard neck mass that doubled in 3 weeks, with hoarseness and stridor.", a: 3, why: "Rapid growth with airway invasion in an older adult. Protect the <b>airway</b> and biopsy urgently; the outlook is poor." },
      { q: "Pat, 61, has a pathological hip fracture. The metastasis takes up iodine, and a solitary thyroid nodule is found with no enlarged nodes.", a: 1, why: "Follicular carcinoma spreads through <b>blood</b> to bone and lung rather than to nodes." }
    ], why: "Match the spread to the type: papillary to nodes, follicular to blood, medullary with calcitonin and RET." });

  /* ---------------- calcium and bone */
  Q2.match({ id: id("14"), lec: CA, ref: "#hypercalcemia-etiology", set: "clinical",
    q: "<p><b>Every patient here has a high corrected calcium.</b> Choose the most likely cause.</p>",
    options: ["Primary hyperparathyroidism", "Familial hypocalciuric hypercalcemia", "Humoral hypercalcemia of malignancy", "Sarcoidosis", "Milk-alkali syndrome", "Multiple myeloma", "Thiazide diuretic"],
    items: [
      { q: "Elena, 62, has a kidney stone and osteoporosis. PTH is high, phosphate is low and 24-hour urine calcium is high.", a: 0, why: "High calcium with a PTH that is <b>high or not suppressed</b> is PTH-driven, and high urine calcium argues against the familial form." },
      { q: "Ross, 66, smokes and has a central lung mass. Calcium is 3.6 mmol/L (2.1–2.6), up from normal 2 months ago, and PTH is suppressed.", a: 2, why: "Squamous lung cancer often makes <b>PTHrP</b>. The calcium is usually very high, rises fast and suppresses PTH." },
      { q: "Tia, 33, has a dry cough and hilar nodes on both sides. PTH is low and 1,25-dihydroxyvitamin D is high.", a: 3, why: "Macrophages in granulomas make <b>calcitriol</b> without PTH control. Steroids lower the calcium." },
      { q: "Joan, 59, takes many calcium carbonate antacids a day. PTH is low, bicarbonate is 36 mmol/L (22–28) and creatinine is up.", a: 4, why: "The triad is <b>hypercalcemia, metabolic alkalosis and kidney injury</b>. Stop the antacid and give saline." }
    ], why: "In hypercalcemia, PTH is the fork in the road: not suppressed means parathyroid or familial; suppressed means cancer, vitamin D or intake." });

  sba("15", CA, "#primary-hpt-tx",
    "<p>Sheila, 58, had severe hyperparathyroid bone disease and a parathyroid adenoma removed 2 days ago. Her fingers tingle. Calcium is 1.78 mmol/L (2.1–2.6), phosphate and magnesium are low and ALP is high.</p><p>What explains this?</p>",
    ["Hungry bone syndrome", "Permanent hypoparathyroidism", "Pseudohypoparathyroidism", "Chronic kidney disease", "A second adenoma left behind"],
    "When the high PTH stops suddenly, the starved skeleton pulls in <b>calcium, phosphate and magnesium</b>. Low phosphate is the key: in hypoparathyroidism and kidney failure, phosphate is <b>high</b>. A leftover adenoma would keep calcium high. Replace calcium, calcitriol and magnesium, sometimes for weeks. Pseudohypoparathyroidism is inherited resistance to PTH, so it would not start two days after surgery.");

  Q2.pick({ id: id("16"), lec: CA, ref: "#hypocalcemia-tx", set: "clinical",
    q: "<p>Lena, 41, had a total thyroidectomy yesterday. She has hand cramps and lip tingling, and her hand goes into spasm when the BP cuff is inflated. Calcium is 1.65 mmol/L (2.1–2.6) and the QT interval is long.</p><p>Choose the 2 most important immediate actions.</p>",
    options: ["Give IV calcium gluconate", "Put her on a cardiac monitor", "Give IV furosemide", "Start oral vitamin D alone", "Give IV zoledronate", "Wait for a PTH level before treating"],
    a: [0, 1], why: "Tetany and a long QT make this an <b>emergency</b>: her parathyroids were injured or removed, and she could go on to laryngospasm, seizures or an arrhythmia. Give IV calcium gluconate with ECG monitoring. Also check magnesium, since low magnesium blocks PTH release. Oral calcium and calcitriol follow, but are too slow alone. Furosemide and zoledronate lower calcium further. PTH confirms the cause but shouldn't delay treatment. If she had <b>stridor</b> after neck surgery, also think of a hematoma or nerve injury." });

  Q2.match({ id: id("17"), lec: BN, ref: "#osteomalacia-workup", set: "clinical",
    q: "<p><b>Read the bone profile.</b> Choose the diagnosis for each patient.</p>",
    options: ["Osteoporosis", "Osteomalacia", "Paget disease of bone", "Primary hyperparathyroidism", "Osteogenesis imperfecta", "Chronic kidney disease bone disorder"],
    items: [
      { q: "Farah, 38, with celiac disease, has aching thighs and a waddling gait. Calcium and phosphate are low, ALP and PTH are high.", a: 1, why: "Malabsorbed vitamin D leaves bone <b>unmineralized</b>: bone pain plus proximal weakness, with low calcium and phosphate." },
      { q: "George, 74, needs a bigger hat and has lost hearing. Only ALP is raised; calcium, phosphate and PTH are normal.", a: 2, why: "An <b>isolated high ALP</b> with skull enlargement is Paget disease. Bisphosphonate (zoledronate) is the treatment." },
      { q: "Moira, 70, broke her wrist falling from standing. Calcium, phosphate, ALP and PTH were all normal beforehand.", a: 0, why: "Osteoporosis has <b>normal bloods</b>. The fragility fracture itself signals high fracture risk." },
      { q: "Neil, 55, on dialysis, has bone pain. Calcium is low, phosphate is high, and PTH is very high.", a: 5, why: "Failing kidneys can't excrete phosphate or make calcitriol, so PTH climbs. High phosphate separates this from osteomalacia." }
    ], why: "Four numbers (calcium, phosphate, ALP, PTH) separate the common bone diseases." });

  sba("18", OP, "#pharmacotherapy",
    "<p>Irene, 68, is starting prednisone 15 mg a day for polymyalgia rheumatica. It will be tapered over at least a year. Her T-score is −1.9, kidney function is normal and she has no reflux.</p><p>As well as calcium and vitamin D, what should she be offered now?</p>",
    ["An oral bisphosphonate", "A repeat bone density in 3 years", "Raloxifene after her first fracture", "Calcitonin nasal spray", "Nothing until the T-score reaches −2.5"],
    "Steroids cut bone formation quickly, and fracture risk rises within <b>months</b> and at better bone densities than usual. An older adult on long-term prednisone should start prevention <b>at the outset</b>, usually with a bisphosphonate. Waiting for −2.5 or a fracture misses the period of fastest loss. Raloxifene doesn't protect against hip fracture, and calcitonin is weak. At very high risk (a past fragility fracture, or 30 mg a day or more for over a month), a bone-building drug such as teriparatide is preferred.");

  /* ---------------- adrenal */
  Q2.match({ id: id("19"), lec: AD, ref: "#cushing-cause", set: "clinical",
    q: "<p><b>Adrenal disease.</b> For each patient, choose the best diagnosis.</p>",
    options: ["Primary aldosteronism", "Pheochromocytoma", "Primary adrenal insufficiency", "Secondary adrenal insufficiency", "Cortisol-secreting adrenal adenoma", "Cushing disease", "Ectopic ACTH syndrome"],
    items: [
      { q: "Leo, 43, takes four BP drugs and still runs 168/100. Potassium is 3.0 mmol/L (3.5–5.0) and renin is suppressed.", a: 0, why: "Resistant hypertension with low potassium and <b>low renin</b> means aldosterone is acting on its own." },
      { q: "Petra, 37, has spells of pounding headache, sweating and palpitations, with BP swinging from 120/80 to 210/120.", a: 1, why: "The classic triad. Confirm with <b>metanephrines</b> before imaging, and block alpha receptors before beta." },
      { q: "Stan, 64, a smoker, has a month of weakness, dark skin, new diabetes and potassium 2.4 mmol/L. ACTH is very high and high-dose dexamethasone doesn't suppress cortisol.", a: 6, why: "A <b>fast</b> course with marked hypokalemia, pigmentation and no suppression suggests small cell lung cancer or another ectopic source." },
      { q: "Gwen, 39, has 3 years of central weight gain, wide purple striae and bruising. Cortisol is high and ACTH is undetectable.", a: 4, why: "A suppressed <b>ACTH</b> means the adrenal is the source: get an adrenal CT, not a pituitary MRI." }
    ], why: "Prove the hormone excess first, then use renin or ACTH to find where it comes from." });

  Q2.case({ id: id("20"), lec: AD, ref: "#ai-presentation", set: "clinical",
    stem: "<p>Simone, 34, has type 1 diabetes. Over 4 months she has lost 6 kg, feels faint on standing and has needed less and less insulin. BP is 88/54 and her palm creases and gums are dark. Sodium is 128 mmol/L (135–145) and potassium 5.7 mmol/L (3.5–5.0).</p>",
    parts: [
      { type: "sba", q: "Which finding shows that the problem is in the adrenal glands rather than the pituitary?", options: ["The high potassium", "The low sodium", "The weight loss", "The low blood pressure", "The falling insulin needs"], a: 0, why: "Pituitary failure spares <b>aldosterone</b>, which is run by renin, so potassium stays normal. High potassium and dark skin (from high ACTH) mean <b>primary</b> disease. Low sodium, fatigue, weight loss and hypoglycemia can occur in both." },
      { type: "sba", add: "<p>A cosyntropin test confirms the diagnosis and she recovers in hospital.</p>", q: "Which long-term treatment does she need?", options: ["Hydrocortisone plus fludrocortisone", "Hydrocortisone alone", "Fludrocortisone alone", "Hydrocortisone plus spironolactone", "Prednisone, tapered over 6 weeks and stopped"], a: 0, why: "Primary disease loses <b>both</b> cortisol and aldosterone, so replace both, for life. Hydrocortisone alone suits pituitary disease. Spironolactone blocks aldosterone and would be harmful." },
      { type: "sba", add: "<p>A year later she calls with gastroenteritis. She has vomited every tablet since last night.</p>", q: "What should she do?", options: ["Inject hydrocortisone and go to the ED", "Double her next dose of tablets and rest", "Skip the tablets until she can eat again", "Take extra fludrocortisone and drink fluids", "Repeat each tablet after every vomit"], a: 0, why: "She can't absorb tablets while under stress: this is how <b>adrenal crisis</b> starts. She needs injected hydrocortisone, IV fluids and glucose checks. Sick-day doubling works only if tablets stay down. She should carry an injection kit and wear a medical ID." }
    ], wrap: "Addison disease: dark skin, low sodium, high potassium. Replace both hormones and plan for sick days." });

  sba("21", AD, "#hyperaldo-workup",
    "<p>Colin, 52, has confirmed primary aldosteronism. Adrenal vein sampling shows equal aldosterone from both glands.</p><p>What is the best treatment?</p>",
    ["Spironolactone", "Left adrenalectomy", "Removal of both adrenals", "Hydrochlorothiazide", "Bedtime dexamethasone"],
    "Bilateral disease (hyperplasia) is treated with a <b>mineralocorticoid receptor blocker</b>. Surgery cures only one-sided disease, which is why vein sampling is done. Removing both glands trades hypertension for lifelong adrenal insufficiency, and a thiazide would lower his potassium further. Low-dose dexamethasone treats only a rare inherited form. Eplerenone is the alternative if gynecomastia develops.");

  /* ---------------- pituitary */
  Q2.case({ id: id("22"), lec: PI, ref: "#deficiencies", set: "clinical",
    stem: "<p>Andre, 40, had pituitary surgery yesterday. He is now passing 450 mL of pale urine an hour and is very thirsty. Sodium is 149 mmol/L (135–145), glucose is normal and urine osmolality is 90 mmol/kg.</p>",
    parts: [
      { type: "sba", q: "What is the diagnosis?", options: ["AVP deficiency (central diabetes insipidus)", "AVP resistance (nephrogenic diabetes insipidus)", "Syndrome of inappropriate antidiuresis", "Primary polydipsia", "Osmotic diuresis from hyperglycemia"], a: 0, why: "Dilute urine while sodium is <b>high</b> means the kidney isn't getting or hearing AVP. Recent pituitary surgery makes it central. Primary polydipsia gives a <b>low</b> or low-normal sodium, and normal glucose excludes an osmotic diuresis." },
      { type: "sba", q: "Which response to desmopressin would confirm a central cause?", options: ["Urine osmolality rises sharply", "Urine osmolality barely changes", "Urine volume stays the same", "Serum sodium rises further", "Serum osmolality rises further"], a: 0, why: "In a central cause the kidney still <b>responds</b> to replaced hormone, so urine concentrates and volume falls. No change means the kidney is resistant (lithium, hypercalcemia). Watch sodium on treatment: too much desmopressin causes hyponatremia." }
    ], wrap: "Dilute urine with a high sodium: think diabetes insipidus; the desmopressin response tells central from nephrogenic." });

  sba("23", PI, "#deficiencies",
    "<p>Hugh, 69, smokes and has a new lung mass. He feels tired but is fully alert, and he looks euvolemic. Sodium is 122 mmol/L (135–145), serum osmolality is low, urine osmolality 520 mmol/kg and urine sodium 60 mmol/L. Thyroid and cortisol tests are normal.</p><p>What is the best first treatment?</p>",
    ["Fluid restriction", "Desmopressin", "Rapid correction to 140 mmol/L today", "Oral fludrocortisone", "IV furosemide alone"],
    "Low serum osmolality with concentrated, salty urine in a euvolemic patient is <b>SIADH</b>, here probably from small cell lung cancer. Restrict fluids and treat the cause. Hypertonic saline is for severe symptoms such as seizures, vomiting or a falling level of consciousness. Correcting too fast risks <b>osmotic demyelination</b>. Desmopressin would worsen it. IV furosemide alone loses salt as well as water.");

  sba("24", PI, "#acromegaly-workup",
    "<p>Bruno, 47, has had enlarging hands, new sleep apnea and headaches. IGF-1 is high, growth hormone fails to suppress with glucose, and MRI shows a 14 mm pituitary adenoma that hasn't invaded nearby structures.</p><p>What is the first-line treatment?</p>",
    ["Transsphenoidal surgery", "Cabergoline alone", "Pituitary radiotherapy", "Long-acting octreotide alone", "Repeat MRI in a year"],
    "For acromegaly, <b>surgery is first</b> and can cure a contained tumour. Prolactinoma is the exception among pituitary adenomas: there, a dopamine agonist comes first. Somatostatin analogues (octreotide) treat disease left after surgery, and radiotherapy comes later. Also screen for diabetes, hypertension, sleep apnea and colon polyps. Untreated, the heart and airway complications shorten life, so watching for a year isn't safe.");

  /* ---------------- puberty and growth */
  Q2.match({ id: id("25"), lec: PU, ref: "#primary-hypogonadism", set: "clinical",
    q: "<p><b>Delayed or incomplete puberty.</b> For each patient, choose the most likely diagnosis.</p>",
    options: ["Klinefelter syndrome", "Kallmann syndrome", "Turner syndrome", "Constitutional delay", "Complete androgen insensitivity", "Prolactinoma", "Functional hypothalamic hypogonadism"],
    items: [
      { q: "Evan, 17, is tall with long legs, gynecomastia and small, firm testes. FSH and LH are high and testosterone is low.", a: 0, why: "High gonadotropins mean the <b>testes</b> have failed. The build and firm testes suggest 47,XXY; confirm with a karyotype. Infertility and low bone density follow." },
      { q: "Luca, 16, has no pubertal changes, can't smell coffee, and has low testosterone with low LH and FSH.", a: 1, why: "GnRH neurons and olfactory nerves migrate together, so <b>anosmia</b> with low gonadotropins is the clue." },
      { q: "Maya, 15, is short with a broad neck, no breast development and a high FSH.", a: 2, why: "Streak ovaries make little estrogen, so FSH rises. Look for <b>aortic and kidney</b> anomalies." },
      { q: "Zoe, 16, has normal breasts and has never had a period. Pubic hair is scant, no uterus is seen, and testosterone is in the male range.", a: 4, why: "A 46,XY person whose receptors ignore androgen. Testosterone is converted to estrogen, giving <b>breasts without pubic hair</b>." }
    ], why: "In delayed puberty, FSH and LH sort gonadal failure (high) from a brain or pituitary cause (low)." });

  Q2.match({ id: id("26"), lec: PU, ref: "#precocious-causes", set: "clinical",
    q: "<p><b>Early puberty.</b> For each child, choose the most likely cause.</p>",
    options: ["Idiopathic central precocious puberty", "Hypothalamic or other CNS lesion", "McCune-Albright syndrome", "Congenital adrenal hyperplasia", "Premature thelarche", "Ovarian granulosa cell tumour"],
    items: [
      { q: "Ruby, 4, has vaginal bleeding, large café-au-lait patches with jagged edges and a previous thigh fracture through abnormal bone. LH is suppressed.", a: 2, why: "The triad is <b>skin patches, fibrous dysplasia and endocrine overactivity</b>. The ovary works without LH, so it is peripheral." },
      { q: "Owen, 5, has testes enlarged on both sides, a growth spurt, morning headaches and a pubertal LH.", a: 1, why: "Central precocious puberty in a <b>boy</b>, especially with headache, needs a brain MRI; a lesion is much more likely than in girls." },
      { q: "Eli, 6, has pubic hair, acne and tall stature, but his testes are still small.", a: 3, why: "Androgens with <b>small testes</b> come from the adrenal. Check 17-hydroxyprogesterone." },
      { q: "Isla, 18 months, has small breast buds only. Her growth rate and bone age are normal.", a: 4, why: "Breast buds alone, with <b>normal growth and bone age</b>, are benign. Reassure and follow." }
    ], why: "Ask two things: is LH pubertal (central) or suppressed (peripheral), and are the testes enlarged?" });

  sba("27", GR, "#turner-features",
    "<p>Chloe, 12, has just been diagnosed with Turner syndrome after a work-up for short stature. She feels well and her BP is 118/70.</p><p>Which test is most important for finding a life-threatening complication?</p>",
    ["Echocardiogram", "MRI of the pituitary", "Bone density scan", "Pelvic ultrasound", "Growth hormone stimulation test"],
    "Turner syndrome carries a risk of <b>bicuspid aortic valve, coarctation and aortic dissection</b>, so everyone needs an echocardiogram (and often cardiac MRI) at diagnosis, with follow-up. Also check kidneys, thyroid, celiac screen and hearing. Growth hormone treats her height, but stimulation testing isn't needed first. Pelvic ultrasound will probably show streak ovaries, which matters for puberty and fertility but isn't dangerous now.");

  sba("28", GR, "#other-endocrine",
    "<p>Theo, 9, has gained 11 kg in a year, but his height has fallen from the 50th to the 15th percentile. He has a round face and uses no steroids.</p><p>Which diagnosis best explains the growth pattern and face?</p>",
    ["Cushing syndrome", "Simple dietary obesity", "Familial short stature", "Constitutional delay", "Central precocious puberty"],
    "A child who gains weight while <b>height slows</b> needs a hormone work-up: cortisol excess, hypothyroidism or growth hormone deficiency. Children with dietary obesity are usually <b>tall</b> for their age. Early puberty also makes a child <b>taller</b> at first. Familial short stature follows its own percentile without crossing. Start with a late-night salivary cortisol or 24-hour urine free cortisol, and a TSH.");

  /* ---------------- neck lumps, nodules and puberty (weaker areas on Progress Test 1) */
  Q2.match({ id: id("29"), lec: ND, ref: "#nodule-framework", set: "clinical",
    q: "<p><b>Neck lumps.</b> For each patient, choose the most likely diagnosis.</p>",
    options: ["Thyroglossal duct cyst", "Branchial cleft cyst", "Reactive lymph node", "Lymphoma", "Metastatic squamous cell carcinoma", "Thyroid nodule", "Carotid body tumour"],
    items: [
      { q: "Alfie, 6, has a smooth midline lump that rises when he sticks out his tongue.", a: 0, why: "A remnant of the thyroid's path from the <b>tongue base</b>. Check for a normal thyroid on ultrasound before removing it." },
      { q: "Brooke, 22, has a soft, non-tender cyst at the front edge of the sternocleidomastoid that swells with colds.", a: 1, why: "A <b>lateral</b> cyst in a young adult. In someone over 40, a new cystic neck lump is cancer until proven otherwise." },
      { q: "Garth, 63, smokes and drinks heavily. He has a hard, fixed node high in his neck, with ear pain and hoarseness.", a: 4, why: "Look for a primary in the <b>throat, mouth or larynx</b>, and do a fine needle aspirate." },
      { q: "Suki, 25, has painless rubbery nodes above her collarbone, night sweats and weight loss.", a: 3, why: "Supraclavicular nodes with <b>B symptoms</b> need an excisional or core biopsy to show the node's structure." }
    ], why: "Use position (midline or lateral), age and texture. Movement with swallowing suggests thyroid; movement with the tongue suggests a thyroglossal cyst." });

  sba("30", ND, "#management",
    "<p>Vera, 50, has a 7 mm thyroid nodule found on a neck CT done for trauma. TSH is normal, there are no enlarged nodes or risk factors, and ultrasound shows a purely cystic, smooth nodule.</p><p>What is the best plan?</p>",
    ["No biopsy; reassure her", "Fine needle aspiration", "Radioiodine uptake scan", "Hemithyroidectomy", "Levothyroxine to shrink it"],
    "Biopsy depends on <b>ultrasound pattern plus size</b>. A small, purely cystic nodule is benign, so sampling it only leads to overdiagnosis. An uptake scan is for a <b>low TSH</b>. Features that lower the threshold are solid and dark, irregular margins, taller than wide, and microcalcifications. Levothyroxine suppression isn't recommended. Fine needle aspiration is the usual next test only when size and pattern both reach the threshold.");

  sba("31", TH, "#hypo-differential",
    "<p>Odette, 45, has fatigue, TSH 18 mIU/L (0.3–4.0) and a low free T4. Her thyroid is slightly firm with no nodules and no enlarged nodes. She asks for a thyroid ultrasound \"to be safe\".</p><p>What is the best response?</p>",
    ["It isn't needed, because no nodule can be felt", "It is needed to confirm Hashimoto's thyroiditis", "It is needed to rule out cancer, as her TSH is high", "An uptake scan would be more useful", "It should be done yearly while she is on treatment"],
    "Hypothyroidism is a <b>functional</b> diagnosis made with TSH and free T4. Imaging a gland with no palpable nodule finds harmless spots and leads to needless biopsies (a Choosing Wisely point). A high TSH is not a sign of cancer on its own, and Hashimoto's needs no picture: antibodies can confirm it if there is doubt. An uptake scan is for <b>thyrotoxicosis</b> or a nodule with a low TSH. Start levothyroxine and recheck TSH in 6–8 weeks.");

  sba("32", PU, "#delayed",
    "<p>Jonah, 14½, is worried about being the shortest in his class. He grows 5 cm a year, his testes have just reached 4 mL and his bone age is 12. His father \"shot up\" at 17. His exam and sense of smell are normal.</p><p>What is the best advice?</p>",
    ["Reassure him and recheck in 6 months", "Order a karyotype and a pituitary MRI", "Start growth hormone", "Start an aromatase inhibitor", "Start lifelong testosterone"],
    "Testes of <b>4 mL mark the start of puberty</b>. A delayed bone age, a steady growth rate and a late father fit <b>constitutional delay</b>: he has more growing time left than his friends. If puberty stalls or he is very distressed, a short testosterone course can help. MRI is for low gonadotropins with anosmia, headache or other pituitary signs.");

  Q2.case({ id: id("33"), lec: PU, ref: "#central-peripheral", set: "clinical",
    stem: "<p>Ella, 6½, has had breast development for 8 months (Tanner 3). She has jumped from the 50th to the 90th percentile for height. Her exam is otherwise normal and she uses no creams or medications.</p>",
    parts: [
      { type: "pick", q: "Choose the 2 tests that best start the work-up.", options: ["Bone age X-ray", "Morning LH", "Prolactin", "Karyotype", "Random growth hormone", "Anti-Müllerian hormone"], a: [0, 1], why: "Bone age shows whether sex steroids are having a real effect. <b>LH</b> separates central (pubertal) from peripheral (suppressed). A random growth hormone level is uninterpretable, and karyotype is for delayed puberty." },
      { type: "sba", add: "<p>Her bone age is 9 and her LH is in the pubertal range. A brain MRI is normal.</p>", q: "What is the main physical reason to treat her?", options: ["To protect her adult height", "To lower her breast cancer risk", "To protect her later fertility", "To prevent early bone loss", "To prevent polycystic ovaries"], a: 0, why: "Estrogen first speeds growth, then <b>closes the growth plates early</b>, so a tall child becomes a short adult. A long-acting <b>GnRH agonist</b> given continuously switches off LH and FSH. Fertility is normal later. Distress at early periods is another reason to treat." }
    ], wrap: "Early puberty: bone age and LH first; pubertal LH means central; a continuous GnRH agonist preserves height." });
})();
