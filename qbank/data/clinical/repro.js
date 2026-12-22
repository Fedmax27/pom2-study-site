/* Clinical disease set: Female Reproductive. POM2 originals (2026-12): diagnosis, next step and treatment. */
(function () {
  const id = (n) => "clin-repro-" + n;
  const sba = (n, lec, ref, q, options, why) => Q2.sba({ id: id(n), lec, ref, set: "clinical", q, options, a: 0, why });
  const AM = "w4-amenorrhea", FE = "w4-fertilization-infertility", ST = "w4-sti-approach", EP = "w4-early-pregnancy-complications", AP = "w4-acute-pelvic-pain", VD = "w4-vaginal-discharge", CC = "w4-cervical-cancer-screening";
  const PB = "w5-post-menopausal-bleeding", PM = "w5-pelvic-mass", MN = "w5-menopause", BP = "w5-breast-pathology", BR = "w5-breast-problems", TE = "w5-teratogenesis", GT = "w5-early-pregnancy-pathology", FT = "w5-first-trimester-care", HT = "w5-hypertension-in-pregnancy", AC = "w5-antenatal-care";
  const PT = "w6-preterm-labour", SF = "w6-small-fetus", AH = "w6-antepartum-hemorrhage", AL = "w6-abnormal-labour", NN = "w6-neonatal-care", PP = "w6-postpartum-care";

  /* ---------------- gynecology */
  Q2.match({ id: id("01"), lec: AM, set: "clinical",
    q: "<p><b>No periods.</b> Pregnancy has been excluded in every patient. Choose the most likely diagnosis.</p>",
    options: ["Asherman syndrome", "Müllerian agenesis (MRKH)", "Primary ovarian insufficiency", "Functional hypothalamic amenorrhea", "Prolactinoma", "Polycystic ovary syndrome (PMOS)", "Sheehan syndrome"],
    items: [
      { q: "Kira, 17, has never had a period. Breasts and pubic hair are normal, the vagina is short, no uterus is seen and testosterone is in the female range.", a: 1, why: "Normal ovaries give normal breasts and hair, but the uterus never formed. A normal female testosterone separates it from androgen insensitivity. Check the <b>kidneys</b>." },
      { q: "Nadia, 32, has had no periods since a D&C for retained placenta. FSH and estradiol are normal, and a progestin challenge gives no bleed.", a: 0, why: "Scarring blocks the cavity while the hormones stay <b>normal</b>. Hysteroscopy both diagnoses and treats it." },
      { q: "Tess, 35, has hot flashes and 8 months without a period. FSH is 62 IU/L on two tests and estradiol is low.", a: 2, why: "High FSH before 40 means the <b>ovary</b> has failed. She needs hormone therapy until the usual age of menopause." },
      { q: "Ana, 38, hemorrhaged heavily at delivery 6 months ago. She couldn't breastfeed, is exhausted and cold, and has had no period.", a: 6, why: "The enlarged pituitary of pregnancy infarcts when BP falls. <b>Failure to lactate</b> is the early clue; check cortisol first." }
    ], why: "Localize amenorrhea: outflow tract, ovary (high FSH), or pituitary and hypothalamus (low or normal FSH)." });

  sba("02", MN, "#mht",
    "<p>Renee, 67, went through menopause at 51 and has no hot flashes or vaginal dryness. She has read that estrogen \"protects the heart and brain\" and asks to start hormone therapy.</p><p>What is the best advice?</p>",
    ["Hormone therapy isn't recommended for her", "Start a low-dose estrogen patch with progesterone", "Start oral estrogen for 5 years only", "Start it if her FSH is high", "Start it if her bone density is normal"],
    "Hormone therapy treats <b>symptoms</b>; it isn't used to prevent heart disease or dementia. Starting it after 60, or more than 10 years after menopause, brings more risk of <b>stroke, clots and coronary events</b> for no benefit to her. A patch lowers the clot risk but doesn't create a reason to treat. FSH is always high after menopause, so it adds nothing. Offer what does protect her: BP and lipid control, exercise, not smoking, and a fracture risk check.");

  sba("03", FE, "#ovulation",
    "<p>Farrah, 30, had eggs retrieved for IVF 5 days ago. She has rapid weight gain, a tense abdomen, vomiting and little urine. Hematocrit is 0.50 (0.36–0.46) and both ovaries are very large with ascites.</p><p>What is the main reason she is so unwell?</p>",
    ["Fluid leaking from her capillaries", "Bleeding from a torn ovary", "Infection of the ovaries", "A ruptured ectopic pregnancy", "Obstruction of both ureters"],
    "This is <b>ovarian hyperstimulation syndrome</b>. Ovarian VEGF makes capillaries leak, so blood concentrates (<b>high hematocrit</b>) while fluid fills the abdomen and chest. Bleeding would lower the hematocrit. The dangers are <b>clots</b>, kidney injury and breathing difficulty: give careful fluids and clot prevention, and drain tense ascites. People with polycystic ovaries are at highest risk.");

  sba("04", FE, "#rpl",
    "<p>Lydia, 31, has lost three pregnancies before 10 weeks. Lupus anticoagulant and anticardiolipin antibodies are positive on two tests 12 weeks apart. She has never had a clot and has just had a positive pregnancy test.</p><p>What should she take?</p>",
    ["Aspirin plus heparin", "Warfarin", "Prednisone plus aspirin", "Aspirin alone from 20 weeks", "A direct oral anticoagulant"],
    "This is <b>obstetric antiphospholipid syndrome</b>. Aspirin plus heparin from the first positive test improves the live-birth rate. Warfarin is teratogenic in the first trimester, and direct oral anticoagulants aren't used in pregnancy and work less well in this syndrome. She also needs clot prevention after delivery. Prednisone adds harm (diabetes, early membrane rupture) without clear benefit.");

  Q2.match({ id: id("05"), lec: ST, ref: "#comparison", set: "clinical",
    q: "<p><b>Genital ulcers.</b> For each patient, choose the most likely cause.</p>",
    options: ["Primary syphilis", "Genital herpes", "Chancroid", "Lymphogranuloma venereum", "Behçet disease", "Vulvar squamous cell carcinoma"],
    items: [
      { q: "Erin, 24, has a single painless ulcer with a firm, clean base and painless groin nodes.", a: 0, why: "A <b>painless</b>, firm chancre. It heals by itself but the infection goes on, so do serology and treat with penicillin." },
      { q: "Carla, 21, has fever, burning when she passes urine and clusters of small painful blisters and shallow ulcers.", a: 1, why: "A first episode of <b>herpes</b> is painful with systemic symptoms. Swab for PCR and start an antiviral without waiting." },
      { q: "Jo, 29, has a painful, ragged ulcer with a grey base after travel, and one tender groin node that is draining pus.", a: 2, why: "<i>Haemophilus ducreyi</i>: \"you <b>do cry</b> with ducreyi\". The ulcer is painful and the node suppurates." },
      { q: "Selin, 34, has recurrent painful mouth and genital ulcers, a past episode of uveitis, and negative infection tests.", a: 4, why: "Recurrent <b>oral and genital ulcers with uveitis</b> is Behçet disease, a vasculitis." }
    ], why: "Painless suggests syphilis or LGV; painful suggests herpes or chancroid. Test for syphilis and HIV in all." });

  sba("06", ST, "#syphilis",
    "<p>Bridget, 28, is treated with penicillin for secondary syphilis. Six hours later she has fever, chills, headache and a brighter rash. She has no wheeze, swelling or low BP.</p><p>What is the best management?</p>",
    ["Antipyretics, fluids and reassurance", "IM epinephrine", "Switch to doxycycline and label her allergic", "Repeat the penicillin dose now", "Blood cultures and IV vancomycin"],
    "This is a <b>Jarisch-Herxheimer reaction</b>, an inflammatory response to dying spirochetes. It starts within hours and settles within a day. It isn't an allergy, so don't label her: anaphylaxis would bring hives, wheeze or shock. In pregnancy the reaction can set off contractions, so those patients are watched closely. Doxycycline would be second-best treatment for no reason, and she would carry a false allergy label for life.");

  sba("07", ST, "#pid-presentation",
    "<p>Alicia, 23, has 5 days of pelvic pain and fever, and now sharp pain under her right ribs that is worse with breathing. She has cervical motion tenderness. Liver enzymes, chest X-ray and gallbladder ultrasound are normal.</p><p>What explains the rib pain?</p>",
    ["Perihepatitis", "Acute cholecystitis", "Pulmonary embolism", "Viral hepatitis", "Right lower lobe pneumonia"],
    "<b>Fitz-Hugh–Curtis syndrome</b> is inflammation around the liver from pelvic inflammatory disease: infection tracks up to the liver capsule, not the liver itself, so <b>enzymes are normal or nearly so</b>. Treat the pelvic infection, covering gonorrhea, chlamydia and anaerobes. Late \"violin string\" adhesions can be seen at laparoscopy. Cholecystitis would show on ultrasound. Pulmonary embolism also causes pain with breathing, so keep it in mind if she is breathless or hypoxic.");

  sba("08", VD, "#assessment",
    "<p>Paige, 19, is on day 4 of her period and uses tampons. She has a temperature of 39.6 °C, BP 82/46, vomiting, muscle pain and a diffuse sunburn-like rash.</p><p>What is the most likely diagnosis?</p>",
    ["Toxic shock syndrome", "Meningococcemia", "Pelvic inflammatory disease", "Stevens-Johnson syndrome", "Anaphylaxis"],
    "Fever, shock, vomiting, muscle pain and a <b>sunburn-like rash</b> while using tampons fit a staphylococcal toxin. Meningococcemia gives petechiae or purpura, Stevens-Johnson blisters the skin and mouth, and anaphylaxis brings hives without high fever. Give fluids, <b>remove the tampon</b>, and start an anti-staphylococcal drug plus <b>clindamycin</b>, which switches off toxin production. The palms and soles peel 1–2 weeks later.");

  sba("09", CC, "#natural-history",
    "<p>Teresa, 47, has never been screened. She has months of bleeding after sex, a hard cervical mass fixed to the pelvic wall and swelling of one leg. Her creatinine has doubled.</p><p>Why has her kidney function worsened?</p>",
    ["The tumour is obstructing her ureters", "Tumour deposits have replaced both kidneys", "She has hypercalcemia from bone disease", "HPV has caused glomerulonephritis", "Blood loss has reduced her cardiac output"],
    "Cervical cancer spreads <b>sideways</b> through the parametrium, trapping the ureters and causing hydronephrosis and kidney failure, a common cause of death from this cancer. Leg swelling reflects blocked lymphatics or veins. Hydronephrosis makes it at least stage III, treated with <b>chemoradiation</b> rather than surgery. Glomerulonephritis would give blood and protein in the urine and wouldn't explain the fixed mass.");

  sba("10", PB, "#carcinoma",
    "<p>Monique, 44, has endometrioid endometrial cancer. Her brother had colon cancer at 41 and her mother had endometrial cancer at 48.</p><p>What should be tested in the tumour?</p>",
    ["Mismatch repair proteins", "HER2 amplification", "Hormone receptors", "BRCA1 and BRCA2 variants", "HPV type 16"],
    "Young onset with colon and endometrial cancer in relatives suggests <b>Lynch syndrome</b>. Loss of mismatch repair proteins on staining leads to genetic testing. If confirmed, she and affected relatives need regular <b>colonoscopy</b>, and carriers can consider hysterectomy with removal of the ovaries after childbearing. BRCA links mainly to breast and ovarian cancer; receptor status guides treatment but doesn't explain the family history.");

  Q2.match({ id: id("11"), lec: PM, ref: "#sex-cord", set: "clinical",
    q: "<p><b>Ovarian masses.</b> For each patient, choose the most likely tumour.</p>",
    options: ["High-grade serous carcinoma", "Dysgerminoma", "Yolk sac tumour", "Granulosa cell tumour", "Sertoli-Leydig cell tumour", "Ovarian fibroma", "Mature cystic teratoma"],
    items: [
      { q: "Heidi, 26, has 6 months of deepening voice, facial hair, no periods and a solid ovarian mass.", a: 4, why: "Rapid <b>virilization</b> with a very high testosterone means a tumour, not polycystic ovaries." },
      { q: "Beth, 63, has postmenopausal bleeding, a thick endometrium, a solid ovarian mass and a high inhibin.", a: 3, why: "It makes <b>estrogen</b>, which thickens the endometrium, so sample the endometrium too." },
      { q: "Amy, 16, has a fast-growing solid mass and a very high alpha-fetoprotein.", a: 2, why: "<b>AFP</b> marks yolk sac tumours. LDH would point to dysgerminoma." },
      { q: "Ruth, 58, has a benign solid ovarian mass, ascites and a right pleural effusion that all clear after surgery.", a: 5, why: "<b>Meigs syndrome</b>: fibroma, ascites and pleural effusion. It mimics cancer but is cured by removal." }
    ], why: "Hormone effects and tumour markers often name the ovarian tumour before pathology does." });

  Q2.match({ id: id("12"), lec: BP, ref: "#presentation-sampling", set: "clinical",
    q: "<p><b>Breast disease.</b> For each patient, choose the most likely diagnosis.</p>",
    options: ["Fibroadenoma", "Phyllodes tumour", "Intraductal papilloma", "Inflammatory breast cancer", "Paget disease of the nipple", "Lactational mastitis", "Ductal carcinoma in situ"],
    items: [
      { q: "Diane, 52, has a red, swollen breast with orange-peel skin. Two courses of antibiotics have failed and there is no fever.", a: 3, why: "Tumour blocks the skin <b>lymphatics</b>. Mastitis that doesn't settle in a non-lactating woman needs imaging and a biopsy that includes skin." },
      { q: "Joy, 24, has a smooth, rubbery, very mobile 2 cm lump that hasn't changed in a year.", a: 0, why: "The commonest benign lump in young women. <b>Ultrasound</b> confirms it." },
      { q: "Marta, 48, has a smooth lump that has grown from 3 to 8 cm in 4 months.", a: 1, why: "It resembles a fibroadenoma but <b>grows fast</b> in an older patient. Excise it with clear margins." },
      { q: "Lynn, 60, has no lump. Screening mammography shows a cluster of fine, branching microcalcifications.", a: 6, why: "<b>Microcalcifications</b> without a mass are the usual presentation. Confirm with a stereotactic core biopsy." }
    ], why: "Every suspicious breast finding gets the triple test: exam, imaging and tissue." });

  sba("13", BR, "#genetics",
    "<p>Naomi, 38, carries a BRCA1 variant and has finished having children. She already has yearly breast MRI and mammography.</p><p>Which step would most reduce her risk of dying from ovarian cancer?</p>",
    ["Removing both tubes and ovaries", "Yearly CA-125 and pelvic ultrasound", "Taking tamoxifen", "Hysterectomy with the ovaries kept", "A yearly pelvic exam"],
    "There is <b>no effective screening</b> for ovarian cancer, so carriers are offered risk-reducing <b>salpingo-oophorectomy</b>, for BRCA1 usually between 35 and 40. The tubes must go too, since many serous cancers start there. It causes early menopause, so discuss hormone therapy. The pill also lowers ovarian risk, but less. Tamoxifen lowers breast risk, not ovarian risk. Yearly CA-125 and ultrasound find cancers too late to save lives.");

  /* ---------------- early pregnancy */
  Q2.match({ id: id("14"), lec: EP, ref: "#sa-types", set: "clinical",
    q: "<p><b>Bleeding in early pregnancy.</b> For each patient, choose the best diagnosis.</p>",
    options: ["Threatened abortion", "Inevitable abortion", "Incomplete abortion", "Missed abortion", "Ectopic pregnancy", "Complete hydatidiform mole", "Septic abortion"],
    items: [
      { q: "Ola, 27, at 9 weeks has light bleeding. The cervix is closed and ultrasound shows a fetal heartbeat.", a: 0, why: "Closed cervix and a live fetus: <b>most continue</b>. Reassure and follow; bed rest doesn't help." },
      { q: "Quinn, 34, at 10 weeks has heavy bleeding and cramps. The cervix is open, and no tissue has passed.", a: 1, why: "An <b>open cervix</b> with everything still inside means loss is certain." },
      { q: "Skye, 30, at 11 weeks has no bleeding, but her nausea has gone. Ultrasound shows an 8-week embryo with no heartbeat.", a: 3, why: "The embryo has died but nothing has passed and the cervix is closed." },
      { q: "Val, 22, has fever, foul discharge, a tender uterus and an open cervix a week after an unsafe procedure.", a: 6, why: "Infected retained tissue. Give broad-spectrum <b>IV antibiotics and empty the uterus</b> promptly." }
    ], why: "Three questions sort these: is the cervix open, has tissue passed, and is there a heartbeat?" });

  Q2.case({ id: id("15"), lec: GT, ref: "#gtd", set: "clinical",
    stem: "<p>Pilar, 41, at 11 weeks has bleeding, severe vomiting and a uterus the size of a 16-week pregnancy. BP is 150/96 and heart rate 118. β-hCG is over 300,000 IU/L, TSH is suppressed, and ultrasound shows a cystic, snowstorm pattern with no fetus.</p>",
    parts: [
      { type: "sba", q: "What best explains her heart rate and TSH?", options: ["hCG is stimulating the TSH receptor", "A pituitary adenoma is secreting TSH", "The mole contains working thyroid tissue", "TSH-receptor antibodies have appeared", "Vomiting has suppressed her pituitary"], a: 0, why: "hCG shares an alpha subunit with TSH and at very high levels <b>stimulates the thyroid</b>. Severe thyrotoxicosis raises the risk of surgery, so check and control it first. High BP before 20 weeks is another clue to a molar pregnancy." },
      { type: "sba", q: "What is the first-line treatment?", options: ["Suction evacuation of the uterus", "Methotrexate alone", "Expectant management", "Induction with oxytocin", "Serial ultrasound until 20 weeks"], a: 0, why: "Remove the tissue by <b>suction evacuation</b>, with blood available, and give Rh immune globulin if she is Rh negative. Induction risks bleeding and pushing tissue into the circulation. Methotrexate is for persistent disease." },
      { type: "sba", add: "<p>Her β-hCG falls for 5 weeks after evacuation, then rises over 3 weekly tests. A pregnancy is excluded.</p>", q: "What does this mean?", options: ["Gestational trophoblastic neoplasia", "The normal pattern before hCG reaches zero", "Benign retained placental tissue", "Early ovarian insufficiency", "Infection of the uterine lining"], a: 0, why: "A <b>plateau or rise</b> in hCG means persistent trophoblastic disease. Stage it (including a chest X-ray) and treat with chemotherapy; it is usually curable. She needs reliable contraception, because a new pregnancy would hide this signal." }
    ], wrap: "Molar pregnancy: evacuate, then follow hCG to zero with reliable contraception." });

  sba("16", FT, "#first-12-weeks",
    "<p>Hope, 25, at 13 weeks has vomited for 6 weeks and lost 9% of her weight. She has ketones in her urine and potassium 3.0 mmol/L. Today she is confused, unsteady and has jerky eye movements.</p><p>What must be given before any dextrose?</p>",
    ["IV thiamine", "IV ondansetron", "IV hydrocortisone", "IV magnesium sulfate", "Oral pyridoxine"],
    "Confusion, ataxia and eye signs are <b>Wernicke encephalopathy</b> from hyperemesis gravidarum. Dextrose uses up the last of her thiamine and can make it worse, so <b>thiamine comes first</b>. Then replace fluids and potassium and treat the vomiting. Check for twins and molar pregnancy, which raise hCG. Ondansetron helps the vomiting and pyridoxine helps mild nausea, but neither treats the brain. Wernicke is reversible early and permanent late.");

  /* ---------------- teratogens and infections */
  Q2.match({ id: id("17"), lec: TE, ref: "#examples", set: "clinical",
    q: "<p><b>Which exposure in pregnancy best explains each baby's findings?</b></p>",
    options: ["Valproate", "Lithium", "Isotretinoin", "ACE inhibitor", "Alcohol", "Warfarin", "Tetracycline"],
    items: [
      { q: "Baby Sam has a thin upper lip, smooth philtrum, short eye openings, a small head and poor growth.", a: 4, why: "The typical face of <b>fetal alcohol spectrum disorder</b>. No amount or timing is known to be safe." },
      { q: "Baby Finn has an open lumbar spine defect. His mother was treated for epilepsy.", a: 0, why: "Valproate has the highest <b>neural tube</b> risk of the common antiseizure drugs and also lowers IQ. Avoid it if pregnancy is possible." },
      { q: "Baby Noa had almost no amniotic fluid before birth, then kidney failure and underdeveloped lungs.", a: 3, why: "Blocking angiotensin II in the <b>second and third trimesters</b> shuts down fetal kidneys, so there is little fluid and the lungs don't grow." },
      { q: "Baby Rae has very small ears, a heart outflow defect and a small thymus. Her mother was treated for severe acne.", a: 2, why: "<b>Retinoids</b> disturb neural crest migration. Pregnancy tests and reliable contraception are required." }
    ], why: "Review medications before conception: many of these have safer alternatives." });

  Q2.match({ id: id("18"), lec: SF, ref: "#causes", set: "clinical",
    q: "<p><b>Congenital infection.</b> For each baby, choose the most likely organism.</p>",
    options: ["Cytomegalovirus", "Toxoplasma gondii", "Rubella virus", "Treponema pallidum", "Parvovirus B19", "Varicella zoster virus", "Group B Streptococcus"],
    items: [
      { q: "Growth-restricted, small head, enlarged liver and spleen, and calcifications around the ventricles.", a: 0, why: "CMV is the commonest congenital infection and a leading cause of childhood <b>hearing loss</b>." },
      { q: "Large head from hydrocephalus, inflamed retinas and calcifications scattered through the brain.", a: 1, why: "The toxoplasmosis triad. Sources are undercooked meat and cat litter." },
      { q: "Cataracts, a continuous heart murmur and deafness. The mother was never immunized.", a: 2, why: "<b>Eyes, heart (patent ductus) and ears</b>. The vaccine is live, so give it before or after pregnancy." },
      { q: "Swollen all over before birth with severe anemia. The mother teaches kindergarten and had sore joints and a rash.", a: 4, why: "Parvovirus kills red cell precursors, causing <b>hydrops</b>. Follow with middle cerebral artery Dopplers; transfusion in the womb can save the fetus." }
    ], why: "Calcification pattern, eyes, heart and hydrops separate the congenital infections." });

  /* ---------------- pregnancy complications */
  Q2.match({ id: id("19"), lec: HT, ref: "#classification", set: "clinical",
    q: "<p><b>High BP or abnormal liver tests in pregnancy.</b> Choose the best diagnosis for each patient.</p>",
    options: ["Chronic hypertension", "Gestational hypertension", "Preeclampsia", "HELLP syndrome", "Acute fatty liver of pregnancy", "Intrahepatic cholestasis of pregnancy"],
    items: [
      { q: "Cleo, 29, at 34 weeks has BP 148/94 on two visits, no symptoms, normal bloods and no protein in her urine.", a: 1, why: "New hypertension after 20 weeks with <b>no protein or organ involvement</b>. Watch closely, as some progress to preeclampsia." },
      { q: "Dee, 33, at 35 weeks has upper right abdominal pain, platelets 62 (150–400), high AST and LDH, and fragmented red cells.", a: 3, why: "<b>Hemolysis, elevated liver enzymes, low platelets</b>. Stabilize and deliver." },
      { q: "Uma, 31, at 36 weeks has intense itching of her palms and soles without a rash. Bile acids are high.", a: 5, why: "The risk is <b>stillbirth</b>. It rises with the bile acid level, so that level decides how early to deliver. Ursodeoxycholic acid may ease the itch." },
      { q: "Mina, 28, at 37 weeks has vomiting and confusion, with glucose 2.6 mmol/L, INR 2.4 and high ammonia.", a: 4, why: "<b>Low glucose, a high INR and encephalopathy</b> show the liver failing, which HELLP rarely does. Deliver urgently." }
    ], why: "BP, platelets, glucose, INR and bile acids separate these overlapping disorders." });

  Q2.case({ id: id("20"), lec: HT, ref: "#management", set: "clinical",
    stem: "<p>Jasmine, 30, had an uncomplicated birth 5 days ago. She comes to the ED with a severe headache and flashing lights. BP is 174/114, her reflexes are brisk, and she had normal BP all through pregnancy.</p>",
    parts: [
      { type: "sba", q: "What is the most likely diagnosis?", options: ["Postpartum preeclampsia", "Migraine with aura", "Post-dural puncture headache", "Tension-type headache", "Primary aldosteronism"], a: 0, why: "Preeclampsia can <b>first appear after birth</b>, up to 6 weeks. Severe-range BP with headache, visual symptoms and brisk reflexes is severe disease. A post-dural puncture headache is worse upright and wouldn't cause this BP." },
      { type: "pick", q: "Choose the 2 treatments she needs now.", options: ["IV labetalol", "IV magnesium sulfate", "Oral sumatriptan", "IM ergonovine", "Oral ramipril, then discharge", "An epidural blood patch"], a: [0, 1], why: "Lower severe BP quickly to prevent <b>stroke</b>, and give magnesium to prevent <b>seizures</b>. Sumatriptan and ergonovine constrict vessels and can raise BP. She needs admission, not discharge." },
      { type: "sba", add: "<p>On magnesium, she becomes drowsy. Her knee reflexes have gone and her respiratory rate is 8.</p>", q: "What should be given after stopping the infusion?", options: ["IV calcium gluconate", "IV naloxone", "IV labetalol", "IV furosemide", "IV flumazenil"], a: 0, why: "Lost reflexes come before respiratory arrest in <b>magnesium toxicity</b>. Stop it, support breathing and give calcium gluconate. Check kidney function, because magnesium is cleared by the kidneys." }
    ], wrap: "Severe headache and high BP in the 6 weeks after birth is preeclampsia until proven otherwise." });

  Q2.match({ id: id("21"), lec: AH, ref: "#compare", set: "clinical",
    q: "<p><b>Bleeding in late pregnancy.</b> For each patient, choose the most likely cause.</p>",
    options: ["Placenta previa", "Placental abruption", "Vasa previa", "Uterine rupture", "Bloody show", "Cervical ectropion"],
    items: [
      { q: "Iris, 32, at 33 weeks has painless bright red bleeding. The uterus is soft and the fetal heart rate is normal.", a: 0, why: "<b>Painless</b> bleeding with a soft uterus. Do an ultrasound before any vaginal exam." },
      { q: "Tara, 29, at 35 weeks uses cocaine. She has constant pain, a rigid tender uterus and scant dark bleeding.", a: 1, why: "A <b>hard, painful uterus</b>. Blood can hide behind the placenta, so visible loss underestimates the danger." },
      { q: "Lola, 34, bleeds slightly as her membranes rupture. Her vitals are normal, but the fetal heart rate drops at once.", a: 2, why: "The blood is <b>fetal</b>. The mother is well while the baby can bleed out in minutes: emergency cesarean." },
      { q: "Wren, 36, is labouring after a previous cesarean. She has sudden pain, contractions stop and the baby's head rises back up.", a: 3, why: "Loss of <b>station</b> with fetal distress after a previous cesarean means the scar has torn." }
    ], why: "Pain, uterine tone and who is unstable (mother or fetus) point to the cause." });

  sba("22", PT, "#pprom",
    "<p>Nell, 27, at 32 weeks ruptured her membranes 4 days ago. She now has a temperature of 38.7 °C, heart rate 116, a tender uterus and a fetal heart rate of 175.</p><p>What is the best management?</p>",
    ["IV antibiotics and delivery", "Latency antibiotics until 34 weeks", "Tocolysis until 34 weeks", "A second course of steroids, then wait", "Amnioinfusion and observation"],
    "Fever, a tender uterus and fast maternal and fetal heart rates after ruptured membranes mean <b>chorioamnionitis</b>. The infection can't be cleared with the fetus inside, so give broad-spectrum antibiotics and <b>deliver</b>, whatever the gestation. Vaginal birth is preferred; infection alone isn't a reason for cesarean. Latency antibiotics are for ruptured membranes <b>without</b> infection, and tocolysis is contraindicated here.");

  sba("23", AL, "#complications",
    "<p>During the birth of a large baby, the head delivers and then pulls back tightly against the perineum. Gentle traction doesn't free the shoulders.</p><p>After calling for help, what should be tried first?</p>",
    ["McRoberts with suprapubic pressure", "Firm fundal pressure with each push", "Strong downward traction on the head", "Pushing the head back for a cesarean", "Forceps applied to the head"],
    "The \"turtle sign\" means <b>shoulder dystocia</b>. The McRoberts manoeuvre (hips sharply flexed onto the abdomen) with suprapubic pressure frees most. <b>Never use fundal pressure</b>, which wedges the shoulder harder. Strong traction injures the brachial plexus (Erb palsy: arm turned in with the wrist flexed). Pushing the head back is a last resort. If McRoberts fails, move on to delivering the posterior arm or rotating the shoulders.");

  sba("24", AL, "#pph-management",
    "<p>Fiona, 31, has severe asthma and preeclampsia. After birth she bleeds heavily from a soft, boggy uterus despite massage and oxytocin. BP is 158/98.</p><p>Which drug is the safest next choice to contract her uterus?</p>",
    ["Misoprostol", "Carboprost", "Ergonovine", "Terbutaline", "Magnesium sulfate"],
    "Each second-line uterotonic has its own trap. <b>Carboprost</b> (prostaglandin F2α) constricts bronchi, so avoid it in <b>asthma</b>. <b>Ergonovine</b> constricts arteries, so avoid it in <b>hypertension or preeclampsia</b>. <b>Misoprostol</b> (prostaglandin E1) is safe with both. Terbutaline and magnesium <b>relax</b> the uterus. Give tranexamic acid early too, and move on to balloon tamponade or surgery if bleeding continues.");

  sba("25", AL, "#complications",
    "<p>Seconds after the placenta is pulled out with firm cord traction, Greta, 28, collapses with heavy bleeding. The fundus can't be felt in her abdomen, and a smooth round mass fills the vagina.</p><p>What is the priority?</p>",
    ["Push the uterus back into place at once", "Give more oxytocin before anything else", "Remove the mass as a prolapsed fibroid", "Transfuse her before touching the uterus", "Pack the vagina and call for imaging"],
    "This is <b>uterine inversion</b>. Shock can be worse than the visible blood loss because of vagal stretch. <b>Replace the uterus by hand immediately</b>, while resuscitating. Hold uterotonics until it is back in place, because a contracted uterus can't be returned; then give them to keep it there. A prolapsed fibroid looks similar, but the fundus would still be felt in the abdomen. Trying to remove the mass causes catastrophic bleeding.");

  sba("26", AL, "#complications",
    "<p>Moments after delivery, Kay, 37, becomes breathless and blue, her BP collapses and she has a seizure. Soon she is bleeding from every IV site.</p><p>What is the most likely diagnosis?</p>",
    ["Amniotic fluid embolism", "Eclampsia", "Uterine atony", "Local anesthetic toxicity", "Peripartum cardiomyopathy"],
    "Sudden <b>hypoxia, shock and then coagulopathy</b> during or just after labour is amniotic fluid embolism. It is a clinical diagnosis. Treatment is resuscitation, early massive transfusion and ICU care. Eclampsia causes seizures with <b>high</b> BP, and atony bleeds first and collapses later. Cardiomyopathy causes heart failure over days, without a clotting disorder.");

  Q2.match({ id: id("27"), lec: PP, ref: "#complications", set: "clinical",
    q: "<p><b>Unwell after birth.</b> For each patient, choose the most likely diagnosis.</p>",
    options: ["Endometritis", "Lactational mastitis", "Breast abscess", "Septic pelvic thrombophlebitis", "Peripartum cardiomyopathy", "Pulmonary embolism", "Postpartum thyroiditis"],
    items: [
      { q: "Orla, 30, 2 days after an emergency cesarean, has fever, a tender uterus and foul lochia.", a: 0, why: "<b>Cesarean after labour</b> is the main risk factor. Severe cases get IV clindamycin plus gentamicin." },
      { q: "Pia, 27, has a fever that persists after 4 days of proper antibiotics for a uterine infection. CT shows no collection.", a: 3, why: "Fever that <b>doesn't respond to antibiotics</b>, with no abscess, suggests an infected pelvic vein clot. Add anticoagulation." },
      { q: "Shona, 38, 3 weeks after having twins, can't lie flat. She has leg swelling, crackles and a third heart sound.", a: 4, why: "New <b>heart failure</b> late in pregnancy or in the months after. An echocardiogram shows a low ejection fraction." },
      { q: "Yara, 25, is breastfeeding. Mastitis hasn't improved after 3 days of antibiotics, and she has a fluctuant, tender lump.", a: 2, why: "Fluctuance means pus: confirm with ultrasound and <b>drain</b> it. She can keep breastfeeding." }
    ], why: "After birth, sort by system: uterus, breast, veins, heart. Don't dismiss breathlessness as tiredness." });

  Q2.match({ id: id("28"), lec: NN, ref: "#transition", set: "clinical",
    q: "<p><b>Newborns with breathing difficulty.</b> Choose the most likely cause.</p>",
    options: ["Respiratory distress syndrome", "Transient tachypnea of the newborn", "Meconium aspiration syndrome", "Early-onset sepsis or pneumonia", "Congenital diaphragmatic hernia", "Cyanotic heart disease"],
    items: [
      { q: "Born at 29 weeks without antenatal steroids. Grunting from birth, with a ground-glass chest X-ray.", a: 0, why: "Lack of <b>surfactant</b>. Give breathing support and surfactant; antenatal steroids help prevent it." },
      { q: "Born at 38 weeks by planned cesarean without labour. Breathing fast but comfortable, with fluid in the fissures; better in a day.", a: 1, why: "Slow clearance of <b>lung fluid</b>, typical after cesarean without labour." },
      { q: "Born at term after 26 hours of ruptured membranes. Mother was febrile. Now floppy, cool and grunting.", a: 3, why: "Take cultures and start <b>ampicillin and gentamicin</b> at once. Group B strep and E. coli lead the list." },
      { q: "Born at term, very blue, with a sunken abdomen and bowel sounds heard in the left chest.", a: 4, why: "Bowel in the chest stops the lung growing. <b>Intubate and avoid bag-mask</b> breaths, which inflate the bowel." }
    ], why: "Gestation, mode of delivery and maternal fever predict the cause before the X-ray does." });

  /* ---------------- infertility, menopause, first periods, safety at home (weaker areas on Progress Test 1) */
  Q2.match({ id: id("29"), lec: FE, ref: "#workup", set: "clinical",
    q: "<p><b>Why can't these couples conceive?</b> Each has tried for over a year. Choose the most likely cause.</p>",
    options: ["Anovulation from polycystic ovary syndrome (PMOS)", "Tubal damage", "Diminished ovarian reserve", "Testosterone use", "Absent vas deferens", "Testicular failure", "Endometriosis"],
    items: [
      { q: "Gabe, 32, is very muscular with small testes. He has no sperm, and his LH and FSH are almost undetectable.", a: 3, why: "Outside androgen shuts down <b>LH and FSH</b>, so the testes stop making sperm. Stopping it usually restores fertility over months." },
      { q: "Ivan, 29, has recurrent chest infections, normal testes, no sperm and a very low semen volume. FSH is normal.", a: 4, why: "<b>Cystic fibrosis</b> variants cause a missing vas deferens. Sperm are made and can be retrieved; test the partner too." },
      { q: "Lucia, 30, has regular ovulatory cycles and painless periods. She had chlamydia at 19, and her partner's semen is normal.", a: 1, why: "Infection scars the tubes silently. Check with a <b>hysterosalpingogram</b>; the risk of ectopic pregnancy is also higher." },
      { q: "Reem, 28, has a period every 2–3 months, acne and facial hair. Her partner's semen is normal.", a: 0, why: "She isn't ovulating. After healthy-weight advice, <b>letrozole</b> is first-line." }
    ], why: "Work through eggs, tubes, uterus and sperm in parallel; test both partners from the start." });

  sba("30", AM, null,
    "<p>Leila, 14, has never had a period. She has had cramping lower abdominal pain for a few days each month since the spring, and now can't pass urine. Breasts and pubic hair are Tanner 4. A bluish membrane bulges at the vaginal opening.</p><p>What is the treatment?</p>",
    ["Surgical opening of the hymen", "A combined contraceptive pill", "Pulsatile GnRH", "Needle drainage in the clinic", "Estrogen cream for 6 weeks"],
    "Normal puberty with <b>monthly pain but no bleeding</b> means blood is trapped: imperforate hymen with hematocolpos, here compressing the urethra. A hymenectomy cures it. Simple needle drainage invites infection and refilling. A transverse vaginal septum looks similar but isn't blue and bulging. The hormones are normal, so hormone treatment misses the problem. The pill would only hide the pain, and pulsatile GnRH treats hypothalamic failure, where breasts wouldn't have developed.");

  sba("31", MN, "#mht",
    "<p>Carol, 52, has severe hot flashes 9 months after a hysterectomy with removal of both ovaries for fibroids. She has no history of cancer, clots, stroke or heart disease.</p><p>Which treatment is most appropriate?</p>",
    ["Estrogen alone", "Estrogen plus a progestogen", "A progestogen-releasing IUD", "Vaginal estrogen only", "Raloxifene"],
    "The progestogen in hormone therapy is there only to <b>protect the endometrium</b>. With no uterus she doesn't need it, and estrogen alone carries less breast risk. Vaginal estrogen treats local dryness, not hot flashes. Raloxifene makes flashes <b>worse</b>. If she had raised clot risk or triglycerides, a transdermal route would be preferred. A progestogen alone eases flashes a little but is second choice.");

  sba("32", MN, "#perimenopause",
    "<p>Tamara, 47, has had irregular periods and hot flashes for 6 months. Her last period was 9 weeks ago. She asks whether she can stop using contraception, and for a \"menopause blood test\".</p><p>What is the best response?</p>",
    ["Do a pregnancy test and continue contraception", "Check FSH and stop contraception if it is high", "Stop now, as hot flashes show ovulation has ended", "Check estradiol and AMH, then decide", "Stop once she has gone 3 months without a period"],
    "She is <b>perimenopausal</b>, and ovulation still happens unpredictably. FSH swings from day to day, so it can't confirm menopause or prove she is infertile. The diagnosis at her age is clinical: <b>12 months without a period</b>. Many guidelines advise contraception for 2 years after the last period if under 50, and for 1 year if over 50.");

  sba("33", FT, "#first-12-weeks",
    "<p>Bianca, 26, at 14 weeks has bruises on her abdomen and forearms that she says came from a fall. It is her third visit for injuries. Her partner answers for her and won't leave the room.</p><p>What is the best next step?</p>",
    ["Arrange to speak with her alone", "Ask her about abuse with her partner present", "Confront her partner about the bruises", "Call the police without telling her", "Give her a shelter leaflet as they leave together"],
    "The injury pattern, repeat visits and a <b>controlling partner</b> suggest intimate partner violence, which can start or escalate in pregnancy. See her <b>alone</b> (for example, for a routine urine sample or exam), ask directly without judgment, assess immediate safety and offer a plan. Asking her, confronting her partner or handing over a leaflet while they are together can increase her danger. A competent adult decides about police, but children at risk must be reported.");
})();
