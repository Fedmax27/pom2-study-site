# Sources for the clinical disease set

Every answer and explanation in `qbank/data/clinical/` was checked against at least one source on 2026-12-22. Claude did the checking; no clinician has reviewed the set.

- **Lecture page** means the site's page for the lecture that the question belongs to (its `lec` value).
- **Merck Manual** and **MSD Manual** mean the Professional edition, with the topic to search for.
- **AAFP** means *American Family Physician*, with the year and first page.
- DOI and PubMed links were found through PubMed. For some papers only the abstract was read.

Add a row here for every new clinical question, and update the row when an answer changes.

## Endocrine

| Question | Topic | Checked against |
|---|---|---|
| clin-endo-01 | What type of diabetes | AAFP 2022, p. 162 (MODY); Merck Manual: diabetes (LADA); [Chronic pancreatitis and type 3c diabetes, 2017](https://doi.org/10.1017/S0029665117001045); [ACG hemochromatosis guideline, 2019](https://doi.org/10.14309/ajg.0000000000000315) |
| clin-endo-02 | Diabetes complications | [ACG gastroparesis guideline, 2022](https://doi.org/10.14309/ajg.0000000000001874); Patient.info (diabetic amyotrophy); AAFP 2018, p. 594 (Charcot foot); Merck Manual: third nerve palsy |
| clin-endo-03 | DKA and potassium | Merck Manual: diabetic ketoacidosis |
| clin-endo-04 | Complication during DKA treatment | [StatPearls 28521](https://www.statpearls.com/point-of-care/28521) |
| clin-endo-05 | Sulfonylurea hypoglycemia | Lecture page; emDocs (sulfonylurea toxicity); [Octreotide against dextrose, 1993](https://doi.org/10.1210/jcem.76.3.8445035) |
| clin-endo-06 | Causes of thyrotoxicosis | Lecture page; AAFP 2021, p. 609; Merck Manual: hyperthyroidism |
| clin-endo-07 | Methimazole side effect | Lecture page; [ATA hyperthyroidism guideline, 2016](https://doi.org/10.1089/thy.2016.0229) |
| clin-endo-08 | Thyroid storm | LITFL; Merck Manual: thyroid storm |
| clin-endo-09 | Myxedema coma | Merck Manual: hypothyroidism; [StatPearls 25498](https://www.statpearls.com/point-of-care/25498) |
| clin-endo-10 | Hypothyroidism with Addison disease | Lecture page; AAFP 2007, p. 667; [Candrina 1987, reversible high TSH](https://doi.org/10.1007/BF03348185); [Stryker 1985, the same](https://doi.org/10.1016/0002-9343(85)90022-1) |
| clin-endo-11 | Non-thyroidal illness | Merck Manual: euthyroid sick syndrome |
| clin-endo-12 | Radioiodine and eye disease | Lecture page; Merck Manual: hyperthyroidism; [ATA hyperthyroidism guideline, 2016](https://doi.org/10.1089/thy.2016.0229) |
| clin-endo-13 | Thyroid cancers | Lecture page; Merck Manual: thyroid cancers; [Papillary cancer cytology, 2009](https://doi.org/10.1002/dc.21091) |
| clin-endo-14 | Causes of high calcium | Lecture page; Merck Manual: hypercalcemia |
| clin-endo-15 | Hungry bone syndrome | [StatPearls 79790](https://www.statpearls.com/point-of-care/79790) |
| clin-endo-16 | Low calcium after thyroidectomy | Lecture page |
| clin-endo-17 | Reading a bone profile | Lecture page; [Merck Manual: chronic kidney disease](https://www.merckmanuals.com/professional/nephrology/chronic-kidney-disease/chronic-kidney-disease) |
| clin-endo-18 | Preventing steroid osteoporosis | [ACR guideline, 2022](https://doi.org/10.1002/art.42646) |
| clin-endo-19 | Adrenal diseases | Lecture page; Merck Manual: adrenal disorders; [Ectopic ACTH series, 1985](https://doi.org/10.1016/s0002-9610(85)80085-4); [Ectopic ACTH case, 2021](https://doi.org/10.1186/s12902-021-00755-0) |
| clin-endo-20 | Adrenal insufficiency | Lecture page; Merck Manual: Addison disease |
| clin-endo-21 | Primary aldosteronism | Lecture page; Merck Manual: primary aldosteronism |
| clin-endo-22 | AVP deficiency after surgery | Merck Manual: diabetes insipidus |
| clin-endo-23 | SIADH | Merck Manual: SIADH, hyponatremia |
| clin-endo-24 | Acromegaly | Merck Manual: acromegaly |
| clin-endo-25 | Delayed puberty | Lecture page; Merck Manual: delayed puberty |
| clin-endo-26 | Early puberty | Lecture page; Merck Manual: precocious puberty |
| clin-endo-27 | Turner syndrome | [Turner syndrome guideline, 2024 (R4.7, R4.9)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11759048/) |
| clin-endo-28 | Cushing syndrome in a child | Lecture page; Merck Manual: Cushing syndrome; [Growth in children with obesity, 2021](https://doi.org/10.1016/j.eclinm.2021.100977) |
| clin-endo-29 | Neck lumps | Merck Manual: neck mass; [Thyroglossal duct cyst review, 2022](https://doi.org/10.3390/diseases10010007); [Adult neck mass guideline, 2017](https://doi.org/10.1177/0194599817722550); [Ear pain in head and neck cancer, 2003](https://doi.org/10.1097/01.coc.0000091357.08692.86) |
| clin-endo-30 | Small thyroid nodule | Merck Manual: thyroid nodules |
| clin-endo-31 | Hypothyroidism | Lecture page |
| clin-endo-32 | Constitutional delay | Lecture page; Merck Manual: delayed puberty |
| clin-endo-33 | Central precocious puberty | Lecture page; Merck Manual: precocious puberty |

## Reproductive

| Question | Topic | Checked against |
|---|---|---|
| clin-repro-01 | Causes of amenorrhea | Lecture page; Merck Manual: amenorrhea |
| clin-repro-02 | Hormone therapy after 60 | Lecture page; Merck Manual: menopause |
| clin-repro-03 | Ovarian hyperstimulation | CFAS guideline (ovarian hyperstimulation); [Le Gouez 2011, OHSS review](https://doi.org/10.1016/j.annfar.2010.11.026) |
| clin-repro-04 | Recurrent pregnancy loss | Lecture page; Merck Manual: antiphospholipid syndrome |
| clin-repro-05 | Genital ulcers | Lecture page; Merck Manual: syphilis, chancroid; [Behçet criteria, 1990](https://pubmed.ncbi.nlm.nih.gov/1970380/) |
| clin-repro-06 | Jarisch-Herxheimer reaction | Merck Manual: syphilis |
| clin-repro-07 | Pelvic inflammatory disease | Lecture page |
| clin-repro-08 | Toxic shock syndrome | Merck Manual: toxic shock syndrome |
| clin-repro-09 | Cervical cancer | Merck Manual: cervical cancer |
| clin-repro-10 | Lynch syndrome | Lecture page |
| clin-repro-11 | Ovarian tumours | Lecture page; [StatPearls 24920](https://www.statpearls.com/point-of-care/24920); [Sertoli-Leydig tumours, 2017](https://doi.org/10.1016/j.humpath.2016.09.005); [Granulosa cell tumour review, 2021](https://doi.org/10.3390/medicina57080829) |
| clin-repro-12 | Breast disease | Lecture page; Merck Manual: breast disorders; breast360.org |
| clin-repro-13 | BRCA1 | [BRCA and ovarian cancer review, 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC5836089/); Merck Manual: ovarian cancer |
| clin-repro-14 | Early pregnancy bleeding | Lecture page |
| clin-repro-15 | Molar pregnancy | Lecture page; Merck Manual: gestational trophoblastic disease |
| clin-repro-16 | Wernicke encephalopathy | Merck Manual: Wernicke encephalopathy; [Wernicke in hyperemesis, systematic review 2019](https://doi.org/10.1016/j.ejogrb.2019.03.006) |
| clin-repro-17 | Teratogens | Lecture page; University of Hawaii pediatrics text (teratogens); [Lammer 1985, isotretinoin](https://doi.org/10.1056/NEJM198510033131401) |
| clin-repro-18 | Congenital infections | Lecture page; Merck Manual: congenital CMV, congenital toxoplasmosis; [Fifth disease in pregnancy, 2009](https://pmc.ncbi.nlm.nih.gov/articles/PMC2793222/) |
| clin-repro-19 | Liver and BP disorders | Merck Manual: preeclampsia, liver disorders in pregnancy; [CMAJ, cholestasis of pregnancy 2022](https://doi.org/10.1503/cmaj.220334); [Acute fatty liver of pregnancy, 2024](https://doi.org/10.1097/CLD.0000000000000145) |
| clin-repro-20 | Postpartum preeclampsia | Lecture page; Merck Manual: preeclampsia |
| clin-repro-21 | Bleeding in late pregnancy | Lecture page |
| clin-repro-22 | Chorioamnionitis | MSD Manual: intra-amniotic infection |
| clin-repro-23 | Shoulder dystocia | Merck Manual: shoulder dystocia |
| clin-repro-24 | Uterotonics | Lecture page |
| clin-repro-25 | Uterine inversion | Merck Manual: inverted uterus |
| clin-repro-26 | Amniotic fluid embolism | Merck Manual: amniotic fluid embolism |
| clin-repro-27 | Unwell after birth | Lecture page; Merck Manual: postpartum complications; Cleveland Clinic J Med 2009 |
| clin-repro-28 | Newborn breathing difficulty | AAFP 2015, p. 994; [Merck Manual: diaphragmatic hernia](https://www.merckmanuals.com/professional/pediatrics/congenital-gastrointestinal-anomalies/diaphragmatic-hernia) |
| clin-repro-29 | Causes of infertility | Lecture page |
| clin-repro-30 | Imperforate hymen | Lecture page; ACOG Committee Opinion 780; Merck Manual: amenorrhea; [Wong 2019, infection after a small incision](https://doi.org/10.1016/j.jpag.2019.04.002) |
| clin-repro-31 | Estrogen after hysterectomy | Merck Manual: menopause |
| clin-repro-32 | Perimenopause | Merck Manual: menopause; GPnotebook |
| clin-repro-33 | Violence in pregnancy | [Intimate partner violence in pregnancy, 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC6067906/) |

## MSK

| Question | Topic | Checked against |
|---|---|---|
| clin-msk-01 | Salter-Harris type I | Lecture page; [Pediatric distal radius fractures, 2017](https://pubmed.ncbi.nlm.nih.gov/28594521/); [Boutis 2016, ankle MRI study](https://doi.org/10.1001/jamapediatrics.2015.4114) |
| clin-msk-02 | Salter-Harris type V | Lecture page; Merck Manual: pediatric physeal fractures |
| clin-msk-03 | Slipped capital femoral epiphysis | AAFP 2017, p. 779 |
| clin-msk-04 | Supracondylar fracture | Lecture page; University of Virginia supracondylar algorithm |
| clin-msk-05 | Child abuse | Canadian Paediatric Society statement |
| clin-msk-06 | Leukemia with a limp | [Leukemic arthritis against JIA, 2023](https://doi.org/10.1186/s12969-023-00836-5) |
| clin-msk-07 | Kawasaki disease | AAFP 2015, p. 365; [Live vaccines after IVIG, 2023](https://doi.org/10.1111/jpc.16484) |
| clin-msk-08 | Who needs high-dose prednisone | Lecture page |
| clin-msk-09 | Giant cell arteritis | Lecture page; Merck Manual: giant cell arteritis |
| clin-msk-10 | Vasculitis types | Lecture page; Merck Manual: vasculitis |
| clin-msk-11 | Scleroderma renal crisis | Lecture page; Merck Manual: systemic sclerosis |
| clin-msk-12 | Pulmonary hypertension in scleroderma | Lecture page; Merck Manual: systemic sclerosis |
| clin-msk-13 | Antiphospholipid syndrome | Lecture page; Merck Manual: antiphospholipid syndrome |
| clin-msk-14 | Lupus nephritis | Merck Manual: lupus nephritis |
| clin-msk-15 | Anti-Ro in pregnancy | Lecture page; [ACR reproductive health guideline, 2020](https://doi.org/10.1002/acr.24130) |
| clin-msk-16 | Weak or sore muscles | Lecture page; [Steroid myopathy, 2006](https://pubmed.ncbi.nlm.nih.gov/16482920/); [Hypothyroid myopathy, 2025](https://doi.org/10.1007/s10238-025-01828-3) |
| clin-msk-17 | Raynaud phenomenon | Lecture page |
| clin-msk-18 | Neck fracture in ankylosing spondylitis | Lecture page; [Fatal neck fracture case, 2009](https://doi.org/10.1136/bcr.12.2008.1400); [Glace 2011, fractures in a fused spine](https://doi.org/10.1016/j.revmed.2010.10.356) |
| clin-msk-19 | Spondyloarthritis | Lecture page |
| clin-msk-20 | Neck instability in RA | Merck Manual: rheumatoid arthritis |
| clin-msk-21 | Felty syndrome | Merck Manual: rheumatoid arthritis |
| clin-msk-22 | RA drugs before pregnancy | [ACR reproductive health guideline, 2020](https://doi.org/10.1002/acr.24130) |
| clin-msk-23 | Löfgren syndrome | [StatPearls 24404](https://www.statpearls.com/point-of-care/24404) |
| clin-msk-24 | Gout flare on allopurinol | Lecture page |
| clin-msk-25 | Early pseudogout | Lecture page |
| clin-msk-26 | Deep hand infection | Lecture page |
| clin-msk-27 | Necrotizing fasciitis | Merck Manual: necrotizing soft tissue infection |
| clin-msk-28 | Spinal cord compression | [Metastatic cord compression review, 2014](https://doi.org/10.7861/clinmedicine.14-5-542); [Groen 2001, pain worse lying down](https://pubmed.ncbi.nlm.nih.gov/11723757/) |
| clin-msk-29 | Multiple myeloma | Merck Manual: multiple myeloma |
| clin-msk-30 | Bone tumours | Merck Manual: bone tumours |
| clin-msk-31 | Fat embolism | [Fat embolism case and review, 2024](https://doi.org/10.1016/j.radcr.2024.10.126); [Fat embolism review, 2025](https://doi.org/10.7759/cureus.96136) |

## Neuro

| Question | Topic | Checked against |
|---|---|---|
| clin-neuro-01 | Bell's palsy | Lecture page; Merck Manual: facial nerve palsy; AAFP 2023 (Bell palsy) |
| clin-neuro-02 | Mimics of Bell's palsy | Lecture page; Merck Manual: facial nerve palsy; [Ramsay Hunt treatment, 2022](https://doi.org/10.1097/MAO.0000000000003582) |
| clin-neuro-03 | Trigeminal neuralgia | [Merck Manual: trigeminal neuralgia](https://www.merckmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/trigeminal-neuralgia); [EAN guideline, 2019](https://doi.org/10.1111/ene.13950) |
| clin-neuro-04 | Visual field loss | Lecture page |
| clin-neuro-05 | Sudden vision loss | Lecture page; Merck Manual: acute vision loss |
| clin-neuro-06 | Tension headache | Lecture page; [Medication overuse headache, 2021](https://doi.org/10.4103/0028-3886.315981) |
| clin-neuro-07 | Migraine attack | Lecture page; Merck Manual: migraine |
| clin-neuro-08 | Migraine with angina | Lecture page; Merck Manual: migraine |
| clin-neuro-09 | Subarachnoid hemorrhage | Merck Manual: subarachnoid hemorrhage |
| clin-neuro-10 | Myasthenia gravis | [Merck Manual: myasthenia gravis](https://www.merckmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/myasthenia-gravis); [International guidance, 2020](https://doi.org/10.1212/WNL.0000000000011124); [Myasthenia review, 2009 (thymoma rate)](https://doi.org/10.1586/14737175.9.3.351); [Gummi 2019, triggers](https://doi.org/10.1002/mus.26689) |
| clin-neuro-11 | Lambert-Eaton syndrome | [Lambert-Eaton review, 2018](https://doi.org/10.1016/j.ncl.2018.01.008) |
| clin-neuro-12 | Rapid weakness | Lecture page; [CDC botulism guideline, 2021](https://doi.org/10.15585/mmwr.rr7002a1); [Miller Fisher syndrome, 2012](https://doi.org/10.1055/s-0033-1334470); [Thyrotoxic paralysis, 2005](https://doi.org/10.1016/S0025-6196(11)62965-0) |
| clin-neuro-13 | CIDP or Guillain-Barré | [EAN/PNS Guillain-Barré guideline, 2023](https://doi.org/10.1111/ene.16073); [Guillain-Barré review, 2026](https://doi.org/10.1212/cont.0000000000001764); [CIDP guideline review, 2025](https://doi.org/10.11477/mf.188160960770010029) |
| clin-neuro-14 | Charcot-Marie-Tooth disease | [Merck Manual: hereditary neuropathies](https://www.merckmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/hereditary-neuropathies); [Toxic drugs in CMT, 2023](https://doi.org/10.1111/jns.12566) |
| clin-neuro-15 | Duchenne muscular dystrophy | [Merck Manual: Duchenne and Becker](https://www.merckmanuals.com/professional/pediatrics/inherited-muscular-disorders/duchenne-muscular-dystrophy-and-becker-muscular-dystrophy); [CK testing in late walkers, 2014](https://doi.org/10.1016/j.jpeds.2014.07.006) |
| clin-neuro-16 | Syringomyelia | Lecture page; [Syringomyelia review, 2022](https://doi.org/10.1007/s10067-022-06332-7) |
| clin-neuro-17 | B12 and nitrous oxide | Lecture page; [Nitrous oxide case, 2023](https://doi.org/10.12890/2023_003765) |
| clin-neuro-18 | Neuromyelitis optica | [Merck Manual: NMOSD](https://www.merckmanuals.com/professional/neurologic-disorders/demyelinating-disorders/neuromyelitis-optica-spectrum-disorder-nmosd); [International criteria, 2015](https://doi.org/10.1212/WNL.0000000000001729) |
| clin-neuro-19 | Optic neuritis | [Optic Neuritis Treatment Trial, 1992](https://doi.org/10.1056/NEJM199202273260901) |
| clin-neuro-20 | Childhood epilepsy syndromes | Lecture page; [Absence epilepsy trial, 2010](https://doi.org/10.1056/NEJMoa0902014); [Juvenile myoclonic epilepsy, 2019](https://doi.org/10.1007/s40263-018-00602-2); [Infantile spasms treatment, 2023](https://doi.org/10.1002/epi4.12703) |
| clin-neuro-21 | Epilepsy and pregnancy | Lecture page; [Juvenile myoclonic epilepsy, 2019](https://doi.org/10.1007/s40263-018-00602-2) |
| clin-neuro-22 | Functional seizures | [Nonepileptic events review, 2013](https://doi.org/10.1212/01.CON.0000431399.69594.de); [Seizure signs meta-analysis, 2022](https://doi.org/10.1212/CPJ.0000000000001170); [Prolactin in seizures, 2016](https://doi.org/10.1212/CPJ.0000000000000232) |
| clin-neuro-23 | Neurocutaneous syndromes | Merck Manual: [neurofibromatosis](https://www.merckmanuals.com/professional/pediatrics/neurocutaneous-syndromes/neurofibromatosis), [tuberous sclerosis](https://www.merckmanuals.com/professional/pediatrics/neurocutaneous-syndromes/tuberous-sclerosis-complex-tsc), [Sturge-Weber](https://www.merckmanuals.com/professional/pediatrics/neurocutaneous-syndromes/sturge-weber-syndrome); [BP in NF1, 2021](https://doi.org/10.1007/s00431-021-04144-6) |
| clin-neuro-24 | Normal pressure hydrocephalus | [Hydrocephalus review, 2022](https://doi.org/10.1590/0004-282X-ANP-2022-S118) |
| clin-neuro-25 | Dementia with Lewy bodies | [DLB Consortium criteria, 2017](https://doi.org/10.1212/WNL.0000000000004058) |
| clin-neuro-26 | Wilson disease | [Merck Manual: Wilson disease](https://www.merckmanuals.com/professional/nutritional-disorders/mineral-deficiency-and-toxicity/wilson-disease) |
| clin-neuro-27 | Essential tremor | Lecture page |
| clin-neuro-28 | Acute dystonic reaction | [StatPearls 30350](https://www.statpearls.com/point-of-care/30350); [Metoclopramide dystonia case](https://doi.org/10.7916/D87P8ZS1) |
| clin-neuro-29 | Restless legs syndrome | American Academy of Sleep Medicine guideline, 2025 |
| clin-neuro-30 | Vertigo | Lecture page; [HINTS study, 2009](https://doi.org/10.1161/STROKEAHA.109.551234) |
| clin-neuro-31 | Sudden hearing loss | Lecture page |
| clin-neuro-32 | Brain abscess | Lecture page; [ESCMID guideline, 2024](https://doi.org/10.1016/j.cmi.2023.08.016) |
| clin-neuro-33 | Cerebellar hemorrhage | Merck Manual: intracerebral hemorrhage |
