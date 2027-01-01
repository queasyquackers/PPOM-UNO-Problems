// GI Block - Review Lecture: Metabolism - Pathways (FOM22)
// Faculty: Dong Zhang, PhD
// 20 first-order recall questions. Slide links resolve through PDF_MAPPING["FOM22"].
const Test_Review_FOM22 = [
  {
    "id": 1,
    "category": "Metabolism: Energy and Acetyl CoA",
    "questionText": "Which property lets fat yield about 9 kcal/g, versus 4 kcal/g for carbohydrate?",
    "options": [
      {
        "text": "More oxygen on each carbon",
        "explanation": "Incorrect. Attached oxygen marks a more oxidized fuel. This would be the correct answer if the question had asked about carbohydrate."
      },
      {
        "text": "More nitrogen-containing groups",
        "explanation": "Incorrect. Nitrogen must be disposed of as urea. This would be the correct answer if the question had asked about amino acids."
      },
      {
        "text": "More reduced carbon atoms",
        "explanation": "Correct. Energy production is oxidative, so a more reduced molecule releases more energy when fully oxidized. Fat carbons carry mostly hydrogen, whereas carbohydrate carbons are already partly oxidized."
      },
      {
        "text": "Greater bound water content",
        "explanation": "Incorrect. Glycogen is stored hydrated. This would be the correct answer if the question had asked about glycogen stores."
      },
      {
        "text": "Faster breakdown without oxygen",
        "explanation": "Incorrect. Glycolysis, not fat oxidation, does this. This would be the correct answer if the question had asked about glucose."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Key takeaway: The more reduced a fuel, the more energy its full oxidation releases, so fat outyields carbohydrate and protein per gram.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 6,
    "pdfQuote": "The more reduced the molecule"
  },
  {
    "id": 2,
    "category": "Metabolism: Energy and Acetyl CoA",
    "questionText": "Even-chain fatty acids cannot supply net glucose because acetyl CoA cannot be converted to which molecule?",
    "options": [
      {
        "text": "Pyruvate",
        "explanation": "Correct. The pyruvate to acetyl CoA step is irreversible, so acetyl CoA cannot return to pyruvate for gluconeogenesis. Carbohydrate can therefore become fat, but fat alone cannot become sugar."
      },
      {
        "text": "Citrate",
        "explanation": "Incorrect. Acetyl CoA and oxaloacetate form citrate. This would be the correct answer if the question had asked about TCA entry."
      },
      {
        "text": "Acetoacetyl CoA",
        "explanation": "Incorrect. Two acetyl CoA condense to form this. This would be the correct answer if the question had asked about ketogenesis."
      },
      {
        "text": "Malonyl CoA",
        "explanation": "Incorrect. Carboxylation of acetyl CoA forms this. This would be the correct answer if the question had asked about lipogenesis."
      },
      {
        "text": "Cholesterol",
        "explanation": "Incorrect. This sterol is built from acetyl CoA. This would be the correct answer if the question had asked about sterol synthesis."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Key takeaway: Acetyl CoA cannot be converted to pyruvate, so carbohydrate can become fat but even-chain fatty acids cannot become glucose.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 8,
    "pdfQuote": "cannot be converted to pyruvate"
  },
  {
    "id": 3,
    "category": "Metabolism: Carbohydrate Pathways",
    "questionText": "Reduction of pyruvate to lactate lets glycolysis continue without oxygen by regenerating which cofactor?",
    "options": [
      {
        "text": "NADP+",
        "explanation": "Incorrect. Reductive biosynthesis regenerates NADP+ from NADPH. This would be the correct answer if the question had asked about fatty acid synthesis."
      },
      {
        "text": "Coenzyme A",
        "explanation": "Incorrect. Citrate synthase releases free coenzyme A. This would be the correct answer if the question had asked about TCA cycle entry."
      },
      {
        "text": "Coenzyme Q",
        "explanation": "Incorrect. This carrier moves electrons within mitochondria. This would be the correct answer if the question had asked about electron transport."
      },
      {
        "text": "FAD",
        "explanation": "Incorrect. The electron transport chain regenerates FAD. This would be the correct answer if the question had asked about succinate oxidation."
      },
      {
        "text": "NAD+",
        "explanation": "Correct. Glycolysis needs NAD+ but not oxygen, and lactate dehydrogenase regenerates it by oxidizing NADH. With abundant oxygen, the electron transport chain reoxidizes NADH instead."
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Key takeaway: Under anaerobic conditions, conversion of pyruvate to lactate regenerates NAD+ so glycolysis can continue.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 9,
    "pdfQuote": "pyruvate is converted"
  },
  {
    "id": 4,
    "category": "Metabolism: Carbohydrate Pathways",
    "questionText": "Lactate accumulation from tissue ischemia produces which combination of blood pH and anion gap?",
    "options": [
      {
        "text": "Decreased pH, unchanged anion gap",
        "explanation": "Incorrect. Chloride rises as bicarbonate falls. This would be the correct answer if the question had asked about acidosis from diarrhea."
      },
      {
        "text": "Decreased pH, increased anion gap",
        "explanation": "Correct. Lactic acid lowers blood pH, and lactate is an anion not counted in the gap formula. Bicarbonate falls without a matching chloride rise, so the gap widens."
      },
      {
        "text": "Normal pH, increased anion gap",
        "explanation": "Incorrect. Opposing disorders can normalize pH. This would be the correct answer if the question had asked about mixed acidosis and alkalosis."
      },
      {
        "text": "Normal pH, unchanged anion gap",
        "explanation": "Incorrect. Blood chemistry is undisturbed here. This would be the correct answer if the question had asked about normal resting metabolism."
      },
      {
        "text": "Normal pH, decreased anion gap",
        "explanation": "Incorrect. Losing albumin, an unmeasured anion, does this. This would be the correct answer if the question had asked about hypoalbuminemia."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Key takeaway: Lactic acidosis lowers blood pH and raises the anion gap because lactate is an uncounted anion.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 10,
    "pdfQuote": "thus increasing the anion gap"
  },
  {
    "id": 5,
    "category": "Metabolism: Ketone Bodies",
    "questionText": "When gluconeogenesis depletes TCA cycle intermediates, what happens to fat-derived acetyl CoA in the liver?",
    "options": [
      {
        "text": "Increased oxidation to carbon dioxide",
        "explanation": "Incorrect. This needs adequate TCA intermediates. This would be the correct answer if the question had asked about unimpaired TCA cycling."
      },
      {
        "text": "Increased use for fatty acid synthesis",
        "explanation": "Incorrect. Insulin favors this pathway after feeding. This would be the correct answer if the question had asked about the fed liver."
      },
      {
        "text": "Increased use for cholesterol synthesis",
        "explanation": "Incorrect. Insulin favors this cytosolic pathway. This would be the correct answer if the question had asked about the well-fed state."
      },
      {
        "text": "Increased conversion to ketone bodies",
        "explanation": "Correct. With too few TCA intermediates, the cycle cannot process all the acetyl CoA from beta-oxidation. Acetyl CoA accumulates and is diverted to ketone bodies, which can progress to ketoacidosis."
      },
      {
        "text": "Increased conversion to glucose",
        "explanation": "Incorrect. Glucogenic amino acids do this, not acetyl CoA. This would be the correct answer if the question had asked about pyruvate."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Key takeaway: Gluconeogenesis depletes TCA intermediates, so acetyl CoA from fat accumulates and is diverted to ketone bodies.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 11,
    "pdfQuote": "depletion of TCA cycle"
  },
  {
    "id": 6,
    "category": "Metabolism: Ketone Bodies",
    "questionText": "Which acetyl CoA-derived product is the ketone body that is not an acid?",
    "options": [
      {
        "text": "Acetone",
        "explanation": "Correct. Acetone forms when acetoacetate spontaneously loses carbon dioxide, leaving no carboxyl group. The other two ketone bodies are acids, so their accumulation causes ketoacidosis."
      },
      {
        "text": "Acetoacetate",
        "explanation": "Incorrect. This ketone body is an acid. This would be the correct answer if the question had asked about acetone's precursor."
      },
      {
        "text": "Beta-hydroxybutyrate",
        "explanation": "Incorrect. This acid forms from acetoacetate. This would be the correct answer if the question had asked about acetoacetate reduction."
      },
      {
        "text": "Succinate",
        "explanation": "Incorrect. This is a TCA cycle intermediate. This would be the correct answer if the question had asked about TCA cycling."
      },
      {
        "text": "Palmitate",
        "explanation": "Incorrect. This is a long-chain fatty acid. This would be the correct answer if the question had asked about lipogenesis."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Key takeaway: Of the three ketone bodies, acetoacetate and beta-hydroxybutyrate are acids, while acetone is not.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 12,
    "pdfQuote": "called ketone bodies"
  },
  {
    "id": 7,
    "category": "Metabolism: Amino Acids and Nitrogen",
    "questionText": "One nitrogen of urea comes from free ammonium; the other enters the urea cycle directly from which amino acid?",
    "options": [
      {
        "text": "Glutamine",
        "explanation": "Incorrect. Glutamine carries ammonia safely in blood. This would be the correct answer if the question had asked about ammonia transport."
      },
      {
        "text": "Alanine",
        "explanation": "Incorrect. Alanine carries muscle nitrogen to the liver. This would be the correct answer if the question had asked about nitrogen transport."
      },
      {
        "text": "Aspartate",
        "explanation": "Correct. Aspartate donates one urea nitrogen when it joins citrulline to form argininosuccinate. The other nitrogen enters as ammonium, used with carbon dioxide to make carbamoyl phosphate."
      },
      {
        "text": "Ornithine",
        "explanation": "Incorrect. Each turn of the cycle regenerates ornithine. This would be the correct answer if the question had asked about carbamoyl acceptors."
      },
      {
        "text": "Leucine",
        "explanation": "Incorrect. Leucine is degraded to acetyl CoA. This would be the correct answer if the question had asked about ketogenic amino acids."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Key takeaway: The two nitrogens of urea come from free ammonium and aspartate.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 14,
    "pdfQuote": "dispose the ammonium"
  },
  {
    "id": 8,
    "category": "Metabolism: Carbohydrate Pathways",
    "questionText": "Muscle glycogen cannot directly raise blood glucose because muscle lacks which enzyme?",
    "options": [
      {
        "text": "Glycogen phosphorylase",
        "explanation": "Incorrect. Muscle uses this to break down glycogen. This would be the correct answer if the question had asked about McArdle disease."
      },
      {
        "text": "Glycogen synthase",
        "explanation": "Incorrect. Muscle uses this enzyme to store glucose. This would be the correct answer if the question had asked about glycogen formation."
      },
      {
        "text": "Hexokinase",
        "explanation": "Incorrect. Muscle uses this enzyme to trap glucose. This would be the correct answer if the question had asked about glucose phosphorylation."
      },
      {
        "text": "Lactate dehydrogenase",
        "explanation": "Incorrect. Muscle uses this enzyme during vigorous exercise. This would be the correct answer if the question had asked about lactate production."
      },
      {
        "text": "Glucose 6-phosphatase",
        "explanation": "Correct. Glycogen breakdown yields glucose 6-phosphate, which cannot cross cell membranes. Liver removes the phosphate and releases free glucose, whereas muscle must use the product itself."
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Key takeaway: Liver has glucose 6-phosphatase and exports glucose; muscle lacks it and keeps its glycogen for its own use.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 15,
    "pdfQuote": "Muscle does not have glucose"
  },
  {
    "id": 9,
    "category": "Metabolism: Carbohydrate Pathways",
    "questionText": "The pentose phosphate pathway supplies which reducing agent for fatty acid synthesis?",
    "options": [
      {
        "text": "NADH",
        "explanation": "Incorrect. NADH mainly feeds the electron transport chain. This would be the correct answer if the question had asked about glycolysis."
      },
      {
        "text": "NADPH",
        "explanation": "Correct. The pentose phosphate pathway makes NADPH for reductive biosynthesis such as fatty acid synthesis. It also makes ribose 5-phosphate for nucleotides; NADH instead mainly feeds the electron transport chain."
      },
      {
        "text": "FADH2",
        "explanation": "Incorrect. FADH2 feeds electrons to oxidative phosphorylation. This would be the correct answer if the question had asked about succinate oxidation."
      },
      {
        "text": "Ascorbate",
        "explanation": "Incorrect. This is vitamin C. This would be the correct answer if the question had asked about collagen hydroxylation."
      },
      {
        "text": "Reduced glutathione",
        "explanation": "Incorrect. NADPH keeps this antioxidant reduced. This would be the correct answer if the question had asked about peroxide detoxification."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Key takeaway: The pentose phosphate pathway yields NADPH for reductive biosynthesis and ribose 5-phosphate for nucleotides.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 16,
    "pdfQuote": "Generation of reducing agents, in the form"
  },
  {
    "id": 10,
    "category": "Hormones: Insulin and Glucagon",
    "questionText": "Insulin has which effect on fat metabolism in adipose tissue?",
    "options": [
      {
        "text": "Increased lipolysis, decreased lipogenesis",
        "explanation": "Incorrect. This pattern mobilizes stored fat. This would be the correct answer if the question had asked about fasting."
      },
      {
        "text": "Increased lipolysis, increased ketogenesis",
        "explanation": "Incorrect. This pattern follows severe insulin lack. This would be the correct answer if the question had asked about diabetic ketoacidosis."
      },
      {
        "text": "Decreased lipogenesis, decreased glucose uptake",
        "explanation": "Incorrect. Glucose cannot enter adipocytes efficiently. This would be the correct answer if the question had asked about insulin resistance."
      },
      {
        "text": "Increased lipogenesis, decreased lipolysis",
        "explanation": "Correct. Insulin is the storage hormone: it stimulates fat synthesis and inhibits fat mobilization. Glucagon opposes this during fasting, when fatty acids are released into blood."
      },
      {
        "text": "Increased thermogenesis, increased fatty acid release",
        "explanation": "Incorrect. Stress hormones drive this heat-producing pattern. This would be the correct answer if the question had asked about epinephrine."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Key takeaway: Insulin is a storage hormone that promotes lipogenesis and inhibits lipolysis.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 19,
    "pdfQuote": "Is a storage hormone"
  },
  {
    "id": 11,
    "category": "Hormones: Insulin and Glucagon",
    "questionText": "Glucagon raises blood sugar through which combined effect on the liver?",
    "options": [
      {
        "text": "Increased glycogenesis and glycolysis",
        "explanation": "Incorrect. Insulin drives these glucose-consuming pathways. This would be the correct answer if the question had asked about insulin after feeding."
      },
      {
        "text": "Increased glycogenolysis and gluconeogenesis",
        "explanation": "Correct. Glucagon is the mobilizing hormone of fasting. It raises blood glucose by breaking down liver glycogen and making new glucose, whereas insulin promotes glycogen synthesis and glycolysis."
      },
      {
        "text": "Increased lipogenesis and protein synthesis",
        "explanation": "Incorrect. Insulin drives these storage pathways. This would be the correct answer if the question had asked about the storage hormone."
      },
      {
        "text": "Decreased glycogenolysis and ketogenesis",
        "explanation": "Incorrect. Insulin suppresses these fasting pathways. This would be the correct answer if the question had asked about hepatic insulin action."
      },
      {
        "text": "Increased glycogenesis and lipogenesis",
        "explanation": "Incorrect. Insulin directs glucose into these stores. This would be the correct answer if the question had asked about nutrient storage."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Key takeaway: Glucagon raises blood glucose by stimulating hepatic glycogenolysis and gluconeogenesis.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 20,
    "pdfQuote": "A mobilizing hormone"
  },
  {
    "id": 12,
    "category": "Hormones: Thyroid Hormone",
    "questionText": "Thyroid hormones and cortisol both act by binding which type of receptor?",
    "options": [
      {
        "text": "Receptor tyrosine kinase",
        "explanation": "Incorrect. This surface receptor autophosphorylates. This would be the correct answer if the question had asked about insulin."
      },
      {
        "text": "G protein-coupled receptor",
        "explanation": "Incorrect. This seven-pass surface receptor acts quickly. This would be the correct answer if the question had asked about glucagon or epinephrine."
      },
      {
        "text": "Ligand-gated ion channel",
        "explanation": "Incorrect. This surface receptor opens to ions. This would be the correct answer if the question had asked about nicotinic acetylcholine signaling."
      },
      {
        "text": "JAK-STAT cytokine receptor",
        "explanation": "Incorrect. This surface receptor recruits a separate kinase. This would be the correct answer if the question had asked about growth hormone."
      },
      {
        "text": "Nuclear receptor",
        "explanation": "Correct. Thyroid hormones and corticosteroids are long-acting hormones that work through nuclear receptors to alter gene expression. Insulin and glucagon instead bind receptors on the cell surface."
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Key takeaway: Thyroid hormones and corticosteroids act through nuclear receptors to alter gene expression.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 21,
    "pdfQuote": "Work through nuclear receptor"
  },
  {
    "id": 13,
    "category": "Metabolic States: Fed and Fasting",
    "questionText": "The well-fed state, 2-4 hours after a normal meal, has which hormone pattern?",
    "options": [
      {
        "text": "Increased insulin, decreased glucagon",
        "explanation": "Correct. Dietary glucose stimulates insulin release and suppresses glucagon, raising the insulin-to-glucagon ratio. Liver and muscle then store glucose as glycogen, and adipose tissue stores fat."
      },
      {
        "text": "Decreased insulin, increased glucagon",
        "explanation": "Incorrect. This ratio mobilizes stored fuel. This would be the correct answer if the question had asked about the fasting state."
      },
      {
        "text": "Decreased insulin, increased cortisol",
        "explanation": "Incorrect. This pattern chronically mobilizes fuel. This would be the correct answer if the question had asked about prolonged physiologic stress."
      },
      {
        "text": "Increased epinephrine, decreased insulin",
        "explanation": "Incorrect. This pattern supports fight or flight. This would be the correct answer if the question had asked about acute stress."
      },
      {
        "text": "Increased glucagon, increased epinephrine",
        "explanation": "Incorrect. These hormones correct falling blood glucose. This would be the correct answer if the question had asked about hypoglycemia."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Key takeaway: The fed state has high insulin and low glucagon, favoring glycogen, fat, and protein synthesis.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 23,
    "pdfQuote": "Hormone status: high insulin"
  },
  {
    "id": 14,
    "category": "Metabolic States: Fed and Fasting",
    "questionText": "In the first hours of a fast, blood glucose is maintained mainly by which process?",
    "options": [
      {
        "text": "Muscle glycogen breakdown",
        "explanation": "Incorrect. Muscle keeps this glucose for itself. This would be the correct answer if the question had asked about muscle contraction."
      },
      {
        "text": "Hepatic glucose synthesis",
        "explanation": "Incorrect. This dominates once liver glycogen runs low. This would be the correct answer if the question had asked about prolonged fasting."
      },
      {
        "text": "Liver glycogen breakdown",
        "explanation": "Correct. The liver breaks down glycogen first and releases free glucose for brain and red blood cells. Gluconeogenesis becomes the main source later, as liver glycogen runs out."
      },
      {
        "text": "Adipose triglyceride breakdown",
        "explanation": "Incorrect. This releases fatty acids and glycerol. This would be the correct answer if the question had asked about fatty acid supply."
      },
      {
        "text": "Hepatic ketone body release",
        "explanation": "Incorrect. Ketones are not glucose. This would be the correct answer if the question had asked about handling excess hepatic acetyl CoA."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Key takeaway: Liver glycogen maintains blood glucose early in a fast, followed by hepatic gluconeogenesis.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 24,
    "pdfQuote": "Liver breaks down glycogen"
  },
  {
    "id": 15,
    "category": "Metabolic States: Starvation",
    "questionText": "After several weeks of starvation, how does the brain's fuel use change?",
    "options": [
      {
        "text": "Increased glucose use, decreased ketone use",
        "explanation": "Incorrect. Glucose is the preferred brain fuel. This would be the correct answer if the question had asked about refeeding."
      },
      {
        "text": "Increased fatty acid use, decreased ketone use",
        "explanation": "Incorrect. Muscle, not brain, readily burns fatty acids. This would be the correct answer if the question had asked about starving muscle."
      },
      {
        "text": "Increased glycogen use, decreased glucose use",
        "explanation": "Incorrect. The brain stores little glycogen. This would be the correct answer if the question had asked about the early fasting liver."
      },
      {
        "text": "Increased ketone use, decreased glucose use",
        "explanation": "Correct. Over weeks of starvation, blood ketone bodies become very high and supply most of the brain's fuel. Glucose from gluconeogenesis still supplies a smaller share."
      },
      {
        "text": "Increased lactate use, decreased ketone use",
        "explanation": "Incorrect. The liver clears lactate to make glucose. This would be the correct answer if the question had asked about vigorous exercise."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Key takeaway: In prolonged starvation the brain shifts to ketone bodies as its main fuel, with less reliance on glucose.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 28,
    "pdfQuote": "Fuel use in the brain during fasting and starvation"
  },
  {
    "id": 16,
    "category": "Organs: Muscle and Liver",
    "questionText": "Leucine, isoleucine, and valine are broken down mainly in which tissue?",
    "options": [
      {
        "text": "Skeletal muscle",
        "explanation": "Correct. Skeletal muscle is the main site of branched-chain amino acid degradation and can use them as fuel. Most other amino acids are degraded mainly in the liver."
      },
      {
        "text": "Liver",
        "explanation": "Incorrect. The liver handles most other amino acids. This would be the correct answer if the question had asked about urea synthesis."
      },
      {
        "text": "Brain",
        "explanation": "Incorrect. The brain relies mainly on glucose. This would be the correct answer if the question had asked about glucose dependence."
      },
      {
        "text": "Adipose tissue",
        "explanation": "Incorrect. Adipocytes mainly store triglyceride. This would be the correct answer if the question had asked about the energy storage depot."
      },
      {
        "text": "Erythrocytes",
        "explanation": "Incorrect. These cells lack mitochondria. This would be the correct answer if the question had asked about obligate glucose users."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Key takeaway: Branched-chain amino acids (leucine, isoleucine, valine) are degraded mainly in skeletal muscle.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 29,
    "pdfQuote": "Muscles are the main sites"
  },
  {
    "id": 17,
    "category": "Organs: Muscle and Liver",
    "questionText": "Lactate released by exercising muscle is taken up by the liver for which pathway?",
    "options": [
      {
        "text": "Glycogenolysis",
        "explanation": "Incorrect. This pathway breaks down stored glycogen. This would be the correct answer if the question had asked about glycogen use."
      },
      {
        "text": "Ketogenesis",
        "explanation": "Incorrect. This pathway uses fatty acid-derived acetyl CoA. This would be the correct answer if the question had asked about ketone production."
      },
      {
        "text": "Ureagenesis",
        "explanation": "Incorrect. This pathway disposes of ammonia. This would be the correct answer if the question had asked about amino acid nitrogen disposal."
      },
      {
        "text": "Lipolysis",
        "explanation": "Incorrect. This pathway hydrolyzes stored triglyceride. This would be the correct answer if the question had asked about fatty acid release."
      },
      {
        "text": "Gluconeogenesis",
        "explanation": "Correct. The liver converts muscle-derived lactate to glucose by gluconeogenesis and releases it into blood. Glycogenolysis also releases glucose, but from stored glycogen rather than lactate."
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Key takeaway: The liver uses lactate from muscle for gluconeogenesis and returns glucose to the blood.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 32,
    "pdfQuote": "Releases glucose synthesized from lactate"
  },
  {
    "id": 18,
    "category": "Regulation: Pathway Control",
    "questionText": "Which pathway has steps in the mitochondria and other steps in the cytosol?",
    "options": [
      {
        "text": "TCA cycle",
        "explanation": "Incorrect. This cycle runs inside the mitochondria. This would be the correct answer if the question had asked about acetyl CoA oxidation."
      },
      {
        "text": "Urea cycle",
        "explanation": "Correct. The urea cycle begins in the mitochondria and finishes in the cytosol; gluconeogenesis also uses these two compartments. Glycolysis and fatty acid synthesis stay in the cytosol."
      },
      {
        "text": "Glycolysis",
        "explanation": "Incorrect. This pathway runs in the cytosol. This would be the correct answer if the question had asked about anaerobic ATP production."
      },
      {
        "text": "Ketone body synthesis",
        "explanation": "Incorrect. This pathway runs inside liver mitochondria. This would be the correct answer if the question had asked about acetoacetate production."
      },
      {
        "text": "Pentose phosphate pathway",
        "explanation": "Incorrect. This pathway runs in the cytosol. This would be the correct answer if the question had asked about NADPH production."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Key takeaway: The urea cycle and gluconeogenesis are split between mitochondria and cytosol.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 33,
    "pdfQuote": "involve steps that occur partly in the"
  },
  {
    "id": 19,
    "category": "Regulation: Pathway Control",
    "questionText": "Regulation of a metabolic pathway typically targets which type of step?",
    "options": [
      {
        "text": "Fast, reversible, near-equilibrium step",
        "explanation": "Incorrect. These steps follow substrate and product levels. This would be the correct answer if the question had asked about unregulated reactions."
      },
      {
        "text": "Reversible step shared by opposing pathways",
        "explanation": "Incorrect. Shared enzymes cannot control each direction separately. This would be the correct answer if the question had asked about near-equilibrium reactions."
      },
      {
        "text": "Spontaneous, nonenzymatic step",
        "explanation": "Incorrect. No enzyme is available to regulate. This would be the correct answer if the question had asked about acetone formation."
      },
      {
        "text": "Slow, irreversible, committed step",
        "explanation": "Correct. Regulation occurs at rate-limiting steps, usually the first committed step, and these reactions are often irreversible. A small rate change there alters flux through the whole pathway."
      },
      {
        "text": "Rapid step with excess enzyme capacity",
        "explanation": "Incorrect. Small rate changes here barely alter flux. This would be the correct answer if the question had asked about non-rate-limiting reactions."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Key takeaway: Pathways are regulated at rate-limiting, committed, usually irreversible steps, where small rate changes alter overall flux.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 34,
    "pdfQuote": "rate-limiting steps"
  },
  {
    "id": 20,
    "category": "Hormones: Insulin and Glucagon",
    "questionText": "Glucagon binding to its receptor triggers which initial intracellular effect?",
    "options": [
      {
        "text": "Increased receptor tyrosine kinase activity",
        "explanation": "Incorrect. This begins receptor autophosphorylation. This would be the correct answer if the question had asked about insulin."
      },
      {
        "text": "Increased guanylate cyclase activity",
        "explanation": "Incorrect. This raises cGMP. This would be the correct answer if the question had asked about nitric oxide."
      },
      {
        "text": "Increased adenylate cyclase activity",
        "explanation": "Correct. The glucagon receptor is G protein-coupled and activates adenylate cyclase, which raises cAMP and activates protein kinases. Insulin instead activates its receptor's own tyrosine kinase."
      },
      {
        "text": "Increased phospholipase C activity",
        "explanation": "Incorrect. This generates IP3 and diacylglycerol. This would be the correct answer if the question had asked about alpha-1 adrenergic signaling."
      },
      {
        "text": "Increased nuclear receptor transcription",
        "explanation": "Incorrect. This slower effect alters gene expression. This would be the correct answer if the question had asked about thyroid hormone."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Key takeaway: Glucagon signals through a G protein-coupled receptor, adenylate cyclase, and protein kinase activation.",
    "lectureSource": "FOM22: Metabolism - Pathways",
    "pdfLecture": "FOM22",
    "pdfPage": 37,
    "pdfQuote": "Activation of adenylate cyclase"
  }
];

window.Test_Review_FOM22 = Test_Review_FOM22;
