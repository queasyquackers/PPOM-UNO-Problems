// SET B - board-style items on the same lecture. File: Test_GI31_Boards.js
const Test_GI31_Boards = [
  {
    "id": 1,
    "category": "Metabolism: Fed State",
    "questionText": "A 34-year-old man comes to the office because of steady weight gain over the past year. He has been eating large amounts of bread and sweets but very little fat. Physical examination shows central obesity and no other abnormalities. Which of the following changes in his liver after meals best explains his weight gain?",
    "options": [
      {
        "text": "Increased uptake of fatty acids by mitochondria",
        "explanation": "Incorrect. Oxidation would use fat, and malonyl CoA blocks this uptake after his meals. This would be the correct answer if he had been fasting for 2 days and was losing weight."
      },
      {
        "text": "Increased release of ketone bodies",
        "explanation": "Incorrect. Ketone bodies form when insulin is low, but his frequent sweets keep insulin high. This would be the correct answer if he had untreated type 1 diabetes with weight loss and fruity breath."
      },
      {
        "text": "Increased carboxylation of acetyl CoA",
        "explanation": "Correct. His excess carbohydrate is converted to pyruvate and then acetyl CoA. After meals, insulin activates acetyl CoA carboxylase, and the malonyl CoA formed is built into fatty acids stored as triglycerides. Mitochondrial fatty acid uptake is less likely because malonyl CoA inhibits it in this fed state."
      },
      {
        "text": "Decreased activity of the pentose phosphate pathway",
        "explanation": "Incorrect. Less NADPH would limit fat synthesis, which does not fit his fat gain. This would be the correct answer if he had an inherited enzyme defect with hemolysis after oxidant drugs."
      },
      {
        "text": "Decreased export of mitochondrial citrate",
        "explanation": "Incorrect. Less export would deprive the cytosol of acetyl CoA and limit fat gain. This would be the correct answer if he had an inherited loss of the citrate transporter."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Key takeaway: Excess carbohydrate becomes stored fat because insulin drives malonyl CoA formation in the liver.",
    "lectureSource": "GI31: Fatty Acid Synthesis",
    "pdfLecture": "GI31",
    "pdfPage": 9,
    "pdfQuote": "Regulation of Acetyl CoA Carboxylase"
  },
  {
    "id": 2,
    "category": "Biochemistry: Substrates and Cofactors",
    "questionText": "A 56-year-old woman with hyperlipidemia enters a trial of an oral drug that inhibits the liver enzyme that splits citrate. She continues her usual high-carbohydrate diet. Laboratory studies after 12 weeks show reduced hepatic fat synthesis. Concentration of which of the following is most likely to be decreased in her hepatocyte cytosol?",
    "options": [
      {
        "text": "Acetyl CoA",
        "explanation": "Correct. Citrate carries acetyl groups out of mitochondria, and citrate lyase releases them as cytosolic acetyl CoA. Blocking the enzyme lowers this precursor, so less malonyl CoA and fat are made. Glyceraldehyde 3-phosphate is less likely to fall because glycolysis continues on her high-carbohydrate diet."
      },
      {
        "text": "Glyceraldehyde 3-phosphate",
        "explanation": "Incorrect. Her high-carbohydrate diet keeps glycolysis supplying it, upstream of the blocked step. This would be the correct answer if she had fasted for several days and had little glycolytic flux."
      },
      {
        "text": "Citric acid",
        "explanation": "Incorrect. The substrate of a blocked enzyme tends to build up, and her mitochondria still export it. This would be the correct answer if she had a defect of the mitochondrial citrate transporter."
      },
      {
        "text": "Fructose 1,6-bisphosphate",
        "explanation": "Incorrect. This forms in glycolysis, upstream of the blocked step. This would be the correct answer if she had a deficiency of phosphofructokinase."
      },
      {
        "text": "Ribose 5-phosphate",
        "explanation": "Incorrect. This comes from the pentose phosphate pathway, which the drug does not block. This would be the correct answer if she had a severe block in the pentose phosphate pathway."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Key takeaway: Blocking citrate lyase starves the cytosol of the acetyl CoA needed for fatty acid synthesis.",
    "lectureSource": "GI31: Fatty Acid Synthesis",
    "pdfLecture": "GI31",
    "pdfPage": 7,
    "pdfQuote": "acetyl CoA in the mitochondria"
  },
  {
    "id": 3,
    "category": "Biochemistry: Substrates and Cofactors",
    "questionText": "A 23-year-old man has had dark urine and fatigue since starting dapsone 3 days ago. He has scleral icterus. Enzyme studies show a severe defect in the first step of the pentose phosphate pathway in all tissues. Which of the following hepatic reactions is most directly slowed by this defect?",
    "options": [
      {
        "text": "Carboxylation of acetyl groups",
        "explanation": "Incorrect. This step uses biotin and ATP, which his pentose phosphate pathway defect does not remove. This would be the correct answer if he had alopecia and dermatitis after months of eating raw egg whites."
      },
      {
        "text": "Cleavage of exported citrate",
        "explanation": "Incorrect. This step uses ATP and coenzyme A, not the cofactor lost in his defect. This would be the correct answer if he were taking an inhibitor of hepatic citrate lyase."
      },
      {
        "text": "Removal of water from hydroxyacyl chains",
        "explanation": "Incorrect. Dehydration needs no reducing cofactor, so his defect does not act on it directly. This would be the correct answer if he had an isolated defect in the dehydratase site of fatty acid synthase."
      },
      {
        "text": "Conversion of keto groups to hydroxyl groups",
        "explanation": "Correct. The pentose phosphate pathway is the main source of NADPH. Fatty acid synthase uses NADPH to reduce the keto group after each condensation, so this step slows when NADPH is scarce. Malonyl CoA formation is less affected because it needs biotin and ATP rather than NADPH."
      },
      {
        "text": "Transfer of fatty acyl groups to glycerol phosphate",
        "explanation": "Incorrect. Acyl transfer needs activated fatty acids, not the cofactor lost in his defect. This would be the correct answer if he had an inherited acyltransferase defect with low triglyceride stores."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Key takeaway: Losing pentose phosphate pathway flux limits the NADPH-dependent reductions of fatty acid synthesis.",
    "lectureSource": "GI31: Fatty Acid Synthesis",
    "pdfLecture": "GI31",
    "pdfPage": 13,
    "pdfQuote": "Fatty Acid Synthase has 7 separate catalytic sites"
  },
  {
    "id": 4,
    "category": "Metabolism: Energy and Hormonal Signals",
    "questionText": "A 52-year-old man with type 2 diabetes mellitus and hepatic steatosis begins an investigational drug. Liver biopsy before and after treatment shows an increased AMP-to-ATP ratio, unchanged cyclic AMP concentration, and less triglyceride. Which of the following is the most likely mechanism of the decrease in hepatic triglyceride?",
    "options": [
      {
        "text": "Glucagon receptor stimulation",
        "explanation": "Incorrect. Glucagon also turns off fat synthesis, but it raises cyclic AMP, which is unchanged in him. This would be the correct answer if he had a glucagon-secreting tumor and increased hepatic cyclic AMP."
      },
      {
        "text": "Kinase inactivation of acetyl CoA carboxylase",
        "explanation": "Correct. A higher AMP concentration signals low energy and activates AMPK. AMPK phosphorylates and inactivates acetyl CoA carboxylase, so malonyl CoA and new fat formation fall. Glucagon signaling would have a similar effect but is less likely because his cyclic AMP is unchanged."
      },
      {
        "text": "Phosphatase activation by increased insulin signaling",
        "explanation": "Incorrect. This would activate fat synthesis, but his liver triglyceride decreased. This would be the correct answer if he had started high-dose insulin and had increasing liver fat."
      },
      {
        "text": "Feedback inhibition by palmitoyl CoA",
        "explanation": "Incorrect. This follows fatty acid excess, but his change tracks with a low-energy signal. This would be the correct answer if he had accumulated long-chain acyl CoA with a normal AMP concentration."
      },
      {
        "text": "Depletion of pantothenic acid",
        "explanation": "Incorrect. Vitamin loss would not explain his increased AMP-to-ATP ratio. This would be the correct answer if he had severe malnutrition with a low vitamin B5 concentration."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Key takeaway: A low-energy signal reduces fat synthesis through AMPK inactivation of acetyl CoA carboxylase.",
    "lectureSource": "GI31: Fatty Acid Synthesis",
    "pdfLecture": "GI31",
    "pdfPage": 10,
    "pdfQuote": "energy is low"
  },
  {
    "id": 5,
    "category": "Metabolism: Energy and Hormonal Signals",
    "questionText": "A 27-year-old woman is rescued after 3 days without food while lost on a hike. She is alert. Vital signs are within normal limits. Urine is positive for ketones. Which of the following patterns is most likely in her hepatocytes?",
    "options": [
      {
        "text": "Malonyl CoA increased, mitochondrial fatty acid uptake increased",
        "explanation": "Incorrect. High malonyl CoA blocks uptake, and her fasting state lowers its formation. This would be the correct answer if she had an inherited transferase that malonyl CoA could not inhibit, studied after a meal."
      },
      {
        "text": "Malonyl CoA increased, mitochondrial fatty acid uptake decreased",
        "explanation": "Incorrect. This is the fed pattern, but she has not eaten for 3 days and has ketonuria. This would be the correct answer if she had eaten a large carbohydrate meal 1 hour earlier."
      },
      {
        "text": "Malonyl CoA decreased, mitochondrial fatty acid uptake decreased",
        "explanation": "Incorrect. Low malonyl CoA opens uptake, and her ketonuria shows that fatty acids are being oxidized. This would be the correct answer if she had carnitine deficiency with fasting hypoglycemia and no ketones."
      },
      {
        "text": "Malonyl CoA unchanged, mitochondrial fatty acid uptake unchanged",
        "explanation": "Incorrect. Three days of fasting shifts hormones, and her ketonuria shows a changed fuel pattern. This would be the correct answer if she were being studied between regular meals with no ketonuria."
      },
      {
        "text": "Malonyl CoA decreased, mitochondrial fatty acid uptake increased",
        "explanation": "Correct. Three days without food lowers insulin and raises glucagon and epinephrine. Protein kinase A inactivates acetyl CoA carboxylase, so malonyl CoA falls and carnitine palmitoyltransferase I is released from inhibition. Her ketonuria confirms active fatty acid breakdown, so reduced uptake does not fit."
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Key takeaway: Fasting lowers malonyl CoA, which opens mitochondria to fatty acids.",
    "lectureSource": "GI31: Fatty Acid Synthesis",
    "pdfLecture": "GI31",
    "pdfPage": 22,
    "pdfQuote": "Lack of malonyl CoA permits fatty acids"
  },
  {
    "id": 6,
    "category": "Metabolism: Energy and Hormonal Signals",
    "questionText": "A 19-year-old man with type 1 diabetes mellitus has nausea and deep, rapid breathing after missing his medication for 2 days. His breath has a fruity odor. Arterial blood gas analysis shows acidosis, and serum ketones are increased. Intravenous insulin is begun, and ketone production falls. Which of the following hepatic changes most directly explains this response?",
    "options": [
      {
        "text": "Increased phosphorylation of acetyl CoA carboxylase",
        "explanation": "Incorrect. Insulin removes this phosphate, and phosphorylation would have sustained his ketone production. This would be the correct answer if he had missed more doses and his glucagon concentration were rising."
      },
      {
        "text": "Increased activity of protein kinase A",
        "explanation": "Incorrect. Protein kinase A is driven by glucagon, and insulin opposes it in this treated patient. This would be the correct answer if he had been given glucagon for severe hypoglycemia."
      },
      {
        "text": "Increased cleavage of stored triglycerides",
        "explanation": "Incorrect. This would supply more fatty acids for ketones, but his ketone production fell. This would be the correct answer if he had untreated insulin deficiency with worsening acidosis."
      },
      {
        "text": "Decreased passage of fatty acids into mitochondria",
        "explanation": "Correct. Insulin activates the phosphatase that turns on acetyl CoA carboxylase. Malonyl CoA rises and inhibits carnitine palmitoyltransferase I, so fewer fatty acids reach the site of beta-oxidation and less acetyl CoA is available for ketones. Carboxylase phosphorylation is the change insulin reverses."
      },
      {
        "text": "Decreased synthesis of long-chain fatty acids",
        "explanation": "Incorrect. Insulin promotes fatty acid synthesis, so this does not follow his treatment. This would be the correct answer if he had gone without food and insulin for several days."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Key takeaway: Insulin lowers ketone production in part by raising malonyl CoA and closing mitochondria to fatty acids.",
    "lectureSource": "GI31: Fatty Acid Synthesis",
    "pdfLecture": "GI31",
    "pdfPage": 11,
    "pdfQuote": "Therefore, FA breakdown"
  },
  {
    "id": 7,
    "category": "Metabolism: Energy and Hormonal Signals",
    "questionText": "A 41-year-old woman has had episodes of pounding headache, sweating, and palpitations for 3 months. Blood pressure during an episode is 190/110 mm Hg. Plasma metanephrine concentrations are increased, and CT scan shows an adrenal mass. Which of the following is the most likely mechanism of reduced hepatic fatty acid synthesis during her episodes?",
    "options": [
      {
        "text": "Product feedback by a 16-carbon acyl CoA",
        "explanation": "Incorrect. This follows a buildup of newly made fat, but her change coincides with hormone surges. This would be the correct answer if she had been overfed carbohydrate and had accumulated palmitoyl CoA."
      },
      {
        "text": "Cyclic AMP-dependent phosphorylation of the rate-limiting enzyme",
        "explanation": "Correct. Her episodes, metanephrine results and adrenal mass indicate epinephrine release from a pheochromocytoma. Epinephrine raises cyclic AMP, and protein kinase A phosphorylates and inactivates acetyl CoA carboxylase. Palmitoyl CoA feedback is less likely because it follows fatty acid excess from active synthesis."
      },
      {
        "text": "Loss of biotin from carboxylase enzymes",
        "explanation": "Incorrect. Vitamin loss develops over months and would not come and go with her episodes. This would be the correct answer if she had alopecia and a scaly rash after eating raw egg whites daily."
      },
      {
        "text": "Dephosphorylation of the rate-limiting enzyme",
        "explanation": "Incorrect. This activates the enzyme, but her synthesis is reduced during catecholamine release. This would be the correct answer if she had an insulin-secreting tumor and increased fat synthesis."
      },
      {
        "text": "Impaired cleavage of cytosolic citrate",
        "explanation": "Incorrect. Her hormone surge acts by phosphorylation, and nothing suggests a citrate lyase defect. This would be the correct answer if she were taking a drug that inhibits citrate lyase."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Key takeaway: Epinephrine turns off fat synthesis by protein kinase A phosphorylation of acetyl CoA carboxylase.",
    "lectureSource": "GI31: Fatty Acid Synthesis",
    "pdfLecture": "GI31",
    "pdfPage": 22,
    "pdfQuote": "Protein Kinase A via cAMP"
  },
  {
    "id": 8,
    "category": "Biochemistry: Substrates and Cofactors",
    "questionText": "A 29-year-old bodybuilder has had hair loss, fatigue, and a scaly rash around his eyes and mouth for 2 months. He has eaten raw egg whites daily for the past year. Urine organic acid studies show impaired function of several carbon dioxide-adding enzymes. Which of the following is most likely to be impaired?",
    "options": [
      {
        "text": "Malonyl CoA formation",
        "explanation": "Correct. Raw egg whites and dysfunction of several carbon dioxide-adding enzymes indicate biotin deficiency. Acetyl CoA carboxylase needs biotin to form malonyl CoA, the rate-limiting step of fat synthesis. Reduction of keto groups is less likely because it needs NADPH, not biotin."
      },
      {
        "text": "Desaturation of stearic acid",
        "explanation": "Incorrect. Desaturases use NADH, oxygen and cytochrome b5, not the cofactor lost with his diet. This would be the correct answer if he had an isolated defect of cytochrome b5."
      },
      {
        "text": "Citrate export from mitochondria",
        "explanation": "Incorrect. Export depends on a transporter rather than a carbon dioxide-adding enzyme. This would be the correct answer if he had an inherited defect in the mitochondrial citrate transporter."
      },
      {
        "text": "Keto group reduction by the synthase",
        "explanation": "Incorrect. This step needs NADPH, and his findings point to enzymes that add carbon dioxide. This would be the correct answer if he had a severe pentose phosphate pathway defect with low NADPH."
      },
      {
        "text": "Oxidation of malate to pyruvate",
        "explanation": "Incorrect. Malic enzyme removes carbon dioxide and needs NADP+, so it is spared in him. This would be the correct answer if he had an isolated deficiency of malic enzyme."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Key takeaway: Biotin deficiency impairs acetyl CoA carboxylase and therefore malonyl CoA formation.",
    "lectureSource": "GI31: Fatty Acid Synthesis",
    "pdfLecture": "GI31",
    "pdfPage": 9,
    "pdfQuote": "Formation of Malonyl CoA"
  },
  {
    "id": 9,
    "category": "Nutrition: Essential and Trans Fats",
    "questionText": "A 48-year-old woman has a dry, scaly rash and poor wound healing. She has received fat-free parenteral nutrition for 2 months after extensive bowel resection. Zinc and vitamin concentrations are within normal limits. Plasma studies show a normal oleic acid concentration but very low arachidonic acid concentration. Which of the following supplements is most appropriate?",
    "options": [
      {
        "text": "Concentrated glucose infusion",
        "explanation": "Incorrect. Glucose yields saturated and omega-9 fatty acids, and her oleic acid is already normal. This would be the correct answer if she had hypoglycemia from interrupted parenteral nutrition."
      },
      {
        "text": "Palmitic acid emulsion",
        "explanation": "Incorrect. She can make palmitate from glucose, and it cannot be converted to the missing omega-6 fatty acids. This would be the correct answer if she had an inherited defect of fatty acid synthase."
      },
      {
        "text": "Oral oleic acid capsules",
        "explanation": "Incorrect. Her oleic acid is normal and cannot become an omega-6 fatty acid. This would be the correct answer if she had a defect in desaturation at carbon 9."
      },
      {
        "text": "Intravenous biotin",
        "explanation": "Incorrect. Her vitamin concentrations are normal, and impaired carboxylation would not spare oleic acid. This would be the correct answer if she had a low biotin concentration with alopecia."
      },
      {
        "text": "Linoleic acid emulsion",
        "explanation": "Correct. Her fat-free nutrition and low arachidonic acid with normal oleic acid indicate essential fatty acid deficiency. Human desaturases cannot act beyond carbon 9, so linoleic acid, the precursor of arachidonic acid, must be supplied. Extra glucose would only support fatty acids she already makes."
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Key takeaway: Fat-free nutrition causes essential fatty acid deficiency, which is corrected with linoleic and linolenic acids.",
    "lectureSource": "GI31: Fatty Acid Synthesis",
    "pdfLecture": "GI31",
    "pdfPage": 16,
    "pdfQuote": "essential fatty acids"
  },
  {
    "id": 10,
    "category": "Nutrition: Essential and Trans Fats",
    "questionText": "A 45-year-old man comes for a health maintenance examination. He eats fried fast food and packaged pastries made with partially hydrogenated vegetable oil every day. He takes no medications. Vital signs are within normal limits, and examination shows no abnormalities. Compared with a diet using natural vegetable oil, which of the following plasma lipid patterns is most likely?",
    "options": [
      {
        "text": "LDL cholesterol increased, HDL cholesterol increased",
        "explanation": "Incorrect. Trans fat in his pastries lowers HDL, so a rise in both does not fit. This would be the correct answer if he had replaced carbohydrate with butter and other saturated fat."
      },
      {
        "text": "LDL cholesterol decreased, HDL cholesterol increased",
        "explanation": "Incorrect. This protective pattern does not fit his daily intake of partially hydrogenated oil. This would be the correct answer if he had switched to natural oils, lost weight, and begun regular exercise."
      },
      {
        "text": "LDL cholesterol increased, HDL cholesterol decreased",
        "explanation": "Correct. Partially hydrogenated oil is the main source of trans fat in his diet. Trans fat raises LDL and lowers HDL, which increases his risk of coronary heart disease. A rise in both is less likely because trans fat lowers HDL rather than raising it."
      },
      {
        "text": "LDL cholesterol unchanged, HDL cholesterol increased",
        "explanation": "Incorrect. His trans fat intake raises LDL and lowers HDL. This would be the correct answer if he had started regular aerobic exercise without changing his diet."
      },
      {
        "text": "LDL cholesterol decreased, HDL cholesterol decreased",
        "explanation": "Incorrect. Trans fat raises LDL, so a fall in both does not fit his diet. This would be the correct answer if he had severe malnutrition with reduced hepatic lipoprotein production."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Key takeaway: Partially hydrogenated oils raise LDL, lower HDL and increase coronary risk.",
    "lectureSource": "GI31: Fatty Acid Synthesis",
    "pdfLecture": "GI31",
    "pdfPage": 17,
    "pdfQuote": "increase incidence of coronary heart disease"
  },
  {
    "id": 11,
    "category": "Nutrition: Essential and Trans Fats",
    "questionText": "A 63-year-old man comes for follow-up 1 year after a myocardial infarction. He has type 2 diabetes mellitus. He takes a high-intensity statin as prescribed. LDL cholesterol is at goal, but fasting triglyceride concentration is persistently 230 mg/dL. Which of the following is the most appropriate addition to reduce his risk of another cardiovascular event?",
    "options": [
      {
        "text": "Icosapent ethyl",
        "explanation": "Correct. He has established cardiovascular disease and triglycerides that remain at least 150 mg/dL despite statin therapy. Icosapent ethyl is purified EPA, an omega-3 fatty acid approved as an adjunct to lower cardiovascular events in such patients. Vegetable oil rich in linoleic acid is omega-6 and is not an approved adjunct."
      },
      {
        "text": "Linoleic acid-rich oil",
        "explanation": "Incorrect. This supplies an omega-6 fatty acid, but he has no deficiency and needs proven event reduction. This would be the correct answer if he had a scaly rash while receiving fat-free parenteral nutrition."
      },
      {
        "text": "Biotin supplementation",
        "explanation": "Incorrect. Biotin supports fatty acid synthesis and would not treat his high triglycerides or event risk. This would be the correct answer if he had alopecia and dermatitis from eating raw egg whites."
      },
      {
        "text": "Pantothenic acid supplementation",
        "explanation": "Incorrect. This supports coenzyme A, and nothing suggests that he lacks it. This would be the correct answer if he had burning feet and a low vitamin B5 concentration."
      },
      {
        "text": "Carnitine supplementation",
        "explanation": "Incorrect. Carnitine carries fatty acids into mitochondria, but he has no sign of deficiency. This would be the correct answer if he had muscle weakness and fasting hypoglycemia with low plasma carnitine."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Key takeaway: Purified EPA is added to statin therapy to lower cardiovascular events when triglycerides stay high.",
    "lectureSource": "GI31: Fatty Acid Synthesis",
    "pdfLecture": "GI31",
    "pdfPage": 19,
    "pdfQuote": "Fish oil is rich in"
  },
  {
    "id": 12,
    "category": "Biochemistry: Substrates and Cofactors",
    "questionText": "An 8-month-old girl has dry skin and developmental delay. Cultured skin fibroblasts are given labeled acetate. They form normal amounts of labeled palmitate, but very little labeled stearate or longer saturated fatty acids appear. Which of the following processes is most likely defective?",
    "options": [
      {
        "text": "Chain building by cytosolic fatty acid synthase",
        "explanation": "Incorrect. This enzyme makes palmitate, which her cells form normally. This would be the correct answer if her cells formed labeled malonyl CoA but no labeled palmitate."
      },
      {
        "text": "Double bond insertion by a desaturase",
        "explanation": "Incorrect. Her missing products are saturated, so a desaturase defect does not explain them. This would be the correct answer if her cells formed stearate but no labeled oleate."
      },
      {
        "text": "Carboxylation by acetyl CoA carboxylase",
        "explanation": "Incorrect. This step precedes palmitate, which her cells make in normal amounts. This would be the correct answer if her cells formed no labeled malonyl CoA or palmitate."
      },
      {
        "text": "Fatty acid uptake by mitochondria",
        "explanation": "Incorrect. Her defect is in forming long chains, and uptake serves breakdown. This would be the correct answer if her cells made all long-chain fatty acids but could not oxidize them."
      },
      {
        "text": "Malonyl CoA-dependent elongation in the smooth endoplasmic reticulum",
        "explanation": "Correct. Her cells make palmitate normally, so citrate export, malonyl CoA formation and fatty acid synthase are intact. The missing products are longer than 16 carbons and are built in the smooth endoplasmic reticulum. Desaturation is less likely because the missing products are saturated."
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Key takeaway: Normal palmitate with missing longer chains points to elongation in the smooth endoplasmic reticulum.",
    "lectureSource": "GI31: Fatty Acid Synthesis",
    "pdfLecture": "GI31",
    "pdfPage": 15,
    "pdfQuote": "Elongation beyond C16 occurs in the smooth"
  },
  {
    "id": 13,
    "category": "Biochemistry: Substrates and Cofactors",
    "questionText": "A 38-year-old man held captive for many months has severe malnutrition with burning feet, fatigue, and insomnia. Nutritional studies show a very low pantothenic acid concentration. Other B vitamin concentrations are within normal limits. Which of the following functions of fatty acid synthase is most directly impaired?",
    "options": [
      {
        "text": "Supplying electrons for reduction",
        "explanation": "Incorrect. Electrons come from NADPH, made with niacin, and his other B vitamin concentrations are normal. This would be the correct answer if he had dermatitis, diarrhea, and a low niacin concentration."
      },
      {
        "text": "Adding carbon dioxide to acetyl CoA",
        "explanation": "Incorrect. This is done by a biotin enzyme, and his other B vitamins are normal. This would be the correct answer if he had hair loss and a low biotin concentration."
      },
      {
        "text": "Carrying intermediates between active sites",
        "explanation": "Correct. Pantothenic acid is the precursor of phosphopantetheine, the long flexible arm of fatty acid synthase. Its thiol holds the growing chain and moves it between active sites. Supply of electrons is less likely to be impaired because they come from NADPH, which depends on niacin."
      },
      {
        "text": "Supplying ATP for chain growth",
        "explanation": "Incorrect. ATP supports earlier steps, and his low vitamin points to the synthase arm itself. This would be the correct answer if he had severe tissue hypoxia with a low cellular ATP concentration."
      },
      {
        "text": "Anchoring the enzyme to mitochondria",
        "explanation": "Incorrect. Fatty acid synthase is soluble in the cytosol, so no anchor is lost in him. This would be the correct answer if he had an inherited defect of a mitochondrial outer membrane enzyme."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Key takeaway: Vitamin B5 forms the pantetheine arm that carries the growing chain within fatty acid synthase.",
    "lectureSource": "GI31: Fatty Acid Synthesis",
    "pdfLecture": "GI31",
    "pdfPage": 12,
    "pdfQuote": "is used to transfer intermediates between"
  },
  {
    "id": 14,
    "category": "Biochemistry: Substrates and Cofactors",
    "questionText": "A 50-year-old woman with alcohol use disorder has an enlarged, smooth liver. Ultrasonography shows hepatic steatosis. Liver studies show a greatly increased ratio of cytosolic NADH to NAD+. Dihydroxyacetone phosphate concentration is low. Which of the following changes most directly promotes triglyceride assembly in her hepatocytes?",
    "options": [
      {
        "text": "Increased NADPH production",
        "explanation": "Incorrect. NADPH supports fatty acid synthesis, but her measured change is in NADH. This would be the correct answer if she had increased pentose phosphate pathway flux after carbohydrate refeeding."
      },
      {
        "text": "Decreased malonyl CoA formation",
        "explanation": "Incorrect. Less malonyl CoA would limit new fat, which does not promote her steatosis. This would be the correct answer if she had been fasting and had increased ketone production without steatosis."
      },
      {
        "text": "Increased carnitine shuttle activity",
        "explanation": "Incorrect. This would send fatty acids to breakdown and leave fewer for triglycerides. This would be the correct answer if she had fasted for 2 days and had ketonuria."
      },
      {
        "text": "Increased glycerol 3-phosphate formation",
        "explanation": "Correct. Excess NADH favors reduction of dihydroxyacetone phosphate, which explains its low concentration. The product, glycerol 3-phosphate, is the backbone to which three fatty acids are attached. Greater NADPH production would help make fatty acids but would not explain consumption of dihydroxyacetone phosphate."
      },
      {
        "text": "Decreased acyltransferase activity",
        "explanation": "Incorrect. Less acyl transfer would slow triglyceride assembly and not cause her steatosis. This would be the correct answer if she had an inherited defect with very low triglyceride stores."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Key takeaway: High NADH converts dihydroxyacetone phosphate to glycerol 3-phosphate, the triglyceride backbone.",
    "lectureSource": "GI31: Fatty Acid Synthesis",
    "pdfLecture": "GI31",
    "pdfPage": 21,
    "pdfQuote": "Glycerol 3-phosphate may be derived from glucose"
  },
  {
    "id": 15,
    "category": "Metabolism: Fed State",
    "questionText": "A 54-year-old man with hepatic steatosis enters a trial of a drug that inhibits the seven-activity enzyme that assembles palmitate. Insulin concentration is unchanged. On treatment, hepatic malonyl CoA concentration increases severalfold. Compared with before treatment, which of the following hepatic patterns is most likely?",
    "options": [
      {
        "text": "Palmitate synthesis decreased, beta-oxidation increased",
        "explanation": "Incorrect. His malonyl CoA is increased, which blocks fatty acid entry into mitochondria. This would be the correct answer if he were taking an acetyl CoA carboxylase inhibitor that lowered malonyl CoA."
      },
      {
        "text": "Palmitate synthesis decreased, beta-oxidation decreased",
        "explanation": "Correct. The drug blocks fatty acid synthase, so palmitate formation falls and its substrate, malonyl CoA, builds up. Malonyl CoA inhibits carnitine palmitoyltransferase I, which also slows beta-oxidation. Increased beta-oxidation would be expected with a carboxylase inhibitor, which lowers malonyl CoA."
      },
      {
        "text": "Palmitate synthesis increased, beta-oxidation decreased",
        "explanation": "Incorrect. The drug blocks the enzyme that makes palmitate, so synthesis cannot rise. This would be the correct answer if he were untreated and had just eaten a large carbohydrate meal."
      },
      {
        "text": "Palmitate synthesis increased, beta-oxidation increased",
        "explanation": "Incorrect. The drug blocks synthesis, and his high malonyl CoA blocks oxidation. This would be the correct answer if he had a transferase variant resistant to malonyl CoA and were studied after a meal."
      },
      {
        "text": "Palmitate synthesis unchanged, beta-oxidation decreased",
        "explanation": "Incorrect. The drug acts on palmitate assembly, so synthesis changes. This would be the correct answer if he were taking a drug that inhibited only carnitine palmitoyltransferase I."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Key takeaway: Blocking fatty acid synthase raises malonyl CoA, which also inhibits fatty acid oxidation.",
    "lectureSource": "GI31: Fatty Acid Synthesis",
    "pdfLecture": "GI31",
    "pdfPage": 12,
    "pdfQuote": "7 separate enzymatic activities on a single"
  }
];

window.Test_GI31_Boards = Test_GI31_Boards;
