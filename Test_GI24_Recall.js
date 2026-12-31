// SET A - first-order recall items, in lecture order.
const Test_GI24_Recall = [
  {
    "id": 1,
    "category": "Pancreas: Protective Mechanisms",
    "questionText": "Under normal conditions, trypsinogen is first converted to trypsin by which enzyme?",
    "options": [
      {
        "text": "Cathepsin B, a lysosomal protease",
        "explanation": "Incorrect. Cathepsin B activates trypsinogen inside injured acinar cells. This would be the correct answer if asked about activation in pancreatitis."
      },
      {
        "text": "Enteropeptidase, a brush border enzyme",
        "explanation": "Correct. Enteropeptidase cleaves trypsinogen only after it reaches the duodenum. In pancreatitis, lysosomal cathepsin B performs this step too early, inside the acinar cell."
      },
      {
        "text": "Phospholipase A2, a membrane-digesting enzyme",
        "explanation": "Incorrect. Phospholipase A2 is a trypsin-activated membrane enzyme. This would be the correct answer if asked about the enzyme causing fat necrosis."
      },
      {
        "text": "Elastase, a vessel-wall protease",
        "explanation": "Incorrect. Elastase is activated by trypsin and erodes vessels. This would be the correct answer if asked about the enzyme causing hemorrhage."
      },
      {
        "text": "Pancreatic lipase, a fat-digesting enzyme",
        "explanation": "Incorrect. Lipase digests fat and does not cleave trypsinogen. This would be the correct answer if asked about triglyceride digestion."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Key takeaway: Trypsinogen should be activated in the duodenum by enteropeptidase, not inside the pancreas.",
    "lectureSource": "GI24: Clinical Pancreatitis",
    "pdfLecture": "GI24",
    "pdfPage": 3,
    "pdfQuote": "Physiologic Activation"
  },
  {
    "id": 2,
    "category": "Pancreas: Protective Mechanisms",
    "questionText": "SPINK1 stored within zymogen granules protects the pancreas through which action?",
    "options": [
      {
        "text": "Secretion of bicarbonate into the ducts",
        "explanation": "Incorrect. Ductal cells secrete bicarbonate through a CFTR-dependent process. This would be the correct answer if asked about ductal flushing."
      },
      {
        "text": "Cleavage of trypsinogen in the duodenum",
        "explanation": "Incorrect. Enteropeptidase performs this cleavage at the brush border. This would be the correct answer if asked about normal zymogen activation."
      },
      {
        "text": "Separation of zymogens behind a membrane",
        "explanation": "Incorrect. The granule membrane provides this. This would be the correct answer if asked about the role of the granule wall."
      },
      {
        "text": "Suppression of prematurely activated trypsin",
        "explanation": "Correct. SPINK1 is a trypsin inhibitor packaged alongside the zymogens. It neutralizes small amounts of early trypsin, whereas bicarbonate secretion protects by flushing the ducts."
      },
      {
        "text": "Digestion of damaged acinar membranes",
        "explanation": "Incorrect. Phospholipase A2 does this. This would be the correct answer if asked about an enzyme that produces fat necrosis."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Key takeaway: SPINK1 is the built-in trypsin inhibitor that travels with the zymogens.",
    "lectureSource": "GI24: Clinical Pancreatitis",
    "pdfLecture": "GI24",
    "pdfPage": 3,
    "pdfQuote": "Intracellular Protection"
  },
  {
    "id": 3,
    "category": "Acute Pancreatitis: Pathogenesis",
    "questionText": "Early in acute pancreatitis, zymogen granules abnormally fuse with which acinar cell structure?",
    "options": [
      {
        "text": "Lysosomes",
        "explanation": "Correct. Fusion exposes trypsinogen to lysosomal cathepsin B, which converts it to trypsin inside the cell. Normally the granules stay separate and empty into the duct."
      },
      {
        "text": "Mitochondria",
        "explanation": "Incorrect. Mitochondria lack cathepsin B. This would be the correct answer if asked about the main site of ATP production."
      },
      {
        "text": "Cell nucleus",
        "explanation": "Incorrect. The nucleus holds zymogen genes. This would be the correct answer if asked about where zymogen genes are transcribed."
      },
      {
        "text": "Apical plasma membrane",
        "explanation": "Incorrect. Granules normally release their contents at this membrane. This would be the correct answer if asked about healthy zymogen secretion."
      },
      {
        "text": "Rough endoplasmic reticulum",
        "explanation": "Incorrect. This organelle is where zymogens are synthesized. This would be the correct answer if asked about the site of zymogen synthesis."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Key takeaway: Zymogen granules plus lysosomes puts trypsinogen in contact with cathepsin B, which starts autodigestion.",
    "lectureSource": "GI24: Clinical Pancreatitis",
    "pdfLecture": "GI24",
    "pdfPage": 4,
    "pdfQuote": "INTRA-ACINAR AUTODIGESTION CASCADE"
  },
  {
    "id": 4,
    "category": "Acute Pancreatitis: Pathogenesis",
    "questionText": "Saponification in acute pancreatitis affects serum calcium in which way?",
    "options": [
      {
        "text": "Rises as necrotic cells rupture",
        "explanation": "Incorrect. Rupture releases fatty acids, not calcium. This would be the correct answer if asked about potassium in cell lysis."
      },
      {
        "text": "Rises as trypsin digests bone",
        "explanation": "Incorrect. Pancreatic trypsin does not resorb bone. This would be the correct answer if asked about osteoclast activity."
      },
      {
        "text": "Falls as repeated vomiting depletes it",
        "explanation": "Incorrect. Vomiting mainly loses acid and fluid. This would be the correct answer if asked about chloride."
      },
      {
        "text": "Falls as the kidneys excrete it",
        "explanation": "Incorrect. Renal loss is not the mechanism here. This would be the correct answer if asked about diuretic-induced calcium loss."
      },
      {
        "text": "Falls as fatty acids bind it",
        "explanation": "Correct. Lipase releases fatty acids from necrotic fat; they bind calcium and form soaps, which lowers serum calcium. This is a consequence of the attack rather than its trigger."
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Key takeaway: Fat necrosis frees fatty acids, fatty acids bind calcium, and serum calcium falls.",
    "lectureSource": "GI24: Clinical Pancreatitis",
    "pdfLecture": "GI24",
    "pdfPage": 4,
    "pdfQuote": "form chalky calcium soaps"
  },
  {
    "id": 5,
    "category": "Acute Pancreatitis: Presentation",
    "questionText": "Flank ecchymosis in severe pancreatitis results from which process?",
    "options": [
      {
        "text": "Calcium deposition in necrotic abdominal fat",
        "explanation": "Incorrect. Calcium deposition in fat is saponification. This would be the correct answer if asked about the cause of hypocalcemia."
      },
      {
        "text": "Bilirubin accumulation from biliary obstruction",
        "explanation": "Incorrect. Bilirubin accumulation turns the skin yellow. This would be the correct answer if asked about jaundice from a common duct stone."
      },
      {
        "text": "Tracking of retroperitoneal blood along fascial planes",
        "explanation": "Correct. Grey Turner sign is blood from a hemorrhagic pancreas reaching the flanks. The same process around the umbilicus is Cullen sign."
      },
      {
        "text": "Leakage of surfactant-digesting enzymes into the lungs",
        "explanation": "Incorrect. Circulating phospholipase A2 injures alveoli. This would be the correct answer if asked about acute respiratory distress syndrome."
      },
      {
        "text": "Referred pain from visceral afferents",
        "explanation": "Incorrect. Visceral afferents produce pain and somatic findings, not bruising. This would be the correct answer if asked about viscerosomatic facilitation."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Key takeaway: Flank or periumbilical bruising in pancreatitis means retroperitoneal hemorrhage and severe disease.",
    "lectureSource": "GI24: Clinical Pancreatitis",
    "pdfLecture": "GI24",
    "pdfPage": 5,
    "pdfQuote": "Late Hemorrhagic Physical Signs"
  },
  {
    "id": 6,
    "category": "Acute Pancreatitis: Presentation",
    "questionText": "Pancreatic visceral afferents produce viscerosomatic facilitation at which spinal levels?",
    "options": [
      {
        "text": "T5 through T9",
        "explanation": "Correct. Pancreatic nociceptive afferents reach these segments by way of the celiac ganglion. Facilitation is most prominent on the left at T7, unlike the vagal reflexes felt in the suboccipital region."
      },
      {
        "text": "T1 through T4",
        "explanation": "Incorrect. Upper thoracic segments receive cardiac afferents. This would be the correct answer if asked about the heart."
      },
      {
        "text": "T10 through T11",
        "explanation": "Incorrect. These segments receive afferents from the small intestine and kidneys. This would be the correct answer if asked about midgut structures."
      },
      {
        "text": "T12 through L2",
        "explanation": "Incorrect. These segments receive afferents from the distal colon. This would be the correct answer if asked about hindgut structures."
      },
      {
        "text": "S2 through S4",
        "explanation": "Incorrect. These segments carry pelvic parasympathetic fibers. This would be the correct answer if asked about parasympathetic supply to the distal colon."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Key takeaway: Pancreatic inflammation facilitates T5 through T9, most prominently T7 on the left.",
    "lectureSource": "GI24: Clinical Pancreatitis",
    "pdfLecture": "GI24",
    "pdfPage": 5,
    "pdfQuote": "Epigastric Pain Radiating to the Back"
  },
  {
    "id": 7,
    "category": "Acute Pancreatitis: Diagnosis and Severity",
    "questionText": "The height of serum lipase elevation in acute pancreatitis has which relationship to disease severity?",
    "options": [
      {
        "text": "Rises in proportion to necrosis",
        "explanation": "Incorrect. Imaging, not lipase, assesses necrosis. This would be the correct answer if asked about necrotic volume on CT."
      },
      {
        "text": "Rises with the BISAP score",
        "explanation": "Incorrect. BISAP omits lipase. This would be the correct answer if asked about predicted in-hospital mortality."
      },
      {
        "text": "Falls as organ failure develops",
        "explanation": "Incorrect. Lipase does not track organ failure. This would be the correct answer if asked about urine output in kidney injury."
      },
      {
        "text": "Rises independently of outcome",
        "explanation": "Correct. Lipase at least three times normal supports the diagnosis, but its peak does not predict outcome. Severity is judged by bedside variables such as those in BISAP."
      },
      {
        "text": "Doubles with each complication",
        "explanation": "Incorrect. Lipase has no stepwise link to complications. This would be the correct answer if asked about a measure tracking complication count."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Key takeaway: Lipase helps diagnose acute pancreatitis; it does not grade it.",
    "lectureSource": "GI24: Clinical Pancreatitis",
    "pdfLecture": "GI24",
    "pdfPage": 6,
    "pdfQuote": "Lipase vs. Amylase Biomarkers"
  },
  {
    "id": 8,
    "category": "Acute Pancreatitis: Diagnosis and Severity",
    "questionText": "Which of the following findings adds a point to the BISAP score?",
    "options": [
      {
        "text": "Gallstones on ultrasound",
        "explanation": "Incorrect. Gallstones identify a cause of pancreatitis, not its severity. This would be the correct answer if asked about the leading etiology."
      },
      {
        "text": "Pleural effusion",
        "explanation": "Correct. Pleural effusion is the P in BISAP. The other variables are BUN, impaired mental status, systemic inflammatory response syndrome and age; enzyme levels are not included."
      },
      {
        "text": "Markedly elevated serum lipase",
        "explanation": "Incorrect. Lipase elevation is a diagnostic criterion. This would be the correct answer if asked about the revised Atlanta criteria."
      },
      {
        "text": "Epigastric pain radiating to the back",
        "explanation": "Incorrect. Typical pain is a diagnostic criterion. This would be the correct answer if asked about the clinical Atlanta criterion."
      },
      {
        "text": "Pancreatic calcification",
        "explanation": "Incorrect. Calcification indicates long-standing ductal and parenchymal disease. This would be the correct answer if asked about chronic pancreatitis."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Key takeaway: BISAP is BUN, Impaired mental status, SIRS, Age and Pleural effusion.",
    "lectureSource": "GI24: Clinical Pancreatitis",
    "pdfLecture": "GI24",
    "pdfPage": 6,
    "pdfQuote": "BISAP Clinical Risk Score"
  },
  {
    "id": 9,
    "category": "Acute Pancreatitis: Complications",
    "questionText": "The wall of a pancreatic pseudocyst is composed of which material?",
    "options": [
      {
        "text": "Simple columnar epithelium",
        "explanation": "Incorrect. An epithelial lining defines a true cyst. This would be the correct answer if asked about a true pancreatic cyst."
      },
      {
        "text": "Stratified squamous epithelium",
        "explanation": "Incorrect. Squamous epithelium lines sites such as the esophagus. This would be the correct answer if asked about the esophageal lining."
      },
      {
        "text": "Calcified protein plugs",
        "explanation": "Incorrect. Calcified plugs form stones within the ducts. This would be the correct answer if asked about ductal obstruction in chronic pancreatitis."
      },
      {
        "text": "Saponified fat with chalky deposits",
        "explanation": "Incorrect. Chalky fat results from fatty acids binding calcium. This would be the correct answer if asked about fat necrosis."
      },
      {
        "text": "Vascular fibrous layer without epithelium",
        "explanation": "Correct. A pseudocyst is walled off by fibrous and granulation tissue at least four weeks after an attack. A true cyst differs by having an epithelial lining."
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Key takeaway: No epithelial lining is what makes a pseudocyst \"pseudo.\"",
    "lectureSource": "GI24: Clinical Pancreatitis",
    "pdfLecture": "GI24",
    "pdfPage": 7,
    "pdfQuote": "Pancreatic Pseudocyst"
  },
  {
    "id": 10,
    "category": "Acute Pancreatitis: Complications",
    "questionText": "Circulating phospholipase A2 contributes to acute respiratory distress syndrome through which change?",
    "options": [
      {
        "text": "Eroded pulmonary artery walls",
        "explanation": "Incorrect. Elastase is the enzyme that erodes vessel walls. This would be the correct answer if asked about pancreatic hemorrhage."
      },
      {
        "text": "Bronchi obstructed by mucus",
        "explanation": "Incorrect. This enzyme does not plug airways. This would be the correct answer if asked about obstructive airway disease."
      },
      {
        "text": "Reduced surfactant in the alveoli",
        "explanation": "Correct. Phospholipase A2 digests surfactant phospholipids and injures the alveoli. This systemic complication is the leading cause of early death, unlike pseudocyst, a late local one."
      },
      {
        "text": "Collagen deposited in the interstitium",
        "explanation": "Incorrect. Collagen deposition describes fibrosis from activated myofibroblasts. This would be the correct answer if asked about chronic scarring."
      },
      {
        "text": "Lung compressed by a fluid collection",
        "explanation": "Incorrect. External compression comes from an effusion. This would be the correct answer if asked about a large pleural effusion."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Key takeaway: Phospholipase A2 destroys surfactant, making ARDS the leading cause of early death in acute pancreatitis.",
    "lectureSource": "GI24: Clinical Pancreatitis",
    "pdfLecture": "GI24",
    "pdfPage": 7,
    "pdfQuote": "ARDS & Systemic Complications"
  },
  {
    "id": 11,
    "category": "Chronic Pancreatitis: Mechanisms",
    "questionText": "Chronic alcohol use promotes protein plug formation through which change in pancreatic secretion?",
    "options": [
      {
        "text": "More bicarbonate with fewer enzymes",
        "explanation": "Incorrect. Alcohol has the reverse effect. This would be the correct answer if asked about well-flushed ducts."
      },
      {
        "text": "More water with unchanged enzymes",
        "explanation": "Incorrect. Extra water dilutes protein and discourages plugs. This would be the correct answer if asked about dilute pancreatic juice."
      },
      {
        "text": "Less enzyme with unchanged bicarbonate",
        "explanation": "Incorrect. Enzyme output falls late, after acinar cells are lost. This would be the correct answer if asked about acinar burnout."
      },
      {
        "text": "More enzymes with less bicarbonate",
        "explanation": "Correct. Alcohol raises enzyme secretion while bicarbonate secretion falls, so the juice thickens. The concentrated protein precipitates as plugs that later calcify."
      },
      {
        "text": "More trypsin inhibitor with less enzyme",
        "explanation": "Incorrect. This pattern would protect against premature trypsin activity. This would be the correct answer if asked about a protective secretory state."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Key takeaway: Alcohol makes pancreatic juice protein-rich and bicarbonate-poor, so it forms plugs that calcify.",
    "lectureSource": "GI24: Clinical Pancreatitis",
    "pdfLecture": "GI24",
    "pdfPage": 8,
    "pdfQuote": "Protein Plug & Calcification Theory"
  },
  {
    "id": 12,
    "category": "Chronic Pancreatitis: Mechanisms",
    "questionText": "Fibrosis in chronic pancreatitis results from transformation of which cells into myofibroblasts?",
    "options": [
      {
        "text": "Pancreatic acinar cells",
        "explanation": "Incorrect. Acinar cells make zymogens. This would be the correct answer if asked about the source of digestive enzymes."
      },
      {
        "text": "Pancreatic stellate cells",
        "explanation": "Correct. Repeated tissue injury activates stellate cells, which become myofibroblasts and lay down collagen. Acinar cells are the ones lost, not the ones producing scar."
      },
      {
        "text": "Pancreatic ductal cells",
        "explanation": "Incorrect. Ductal cells secrete bicarbonate-rich fluid. This would be the correct answer if asked about the source of bicarbonate."
      },
      {
        "text": "Islet beta cells",
        "explanation": "Incorrect. Beta cells secrete insulin and may be lost late. This would be the correct answer if asked about insulin production."
      },
      {
        "text": "Circulating neutrophils",
        "explanation": "Incorrect. Neutrophils take part in acute inflammation. This would be the correct answer if asked about early inflammatory infiltrates."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Key takeaway: Activated stellate cells are the collagen makers in chronic pancreatitis.",
    "lectureSource": "GI24: Clinical Pancreatitis",
    "pdfLecture": "GI24",
    "pdfPage": 8,
    "pdfQuote": "Pancreatic Stellate Cell Activation"
  },
  {
    "id": 13,
    "category": "Chronic Pancreatitis: Laboratory and Treatment",
    "questionText": "Serum lipase is often normal or low in chronic pancreatitis because of which change?",
    "options": [
      {
        "text": "Fewer functioning acinar cells",
        "explanation": "Correct. Burnt-out acini make too little enzyme to raise the serum level. In acute pancreatitis the acini are intact but injured, so lipase rises at least threefold."
      },
      {
        "text": "Faster renal clearance of enzymes",
        "explanation": "Incorrect. Renal clearance is not what lowers lipase here. This would be the correct answer if asked about enzyme elimination."
      },
      {
        "text": "Binding of lipase by calcium soaps",
        "explanation": "Incorrect. Calcium soaps form from fatty acids, not lipase. This would be the correct answer if asked about saponification."
      },
      {
        "text": "Inhibition of lipase by SPINK1",
        "explanation": "Incorrect. SPINK1 inhibits trypsin rather than lipase. This would be the correct answer if asked about control of premature trypsin."
      },
      {
        "text": "Trapping of enzymes in a pseudocyst",
        "explanation": "Incorrect. A pseudocyst does not lower serum lipase. This would be the correct answer if asked about the contents of a pseudocyst."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Key takeaway: A normal lipase does not exclude chronic pancreatitis, because burnt-out acini cannot raise it.",
    "lectureSource": "GI24: Clinical Pancreatitis",
    "pdfLecture": "GI24",
    "pdfPage": 9,
    "pdfQuote": "Amylase & Lipase Labs"
  },
  {
    "id": 14,
    "category": "Chronic Pancreatitis: Laboratory and Treatment",
    "questionText": "Long-term treatment of chronic pancreatitis combines enzyme replacement with supplements of which nutrient group?",
    "options": [
      {
        "text": "B-complex vitamins",
        "explanation": "Incorrect. These are water soluble. This would be the correct answer if asked about general alcohol-related deficiency."
      },
      {
        "text": "Essential amino acids",
        "explanation": "Incorrect. Amino acids are not routinely paired here. This would be the correct answer if asked about protein building blocks."
      },
      {
        "text": "Trace minerals",
        "explanation": "Incorrect. Trace minerals are not the group lost with fat. This would be the correct answer if asked about zinc or copper."
      },
      {
        "text": "Simple sugars",
        "explanation": "Incorrect. Simple sugars are absorbed without pancreatic enzymes. This would be the correct answer if asked about nutrients needing no enzyme digestion."
      },
      {
        "text": "Fat-soluble vitamins",
        "explanation": "Correct. Without pancreatic lipase, fat and vitamins A, D, E and K are poorly absorbed. Water-soluble vitamins do not share this dependence on fat digestion."
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Key takeaway: Chronic pancreatitis needs pancreatic enzymes plus vitamins A, D, E and K.",
    "lectureSource": "GI24: Clinical Pancreatitis",
    "pdfLecture": "GI24",
    "pdfPage": 9,
    "pdfQuote": "Primary Management"
  }
];

window.Test_GI24_Recall = Test_GI24_Recall;
