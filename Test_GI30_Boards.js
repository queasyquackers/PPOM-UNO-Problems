// SET B - board-style items on the same lecture. File: Test_GI30_Boards.js
const Test_GI30_Boards = [
  {
    "id": 1,
    "category": "Biochemistry: Fatty Acid Oxidation Disorders",
    "questionText": "A 14-month-old boy is brought to the emergency department with lethargy after a day of vomiting and poor intake. Serum glucose is 31 mg/dL. Urinalysis shows no ketones. Cultured fibroblasts oxidize 16-carbon fatty acids to 10-carbon fragments but no further. Compared with a healthy fasting child, which of the following changes in his liver is most likely?",
    "options": [
      {
        "text": "Increased ketone body synthesis",
        "explanation": "Incorrect. This is the normal response to fasting, but his urine contains no ketones. This would be the correct answer if a healthy child had fasted for the same period."
      },
      {
        "text": "Increased malonyl CoA formation",
        "explanation": "Incorrect. His low glucose and poor intake favor a low insulin level, which reduces malonyl CoA. This would be the correct answer if he had just eaten a large carbohydrate meal."
      },
      {
        "text": "Decreased acetyl CoA production",
        "explanation": "Correct. Chain shortening stops at 10 carbons, which points to loss of the medium-chain acyl CoA dehydrogenase. Less acetyl CoA is formed, so ketone bodies are not made. Tissues then depend on glucose, which falls. Faster ketone synthesis is the normal fasting response, but his urine has no ketones."
      },
      {
        "text": "Decreased entry of long chains into mitochondria",
        "explanation": "Incorrect. His cells shorten 16-carbon chains, so entry is intact. This would be the correct answer if his cells could not oxidize 16-carbon chains but handled 8-carbon chains normally."
      },
      {
        "text": "Decreased activation of fatty acids by coenzyme A",
        "explanation": "Incorrect. Shortening of 16-carbon chains shows that activation has occurred. This would be the correct answer if his cells could not begin to oxidize fatty acids of any length."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Key takeaway: Fasting hypoglycemia without ketones, with oxidation stalling at medium-chain length, indicates MCAD deficiency and low acetyl CoA output.",
    "lectureSource": "GI30: Fatty Acid Breakdown",
    "pdfLecture": "GI30",
    "pdfPage": 26,
    "pdfQuote": "One of the most common inborn errors of metabolism"
  },
  {
    "id": 2,
    "category": "Biochemistry: Fatty Acid Oxidation Disorders",
    "questionText": "A newborn girl is evaluated after screening suggests an inherited enzyme defect. Further testing shows that her cells cannot oxidize medium-chain fatty acids. She is feeding well, and examination shows no abnormalities. Which of the following is the most appropriate long-term measure to prevent hypoglycemia?",
    "options": [
      {
        "text": "Regular feeding without long fasts",
        "explanation": "Correct. Her cells cannot oxidize medium-chain fatty acids, so she depends on glucose when food is withheld. Regular feeding keeps glucose available and limits demand for fat oxidation. Replacing carbohydrate with fat would supply more of the fuel she cannot use fully."
      },
      {
        "text": "Replacement of dietary carbohydrate with fat",
        "explanation": "Incorrect. She cannot fully oxidize fat and depends on glucose. This would be the correct answer if an infant had a defect in glucose use and normal fatty acid oxidation."
      },
      {
        "text": "Daily supplementation with vitamin B12",
        "explanation": "Incorrect. This vitamin supports the last step for odd-chain fatty acids, and her defect involves medium chains. This would be the correct answer if she had raised methylmalonyl CoA from cobalamin deficiency."
      },
      {
        "text": "Restriction of foods containing phytanic acid",
        "explanation": "Incorrect. Branched fatty acids need alpha-oxidation, but her defect affects medium chains. This would be the correct answer if an older patient had ataxia, neuropathy and retinitis pigmentosa."
      },
      {
        "text": "Insulin injection before each feeding",
        "explanation": "Incorrect. Insulin lowers glucose and would worsen her main risk. This would be the correct answer if she had marked hyperglycemia and ketoacidosis from absent insulin."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Key takeaway: Children who cannot oxidize medium-chain fatty acids stay safe by eating regularly and avoiding fasting.",
    "lectureSource": "GI30: Fatty Acid Breakdown",
    "pdfLecture": "GI30",
    "pdfPage": 26,
    "pdfQuote": "The most common inborn error of fatty acid oxidation"
  },
  {
    "id": 3,
    "category": "Biochemistry: Fatty Acid Oxidation Disorders",
    "questionText": "A 3-year-old girl has muscle weakness and has had two episodes of hypoglycemia without ketones after missed meals. Carnitine is nearly undetectable in her plasma and muscle. Her clinician plans a diet containing fat that her mitochondria can still oxidize. Which of the following is the most appropriate dietary fat source?",
    "options": [
      {
        "text": "Triacylglycerols with palmitate chains",
        "explanation": "Incorrect. Palmitate has 16 carbons and needs carnitine, which she lacks. This would be the correct answer if a child had normal carnitine and needed a 16-carbon saturated fat source."
      },
      {
        "text": "Triacylglycerols with oleate chains",
        "explanation": "Incorrect. Oleate has 18 carbons and needs carnitine for entry. This would be the correct answer if a child had normal carnitine and needed a monounsaturated fat source."
      },
      {
        "text": "Triacylglycerols with stearate chains",
        "explanation": "Incorrect. Stearate has 18 carbons, so its entry fails at her carnitine level. This would be the correct answer if a child had normal carnitine and needed an 18-carbon saturated fat source."
      },
      {
        "text": "Triacylglycerols with 8-carbon chains",
        "explanation": "Correct. Her low carnitine prevents long chains from entering mitochondria, which explains fasting hypoglycemia without ketones. Medium chains of 6 to 10 carbons enter by diffusion and do not need carnitine. Oleate is a common dietary fatty acid, but its 18-carbon chain depends on the missing carrier."
      },
      {
        "text": "Triacylglycerols with 24-carbon chains",
        "explanation": "Incorrect. Peroxisomes shorten these only to long chains, which still need carnitine. This would be the correct answer if a patient had normal peroxisomes and normal carnitine."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Key takeaway: When carnitine transport fails, medium-chain fat remains usable because it diffuses into mitochondria.",
    "lectureSource": "GI30: Fatty Acid Breakdown",
    "pdfLecture": "GI30",
    "pdfPage": 24,
    "pdfQuote": "bypassing the long chain fatty acid"
  },
  {
    "id": 4,
    "category": "Biochemistry: Regulation of Lipolysis and Oxidation",
    "questionText": "A 52-year-old man with excess liver fat enters a trial of an oral drug that blocks the first committed step of fatty acid synthesis in hepatocytes. After 12 weeks, the malonyl CoA concentration in liver tissue has fallen markedly. Which of the following additional changes in his liver is most likely?",
    "options": [
      {
        "text": "Decreased beta-oxidation of palmitate",
        "explanation": "Incorrect. Lower malonyl CoA relieves inhibition of entry, so palmitate oxidation rises. This would be the correct answer if he had a high insulin level and abundant malonyl CoA after meals."
      },
      {
        "text": "Increased formation of fatty acyl carnitine",
        "explanation": "Correct. Malonyl CoA normally inhibits CPT-I, which attaches long chains to carnitine. A lower malonyl CoA concentration lifts that inhibition, so more fatty acyl carnitine forms and oxidation rises. Lipase activity in adipose tissue follows hormones, so a fall in liver malonyl CoA does not reduce it."
      },
      {
        "text": "Decreased activity of hormone-sensitive lipase",
        "explanation": "Incorrect. This lipase acts in adipose tissue and responds to insulin and glucagon, not liver malonyl CoA. This would be the correct answer if he had received an insulin infusion."
      },
      {
        "text": "Increased dependence on peroxisomal shortening",
        "explanation": "Incorrect. Peroxisomes handle chains longer than 20 carbons, and his drug does not change chain length. This would be the correct answer if he had a large intake of very long chain fatty acids."
      },
      {
        "text": "Decreased yield of NADH from fatty acids",
        "explanation": "Incorrect. More fatty acid entry gives more NADH. This would be the correct answer if he had an inherited defect of acyl CoA dehydrogenase."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Key takeaway: Lowering malonyl CoA releases CPT-I from inhibition and increases oxidation of long-chain fatty acids.",
    "lectureSource": "GI30: Fatty Acid Breakdown",
    "pdfLecture": "GI30",
    "pdfPage": 23,
    "pdfQuote": "When fatty acid synthesis is not occurring"
  },
  {
    "id": 5,
    "category": "Biochemistry: Regulation of Lipolysis and Oxidation",
    "questionText": "A 41-year-old woman has had recurrent episodes of headache, sweating and palpitations for several months and has lost weight. Plasma metanephrines are markedly increased. During an episode, she is pale and sweaty, and plasma free fatty acids are increased. Which of the following changes in her adipocytes is most likely during an episode?",
    "options": [
      {
        "text": "Increased action of protein phosphatase 1 on lipase",
        "explanation": "Incorrect. This would inactivate the lipase and lower free fatty acids, but hers are increased. This would be the correct answer if she had an insulin-secreting tumor with low fatty acids."
      },
      {
        "text": "Decreased cyclic AMP concentration",
        "explanation": "Incorrect. Catecholamine excess raises cyclic AMP in fat cells. This would be the correct answer if she had just eaten and had a high insulin and low glucagon level."
      },
      {
        "text": "Increased triacylglycerol storage",
        "explanation": "Incorrect. Her weight loss and high fatty acids indicate fat breakdown. This would be the correct answer if she had gained weight with a persistently high insulin level."
      },
      {
        "text": "Decreased release of glycerol into blood",
        "explanation": "Incorrect. Triacylglycerol breakdown releases glycerol along with fatty acids. This would be the correct answer if she had received insulin and her fatty acids had fallen."
      },
      {
        "text": "Increased phosphorylation of hormone-sensitive lipase",
        "explanation": "Correct. Her episodes and high metanephrines indicate catecholamine excess. Epinephrine raises cyclic AMP and activates protein kinase A, which phosphorylates and activates hormone-sensitive lipase. Free fatty acids then enter the blood. Protein phosphatase 1 would inactivate the lipase and lower free fatty acids, which are increased."
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Key takeaway: Epinephrine drives lipolysis through cyclic AMP, protein kinase A and phosphorylated hormone-sensitive lipase.",
    "lectureSource": "GI30: Fatty Acid Breakdown",
    "pdfLecture": "GI30",
    "pdfPage": 17,
    "pdfQuote": "Hormonal regulation of the release of free"
  },
  {
    "id": 6,
    "category": "Endocrinology: Ketoacidosis",
    "questionText": "A 15-year-old boy has had excessive thirst, frequent urination and a 6-kg (13-lb) weight loss for 3 weeks and vomiting for 1 day. Respirations are deep at 32/min. Serum glucose is 540 mg/dL, and arterial pH is 7.14. Which of the following is the most likely initiating cause of his acidosis?",
    "options": [
      {
        "text": "Failure of the liver to consume ketone bodies",
        "explanation": "Incorrect. The liver normally lacks thiophorase, so this is true in health and does not start acidosis. This would be the correct answer if a tissue that normally burns ketone bodies had lost thiophorase."
      },
      {
        "text": "Unrestrained release of fatty acids from adipose tissue",
        "explanation": "Correct. Weight loss, marked hyperglycemia and acidosis in this boy indicate absent insulin. Nothing restrains hormone-sensitive lipase, so fatty acids flood the liver and become acidic ketone bodies. Blocked mitochondrial entry would lower ketone production and could not explain this acidosis."
      },
      {
        "text": "Excess malonyl CoA formation in hepatocytes",
        "explanation": "Incorrect. Absent insulin lowers malonyl CoA, and a high level would limit ketone formation. This would be the correct answer if he had low ketones after a carbohydrate-rich meal."
      },
      {
        "text": "Impaired shortening of very long fatty acids",
        "explanation": "Incorrect. This defect affects peroxisomes and does not raise glucose. This would be the correct answer if he were a newborn with blindness, deafness and inability to feed."
      },
      {
        "text": "Blocked entry of long chains into mitochondria",
        "explanation": "Incorrect. This would reduce ketone bodies and glucose, but his glucose is 540 mg/dL. This would be the correct answer if he had fasting hypoglycemia without ketones and low carnitine."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Key takeaway: Without insulin, adipose lipolysis runs unchecked and supplies the fatty acids that become acidic ketone bodies.",
    "lectureSource": "GI30: Fatty Acid Breakdown",
    "pdfLecture": "GI30",
    "pdfPage": 45,
    "pdfQuote": "Excessive production of"
  },
  {
    "id": 7,
    "category": "Endocrinology: Ketoacidosis",
    "questionText": "A 24-year-old woman is brought to the emergency department with nausea and confusion shortly after running out of insulin. Her breath has a sweet, fruity smell. Serum glucose is 468 mg/dL, and urinalysis shows ketones. Which of the following reactions most directly produces the compound responsible for her breath odor?",
    "options": [
      {
        "text": "Reduction of acetoacetate by NADH",
        "explanation": "Incorrect. This forms beta-hydroxybutyrate, which is not a gas and has no role in her breath odor. This would be the correct answer if the compound were the dissolved acid most increased in starvation."
      },
      {
        "text": "Splitting of HMG CoA into two products",
        "explanation": "Incorrect. This forms acetoacetate and acetyl CoA, one step before the odor compound. This would be the correct answer if the compound were the first ketone body formed in her liver."
      },
      {
        "text": "Hydrolysis of stored triacylglycerol",
        "explanation": "Incorrect. This releases fatty acids and glycerol, which do not give breath a fruity smell. This would be the correct answer if the compound were the albumin-bound fuel raised in her plasma."
      },
      {
        "text": "Spontaneous loss of carbon dioxide from acetoacetate",
        "explanation": "Correct. Insulin lack has raised her ketone bodies. Acetoacetate loses carbon dioxide without an enzyme and forms acetone, a gas that leaves through the lungs with a fruity smell. Reduction of acetoacetate gives beta-hydroxybutyrate, which adds to her acidosis but stays dissolved in blood."
      },
      {
        "text": "Carboxylation of propionyl CoA",
        "explanation": "Incorrect. This handles the end of odd-chain fatty acids, a minor dietary component. This would be the correct answer if the compound were a precursor of succinyl CoA in a patient eating odd-chain fat."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Key takeaway: Fruity breath in ketoacidosis is acetone, formed when acetoacetate loses carbon dioxide spontaneously.",
    "lectureSource": "GI30: Fatty Acid Breakdown",
    "pdfLecture": "GI30",
    "pdfPage": 43,
    "pdfQuote": "Acetone is derived non-enzymatically by"
  },
  {
    "id": 8,
    "category": "Biochemistry: Fasting and Ketone Use",
    "questionText": "A 36-year-old man is rescued after being trapped for nearly three weeks with water but no food. He is thin but alert and fully oriented. His breath has a faint fruity smell, and serum glucose is 58 mg/dL. Which of the following adaptations best explains his preserved mental function?",
    "options": [
      {
        "text": "Increased use of ketone bodies by the brain",
        "explanation": "Correct. After prolonged starvation his ketone bodies are very high, and the brain can then use them as a major fuel. This spares the limited glucose for red blood cells. Fatty acids are also abundant in starvation, but the brain does not use them as fuel."
      },
      {
        "text": "Increased use of fatty acids by the brain",
        "explanation": "Incorrect. Fatty acids are plentiful in starvation, but the brain does not burn them. This would be the correct answer if the preserved function were contraction of his heart muscle."
      },
      {
        "text": "Increased glucose release from stored glycogen",
        "explanation": "Incorrect. Liver glycogen is depleted within about a day, and he has had no food for weeks. This would be the correct answer if he had missed meals for 8 hours."
      },
      {
        "text": "Increased thiophorase activity in the liver",
        "explanation": "Incorrect. The liver lacks thiophorase and exports ketone bodies, and his fruity breath shows ketosis. This would be the correct answer if his liver had abnormally gained this enzyme and his blood ketones were low."
      },
      {
        "text": "Increased insulin secretion by the pancreas",
        "explanation": "Incorrect. Insulin falls in starvation, and a rise would reduce his ketone bodies. This would be the correct answer if he had low ketones after eating a large meal."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Key takeaway: In long starvation the brain switches partly to ketone bodies, which preserves function and spares glucose.",
    "lectureSource": "GI30: Fatty Acid Breakdown",
    "pdfLecture": "GI30",
    "pdfPage": 9,
    "pdfQuote": "Brain prefers glucose, but it can adapt to use"
  },
  {
    "id": 9,
    "category": "Biochemistry: Fasting and Ketone Use",
    "questionText": "A researcher removes samples of five organs from a laboratory rat after an overnight fast and incubates them with radiolabeled acetoacetate. Labeled carbon dioxide is then measured. Four samples release large amounts. The fifth releases almost none, although it contains abundant mitochondria and makes acetoacetate itself. Which of the following is the most likely source of the fifth sample?",
    "options": [
      {
        "text": "Cardiac muscle",
        "explanation": "Incorrect. Heart muscle oxidizes ketone bodies and does not make acetoacetate for export. This would be the correct answer if the heart had an inherited loss of thiophorase and the sample did not make acetoacetate."
      },
      {
        "text": "Cerebral cortex",
        "explanation": "Incorrect. Brain adapts to use ketone bodies during starvation and would release labeled carbon dioxide. This would be the correct answer if the sample had failed to oxidize labeled fatty acids."
      },
      {
        "text": "Renal cortex",
        "explanation": "Incorrect. Kidney uses ketone bodies as fuel and would release labeled carbon dioxide. This would be the correct answer if the kidney sample alone had lost thiophorase activity."
      },
      {
        "text": "Skeletal muscle",
        "explanation": "Incorrect. Muscle has thiophorase and oxidizes ketone bodies. This would be the correct answer if the sample had been unable to release free glucose into the blood."
      },
      {
        "text": "Liver",
        "explanation": "Correct. The fifth sample makes acetoacetate but does not oxidize it. This matches the liver, which produces ketone bodies but lacks thiophorase, the enzyme that returns them to acetyl CoA. Brain tissue prefers glucose, but it has the enzyme and oxidizes ketone bodies when they are available."
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Key takeaway: The organ that makes ketone bodies cannot burn them, because liver lacks thiophorase.",
    "lectureSource": "GI30: Fatty Acid Breakdown",
    "pdfLecture": "GI30",
    "pdfPage": 44,
    "pdfQuote": "These are good fuels for"
  },
  {
    "id": 10,
    "category": "Genetics: Peroxisomal and Special Fatty Acid Disorders",
    "questionText": "A 3-day-old boy has been unable to feed since birth. He does not respond to light or sound. Electron microscopy of a liver biopsy specimen shows no peroxisomes. Which of the following compounds is most likely to be increased in his cells?",
    "options": [
      {
        "text": "Fatty acids of 6 to 10 carbons",
        "explanation": "Incorrect. These enter mitochondria by diffusion and do not need peroxisomal shortening. This would be the correct answer if he had fasting hypoglycemia without ketones from a medium-chain dehydrogenase defect."
      },
      {
        "text": "Ketone bodies made in the liver",
        "explanation": "Incorrect. These rise when lipolysis is excessive, and nothing here suggests that. This would be the correct answer if he had severe hyperglycemia and acidosis from absent insulin."
      },
      {
        "text": "Fatty acids longer than 20 carbons",
        "explanation": "Correct. Blindness, deafness, inability to feed and absent peroxisomes indicate Zellweger syndrome. Chains longer than 20 carbons must be shortened in peroxisomes before mitochondria can use them, so they accumulate. Fatty acids of 6 to 10 carbons enter mitochondria directly and do not need peroxisomes."
      },
      {
        "text": "Methylmalonyl CoA from odd chains",
        "explanation": "Incorrect. This rises when the vitamin B12-dependent mutase fails, which does not remove peroxisomes. This would be the correct answer if he were born to a mother with severe vitamin B12 deficiency."
      },
      {
        "text": "Triacylglycerols in adipose tissue",
        "explanation": "Incorrect. An infant unable to feed does not build up fat stores. This would be the correct answer if he were overfed and had a persistently high insulin level."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Key takeaway: Absent peroxisomes in a blind, deaf newborn who cannot feed means very long chain fatty acids accumulate.",
    "lectureSource": "GI30: Fatty Acid Breakdown",
    "pdfLecture": "GI30",
    "pdfPage": 35,
    "pdfQuote": "Patients are usually"
  },
  {
    "id": 11,
    "category": "Genetics: Peroxisomal and Special Fatty Acid Disorders",
    "questionText": "A 23-year-old man has had progressive night blindness, unsteady gait and numbness in both feet for 3 years. Examination shows ataxia and pigment clumping in both retinas. Plasma contains a large excess of a methyl-branched fatty acid that comes from his diet. Failure of which of the following steps is the most likely cause?",
    "options": [
      {
        "text": "Conversion of a cis double bond to trans",
        "explanation": "Incorrect. This step handles unsaturated chains, but his fatty acid carries methyl branches. This would be the correct answer if unsaturated dietary fatty acids had accumulated in his plasma."
      },
      {
        "text": "Attachment of carnitine to an activated chain",
        "explanation": "Incorrect. This would impair long-chain oxidation in general, not one branched acid. This would be the correct answer if he had fasting hypoglycemia with low ketones."
      },
      {
        "text": "Carboxylation of a three-carbon unit",
        "explanation": "Incorrect. This step acts after the branched chain has been partly broken down. This would be the correct answer if he had biotin deficiency and propionyl CoA had accumulated."
      },
      {
        "text": "Release of the carboxyl carbon",
        "explanation": "Correct. Ataxia, neuropathy and retinitis pigmentosa with a branched dietary fatty acid indicate Refsum disease. Phytanic acid must lose its carboxyl carbon by alpha-oxidation before beta-oxidation can proceed. Loss of carnitine attachment would impair ordinary long chains and cause fasting hypoglycemia."
      },
      {
        "text": "Oxidation of the far methyl end",
        "explanation": "Incorrect. This pathway makes dicarboxylic acids for disposal and is not the main route for this acid. This would be the correct answer if his body could not clear foreign fatty acid-like compounds."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Key takeaway: Ataxia, neuropathy and retinitis pigmentosa with excess phytanic acid indicate failed alpha-oxidation.",
    "lectureSource": "GI30: Fatty Acid Breakdown",
    "pdfLecture": "GI30",
    "pdfPage": 36,
    "pdfQuote": "Oxidation of dietary"
  },
  {
    "id": 12,
    "category": "Genetics: Peroxisomal and Special Fatty Acid Disorders",
    "questionText": "A 61-year-old woman has fatigue and tingling in both feet 6 years after total gastrectomy. She has taken no supplements. Hemoglobin is 8.9 g/dL, and serum vitamin B12 is 85 pg/mL (N=200-800). Which of the following changes in fatty acid metabolism is most likely?",
    "options": [
      {
        "text": "Decreased carboxylation of propionyl CoA",
        "explanation": "Incorrect. This step needs biotin, and her deficiency is of vitamin B12. This would be the correct answer if she had biotin deficiency with normal vitamin B12."
      },
      {
        "text": "Increased methylmalonyl CoA from odd-chain fat",
        "explanation": "Correct. Gastrectomy has left her deficient in vitamin B12, the cofactor for methylmalonyl CoA mutase. The final three carbons of odd chains cannot become succinyl CoA, so methylmalonyl CoA accumulates. Carboxylation of propionyl CoA needs biotin, and this earlier step is intact."
      },
      {
        "text": "Increased phytanic acid from dietary fat",
        "explanation": "Incorrect. Alpha-oxidation does not depend on vitamin B12. This would be the correct answer if she had retinitis pigmentosa, ataxia and neuropathy since early adulthood."
      },
      {
        "text": "Decreased diffusion of medium chains into mitochondria",
        "explanation": "Incorrect. Diffusion needs no vitamin cofactor and is unaffected. This would be the correct answer if her mitochondrial membrane were impermeable to medium chains."
      },
      {
        "text": "Increased NADH yield per oxidation cycle",
        "explanation": "Incorrect. The yield per cycle is fixed and does not change with vitamin B12. This would be the correct answer if her tissue performed extra dehydrogenase steps in each cycle."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Key takeaway: Vitamin B12 deficiency stops methylmalonyl CoA mutase, so methylmalonyl CoA from odd-chain fat builds up.",
    "lectureSource": "GI30: Fatty Acid Breakdown",
    "pdfLecture": "GI30",
    "pdfPage": 33,
    "pdfQuote": "Oxidation of Fatty Acids with an"
  },
  {
    "id": 13,
    "category": "Endocrinology: Ketoacidosis",
    "questionText": "A 19-year-old woman with type 1 diabetes is admitted with vomiting and deep respirations after missing her insulin for several days. Serum glucose and ketone concentrations are markedly increased. An intravenous insulin infusion is started. Which of the following effects of this treatment most directly reduces ketone production?",
    "options": [
      {
        "text": "Increased protein kinase A action in adipocytes",
        "explanation": "Incorrect. This kinase activates lipolysis and is driven by glucagon, so it would worsen her ketosis. This would be the correct answer if she had received a glucagon infusion that raised ketones."
      },
      {
        "text": "Decreased malonyl CoA formation in hepatocytes",
        "explanation": "Incorrect. Insulin raises malonyl CoA, which limits mitochondrial entry. This would be the correct answer if she were fasting and her ketone production were rising."
      },
      {
        "text": "Increased ketone use by hepatocytes",
        "explanation": "Incorrect. Her liver lacks thiophorase with or without insulin. This would be the correct answer if the treated organ were muscle and she had high thiophorase activity."
      },
      {
        "text": "Increased acetone loss through the lungs",
        "explanation": "Incorrect. This removes a small amount of ketone after it forms and is not an insulin effect. This would be the correct answer if she were breathing deeply and had received no insulin."
      },
      {
        "text": "Decreased delivery of fatty acids to liver",
        "explanation": "Correct. Insulin activates protein phosphatase 1, which inactivates hormone-sensitive lipase in adipocytes. Fewer fatty acids reach her liver, so less acetyl CoA is available for ketone synthesis. Protein kinase A activity falls with insulin and would otherwise keep the lipase active."
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Key takeaway: Insulin treats ketoacidosis by switching off adipose lipolysis and cutting the fatty acid supply to the liver.",
    "lectureSource": "GI30: Fatty Acid Breakdown",
    "pdfLecture": "GI30",
    "pdfPage": 45,
    "pdfQuote": "ratio stimulates fat mobilization"
  },
  {
    "id": 14,
    "category": "Biochemistry: Regulation of Lipolysis and Oxidation",
    "questionText": "A healthy 27-year-old man fasts for 14 hours and then eats a large meal of rice and fruit. Two hours later, his plasma insulin has risen, and his rate of fatty acid oxidation has fallen sharply. Which of the following changes in his liver most likely contributes to this fall?",
    "options": [
      {
        "text": "Decreased carnitine attachment to long chains",
        "explanation": "Correct. Insulin and abundant carbohydrate favor fatty acid synthesis, which raises malonyl CoA. Malonyl CoA inhibits CPT-I, so long chains are not attached to carnitine and stay out of mitochondria. A fall in malonyl CoA belongs to fasting and would raise oxidation instead."
      },
      {
        "text": "Decreased malonyl CoA concentration",
        "explanation": "Incorrect. His insulin has risen, so malonyl CoA rises and restrains oxidation. This would be the correct answer if he were still fasting and his fatty acid oxidation were increasing."
      },
      {
        "text": "Increased cyclic AMP in response to glucagon",
        "explanation": "Incorrect. A carbohydrate meal lowers glucagon action. This would be the correct answer if he had extended his fast and his free fatty acids were rising."
      },
      {
        "text": "Increased conversion of acetyl CoA to ketones",
        "explanation": "Incorrect. Ketone synthesis falls after a carbohydrate meal. This would be the correct answer if he had continued to fast for several days."
      },
      {
        "text": "Decreased peroxisomal number",
        "explanation": "Incorrect. Peroxisomes do not disappear within hours of a meal. This would be the correct answer if he had been blind and deaf from birth with very long chain fatty acids in his cells."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Key takeaway: After a carbohydrate meal, malonyl CoA inhibits CPT-I and turns off long-chain fatty acid oxidation.",
    "lectureSource": "GI30: Fatty Acid Breakdown",
    "pdfLecture": "GI30",
    "pdfPage": 23,
    "pdfQuote": "Fatty acids are only being oxidized when"
  },
  {
    "id": 15,
    "category": "Biochemistry: Regulation of Lipolysis and Oxidation",
    "questionText": "A 48-year-old man has generalized edema from heavy urinary protein loss. Serum albumin is markedly decreased. He has not eaten since the previous morning because of a planned procedure. Movement of which of the following fuels through his blood is most likely to be impaired?",
    "options": [
      {
        "text": "Acetoacetate released from the liver",
        "explanation": "Incorrect. This ketone body dissolves in plasma, so low albumin does not limit it. This would be the correct answer if he had severe liver failure and normal albumin."
      },
      {
        "text": "Glycerol released from adipose tissue",
        "explanation": "Incorrect. Glycerol is water-soluble and reaches the liver without a carrier. This would be the correct answer if he had poor blood flow to adipose tissue and normal albumin."
      },
      {
        "text": "Fatty acids released from adipose tissue",
        "explanation": "Correct. His albumin is very low during a fast, when adipose tissue is releasing fatty acids. Their long hydrophobic chains need albumin as a carrier in plasma. Acetoacetate is also important during fasting, but it is water-soluble and needs no protein carrier."
      },
      {
        "text": "Glucose released from the liver",
        "explanation": "Incorrect. Glucose dissolves freely in plasma. This would be the correct answer if he had liver failure with fasting hypoglycemia and normal albumin."
      },
      {
        "text": "Beta-hydroxybutyrate released from the liver",
        "explanation": "Incorrect. This soluble ketone body travels without albumin. This would be the correct answer if he could not make ketone bodies because of an oxidation defect."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Key takeaway: Free fatty acids depend on albumin for transport, whereas ketone bodies, glycerol and glucose dissolve in plasma.",
    "lectureSource": "GI30: Fatty Acid Breakdown",
    "pdfLecture": "GI30",
    "pdfPage": 17,
    "pdfQuote": "molecules of fatty acid can be bound per albumin"
  }
];

window.Test_GI30_Boards = Test_GI30_Boards;
