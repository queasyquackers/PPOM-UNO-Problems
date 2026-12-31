// SET B - board-style items on the same lecture. File: Test_GI7_Boards.js
const Test_GI7_Boards = [
  {
    "id": 1,
    "category": "Gastroenterology: Digestion and Absorption",
    "questionText": "A 58-year-old woman comes to the physician because of fatigue and numb feet for 6 months. Endoscopic biopsy of the gastric corpus shows near-total loss of the cells that contain the proton pump. Biopsy of the antrum shows normal glands. Which of the following processes is most likely impaired in this patient?",
    "options": [
      {
        "text": "Release of gastrin by antral glands",
        "explanation": "Incorrect. Gastrin comes from antral G cells, and her antral biopsy is normal. This would be the correct answer if the antrum had been surgically removed."
      },
      {
        "text": "Release of cholecystokinin by fat",
        "explanation": "Incorrect. Cholecystokinin comes from duodenal I cells, which are not affected by corpus disease. This would be the correct answer if biopsy had shown destruction of the duodenal mucosa."
      },
      {
        "text": "Terminal ileal absorption of vitamin B12",
        "explanation": "Correct. The missing cells are parietal cells, which make intrinsic factor as well as acid. Without intrinsic factor, vitamin B12 is not absorbed in the terminal ileum, which fits her fatigue and numb feet. Gastrin release is a poorer choice because her antral glands are normal."
      },
      {
        "text": "Secretion of salivary R-protein",
        "explanation": "Incorrect. R-protein comes from saliva, and her disease is confined to the corpus. This would be the correct answer if she had lost salivary gland function after neck radiation."
      },
      {
        "text": "Bicarbonate secretion by the antrum",
        "explanation": "Incorrect. Mucous cells are present in her normal antral glands. This would be the correct answer if antral biopsy had shown loss of mucous cells."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Key takeaway: Loss of parietal cells removes both acid and intrinsic factor, so vitamin B12 absorption fails.",
    "lectureSource": "GI7: Physiology of the Stomach",
    "pdfLecture": "GI7",
    "pdfPage": 8,
    "pdfQuote": "Parietal cells also produce the intrinsic factor"
  },
  {
    "id": 2,
    "category": "Gastroenterology: Gastric Motility",
    "questionText": "A 49-year-old man has early fullness after a few bites since surgery that divided both vagal trunks. Manometry shows that pressure in the gastric fundus rises steeply with each swallow instead of falling. Loss of nerve-driven release of which of the following best explains this finding?",
    "options": [
      {
        "text": "Vasoactive intestinal peptide in the fundic wall",
        "explanation": "Correct. The fundus normally relaxes with swallowing through a vagovagal reflex. Vagal efferents drive inhibitory enteric neurons that release vasoactive intestinal peptide, so vagotomy leaves the fundus stiff and pressure climbs. Acetylcholine is also lost after vagotomy, but it contracts gastric muscle, so its loss would not raise fundic pressure."
      },
      {
        "text": "Acetylcholine at the pacemaker cells",
        "explanation": "Incorrect. Acetylcholine promotes contraction, so losing it would not make fundic pressure rise with swallowing. This would be the correct answer if he had weak antral contractions after vagotomy."
      },
      {
        "text": "Gastrin-releasing peptide at the antral G cells",
        "explanation": "Incorrect. This peptide controls gastrin release and does not set fundic tone during swallowing. This would be the correct answer if his gastrin response to vagal stimulation had been lost."
      },
      {
        "text": "Norepinephrine at the celiac ganglion targets",
        "explanation": "Incorrect. Sympathetic fibers were not divided, and the finding follows vagal injury. This would be the correct answer if he had undergone celiac plexus destruction with increased peristalsis."
      },
      {
        "text": "Calcitonin gene-related peptide at antral D cells",
        "explanation": "Incorrect. These sensory neurons respond to luminal acid and restore somatostatin. This would be the correct answer if luminal acid had failed to raise his somatostatin."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Key takeaway: Vagotomy abolishes receptive relaxation because the reflex needs vagal fibers and enteric VIP.",
    "lectureSource": "GI7: Physiology of the Stomach",
    "pdfLecture": "GI7",
    "pdfPage": 23,
    "pdfQuote": "Information travel to the medulla and then back"
  },
  {
    "id": 3,
    "category": "Gastroenterology: Acid Secretion",
    "questionText": "A 36-year-old man with burning epigastric pain begins a drug that competes with the mediator released by enterochromaffin-like cells at its parietal cell receptor. His vagal activity and serum gastrin concentration are unchanged. Compared with his response to the same meal before treatment, which of the following changes is most likely in his parietal cells?",
    "options": [
      {
        "text": "Cyclic AMP unchanged, cytosolic calcium reduced",
        "explanation": "Incorrect. Calcium depends on acetylcholine and gastrin, and neither pathway is blocked in him. This would be the correct answer if he had received a muscarinic receptor antagonist."
      },
      {
        "text": "Cyclic AMP elevated, cytosolic calcium unchanged",
        "explanation": "Incorrect. Histamine raises cyclic AMP, and his drug blocks that signal. This would be the correct answer if he had received an agent that releases histamine."
      },
      {
        "text": "Cyclic AMP elevated, cytosolic calcium reduced",
        "explanation": "Incorrect. His drug lowers cyclic AMP and spares the calcium pathway. This would be the correct answer if histamine release rose while a muscarinic antagonist was given."
      },
      {
        "text": "Cyclic AMP elevated, cytosolic calcium elevated",
        "explanation": "Incorrect. This pattern means all stimulants have increased, but his histamine signal is blocked. This would be the correct answer if a gastrin-secreting tumor had developed and he took no drug."
      },
      {
        "text": "Cyclic AMP reduced, cytosolic calcium unchanged",
        "explanation": "Correct. The mediator is histamine, which acts on H2 receptors coupled to adenylate cyclase. Blocking it lowers cyclic AMP. Acetylcholine and gastrin still raise calcium through their own receptors, so calcium signaling is preserved. A fall in calcium would instead point to blocked acetylcholine or gastrin receptors."
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Key takeaway: Blocking histamine at H2 receptors lowers cyclic AMP but leaves the calcium pathway of acetylcholine and gastrin intact.",
    "lectureSource": "GI7: Physiology of the Stomach",
    "pdfLecture": "GI7",
    "pdfPage": 11,
    "pdfQuote": "histamine (paracrine pathway)"
  },
  {
    "id": 4,
    "category": "Gastroenterology: Acid Secretion",
    "questionText": "A 44-year-old woman has recurrent duodenal ulcers and a gastrin-secreting tumor. She takes a drug that fully blocks parietal cell histamine receptors. Her acid output falls but remains well above normal. Which of the following best explains the acid secretion that persists during treatment?",
    "options": [
      {
        "text": "Gastrin-driven histamine release by ECL cells",
        "explanation": "Incorrect. Histamine is still released, but her drug blocks its parietal cell receptor. This would be the correct answer if her drug had blocked parietal cell CCK2 receptors instead of histamine receptors."
      },
      {
        "text": "Gastrin acting at parietal cell CCK2 receptors",
        "explanation": "Correct. Gastrin raises acid in two ways: directly at parietal cell CCK2 receptors and indirectly by releasing histamine from ECL cells. Her drug blocks the effect of histamine, so the indirect route is closed. The direct route, which signals through calcium, continues. Extra histamine release cannot explain it because its parietal receptor is blocked."
      },
      {
        "text": "Secretin release from acidified duodenum",
        "explanation": "Incorrect. Secretin inhibits acid secretion, so it would lower her output. This would be the correct answer if her acid output had fallen after duodenal acid infusion."
      },
      {
        "text": "Somatostatin release from antral D cells",
        "explanation": "Incorrect. Somatostatin inhibits parietal, ECL, and G cells, so it would lower her output. This would be the correct answer if acid output had fallen with low gastric pH."
      },
      {
        "text": "Motilin release during the fasting state",
        "explanation": "Incorrect. Motilin drives fasting contractions and is not the stimulus here. This would be the correct answer if manometry had shown fasting contractions sweeping the bowel."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Key takeaway: Gastrin drives acid directly through CCK2 receptors, so histamine blockade alone leaves residual secretion.",
    "lectureSource": "GI7: Physiology of the Stomach",
    "pdfLecture": "GI7",
    "pdfPage": 11,
    "pdfQuote": "hormonal pathway"
  },
  {
    "id": 5,
    "category": "Gastroenterology: Acid Inhibition",
    "questionText": "A 61-year-old man with a bleeding ulcer receives an infusion of a long-acting analog of the peptide made by gastric D cells. Which of the following patterns is most likely during the infusion?",
    "options": [
      {
        "text": "Gastrin decreased, histamine increased, acid secretion decreased",
        "explanation": "Incorrect. Somatostatin inhibits ECL cells directly, so histamine would not climb. This would be the correct answer if gastrin fell while an unrelated agent released histamine."
      },
      {
        "text": "Gastrin increased, histamine decreased, acid secretion increased",
        "explanation": "Incorrect. Somatostatin inhibits G cells and parietal cells. This would be the correct answer if a gastrin-secreting tumor coexisted with ECL cell loss."
      },
      {
        "text": "Gastrin increased, histamine increased, acid secretion decreased",
        "explanation": "Incorrect. The analog restrains both G cells and ECL cells. This would be the correct answer if he had been treated with a proton pump inhibitor."
      },
      {
        "text": "Gastrin decreased, histamine decreased, acid secretion decreased",
        "explanation": "Correct. The D cell peptide is somatostatin. It acts on G cells, ECL cells, and parietal cells, so gastrin, histamine, and acid all fall. A pattern with preserved histamine is wrong because ECL cells are inhibited directly and also lose their gastrin stimulus."
      },
      {
        "text": "Gastrin increased, histamine increased, acid secretion increased",
        "explanation": "Incorrect. This pattern reflects loss of somatostatin restraint, not added somatostatin. This would be the correct answer if he had a gastrin-secreting tumor."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Key takeaway: A somatostatin analog lowers gastrin, histamine, and acid together.",
    "lectureSource": "GI7: Physiology of the Stomach",
    "pdfLecture": "GI7",
    "pdfPage": 12,
    "pdfQuote": "the central inhibitory mechanism on acid"
  },
  {
    "id": 6,
    "category": "Gastroenterology: Acid Inhibition",
    "questionText": "A 52-year-old woman has taken a daily drug that blocks the parietal cell proton pump for 1 year. Gastric aspirate pH is 6. Which of the following hormone patterns is most likely in this patient?",
    "options": [
      {
        "text": "Somatostatin elevated, gastrin reduced",
        "explanation": "Incorrect. D cells respond to low pH, but her gastric pH is 6. This would be the correct answer if gastric pH had been very low from excess acid."
      },
      {
        "text": "Somatostatin reduced, gastrin reduced",
        "explanation": "Incorrect. Less somatostatin frees G cells, so gastrin would not fall. This would be the correct answer if she had undergone surgical removal of the antrum."
      },
      {
        "text": "Somatostatin elevated, gastrin elevated",
        "explanation": "Incorrect. Her high gastric pH does not stimulate D cells. This would be the correct answer if a gastrin-secreting tumor had driven gastric pH very low."
      },
      {
        "text": "Somatostatin reduced, gastrin elevated",
        "explanation": "Correct. Low gastric pH normally stimulates D cells to release somatostatin, which inhibits G cells. Her pH of 6 removes that stimulus, so somatostatin falls and gastrin rises. A fall in both hormones is less likely because loss of somatostatin releases G cells from restraint."
      },
      {
        "text": "Somatostatin unchanged, gastrin unchanged",
        "explanation": "Incorrect. A gastric pH of 6 removes the acid signal that both cells follow. This would be the correct answer if she had normal gastric acidity and took no drug."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Key takeaway: Removing gastric acid removes negative feedback, so somatostatin falls and gastrin rises.",
    "lectureSource": "GI7: Physiology of the Stomach",
    "pdfLecture": "GI7",
    "pdfPage": 19,
    "pdfQuote": "Summary of gastric secretions."
  },
  {
    "id": 7,
    "category": "Gastroenterology: Digestion and Absorption",
    "questionText": "A 67-year-old man takes a potent acid-suppressing drug for reflux. During a test meal, his gastric pH stays at 6. Which of the following gastric processes is most likely reduced in this patient?",
    "options": [
      {
        "text": "Release of gastrin from the antrum",
        "explanation": "Incorrect. Food in the stomach with a pH of 6 favors gastrin release rather than reducing it. This would be the correct answer if he had received a somatostatin analog."
      },
      {
        "text": "Conversion of pepsinogen to pepsin",
        "explanation": "Correct. Pepsinogen is converted to pepsin by low luminal pH. Pepsin also works best near pH 3, so both its activation and protein digestion fall in this patient. Gastrin release is a poorer choice because food and a higher pH favor it."
      },
      {
        "text": "Relaxation of the fundus with swallowing",
        "explanation": "Incorrect. This vagovagal reflex responds to swallowing and stretch, not to luminal pH. This would be the correct answer if he had undergone truncal vagotomy."
      },
      {
        "text": "Mixing contractions of the antrum",
        "explanation": "Incorrect. Mixing depends on vagal input and slow waves, which acid suppression spares. This would be the correct answer if he had taken a muscarinic antagonist."
      },
      {
        "text": "Mucus secretion by surface cells",
        "explanation": "Incorrect. Surface cells do not need an acidic lumen to secrete mucus. This would be the correct answer if biopsy had shown loss of the surface epithelium."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Key takeaway: Raising gastric pH reduces pepsin formation and protein digestion in the stomach.",
    "lectureSource": "GI7: Physiology of the Stomach",
    "pdfLecture": "GI7",
    "pdfPage": 7,
    "pdfQuote": "Optimum for proteolytic activity is around"
  },
  {
    "id": 8,
    "category": "Gastroenterology: Acid Secretion",
    "questionText": "A 29-year-old man undergoes catheter sampling of the vein draining the gastric corpus while a gastrin analog maximally stimulates acid secretion. Compared with arterial blood, which of the following plasma patterns is most likely in this venous sample?",
    "options": [
      {
        "text": "Bicarbonate elevated, chloride reduced",
        "explanation": "Correct. Carbonic anhydrase in the parietal cell generates hydrogen ions and bicarbonate. Hydrogen ions are pumped into the lumen, while bicarbonate leaves across the basolateral membrane in exchange for chloride. Venous blood therefore gains bicarbonate and loses chloride. Unchanged chloride is less likely because the exchanger moves both ions together."
      },
      {
        "text": "Bicarbonate reduced, chloride elevated",
        "explanation": "Incorrect. This is the reverse of basolateral exchange in a stimulated parietal cell. This would be the correct answer if blood had been sampled from tissue secreting bicarbonate into the lumen."
      },
      {
        "text": "Bicarbonate elevated, chloride unchanged",
        "explanation": "Incorrect. Bicarbonate exit is coupled to chloride entry, so venous chloride falls too. This would be the correct answer if bicarbonate had been infused into a tributary of the sampled vein at rest."
      },
      {
        "text": "Bicarbonate reduced, chloride reduced",
        "explanation": "Incorrect. Stimulated parietal cells add bicarbonate to venous blood. This would be the correct answer if the sampled vein had drained bowel secreting fluid rich in both ions."
      },
      {
        "text": "Bicarbonate unchanged, chloride unchanged",
        "explanation": "Incorrect. Maximal acid secretion moves both ions across the basolateral membrane. This would be the correct answer if a proton pump inhibitor had abolished his acid secretion."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Key takeaway: Each acid-secreting parietal cell adds bicarbonate to the blood and takes chloride from it.",
    "lectureSource": "GI7: Physiology of the Stomach",
    "pdfLecture": "GI7",
    "pdfPage": 9,
    "pdfQuote": "HCl Secretion and neutralization"
  },
  {
    "id": 9,
    "category": "Gastroenterology: Gastric Emptying",
    "questionText": "A 33-year-old woman has prolonged fullness after fried meals but not after low-fat meals of equal volume. During study, a lipid emulsion infused into her duodenum reproduces the fullness. Which of the following findings at the gastric outlet is most likely during the infusion?",
    "options": [
      {
        "text": "Pyloric tone reduced, pump rate elevated",
        "explanation": "Incorrect. This combination speeds emptying, but her fullness is prolonged. This would be the correct answer if a large meal volume had stretched the stomach before duodenal filling."
      },
      {
        "text": "Pyloric tone reduced, pump rate reduced",
        "explanation": "Incorrect. Cholecystokinin tightens the pylorus, so tone would not fall. This would be the correct answer if surgery had cut the pylorus and the vagus nerves."
      },
      {
        "text": "Pyloric tone elevated, pump rate elevated",
        "explanation": "Incorrect. Cholecystokinin inhibits the pump, so its rate would not climb. This would be the correct answer if strong peristalsis were working against a scarred pylorus."
      },
      {
        "text": "Pyloric tone unchanged, pump rate unchanged",
        "explanation": "Incorrect. The infusion reproduces her fullness, so outlet function has changed. This would be the correct answer if saline of neutral pH and tonicity had been infused slowly."
      },
      {
        "text": "Pyloric tone elevated, pump rate reduced",
        "explanation": "Correct. Fat in the duodenum stimulates I cells to release cholecystokinin. This hormone tightens the pyloric sphincter and inhibits the pyloric pump, so chyme stays in the stomach and fullness persists. A tight pylorus with a faster pump is less likely because the same duodenal signal inhibits the pump."
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Key takeaway: Duodenal fat slows emptying by tightening the pylorus and slowing the pyloric pump.",
    "lectureSource": "GI7: Physiology of the Stomach",
    "pdfLecture": "GI7",
    "pdfPage": 28,
    "pdfQuote": "Decreases the rate of pyloric pump"
  },
  {
    "id": 10,
    "category": "Gastroenterology: Gastric Emptying",
    "questionText": "A 40-year-old man undergoes a study in which dilute hydrochloric acid is infused into the duodenum. Gastric emptying slows, gastric acid output falls, and bicarbonate secretion increases. Which of the following hormones most likely accounts for all of these responses?",
    "options": [
      {
        "text": "Cholecystokinin released by duodenal mucosa",
        "explanation": "Incorrect. It slows emptying, but the infusate contained acid and no fat. This would be the correct answer if a lipid emulsion had been infused into the duodenum."
      },
      {
        "text": "Gastric inhibitory peptide released by duodenal mucosa",
        "explanation": "Incorrect. It slows emptying, but the infusate was acid and not concentrated glucose. This would be the correct answer if hyperosmolar glucose had been infused and insulin had increased."
      },
      {
        "text": "Secretin released by duodenal mucosa",
        "explanation": "Correct. Acid in the duodenum stimulates S cells to release secretin. Secretin slows emptying, inhibits gastric acid secretion, and stimulates bicarbonate secretion, matching all three responses. Cholecystokinin also slows emptying, but its main trigger is fat rather than an acid infusion."
      },
      {
        "text": "Motilin released by intestinal mucosa",
        "explanation": "Incorrect. Motilin promotes contractions and does not reduce acid output. This would be the correct answer if fasting contractions had migrated from the antrum to the ileum."
      },
      {
        "text": "Gastrin released by antral mucosa",
        "explanation": "Incorrect. Gastrin increases acid output, but his output fell. This would be the correct answer if peptides placed in the stomach had increased acid output."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Key takeaway: Duodenal acid releases secretin, which slows emptying, lowers acid, and raises bicarbonate.",
    "lectureSource": "GI7: Physiology of the Stomach",
    "pdfLecture": "GI7",
    "pdfPage": 31,
    "pdfQuote": "From the duodenum inhibits Gastric Emptying"
  },
  {
    "id": 11,
    "category": "Gastroenterology: Gastric Motility",
    "questionText": "A 27-year-old woman has bloating between meals. She eats small snacks every hour while awake. Ambulatory manometry shows none of the cyclic contractions that normally sweep from the antrum to the ileum. Structural studies are normal. Which of the following is the most appropriate dietary advice?",
    "options": [
      {
        "text": "Eat smaller snacks at the same frequency",
        "explanation": "Incorrect. Any food intake stops the complex, and her snacks are already small. This would be the correct answer if she had early fullness from poor fundic relaxation."
      },
      {
        "text": "Allow several hours of fasting between meals",
        "explanation": "Correct. The missing contractions are the migrating motor complex, which clears residue and bacteria during fasting. Motilin drives it, and eating lowers motilin and stops the complex. Her hourly snacks keep her in the fed state, so fasting intervals should restore it. Smaller snacks would still interrupt the complex."
      },
      {
        "text": "Add fat to each snack",
        "explanation": "Incorrect. Fat adds duodenal signals and leaves her in the fed state. This would be the correct answer if rapid emptying after low-fat meals were the problem."
      },
      {
        "text": "Sip concentrated glucose drinks all day",
        "explanation": "Incorrect. Glucose intake is feeding, so motilin would stay low. This would be the correct answer if she needed frequent sugar for fasting hypoglycemia."
      },
      {
        "text": "Take a larger volume with each hourly snack",
        "explanation": "Incorrect. Larger hourly volumes prolong the fed state and suppress the complex further. This would be the correct answer if she needed more calories and had normal fasting contractions."
      }
    ],
    "correctAnswerIndex": 1,
    "clinicalPearl": "Key takeaway: The migrating motor complex needs a fasting interval because eating lowers motilin.",
    "lectureSource": "GI7: Physiology of the Stomach",
    "pdfLecture": "GI7",
    "pdfPage": 22,
    "pdfQuote": "Takes place during"
  },
  {
    "id": 12,
    "category": "Gastroenterology: Gastric Motility",
    "questionText": "A 64-year-old man with severe pain from pancreatic cancer undergoes destruction of the celiac ganglion. The vagus nerves are intact. Which of the following changes in gastric function is most likely after the procedure?",
    "options": [
      {
        "text": "Peristalsis increased, secretion increased, sphincter tone increased",
        "explanation": "Incorrect. Sphincter tightening is sympathetic, and that input was destroyed. This would be the correct answer if strong vagal activity met a mechanically narrowed pylorus."
      },
      {
        "text": "Peristalsis decreased, secretion decreased, sphincter tone increased",
        "explanation": "Incorrect. This is the sympathetic pattern, which he has lost. This would be the correct answer if he had acute hemorrhage with intense sympathetic activation."
      },
      {
        "text": "Peristalsis decreased, secretion increased, sphincter tone decreased",
        "explanation": "Incorrect. Peristalsis rises when sympathetic restraint is removed. This would be the correct answer if a muscle relaxant had been combined with a gastrin analog."
      },
      {
        "text": "Peristalsis increased, secretion decreased, sphincter tone decreased",
        "explanation": "Incorrect. Secretion is freed from sympathetic restraint and would not fall. This would be the correct answer if he also took a proton pump inhibitor."
      },
      {
        "text": "Peristalsis increased, secretion increased, sphincter tone decreased",
        "explanation": "Correct. The celiac ganglion supplies sympathetic fibers, which reduce peristalsis and secretion and tighten sphincters. Destroying it leaves vagal input unopposed, so peristalsis and secretion rise and sphincters relax. Increased sphincter tone is wrong because sphincter tightening is the sympathetic effect that was lost."
      }
    ],
    "correctAnswerIndex": 4,
    "clinicalPearl": "Key takeaway: Loss of celiac sympathetic input leaves vagal effects unopposed.",
    "lectureSource": "GI7: Physiology of the Stomach",
    "pdfLecture": "GI7",
    "pdfPage": 20,
    "pdfQuote": "Innervation of the Stomach"
  },
  {
    "id": 13,
    "category": "Gastroenterology: Gastric Motility",
    "questionText": "A 46-year-old woman has nausea and vomiting of food eaten hours earlier. Gastric biopsy shows marked loss of the pacemaker cells lying in the myenteric plexus between the muscle layers. The vagus nerves are intact. Which of the following gastric findings is most likely?",
    "options": [
      {
        "text": "Normal slow waves with weaker contractions",
        "explanation": "Incorrect. Her pacemaker cells are lost, so slow waves would not stay normal. This would be the correct answer if sympathetic activation had reduced action potentials with intact pacemaker cells."
      },
      {
        "text": "Frequent slow waves with stronger contractions",
        "explanation": "Incorrect. Retained food and pacemaker loss argue against strong contractions. This would be the correct answer if strong vagal stimulation had acted on intact pacemaker cells."
      },
      {
        "text": "Fewer slow waves with weaker contractions",
        "explanation": "Correct. The lost cells are interstitial cells of Cajal, which generate slow waves. With fewer slow waves reaching threshold, fewer action potentials fire and contractions weaken, so food is retained. Normal slow waves with weak contractions are less likely because the pacemaker itself is damaged."
      },
      {
        "text": "Normal slow waves with stronger contractions",
        "explanation": "Incorrect. Vomiting of old food indicates weak rather than strong contractions. This would be the correct answer if intact muscle were contracting against a scarred pylorus."
      },
      {
        "text": "Absent fundic relaxation with normal contractions",
        "explanation": "Incorrect. Her vagus nerves are intact, so receptive relaxation is preserved. This would be the correct answer if both vagal trunks had been divided but pacemaker cells were spared."
      }
    ],
    "correctAnswerIndex": 2,
    "clinicalPearl": "Key takeaway: Loss of interstitial cells of Cajal reduces slow waves, action potentials, and contraction strength.",
    "lectureSource": "GI7: Physiology of the Stomach",
    "pdfLecture": "GI7",
    "pdfPage": 25,
    "pdfQuote": "Generates slow waves"
  },
  {
    "id": 14,
    "category": "Gastroenterology: Acid Secretion",
    "questionText": "A 9-year-old boy fed by gastrostomy because of a blocked esophagus chews a favorite food and spits it out. His stomach is empty, yet gastric acid output rises within minutes. Which of the following interventions would most likely abolish this response?",
    "options": [
      {
        "text": "Blockade of stretch receptors in the stomach",
        "explanation": "Incorrect. His stomach is empty, so stretch is not the stimulus. This would be the correct answer if acid output had risen after a gastrostomy feeding."
      },
      {
        "text": "Blockade of peptide sensing by antral G cells",
        "explanation": "Incorrect. The food was spat out, so no peptides reached the antrum. This would be the correct answer if protein placed through the gastrostomy had raised acid output."
      },
      {
        "text": "Neutralization of acid within the duodenum",
        "explanation": "Incorrect. Duodenal acid inhibits gastric secretion, so neutralizing it would not abolish a rise. This would be the correct answer if acid infusion into the duodenum had lowered gastric output."
      },
      {
        "text": "Blockade of vagal transmission to the stomach",
        "explanation": "Correct. Acid output rises while the stomach is empty, so this is the cephalic phase, triggered by taste, smell, and thought of food. It reaches the stomach through the vagus, so vagal blockade abolishes it. Blocking stretch receptors would affect the gastric phase, which needs food in the stomach."
      },
      {
        "text": "Blockade of motilin receptors in the antrum",
        "explanation": "Incorrect. Motilin drives fasting contractions rather than acid secretion. This would be the correct answer if cyclic fasting contractions had been the response."
      }
    ],
    "correctAnswerIndex": 3,
    "clinicalPearl": "Key takeaway: Acid secretion before food reaches the stomach is vagal and belongs to the cephalic phase.",
    "lectureSource": "GI7: Physiology of the Stomach",
    "pdfLecture": "GI7",
    "pdfPage": 16,
    "pdfQuote": "gastric secretions regulated by the"
  },
  {
    "id": 15,
    "category": "Gastroenterology: Gastric Emptying",
    "questionText": "A 31-year-old man drinks a concentrated glucose solution. His gastric emptying slows, and his insulin increases more than when the same amount of glucose is given intravenously. Which of the following most likely accounts for both findings?",
    "options": [
      {
        "text": "GIP secreted by duodenal K cells",
        "explanation": "Correct. Hyperosmolar glucose in the duodenum stimulates K cells to release glucose-dependent insulinotropic polypeptide (GIP). It slows gastric emptying and stimulates insulin release, which intravenous glucose does not trigger. Cholecystokinin also slows emptying, but fat is its main trigger and the drink contained glucose alone."
      },
      {
        "text": "Cholecystokinin secreted by duodenal I cells",
        "explanation": "Incorrect. It slows emptying, but his drink contained glucose and no fat. This would be the correct answer if he had slow emptying after a fatty meal."
      },
      {
        "text": "Secretin secreted by duodenal S cells",
        "explanation": "Incorrect. It slows emptying, but the trigger is acid rather than glucose. This would be the correct answer if acid infusion had slowed emptying and raised bicarbonate secretion."
      },
      {
        "text": "Motilin secreted by intestinal Mo cells",
        "explanation": "Incorrect. Feeding lowers motilin, and motilin promotes contractions. This would be the correct answer if cyclic contractions had appeared several hours after a meal."
      },
      {
        "text": "Somatostatin secreted by gastric D cells",
        "explanation": "Incorrect. Somatostatin restrains acid secretion and does not account for greater insulin release. This would be the correct answer if low gastric pH had reduced gastrin and acid output."
      }
    ],
    "correctAnswerIndex": 0,
    "clinicalPearl": "Key takeaway: Duodenal glucose releases GIP, which slows emptying and raises insulin.",
    "lectureSource": "GI7: Physiology of the Stomach",
    "pdfLecture": "GI7",
    "pdfPage": 30,
    "pdfQuote": "Hyperosmolarity of glucose"
  }
];

window.Test_GI7_Boards = Test_GI7_Boards;
