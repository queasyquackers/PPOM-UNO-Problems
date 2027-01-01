
// Block + section metadata.
const BLOCK_INFO = {
    name: "Block 3",
    subtitle: "Medical Sciences",
    volumeRoman: "I",
};

const SECTIONS = [
    { id: "neuro",  romanNumeral: "I",   name: "Neurology",                       dek: "The brain and the body.",        weeks: [1, 2, 3, 4] },
    { id: "psych",  romanNumeral: "II",  name: "Psychiatry",                      dek: "Mind and behavior.",             weeks: [6, 7, 8, 9] },
    { id: "msk",    romanNumeral: "III", name: "Musculoskeletal & Rheumatology",  dek: "Bone, joint, immune.",           weeks: [12, 13, 14, 15] },
    { id: "hemonc", romanNumeral: "IV",  name: "Hematology-Oncology",             dek: "Blood, marrow, malignancy.",     weeks: [17, 18, 19, 20] },
    // CPR Block 1 (semester 2): cardio, renal and pulmonary interwoven, lectures 1–54.
    // Tests are matched by a "Cardio-" name prefix (see getTestSection) rather
    // than by week, so their lecture numbers can stay 1–54 without colliding.
    // The prefix and the "cardio" id are historical, from the block's original
    // "Cardiovascular" name; they are routing keys, not display text.
    // weeks 1-5 restart with the new semester, so weeks 1-4 repeat Neurology's.
    // Safe: getTestSection matches the "Cardio-" prefix before it ever consults
    // weeks, and the week lookup below returns the first match (Neurology) for
    // "1-..." names. Week 5 is unique to this section (Block 3 has no week 5),
    // so it matches nothing else. The array is here so the section card reads
    // "Weeks 1-5".
    { id: "cardio", romanNumeral: "V",   name: "CPR Block 1",                     dek: "Cardio, renal, pulmonary.",      weeks: [1, 2, 3, 4, 5] },
    // CPR Block 2 (semester 2, weeks 7-11): lectures 55-112 continue the CV
    // number space and keep the "Cardio-" prefix; getTestSection routes them
    // here by the "(CVn)" lecture number, so no test name had to change.
    { id: "cpr2",   romanNumeral: "VI",  name: "CPR Block 2",                     dek: "Ischemia, rhythm, valves, lung.", weeks: [7, 8, 9, 10, 11] },
    // CPR Block 3 (semester 2, weeks 13-17): lectures 113 and up, routed the same way.
    { id: "cpr3",   romanNumeral: "VII", name: "CPR Block 3",                     dek: "Lung disease, infection, kidney.", weeks: [13, 14, 15, 16, 17] },
    // GI (semester 3, PPOM III weeks 1-4). Lecture numbers restart at 1, so tests carry a
    // "GI-" name prefix and a "(GIn)" id; weeks 1-4 repeat Neurology's, which is safe because
    // getTestSection matches the prefix before it consults weeks.
    { id: "gi",     romanNumeral: "VIII", name: "Gastrointestinal",               dek: "Gut, liver, pancreas, metabolism.", weeks: [1, 2, 3, 4] },
];

// First lecture number of CPR Block 2. CV numbers at or above it route to Section VI.
const CPR2_FIRST_LECTURE = 55;
// First lecture number of CPR Block 3. CV numbers at or above it route to Section VII.
const CPR3_FIRST_LECTURE = 113;

// Map a test name (e.g. "6-Pharm: Sedative Hypnotics (L48)") to its section.
// Pathoma-prefixed tests (e.g. "Pathoma-Acute Leukemia (6.2)") live under Section IV (Hematology-Oncology).
// Cardio-prefixed tests (e.g. "Cardio-Hemodynamics (CV16)") live under Section V (CPR Block 1),
// Section VI (CPR Block 2) when the lecture number is CPR2_FIRST_LECTURE or higher,
// or Section VII (CPR Block 3) when it is CPR3_FIRST_LECTURE or higher.
// Cardio2-Review-prefixed tests always route to Section VI (CPR Block 2), regardless of lecture id.
// Cardio3-Review-prefixed tests always route to Section VII (CPR Block 3), regardless of lecture id.
// GI-prefixed tests (e.g. "GI-Physiology: Stomach [Recall] (GI7)") live under Section VIII.
function getTestSection(testName) {
    if (/^GI-/.test(testName)) {
        return SECTIONS.find(s => s.id === "gi") || null;
    }
    if (/^Cardio2-Review:/.test(testName)) {
        return SECTIONS.find(s => s.id === "cpr2") || null;
    }
    if (/^Cardio3-Review:/.test(testName)) {
        return SECTIONS.find(s => s.id === "cpr3") || null;
    }
    if (/^Cardio-/.test(testName)) {
        // Weekly exams name a range "(CV55-67)"; its first number decides the block.
        const cv = testName.match(/\(CV(\d+)(?:[-–]\d+)?\)\s*$/);
        const n = cv ? parseInt(cv[1], 10) : 0;
        const id = n >= CPR3_FIRST_LECTURE ? "cpr3" : n >= CPR2_FIRST_LECTURE ? "cpr2" : "cardio";
        return SECTIONS.find(s => s.id === id) || null;
    }
    if (/^Pathoma-/.test(testName)) {
        return SECTIONS.find(s => s.id === "hemonc") || null;
    }
    const weekMatch = testName.match(/^(\d+)-/);
    if (!weekMatch) return null;
    const week = parseInt(weekMatch[1], 10);
    return SECTIONS.find(s => s.weeks.includes(week)) || null;
}

// CPR Block 1 curriculum weeks, by lecture number. The spans are uneven (week 3
// covers 11 lectures, week 5 covers 13, the rest 10), so they are listed rather
// than computed.
// Tests keep their "Cardio-" routing prefix; the week is derived at render time
// from the "(CVn)" in the test name, so no test has to be renamed to regroup.
const CPR_WEEKS = [[1, 10, 1], [11, 20, 2], [21, 31, 3], [32, 41, 4], [42, 54, 5],
                   [55, 67, 7], [68, 78, 8], [79, 89, 9], [90, 99, 10], [100, 112, 11],
                   [113, 121, 13], [122, 132, 14], [133, 142, 15], [143, 153, 16], [154, 163, 17]];
function cprWeek(n) {
    const row = CPR_WEEKS.find(([lo, hi]) => n >= lo && n <= hi);
    return row ? row[2] : null;
}

// GI block (PPOM III) curriculum weeks, by lecture number.
const GI_WEEKS = [[1, 16, 1], [17, 25, 2], [26, 42, 3], [43, 53, 4]];
function giWeek(n) {
    const row = GI_WEEKS.find(([lo, hi]) => n >= lo && n <= hi);
    return row ? row[2] : null;
}

if (typeof window !== "undefined") {
    window.giWeek = giWeek;
    window.BLOCK_INFO = BLOCK_INFO;
    window.SECTIONS = SECTIONS;
    window.getTestSection = getTestSection;
    window.cprWeek = cprWeek;
}
// NOTE: `testsToLoad` itself is attached after the array literal below,
// since the const is hoisted but not initialized until the assignment runs.

const testsToLoad = [

    // --- Week 1 (L1-13) ---
    { name: "1-OMM: Basics of Diagnosis (L1a)", data: window.Test_L1a },
    { name: "1-OMM: Diagnosis of the Pelvis (L1b)", data: window.Test_L1b },
    { name: "1-Neuroembryology (L2)", data: window.Test_L2 },
    { name: "1-Neuroanatomy: Meninges & CSF (L3)", data: window.Test_L3 },
    { name: "1-Blood Supply of the CNS (L4)", data: window.Test_L4 },
    { name: "1-Clinical Apps of Neuroimaging (L5)", data: window.Test_L5 },
    { name: "1-Spinal Cord Anatomy (L6)", data: window.Test_L6 },
    { name: "1-Brain Stem I (L7)", data: window.Test_L7 },
    { name: "1-Brain Stem II (L8)", data: window.Test_L8 },
    { name: "1-Reticular Formation (L9)", data: window.Test_L9 },
    { name: "1-Autonomic Nervous System (L10)", data: window.Test_L10 },
    { name: "1-Hypothalamus (L11)", data: window.Test_L11 },
    { name: "1-Thalamus Anatomy & Phys (L12)", data: window.Test_L12 },
    { name: "1-Clinical Decision Making (L13)", data: window.Test_L13 },

    // --- Week 2 (L14-26) ---
    { name: "2-General Sensory System (L15)", data: window.Test_L15 },
    { name: "2-Visual System (L16)", data: window.Test_L16 },
    { name: "2-Auditory System (L17)", data: window.Test_L17 },
    { name: "2-Vestibular System (L18)", data: window.Test_L18 },
    { name: "2-Pharm: Cholinomimetics (L19)", data: window.Test_L19 },
    { name: "2-Pharm: Indirect Cholinomimetics (L20)", data: window.Test_L20 },
    { name: "2-Pharm: Antimuscarinics (L21)", data: window.Test_L21 },
    { name: "2-Pharm: Ganglionic/NM Blockers (L22)", data: window.Test_L22 },
    { name: "2-Path: Auditory/Vestibular (L23)", data: window.Test_L23 },
    { name: "2-Neuro: Olfaction/Taste (L24)", data: window.Test_L24 },
    { name: "2-Neuro: Limbic System (L25)", data: window.Test_L25 },
    { name: "2-Clin: Neuro Exam I (L26)", data: window.Test_L26 },

    // Week 3
    { name: "3-OMM: Lab 17 Prep (L27)", data: window.Test_L27 },
    { name: "3-Neuro: Neocortex (L28)", data: window.Test_L28 },
    { name: "3-Neuro: Neocortical Dev (L29)", data: window.Test_L29 },
    { name: "3-Neuro: Motor Systems I (L30)", data: window.Test_L30 },
    { name: "3-Neuro: Basal Ganglia (L31)", data: window.Test_L31 },
    { name: "3-Neuro: Cerebellum (L32)", data: window.Test_L32 },
    { name: "3-Pharm: Sympathomimetics I (L33)", data: window.Test_L33 },
    { name: "3-Pharm: Sympathomimetics II (L34)", data: window.Test_L34 },
    { name: "3-Neuro: Cranial Nerves I-VI (L35)", data: window.Test_L35 },
    { name: "3-Neuro: Cranial Nerves VII-XII (L36)", data: window.Test_L36 },
    { name: "3-DPR: Neuro Exam - Motor/Reflex (L37)", data: window.Test_L37 },

    // Week 4
    { name: "4-OMM: Sacral Diagnosis (L38)", data: window.Test_L38 },
    { name: "4-Pharm: Adrenergic Antagonists (L39)", data: window.Test_L39 },
    { name: "4-Neuro: Spinal Cord Syndromes (L40)", data: window.Test_L40 },
    { name: "4-Neuro: Localization (L41)", data: window.Test_L41 },
    { name: "4-Path: Demyelinating Diseases (L42)", data: window.Test_L42 },
    { name: "4-Pharm: Multiple Sclerosis (L43)", data: window.Test_L43 },
    { name: "4-Ophtho: Introduction (L44)", data: window.Test_L44 },
    { name: "4-Neuro: Structure-Function Integration (L45)", data: window.Test_L45 },
    { name: "4-Neuro: Sensory Exam/Special Tests (L46)", data: window.Test_L46 },

    // --- Week 6 (L48-59) ---
    { name: "6-Pharmacology: Sedative Hypnotics (L48)", data: window.Test_L48 },
    { name: "6-Neurology: Sleep & Sleep Disturbances (L49)", data: window.Test_L49 },
    { name: "6-Neurology: Seizures & Epilepsy (L50)", data: window.Test_L50 },
    { name: "6-Neurology: Memory Disorders (L51)", data: window.Test_L51 },
    { name: "6-Pharmacology: Antiseizure Drugs I (L52)", data: window.Test_L52 },
    { name: "6-Pharmacology: Antiseizure Drugs II (L53)", data: window.Test_L53 },
    { name: "6-Neurology: Aphasia & Stroke (L54)", data: window.Test_L54 },
    { name: "6-Neurology: Cerebrovascular Disease (L55)", data: window.Test_L55 },
    { name: "6-Neurology: Neurodegenerative Diseases (L56)", data: window.Test_L56 },
    { name: "6-Neurology: Parkinson's Variants (L57)", data: window.Test_L57 },
    { name: "6-Pharmacology: Parkinson & Alzheimer (L58)", data: window.Test_L58 },
    { name: "6-Geriatrics: Aging Patient H&P (L59)", data: window.Test_L59 },
    { name: "6-Week 6 CUMULATIVE EXAM (L48-59)", data: window.Test_Cumulative_Week6 },

    // --- Week 7 ---
    { name: "7-OMM: Sacral MET 2 (L60)", data: window.Test_L60 },
    { name: "7-Neurology: Gait & Movement (L61)", data: window.Test_L61 },
    { name: "7-Neurology: Brachial Plexus (L62)", data: window.Test_L62 },
    { name: "7-Neurology: Headache (L63)", data: window.Test_L63 },
    { name: "7-Pharmacology: General Anesthetics 1 (L64)", data: window.Test_L64 },
    { name: "7-Pharmacology: General Anesthetics 2 (L65)", data: window.Test_L65 },
    { name: "7-Pharmacology: Local Anesthetics (L66)", data: window.Test_L66 },
    { name: "7-Pharmacology: Opioid Analgesics (L67)", data: window.Test_L67 },
    { name: "7-Physiology: Drug Addiction (L68)", data: window.Test_L68 },
    { name: "7-Psychiatry: Substance Use Disorders (L69)", data: window.Test_L69 },
    { name: "7-Pediatrics: H&P Part 1 (L70)", data: window.Test_L70 },
    { name: "7-Week 7 CUMULATIVE EXAM (L48-70)", data: window.Test_Cumulative_Week7 },

    // --- Week 8 ---
    { name: "8-OMM: Basics of Diagnosis AC/SC/GH (L71)", data: window.Test_L71 },
    { name: "8-Neurooncology: Gliomas & Ependymomas (L72)", data: window.Test_L72 },
    { name: "8-Neuronal Tumors, Medulloblastoma & Meningioma (L73)", data: window.Test_L73 },
    { name: "8-Neuro Birth Defects (L74)", data: window.Test_L74 },
    { name: "8-Pediatric Neuro 1 (L75)", data: window.Test_L75 },
    { name: "8-Pediatric Neuro II (L76)", data: window.Test_L76 },
    { name: "8-Neurodevelopment & Behav Problems (L77)", data: window.Test_L77 },
    { name: "8-ADHD & Adolescent Development (L78)", data: window.Test_L78 },
    { name: "8-Pharmacologic Management of ADHD (L79)", data: window.Test_L79 },
    { name: "8-Bipolar and Depressive Disorders (L80)", data: window.Test_L80 },
    { name: "8-Anxiety Disorders (L81)", data: window.Test_L81 },
    { name: "8-Schizophrenia and Psychotic Disorders (L82)", data: window.Test_L82 },
    { name: "8-Unusual Neurological Diseases (L83)", data: window.Test_L83 },
    { name: "8-Pediatrics Part 2 (L84)", data: window.Test_L84 },
    { name: "8-Week 6-8 CUMULATIVE EXAM", data: window.Test_Cumulative_Wk6_8 },

    // --- Week 9 ---
    { name: "9-Pharmacology: Antidepressants and Mood Stabilizers (L86)", data: window.Test_L86 },
    { name: "9-Pharmacology: Antipsychotics (L87)", data: window.Test_L87 },
    { name: "9-Psychotherapy: Basic Theoretical Principles (L88)", data: window.Test_L88 },
    { name: "9-Neuropsychological Testing (L89)", data: window.Test_L89 },
    { name: "9-Personality Disorders (L90)", data: window.Test_L90 },
    { name: "9-Eating Disorders (L91)", data: window.Test_L91 },
    { name: "9-Sexual Disorders (L92)", data: window.Test_L92 },
    { name: "9-Clinical Decision Making: Capacity & Commitment (L93)", data: window.Test_L93 },
    { name: "9-Disaster Psychiatry & PTSD (L94)", data: window.Test_L94 },
    { name: "9-Special Issues in Psychiatry (L95)", data: window.Test_L95 },
    { name: "9-Adolescent Wellness (L96)", data: window.Test_L96 },
    { name: "9-Week 6-9 CUMULATIVE EXAM", data: window.Test_Cumulative_Wk6_9 },

    // --- Week 12 ---
    { name: "12-CNS Viral Infections (L98)", data: window.Test_L98 },
    { name: "12-CNS Bacterial Infections (L99)", data: window.Test_L99 },
    { name: "12-CNS Fungal & Parasitic Infections (L100)", data: window.Test_L100 },
    { name: "12-Pharm: Antiherpes Antiviral Agents (L101)", data: window.Test_L101 },
    { name: "12-Pharm: CNS Infections (L102)", data: window.Test_L102 },
    { name: "12-Path: Skeletal Muscle (L103)", data: window.Test_L103 },
    { name: "12-Path: Bone & Joints Pt 1 (L104)", data: window.Test_L104 },
    { name: "12-Path: Bone & Joints Pt 2 (L105)", data: window.Test_L105 },
    { name: "12-Path: Pathology of Soft Tissue (L106)", data: window.Test_L106 },
    { name: "12-DPR: Hand & Wrist Exam (L107)", data: window.Test_L107 },
    { name: "12-DPR: Shoulder & Elbow (L108)", data: window.Test_L108 },
    { name: "12-Week 12 CUMULATIVE EXAM", data: window.Test_Cumulative_Week12 },

    // --- Week 13 ---
    { name: "13-OMM: Diagnosis of the Elbow and Wrist (L109)", data: window.Test_L109 },
    { name: "13-Intro to Orthopedics of Upper Extremity (L110)", data: window.Test_L110 },
    { name: "13-Orthopedics: Lower Extremity (L111)", data: window.Test_L111 },
    { name: "13-Orthopedic Concerns of Spine (L112)", data: window.Test_L112 },
    { name: "13-Imaging of the MSK System (L113)", data: window.Test_L113 },
    { name: "13-Intro to MSK Ultrasound (L114)", data: window.Test_L114 },
    { name: "13-Sports Medicine: Overuse Injuries (L115)", data: window.Test_L115 },
    { name: "13-Pediatric Orthopedics (L116)", data: window.Test_L116 },
    { name: "13-Pharm: Pharmacology of NSAIDs (L117)", data: window.Test_L117 },
    { name: "13-Pharm: Pharmacology of NSAIDs Part 2 (L118)", data: window.Test_L118 },
    { name: "13-Innate Immunity Part 1 (L119)", data: window.Test_L119 },
    { name: "13-Innate Immunity Part 2 (L120)", data: window.Test_L120 },
    { name: "13-DPR: History and Physical Exam of the Spine (L121)", data: window.Test_L121 },
    { name: "13-Week 13 CUMULATIVE EXAM", data: window.Test_Cumulative_Week13 },

    // --- Week 14 ---
    { name: "14-Adaptive Immunity Part 1 (L123)", data: window.Test_L123 },
    { name: "14-Adaptive Immunity Part 2 (L124)", data: window.Test_L124 },
    { name: "14-Immunologically Mediated Diseases (L125)", data: window.Test_L125 },
    { name: "14-Mechanisms of Autoimmunity (L126)", data: window.Test_L126 },
    { name: "14-Rheumatology 1: Diseases of Joints (L127)", data: window.Test_L127 },
    { name: "14-Rheumatology 2: Systemic Rheumatologic Disease (L128)", data: window.Test_L128 },
    { name: "14-Rheumatology 3: Diseases Affecting Muscle (L129)", data: window.Test_L129 },
    { name: "14-Pharm: Pharmacology of Gout and Pseudogout (L130)", data: window.Test_L130 },
    { name: "14-Pediatric Rheumatology (L131)", data: window.Test_L131 },
    { name: "14-Pharm: Pharmacology of DMARDs I (L132)", data: window.Test_L132 },
    { name: "14-Pharm: Pharmacology of DMARDs II (L133)", data: window.Test_L133 },
    { name: "14-DPR: Hip and Knee Exam (L134)", data: window.Test_L134 },
    { name: "14-DPR: Ankle and Foot Exam (L135)", data: window.Test_L135 },
    { name: "14-Week 14 CUMULATIVE EXAM", data: window.Test_Cumulative_Week14 },

    // --- Week 15 ---
    { name: "15-Test of Immune Function (L137)", data: window.Test_L137 },
    { name: "15-Diagnosis of Immediate Hypersensitivity (L138)", data: window.Test_L138 },
    { name: "15-Allergens and Allergic Rhinitis (L139)", data: window.Test_L139 },
    { name: "15-Anaphylaxis and Allergic Reactions (L140)", data: window.Test_L140 },
    { name: "15-Immunogenetics, Lymphocyte Activation, Immune Reg. and Tolerance 1 (L141)", data: window.Test_L141 },
    { name: "15-Immunogenetics, Lymphocyte Activation, Immune Reg. and Tolerance 2 (L142)", data: window.Test_L142 },
    { name: "15-Pharmacology Immunosuppressants Part 1 (L143)", data: window.Test_L143 },
    { name: "15-Pharmacology Immunosuppressants Part 2 (L144)", data: window.Test_L144 },
    { name: "15-Clinical Approach to Immunodeficiencies (L145)", data: window.Test_L145 },
    { name: "15-Pediatric Immunology (L146)", data: window.Test_L146 },
    { name: "15-Public & Global Health: Role of Immunizations (L147)", data: window.Test_L147 },
    { name: "15-Week 12-15 CUMULATIVE EXAM", data: window.Test_Cumulative_Wk12_15 },

    // --- Week 17 ---
    { name: "17-Hematology: ABO Groups, Rh Disease (L149)", data: window.Test_L149 },
    { name: "17-Hematology: Hematopoiesis (L150)", data: window.Test_L150 },
    { name: "17-Hematology: Laboratory Medicine and Anemias Part 1 (L151)", data: window.Test_L151 },
    { name: "17-Hematology: Laboratory Medicine and Anemias Part 1 - Vignettes Part 2 (L151)", data: window.Test_L151_Part2 },
    { name: "17-Hematology: Laboratory Medicine and Anemias Part 2 (L152)", data: window.Test_L152 },
    { name: "17-Hematology: Laboratory Medicine and Anemias Part 2 - Vignettes Part 2 (L152)", data: window.Test_L152_Part2 },
    { name: "17-Hematology: Pharmacology of Anemias (L153)", data: window.Test_L153 },
    { name: "17-Hematology: Leukemias, Lymphomas, and Plasma Cell Neoplasms (L154)", data: window.Test_L154 },
    { name: "17-Hematology: Leukemias - Vignettes Part 2 (L154)", data: window.Test_L154_Part2 },
    { name: "17-Hematology: Lymphomas (L155)", data: window.Test_L155 },
    { name: "17-Hematology: Lymphomas - Vignettes Part 2 (L155)", data: window.Test_L155_Part2 },
    { name: "17-Pharmacology: Antineoplastic Agents 1 (L156)", data: window.Test_L156 },
    { name: "17-Pharmacology: Antineoplastic Agents 2 (L157)", data: window.Test_L157 },
    { name: "17-Hematology: Pathology: Hemostasis (L158)", data: window.Test_L158 },
    { name: "17-Clinical Medicine: Introduction to the Gynecological and Obstetrical History (L159)", data: window.Test_L159 },
    { name: "17-Week 17 CUMULATIVE EXAM", data: window.Test_Cumulative_Week17 },

    // --- Week 18 ---
    { name: "18-Hematology: Pathology of Hemorrhage (L161)", data: window.Test_L161 },
    { name: "18-Hematology: Pathology of Thrombosis (L162)", data: window.Test_L162 },
    { name: "18-Hematology: Pediatric Considerations in Hematology and Oncology (L163)", data: window.Test_L163 },
    { name: "18-Pharmacology: Drugs Used in Coagulation Disorders, Part 1 (L164)", data: window.Test_L164 },
    { name: "18-Pharmacology: Drugs Used in Coagulation Disorders, Part 2 (L165)", data: window.Test_L165 },
    { name: "18-Microbiology: Emerging Blood Borne Infections (L166)", data: window.Test_L166 },
    { name: "18-Microbiology: Emerging Blood Borne Infections - Vignettes Part 2 (L166)", data: window.Test_L166_Part2 },
    { name: "18-Microbiology: HIV, AIDS and Human Retroviruses (L167)", data: window.Test_L167 },
    { name: "18-Microbiology: Hemorrhagic Viral Infections (L168)", data: window.Test_L168 },
    { name: "18-Microbiology: Opportunistic Infections (L169)", data: window.Test_L169 },
    { name: "18-DPR: Introduction to Behavioral Medicine (L170)", data: window.Test_L170 },
    { name: "18-Week 18 CUMULATIVE EXAM", data: window.Test_Cumulative_Week18 },

    { name: "19-Pharmacology: Chemotherapy of Malaria (L172)", data: window.Test_L172 },
    { name: "19-Pharmacology: Chemotherapy of Protozoal Infections (L173)", data: window.Test_L173 },
    { name: "19-Histology: Skin Part 1 - Epidermis, Dermis, Hypodermis (L174)", data: window.Test_L174 },
    { name: "19-Histology: Skin Part 2 - Hair, Nails, Glands, Sensory Receptors (L175)", data: window.Test_L175 },
    { name: "19-Microbiology: Skin and Mucous Membrane Infections (L176)", data: window.Test_L176 },
    { name: "19-Microbiology: Zoonotic Infections (L177)", data: window.Test_L177 },
    { name: "19-Pharmacology of Antifungal Agents (L178)", data: window.Test_L178 },
    { name: "19-DPR: History and Physical Exam of the Integumentary System (L179)", data: window.Test_L179 },
    { name: "19-Dermatology: Viral Exanthems (L180)", data: window.Test_L180 },
    { name: "19-Non-Neoplastic Skin Pathology (L181)", data: window.Test_L181 },
    { name: "19-Pathology: Skin Tumors (L182)", data: window.Test_L182 },
    { name: "19-Week 19 CUMULATIVE EXAM", data: window.Test_Cumulative_Week19 },

    { name: "20-Pharmacology: Antiretroviral Drugs Part 1 (L184)", data: window.Test_L184 },
    { name: "20-Pharmacology: Antiretroviral Drugs Part 2 (L185)", data: window.Test_L185 },
    { name: "20-Dermatology: Stasis Dermatitis and Papulosquamous Eruptions (L186)", data: window.Test_L186 },
    { name: "20-Dermatology: Dermatologic Signs of Systemic Diseases (L187)", data: window.Test_L187 },
    { name: "20-Dermatology: Evaluation of Pigmented Lesions (L188)", data: window.Test_L188 },
    { name: "20-Dermatology: Dermatologic Emergencies (L189)", data: window.Test_L189 },
    { name: "20-Physiology: Thermoregulation (L190)", data: window.Test_L190 },
    { name: "20-Cold Related Injuries & Emergency Treatment of Hypothermia (L191)", data: window.Test_L191 },
    { name: "20-Emergency Treatment of Hyperthermia (L192)", data: window.Test_L192 },
    { name: "20-Week 20 CUMULATIVE EXAM", data: window.Test_Cumulative_Week20 },

    // --- Pathoma (Section IV supplemental: Chapter 6 White Blood Cell Disorders) ---
    { name: "Pathoma-Acute Leukemia (6.2)", data: window.Test_Pathoma_6_2 },
    { name: "Pathoma-Chronic Leukemia (6.3)", data: window.Test_Pathoma_6_3 },
    { name: "Pathoma-Myeloproliferative Disorders (6.4)", data: window.Test_Pathoma_6_4 },
    { name: "Pathoma-LAD, Lymphoma, & Hodgkin Lymphoma (6.5-6.7)", data: window.Test_Pathoma_6_5_7 },
    { name: "Cardio-OMM: Principles of Balanced Ligamentous Tension (BLT) (CV1)", data: window.Test_CV1 },
    { name: "Cardio-OMM: BLT - Cervical, Thoracic, Lumbosacral, Fibula (CV2)", data: window.Test_CV2 },
    { name: "Cardio-Anatomy: Genitourinary Embryology (CV3)", data: window.Test_CV3 },
    { name: "Cardio-Physiology: Solute Transport & Fluid Movement (CV4)", data: window.Test_CV4 },
    { name: "Cardio-Physiology: Organization of the Urinary System (CV6)", data: window.Test_CV6 },
    { name: "Cardio-Physiology: GFR, Renal Blood Flow & Clearance (CV7)", data: window.Test_CV7 },
    { name: "Cardio-Physiology: Regulation of Sodium & Water Excretion (CV8)", data: window.Test_CV8 },
    { name: "Cardio-Physiology: K+, Ca++, Mg++ & Phosphate Transport (CV9)", data: window.Test_CV9 },
    { name: "Cardio-Physiology: Urea, Glucose & Organic Solute Transport (CV10)", data: window.Test_CV10 },

    { name: "Cardio-WEEK 1 CUMULATIVE EXAM (CV1-10)", data: window.Test_Cumulative_CPR_Wk1 },
    { name: "Cardio-OMM: Osteopathy in the Cranial Field (CV11)", data: window.Test_CV11 },
    { name: "Cardio-OMM: SBS Strain Patterns (CV12)", data: window.Test_CV12 },
    { name: "Cardio-OMM: Intro to the Cranial Field & OA Decompression (CV13)", data: window.Test_CV13 },
    { name: "Cardio-Physiology: Transport of Acids and Bases (CV14)", data: window.Test_CV14 },
    { name: "Cardio-Physiology: Urine Concentration and Dilution (CV15)", data: window.Test_CV15 },
    { name: "Cardio-Physiology: Hemodynamics and Circulation (CV16)", data: window.Test_CV16 },
    { name: "Cardio-Physiology: Arterial BP Regulation (CV17)", data: window.Test_CV17 },
    { name: "Cardio-Histology: The Heart (CV18)", data: window.Test_CV18 },
    { name: "Cardio-Histology: Vessels & Lymphatics (CV19)", data: window.Test_CV19 },

    { name: "Cardio-WEEK 2 CUMULATIVE EXAM (CV11-19)", data: window.Test_Cumulative_CPR_Wk2 },
    { name: "Cardio-OMM: Cranial Strain Patterns, Condylar Decompression & Lifts (CV21)", data: window.Test_CV21 },
    { name: "Cardio-Physiology: Cardiac Action Potentials (CV22)", data: window.Test_CV22 },
    { name: "Cardio-Physiology: Cardiac Impulse Conduction & Autonomic Control (CV23)", data: window.Test_CV23 },
    { name: "Cardio-Physiology: Vascular Endothelial Cells (CV24)", data: window.Test_CV24 },
    { name: "Cardio-Physiology: Vascular Smooth Muscle Cells (CV25)", data: window.Test_CV25 },
    { name: "Cardio-Physiology: Basic ECG - Leads, Vectors & Intervals (CV26)", data: window.Test_CV26 },
    { name: "Cardio-Physiology: EKG Introduction (CV27)", data: window.Test_CV27 },
    { name: "Cardio-Physiology: Cardiac Cycle Part I (CV28)", data: window.Test_CV28 },
    { name: "Cardio-Physiology: Cardiac Cycle Part II - Loops, Laws & Cardiac Output (CV29)", data: window.Test_CV29 },
    { name: "Cardio-Pharmacology: Diuretic Agents Part 1 (CV30)", data: window.Test_CV30 },
    { name: "Cardio-Pharmacology: Diuretic Agents Part 2 (CV31)", data: window.Test_CV31 },

    { name: "Cardio-WEEK 3 CUMULATIVE EXAM (CV21-31)", data: window.Test_Cumulative_CPR_Wk3 },
    { name: "Cardio-OMM: Scoliosis (CV32)", data: window.Test_CV32 },
    { name: "Cardio-OMM: Short Leg Syndrome & Heel Lift Therapy (CV33)", data: window.Test_CV33 },
    { name: "Cardio-OMM: Balanced Membranous Tension, V-Spread & CV4 (CV34)", data: window.Test_CV34 },
    { name: "Cardio-Pharmacology: RAS Inhibitors - ACE Inhibitors, ARBs & Aliskiren (CV35)", data: window.Test_CV35 },
    { name: "Cardio-Pharmacology: Calcium Channel Blockers & Beta Blockers (CV36)", data: window.Test_CV36 },
    { name: "Cardio-Pharmacology: Alpha Blockers, Central Sympatholytics & Vasodilators (CV37)", data: window.Test_CV37 },
    { name: "Cardio-Clinical Medicine: Clinical Hypertension Part 1 (CV38)", data: window.Test_CV38 },
    { name: "Cardio-Clinical Medicine: Hypertension Management (CV39)", data: window.Test_CV39 },
    { name: "Cardio-Physiology: Shock Pathophysiology & Management (CV40)", data: window.Test_CV40 },
    { name: "Cardio-Radiology: Introduction to the Normal Chest X-Ray (CV41)", data: window.Test_CV41 },

    { name: "Cardio-WEEK 4 CUMULATIVE EXAM (CV32-41)", data: window.Test_Cumulative_CPR_Wk4 },
    { name: "Cardio-OMM: Osteopathic Considerations of Lower Back Pain (CV42)", data: window.Test_CV42 },
    { name: "Cardio-DPR: Cardiac Prevention & Clinical Communication (CV43)", data: window.Test_CV43 },
    { name: "Cardio-Anatomy: Pulmonary Anatomy & Histology (CV44)", data: window.Test_CV44 },
    { name: "Cardio-Physiology: Basic Concepts in Respiratory Physiology (CV45)", data: window.Test_CV45 },
    { name: "Cardio-Physiology: Lung Mechanics & Pressures (CV46)", data: window.Test_CV46 },
    { name: "Cardio-Physiology: Airways and Pulmonary Blood Flow (CV47)", data: window.Test_CV47 },
    { name: "Cardio-Physiology: Gas Diffusion & the Respiratory Membrane (CV48)", data: window.Test_CV48 },
    { name: "Cardio-Physiology: Pulmonary Circulation (CV49)", data: window.Test_CV49 },
    { name: "Cardio-Physiology: Transport of Gases in Blood (CV50)", data: window.Test_CV50 },
    { name: "Cardio-Physiology: Lung Mechanics (CV51)", data: window.Test_CV51 },
    { name: "Cardio-Physiology: Ventilation/Perfusion Relationships (CV52)", data: window.Test_CV52 },
    { name: "Cardio-Physiology: Control Mechanisms of Respiration (CV53)", data: window.Test_CV53 },
    { name: "Cardio-Physiology: Introduction to Exercise Physiology (CV54)", data: window.Test_CV54 },

    { name: "Cardio-WEEK 5 CUMULATIVE EXAM (CV42-54)", data: window.Test_Cumulative_CPR_Wk5 },

    // --- Review Lectures ---
    // First-order recall sets for the lectures flagged as review material. Three come from
    // FOM (L60, L61, L73) and six from PPOM 1. They keep the "Cardio-" prefix so they route to
    // Section V, and the "Review:" marker puts them in their own group instead of a week.
    { name: "Cardio-Review: Human Genetics III - Mendelian Exceptions & Genomic Imprinting (FOM60)", data: window.Test_Review_L60 },
    { name: "Cardio-Review: Human Genetics IV - Multifactorial & Complex Disorders (FOM61)", data: window.Test_Review_L61 },
    { name: "Cardio-Review: Histology of Blood (FOM73)", data: window.Test_Review_L73 },
    { name: "Cardio-Review: Seizures and Epilepsy (L50)", data: window.Test_Review_L50 },
    { name: "Cardio-Review: Headache (L63)", data: window.Test_Review_L63 },
    { name: "Cardio-Review: Neurodevelopmental & Behavioral Problems in Children (L77)", data: window.Test_Review_L77 },
    { name: "Cardio-Review: Hematopoiesis (L150)", data: window.Test_Review_L150 },
    { name: "Cardio-Review: Laboratory Medicine and Anemias Part 1 (L151)", data: window.Test_Review_L151 },
    { name: "Cardio-Review: Laboratory Medicine and Anemias Part 2 (L152)", data: window.Test_Review_L152 },
    { name: "Cardio-OMM: Osteopathic Considerations of Neck Pain [Recall] (CV55)", data: window.Test_CV55_Recall },
    { name: "Cardio-OMM: Osteopathic Considerations of Neck Pain [Boards] (CV55)", data: window.Test_CV55_Boards },
    { name: "Cardio-OMM: Still Technique [Recall] (CV56)", data: window.Test_CV56_Recall },
    { name: "Cardio-OMM: Still Technique [Boards] (CV56)", data: window.Test_CV56_Boards },
    { name: "Cardio-OMM: Still Technique Lab - Spine, Ribs and Innominates [Recall] (CV57)", data: window.Test_CV57_Recall },
    { name: "Cardio-OMM: Still Technique Lab - Spine, Ribs and Innominates [Boards] (CV57)", data: window.Test_CV57_Boards },
    { name: "Cardio-DPR: Abnormal Cardiovascular Exam [Recall] (CV58)", data: window.Test_CV58_Recall },
    { name: "Cardio-DPR: Abnormal Cardiovascular Exam [Boards] (CV58)", data: window.Test_CV58_Boards },
    { name: "Cardio-Pathophysiology: Acid-Base Disorders [Recall] (CV59)", data: window.Test_CV59_Recall },
    { name: "Cardio-Pathophysiology: Acid-Base Disorders [Boards] (CV59)", data: window.Test_CV59_Boards },
    { name: "Cardio-Pathology: Pulmonary Vascular Disease [Recall] (CV60)", data: window.Test_CV60_Recall },
    { name: "Cardio-Pathology: Pulmonary Vascular Disease [Boards] (CV60)", data: window.Test_CV60_Boards },
    { name: "Cardio-Biochemistry: Cholesterol and Bile Acids [Recall] (CV61)", data: window.Test_CV61_Recall },
    { name: "Cardio-Biochemistry: Cholesterol and Bile Acids [Boards] (CV61)", data: window.Test_CV61_Boards },
    { name: "Cardio-Biochemistry: Lipoproteins [Recall] (CV62)", data: window.Test_CV62_Recall },
    { name: "Cardio-Biochemistry: Lipoproteins [Boards] (CV62)", data: window.Test_CV62_Boards },
    { name: "Cardio-Biochemistry: Dyslipidemias [Recall] (CV63)", data: window.Test_CV63_Recall },
    { name: "Cardio-Biochemistry: Dyslipidemias [Boards] (CV63)", data: window.Test_CV63_Boards },
    { name: "Cardio-Clinical Medicine: Clinical Dyslipidemia [Recall] (CV64)", data: window.Test_CV64_Recall },
    { name: "Cardio-Clinical Medicine: Clinical Dyslipidemia [Boards] (CV64)", data: window.Test_CV64_Boards },
    { name: "Cardio-Pathology: Atherosclerosis and Ischemic Heart Disease [Recall] (CV65)", data: window.Test_CV65_Recall },
    { name: "Cardio-Pathology: Atherosclerosis and Ischemic Heart Disease [Boards] (CV65)", data: window.Test_CV65_Boards },
    { name: "Cardio-Pathology: Myocardial Infarction [Recall] (CV66)", data: window.Test_CV66_Recall },
    { name: "Cardio-Pathology: Myocardial Infarction [Boards] (CV66)", data: window.Test_CV66_Boards },
    { name: "Cardio-Clinical Medicine: Introduction to Clinical Nutrition [Recall] (CV67)", data: window.Test_CV67_Recall },
    { name: "Cardio-Clinical Medicine: Introduction to Clinical Nutrition [Boards] (CV67)", data: window.Test_CV67_Boards },
    { name: "Cardio-WEEK 7 CUMULATIVE EXAM (CV58-67)", data: window.Test_Cumulative_CPR_Wk7 },
    { name: "Cardio-OMM: Articulatory and Myofascial Release [Recall] (CV68)", data: window.Test_CV68_Recall },
    { name: "Cardio-OMM: Articulatory and Myofascial Release [Boards] (CV68)", data: window.Test_CV68_Boards },
    { name: "Cardio-OMM: Chapman Reflexes [Recall] (CV69)", data: window.Test_CV69_Recall },
    { name: "Cardio-OMM: Chapman Reflexes [Boards] (CV69)", data: window.Test_CV69_Boards },
    { name: "Cardio-Pharmacology: Angina Pectoris [Recall] (CV71)", data: window.Test_CV71_Recall },
    { name: "Cardio-Pharmacology: Angina Pectoris [Boards] (CV71)", data: window.Test_CV71_Boards },
    { name: "Cardio-Pharmacology: Management of Dyslipidemias [Recall] (CV72)", data: window.Test_CV72_Recall },
    { name: "Cardio-Pharmacology: Management of Dyslipidemias [Boards] (CV72)", data: window.Test_CV72_Boards },
    { name: "Cardio-Clinical Medicine: Pulmonary Thromboembolism [Recall] (CV73)", data: window.Test_CV73_Recall },
    { name: "Cardio-Clinical Medicine: Pulmonary Thromboembolism [Boards] (CV73)", data: window.Test_CV73_Boards },
    { name: "Cardio-Clinical Medicine: Stable and Vasospastic Angina [Recall] (CV74)", data: window.Test_CV74_Recall },
    { name: "Cardio-Clinical Medicine: Stable and Vasospastic Angina [Boards] (CV74)", data: window.Test_CV74_Boards },
    { name: "Cardio-Clinical Medicine: ACS and MI Part II [Recall] (CV75)", data: window.Test_CV75_Recall },
    { name: "Cardio-Clinical Medicine: ACS and MI Part II [Boards] (CV75)", data: window.Test_CV75_Boards },
    { name: "Cardio-Clinical Medicine: Nutrition in CVD Prevention [Recall] (CV76)", data: window.Test_CV76_Recall },
    { name: "Cardio-Clinical Medicine: Nutrition in CVD Prevention [Boards] (CV76)", data: window.Test_CV76_Boards },
    { name: "Cardio-Clinical Medicine: Arterial, Venous and Lymphatic Disease [Recall] (CV77)", data: window.Test_CV77_Recall },
    { name: "Cardio-Clinical Medicine: Arterial, Venous and Lymphatic Disease [Boards] (CV77)", data: window.Test_CV77_Boards },
    { name: "Cardio-Pathology: Aortic Dissection and Aneurysmal Disease [Recall] (CV78)", data: window.Test_CV78_Recall },
    { name: "Cardio-Pathology: Aortic Dissection and Aneurysmal Disease [Boards] (CV78)", data: window.Test_CV78_Boards },
    { name: "Cardio-WEEK 8 CUMULATIVE EXAM (CV71-78)", data: window.Test_Cumulative_CPR_Wk8 },
    { name: "Cardio-OMM: Osteopathic Approach to Lymphatics [Recall] (CV79)", data: window.Test_CV79_Recall },
    { name: "Cardio-OMM: Osteopathic Approach to Lymphatics [Boards] (CV79)", data: window.Test_CV79_Boards },
    { name: "Cardio-OMM: Thoracic Outlet Syndrome [Recall] (CV80)", data: window.Test_CV80_Recall },
    { name: "Cardio-OMM: Thoracic Outlet Syndrome [Boards] (CV80)", data: window.Test_CV80_Boards },
    { name: "Cardio-Physiology: Pathophysiology of Arrhythmias [Recall] (CV82)", data: window.Test_CV82_Recall },
    { name: "Cardio-Physiology: Pathophysiology of Arrhythmias [Boards] (CV82)", data: window.Test_CV82_Boards },
    { name: "Cardio-Clinical Medicine: Atrial and Ventricular Arrhythmias [Recall] (CV83)", data: window.Test_CV83_Recall },
    { name: "Cardio-Clinical Medicine: Atrial and Ventricular Arrhythmias [Boards] (CV83)", data: window.Test_CV83_Boards },
    { name: "Cardio-Clinical: ECG Blocks and Electrolytes [Recall] (CV84)", data: window.Test_CV84_Recall },
    { name: "Cardio-Clinical: ECG Blocks and Electrolytes [Boards] (CV84)", data: window.Test_CV84_Boards },
    { name: "Cardio-Pharmacology: Antiarrhythmic Drugs [Recall] (CV85)", data: window.Test_CV85_Recall },
    { name: "Cardio-Pharmacology: Antiarrhythmic Drugs [Boards] (CV85)", data: window.Test_CV85_Boards },
    { name: "Cardio-Clinical: Potassium Disorders [Recall] (CV86)", data: window.Test_CV86_Recall },
    { name: "Cardio-Clinical: Potassium Disorders [Boards] (CV86)", data: window.Test_CV86_Boards },
    { name: "Cardio-Clinical: Calcium, Magnesium and Phosphate Disorders [Recall] (CV87)", data: window.Test_CV87_Recall },
    { name: "Cardio-Clinical: Calcium, Magnesium and Phosphate Disorders [Boards] (CV87)", data: window.Test_CV87_Boards },
    { name: "Cardio-Clinical: Hypernatremia [Recall] (CV88)", data: window.Test_CV88_Recall },
    { name: "Cardio-Clinical: Hypernatremia [Boards] (CV88)", data: window.Test_CV88_Boards },
    { name: "Cardio-Clinical: Hyponatremia [Recall] (CV89)", data: window.Test_CV89_Recall },
    { name: "Cardio-Clinical: Hyponatremia [Boards] (CV89)", data: window.Test_CV89_Boards },
    { name: "Cardio-WEEK 9 CUMULATIVE EXAM (CV82-89)", data: window.Test_Cumulative_CPR_Wk9 },
    { name: "Cardio-OMM: Visceral Techniques Lab [Recall] (CV90)", data: window.Test_CV90_Recall },
    { name: "Cardio-OMM: Visceral Techniques Lab [Boards] (CV90)", data: window.Test_CV90_Boards },
    { name: "Cardio-Pathology: Cardiac Valve Pathology [Recall] (CV91)", data: window.Test_CV91_Recall },
    { name: "Cardio-Pathology: Cardiac Valve Pathology [Boards] (CV91)", data: window.Test_CV91_Boards },
    { name: "Cardio-Clinical: Pediatric Cardiac Considerations I [Recall] (CV92)", data: window.Test_CV92_Recall },
    { name: "Cardio-Clinical: Pediatric Cardiac Considerations I [Boards] (CV92)", data: window.Test_CV92_Boards },
    { name: "Cardio-Clinical: Pediatric Cardiac Considerations II [Recall] (CV93)", data: window.Test_CV93_Recall },
    { name: "Cardio-Clinical: Pediatric Cardiac Considerations II [Boards] (CV93)", data: window.Test_CV93_Boards },
    { name: "Cardio-Clinical: Pediatric Cardiac Considerations III [Recall] (CV94)", data: window.Test_CV94_Recall },
    { name: "Cardio-Clinical: Pediatric Cardiac Considerations III [Boards] (CV94)", data: window.Test_CV94_Boards },
    { name: "Cardio-Clinical Medicine: Heart Failure [Recall] (CV95)", data: window.Test_CV95_Recall },
    { name: "Cardio-Clinical Medicine: Heart Failure [Boards] (CV95)", data: window.Test_CV95_Boards },
    { name: "Cardio-Pharmacology: Heart Failure Management [Recall] (CV96)", data: window.Test_CV96_Recall },
    { name: "Cardio-Pharmacology: Heart Failure Management [Boards] (CV96)", data: window.Test_CV96_Boards },
    { name: "Cardio-Pathology: Dilated and Hypertrophic Cardiomyopathies [Recall] (CV97)", data: window.Test_CV97_Recall },
    { name: "Cardio-Pathology: Dilated and Hypertrophic Cardiomyopathies [Boards] (CV97)", data: window.Test_CV97_Boards },
    { name: "Cardio-Pathology: Restrictive and Miscellaneous Cardiomyopathies [Recall] (CV98)", data: window.Test_CV98_Recall },
    { name: "Cardio-Pathology: Restrictive and Miscellaneous Cardiomyopathies [Boards] (CV98)", data: window.Test_CV98_Boards },
    { name: "Cardio-Clinical Medicine: Valvular Heart Disease [Recall] (CV99)", data: window.Test_CV99_Recall },
    { name: "Cardio-Clinical Medicine: Valvular Heart Disease [Boards] (CV99)", data: window.Test_CV99_Boards },
    { name: "Cardio-WEEK 10 CUMULATIVE EXAM (CV91-99)", data: window.Test_Cumulative_CPR_Wk10 },
    { name: "Cardio-OMM: Facilitated Positional Release [Recall] (CV100)", data: window.Test_CV100_Recall },
    { name: "Cardio-OMM: Facilitated Positional Release [Boards] (CV100)", data: window.Test_CV100_Boards },
    { name: "Cardio-OMM: Upper Crossed Syndrome [Recall] (CV101)", data: window.Test_CV101_Recall },
    { name: "Cardio-OMM: Upper Crossed Syndrome [Boards] (CV101)", data: window.Test_CV101_Boards },
    { name: "Cardio-OMM: Lower Crossed Syndrome [Recall] (CV102)", data: window.Test_CV102_Recall },
    { name: "Cardio-OMM: Lower Crossed Syndrome [Boards] (CV102)", data: window.Test_CV102_Boards },
    { name: "Cardio-OMM: AGR and FPR for the Spine [Recall] (CV103)", data: window.Test_CV103_Recall },
    { name: "Cardio-OMM: AGR and FPR for the Spine [Boards] (CV103)", data: window.Test_CV103_Boards },
    { name: "Cardio-DPR: Abnormal Respiratory Exam [Recall] (CV104)", data: window.Test_CV104_Recall },
    { name: "Cardio-DPR: Abnormal Respiratory Exam [Boards] (CV104)", data: window.Test_CV104_Boards },
    { name: "Cardio-Microbiology: Bacterial and Fungal Endocarditis [Recall] (CV105)", data: window.Test_CV105_Recall },
    { name: "Cardio-Microbiology: Bacterial and Fungal Endocarditis [Boards] (CV105)", data: window.Test_CV105_Boards },
    { name: "Cardio-Microbiology: Rheumatic Fever, Vasculitis and Cardiomyopathy [Recall] (CV106)", data: window.Test_CV106_Recall },
    { name: "Cardio-Microbiology: Rheumatic Fever, Vasculitis and Cardiomyopathy [Boards] (CV106)", data: window.Test_CV106_Boards },
    { name: "Cardio-Pathology: Myocarditis, Pericarditis and Cardiac Tumors [Recall] (CV107)", data: window.Test_CV107_Recall },
    { name: "Cardio-Pathology: Myocarditis, Pericarditis and Cardiac Tumors [Boards] (CV107)", data: window.Test_CV107_Boards },
    { name: "Cardio-Pathology: Inflammatory Heart Disease [Recall] (CV108)", data: window.Test_CV108_Recall },
    { name: "Cardio-Pathology: Inflammatory Heart Disease [Boards] (CV108)", data: window.Test_CV108_Boards },
    { name: "Cardio-Clinical: Pediatric Pulmonary Disease [Recall] (CV109)", data: window.Test_CV109_Recall },
    { name: "Cardio-Clinical: Pediatric Pulmonary Disease [Boards] (CV109)", data: window.Test_CV109_Boards },
    { name: "Cardio-Genetics: Cardiogenetics and Pulmonary Genetics [Recall] (CV110)", data: window.Test_CV110_Recall },
    { name: "Cardio-Genetics: Cardiogenetics and Pulmonary Genetics [Boards] (CV110)", data: window.Test_CV110_Boards },
    { name: "Cardio-Pathology: Atelectasis and Pulmonary Edema [Recall] (CV111)", data: window.Test_CV111_Recall },
    { name: "Cardio-Pathology: Atelectasis and Pulmonary Edema [Boards] (CV111)", data: window.Test_CV111_Boards },
    { name: "Cardio-Pathology: Obstructive Lung Disease [Recall] (CV112)", data: window.Test_CV112_Recall },
    { name: "Cardio-Pathology: Obstructive Lung Disease [Boards] (CV112)", data: window.Test_CV112_Boards },
    { name: "Cardio-WEEK 11 CUMULATIVE EXAM (CV104-112)", data: window.Test_Cumulative_CPR_Wk11 },
    // Whole-block exam: 100 board-style items over every non-OMM Block 2 lecture (CV58-112).
    // app.js gives it its own "Block Exam" group so the range does not file it under week 7.
    { name: "Cardio-BLOCK 2 CUMULATIVE EXAM (CV58-112)", data: window.Test_Cumulative_CPR_Block2 },

    // CPR Block 2 Review Lectures: first-order recall drills on PPOM 1 and FOM Physiology
    // material being revisited as foundations for CPR Block 2. The "Cardio2-Review:" prefix
    // routes them to Section VI (CPR Block 2) and groups them under "Review Lectures" after
    // the weekly cards, parallel to CPR Block 1's own review set.
    { name: "Cardio2-Review: Signal Transduction I (FOM77)", data: window.Test_Review_FOM77 },
    { name: "Cardio2-Review: Signal Transduction II (FOM78)", data: window.Test_Review_FOM78 },
    { name: "Cardio2-Review: Autonomic Nervous System (PPOM10)", data: window.Test_Review_PPOM10 },
    { name: "Cardio2-Review: Cholinomimetics (PPOM19)", data: window.Test_Review_PPOM19 },
    { name: "Cardio2-Review: Cholinesterase Inhibitors (PPOM20)", data: window.Test_Review_PPOM20 },
    { name: "Cardio2-Review: Sympathomimetics Part 1 (PPOM33)", data: window.Test_Review_PPOM33 },
    { name: "Cardio2-Review: Sympathomimetics Part 2 (PPOM34)", data: window.Test_Review_PPOM34 },
    { name: "Cardio2-Review: Adrenergic Antagonists (PPOM39)", data: window.Test_Review_PPOM39 },
    { name: "Cardio-OMM: The Hospitalized Patient [Recall] (CV113)", data: window.Test_CV113_Recall },
    { name: "Cardio-OMM: The Hospitalized Patient [Boards] (CV113)", data: window.Test_CV113_Boards },
    { name: "Cardio-OMM: Pulmonary Disease Part 1 [Recall] (CV114)", data: window.Test_CV114_Recall },
    { name: "Cardio-OMM: Pulmonary Disease Part 1 [Boards] (CV114)", data: window.Test_CV114_Boards },
    { name: "Cardio-OMM: Pulmonary Applications Part 1 [Recall] (CV115)", data: window.Test_CV115_Recall },
    { name: "Cardio-OMM: Pulmonary Applications Part 1 [Boards] (CV115)", data: window.Test_CV115_Boards },
    { name: "Cardio-Pathology: Idiopathic Pulmonary Fibrosis [Recall] (CV116)", data: window.Test_CV116_Recall },
    { name: "Cardio-Pathology: Idiopathic Pulmonary Fibrosis [Boards] (CV116)", data: window.Test_CV116_Boards },
    { name: "Cardio-Pathology: Sarcoidosis and Interstitial Lung Disorders [Recall] (CV117)", data: window.Test_CV117_Recall },
    { name: "Cardio-Pathology: Sarcoidosis and Interstitial Lung Disorders [Boards] (CV117)", data: window.Test_CV117_Boards },
    { name: "Cardio-Pathology: Occupational Lung Diseases [Recall] (CV118)", data: window.Test_CV118_Recall },
    { name: "Cardio-Pathology: Occupational Lung Diseases [Boards] (CV118)", data: window.Test_CV118_Boards },
    { name: "Cardio-Clinical: Obstructive and Restrictive Lung Diseases [Recall] (CV119)", data: window.Test_CV119_Recall },
    { name: "Cardio-Clinical: Obstructive and Restrictive Lung Diseases [Boards] (CV119)", data: window.Test_CV119_Boards },
    { name: "Cardio-Clinical: Pulmonary Function Testing [Recall] (CV120)", data: window.Test_CV120_Recall },
    { name: "Cardio-Clinical: Pulmonary Function Testing [Boards] (CV120)", data: window.Test_CV120_Boards },
    { name: "Cardio-Clinical: Asthma Findings and Diagnosis [Recall] (CV121)", data: window.Test_CV121_Recall },
    { name: "Cardio-Clinical: Asthma Findings and Diagnosis [Boards] (CV121)", data: window.Test_CV121_Boards },
    { name: "Cardio-WEEK 13 CUMULATIVE EXAM (CV113-121)", data: window.Test_Cumulative_CPR_Wk13 },
    { name: "Cardio-OMM: Obstetrics [Recall] (CV122)", data: window.Test_CV122_Recall },
    { name: "Cardio-OMM: Obstetrics [Boards] (CV122)", data: window.Test_CV122_Boards },
    { name: "Cardio-OMM: Gynecology [Recall] (CV123)", data: window.Test_CV123_Recall },
    { name: "Cardio-OMM: Gynecology [Boards] (CV123)", data: window.Test_CV123_Boards },
    { name: "Cardio-OMM: Genitourinary Considerations [Recall] (CV124)", data: window.Test_CV124_Recall },
    { name: "Cardio-OMM: Genitourinary Considerations [Boards] (CV124)", data: window.Test_CV124_Boards },
    { name: "Cardio-Clinical: ABG Interpretation and ARDS [Recall] (CV126)", data: window.Test_CV126_Recall },
    { name: "Cardio-Clinical: ABG Interpretation and ARDS [Boards] (CV126)", data: window.Test_CV126_Boards },
    { name: "Cardio-Clinical: Tuberculosis [Recall] (CV127)", data: window.Test_CV127_Recall },
    { name: "Cardio-Clinical: Tuberculosis [Boards] (CV127)", data: window.Test_CV127_Boards },
    { name: "Cardio-Pharmacology: Mycobacterial Infections [Recall] (CV128)", data: window.Test_CV128_Recall },
    { name: "Cardio-Pharmacology: Mycobacterial Infections [Boards] (CV128)", data: window.Test_CV128_Boards },
    { name: "Cardio-Microbiology: Respiratory Viruses [Recall] (CV129)", data: window.Test_CV129_Recall },
    { name: "Cardio-Microbiology: Respiratory Viruses [Boards] (CV129)", data: window.Test_CV129_Boards },
    { name: "Cardio-Microbiology: Respiratory Bacteria I [Recall] (CV130)", data: window.Test_CV130_Recall },
    { name: "Cardio-Microbiology: Respiratory Bacteria I [Boards] (CV130)", data: window.Test_CV130_Boards },
    { name: "Cardio-Microbiology: Respiratory Bacteria II [Recall] (CV131)", data: window.Test_CV131_Recall },
    { name: "Cardio-Microbiology: Respiratory Bacteria II [Boards] (CV131)", data: window.Test_CV131_Boards },
    { name: "Cardio-Pathology: Pulmonary Infectious Diseases [Recall] (CV132)", data: window.Test_CV132_Recall },
    { name: "Cardio-Pathology: Pulmonary Infectious Diseases [Boards] (CV132)", data: window.Test_CV132_Boards },
    { name: "Cardio-WEEK 14 CUMULATIVE EXAM (CV122-132)", data: window.Test_Cumulative_CPR_Wk14 },
    { name: "Cardio-OMM: Osteopathic Considerations in Cardiology [Recall] (CV133)", data: window.Test_CV133_Recall },
    { name: "Cardio-OMM: Osteopathic Considerations in Cardiology [Boards] (CV133)", data: window.Test_CV133_Boards },
    { name: "Cardio-OMM: Pulmonary Disease Part 2 [Recall] (CV134)", data: window.Test_CV134_Recall },
    { name: "Cardio-OMM: Pulmonary Disease Part 2 [Boards] (CV134)", data: window.Test_CV134_Boards },
    { name: "Cardio-OMM: Thoracic Pumps, Rib FPR and Counterstrain [Recall] (CV135)", data: window.Test_CV135_Recall },
    { name: "Cardio-OMM: Thoracic Pumps, Rib FPR and Counterstrain [Boards] (CV135)", data: window.Test_CV135_Boards },
    { name: "Cardio-Microbiology: Respiratory Fungi [Recall] (CV136)", data: window.Test_CV136_Recall },
    { name: "Cardio-Microbiology: Respiratory Fungi [Boards] (CV136)", data: window.Test_CV136_Boards },
    { name: "Cardio-Microbiology: Opportunistic Mycoses [Recall] (CV137)", data: window.Test_CV137_Recall },
    { name: "Cardio-Microbiology: Opportunistic Mycoses [Boards] (CV137)", data: window.Test_CV137_Boards },
    { name: "Cardio-Microbiology: Emerging Infections [Recall] (CV138)", data: window.Test_CV138_Recall },
    { name: "Cardio-Microbiology: Emerging Infections [Boards] (CV138)", data: window.Test_CV138_Boards },
    { name: "Cardio-Clinical: Hospital-Acquired Pneumonia [Recall] (CV139)", data: window.Test_CV139_Recall },
    { name: "Cardio-Clinical: Hospital-Acquired Pneumonia [Boards] (CV139)", data: window.Test_CV139_Boards },
    { name: "Cardio-Microbiology: Nosocomial Infections [Recall] (CV140)", data: window.Test_CV140_Recall },
    { name: "Cardio-Microbiology: Nosocomial Infections [Boards] (CV140)", data: window.Test_CV140_Boards },
    { name: "Cardio-Clinical: URIs and Community Acquired Pneumonia [Recall] (CV141)", data: window.Test_CV141_Recall },
    { name: "Cardio-Clinical: URIs and Community Acquired Pneumonia [Boards] (CV141)", data: window.Test_CV141_Boards },
    { name: "Cardio-Pathology: Lung and Pleural Neoplasms [Recall] (CV142)", data: window.Test_CV142_Recall },
    { name: "Cardio-Pathology: Lung and Pleural Neoplasms [Boards] (CV142)", data: window.Test_CV142_Boards },
    { name: "Cardio-WEEK 15 CUMULATIVE EXAM (CV133-142)", data: window.Test_Cumulative_CPR_Wk15 },
    { name: "Cardio-DPR: Renal History and Physical Exam [Recall] (CV143)", data: window.Test_CV143_Recall },
    { name: "Cardio-DPR: Renal History and Physical Exam [Boards] (CV143)", data: window.Test_CV143_Boards },
    { name: "Cardio-Pathology: Pulmonary and Pleural Neoplasms [Recall] (CV144)", data: window.Test_CV144_Recall },
    { name: "Cardio-Pathology: Pulmonary and Pleural Neoplasms [Boards] (CV144)", data: window.Test_CV144_Boards },
    { name: "Cardio-Radiology: Chest Pathology [Recall] (CV146)", data: window.Test_CV146_Recall },
    { name: "Cardio-Radiology: Chest Pathology [Boards] (CV146)", data: window.Test_CV146_Boards },
    { name: "Cardio-Pathology: Introduction to Glomerular Diseases [Recall] (CV147)", data: window.Test_CV147_Recall },
    { name: "Cardio-Pathology: Introduction to Glomerular Diseases [Boards] (CV147)", data: window.Test_CV147_Boards },
    { name: "Cardio-Pathology: Nephrotic Syndrome [Recall] (CV148)", data: window.Test_CV148_Recall },
    { name: "Cardio-Pathology: Nephrotic Syndrome [Boards] (CV148)", data: window.Test_CV148_Boards },
    { name: "Cardio-Pathology: Nephritic Syndrome [Recall] (CV149)", data: window.Test_CV149_Recall },
    { name: "Cardio-Pathology: Nephritic Syndrome [Boards] (CV149)", data: window.Test_CV149_Boards },
    { name: "Cardio-Pharmacology: Influenza and SARS-CoV-2 Antivirals [Recall] (CV150)", data: window.Test_CV150_Recall },
    { name: "Cardio-Pharmacology: Influenza and SARS-CoV-2 Antivirals [Boards] (CV150)", data: window.Test_CV150_Boards },
    { name: "Cardio-Physiology: Sleep Physiology and Sleep Apnea [Recall] (CV145)", data: window.Test_CV145_Recall },
    { name: "Cardio-Physiology: Sleep Physiology and Sleep Apnea [Boards] (CV145)", data: window.Test_CV145_Boards },
    { name: "Cardio-Pathology: Vascular Kidney Diseases [Recall] (CV151)", data: window.Test_CV151_Recall },
    { name: "Cardio-Pathology: Vascular Kidney Diseases [Boards] (CV151)", data: window.Test_CV151_Boards },
    { name: "Cardio-Microbiology: Urinary Tract Infections [Recall] (CV152)", data: window.Test_CV152_Recall },
    { name: "Cardio-Microbiology: Urinary Tract Infections [Boards] (CV152)", data: window.Test_CV152_Boards },
    { name: "Cardio-Clinical: Urinary Tract Infections [Recall] (CV153)", data: window.Test_CV153_Recall },
    { name: "Cardio-Clinical: Urinary Tract Infections [Boards] (CV153)", data: window.Test_CV153_Boards },
    { name: "Cardio-WEEK 16 CUMULATIVE EXAM (CV143-153)", data: window.Test_Cumulative_CPR_Wk16 },
    { name: "Cardio-OMM: Pulmonary Applications Part 2 [Recall] (CV154)", data: window.Test_CV154_Recall },
    { name: "Cardio-OMM: Pulmonary Applications Part 2 [Boards] (CV154)", data: window.Test_CV154_Boards },
    { name: "Cardio-Pathology: Tubulointerstitial Disease [Recall] (CV155)", data: window.Test_CV155_Recall },
    { name: "Cardio-Pathology: Tubulointerstitial Disease [Boards] (CV155)", data: window.Test_CV155_Boards },
    { name: "Cardio-Pathology: Kidney Neoplasms [Recall] (CV156)", data: window.Test_CV156_Recall },
    { name: "Cardio-Pathology: Kidney Neoplasms [Boards] (CV156)", data: window.Test_CV156_Boards },
    { name: "Cardio-Pathology: Lower Urinary Tract [Recall] (CV157)", data: window.Test_CV157_Recall },
    { name: "Cardio-Pathology: Lower Urinary Tract [Boards] (CV157)", data: window.Test_CV157_Boards },
    { name: "Cardio-Clinical: Acute Kidney Injury [Recall] (CV158)", data: window.Test_CV158_Recall },
    { name: "Cardio-Clinical: Acute Kidney Injury [Boards] (CV158)", data: window.Test_CV158_Boards },
    { name: "Cardio-Clinical: Chronic Kidney Disease [Recall] (CV159)", data: window.Test_CV159_Recall },
    { name: "Cardio-Clinical: Chronic Kidney Disease [Boards] (CV159)", data: window.Test_CV159_Boards },
    { name: "Cardio-Clinical: Pediatric Renal and GU Considerations I [Recall] (CV160)", data: window.Test_CV160_Recall },
    { name: "Cardio-Clinical: Pediatric Renal and GU Considerations I [Boards] (CV160)", data: window.Test_CV160_Boards },
    { name: "Cardio-Clinical: Pediatric Renal and GU Considerations II [Recall] (CV161)", data: window.Test_CV161_Recall },
    { name: "Cardio-Clinical: Pediatric Renal and GU Considerations II [Boards] (CV161)", data: window.Test_CV161_Boards },
    { name: "Cardio-Clinical: Nephrolithiasis [Recall] (CV162)", data: window.Test_CV162_Recall },
    { name: "Cardio-Clinical: Nephrolithiasis [Boards] (CV162)", data: window.Test_CV162_Boards },
    { name: "Cardio-Clinical: Urinary Incontinence [Recall] (CV163)", data: window.Test_CV163_Recall },
    { name: "Cardio-Clinical: Urinary Incontinence [Boards] (CV163)", data: window.Test_CV163_Boards },
    { name: "Cardio-WEEK 17 CUMULATIVE EXAM (CV154-163)", data: window.Test_Cumulative_CPR_Wk17 },
    // Whole-block exam: 100 board-style items over the non-OMM lectures of weeks 13, 15, 16 and 17
    // (CV116-163). Week 14 is not included.
    // app.js gives it its own "Block Exam" group so the range does not file it under week 13.
    { name: "Cardio-BLOCK 3 CUMULATIVE EXAM (CV116-163)", data: window.Test_Cumulative_CPR_Block3 },

    // CPR Block 3 Review Lectures: 20-item first-order recall drills on PPOM 1 lectures being
    // revisited for CPR Block 3 (cerebrovascular anatomy and pathology, coagulation pharmacology,
    // leukemias and lymphomas). The "Cardio3-Review:" prefix routes them to Section VII and groups
    // them under "Review Lectures". Each set points at the existing L<n> PDF mapping, the same deck
    // the original Block 3 set (e.g. "1-Blood Supply of the CNS (L4)") uses.
    { name: "Cardio3-Review: Blood Supply of the CNS (L4)", data: window.Test_Review_L4 },
    { name: "Cardio3-Review: Aphasias and Common Stroke Syndromes (L54)", data: window.Test_Review_L54 },
    { name: "Cardio3-Review: Pathology of Cerebrovascular Diseases (L55)", data: window.Test_Review_L55 },
    { name: "Cardio3-Review: Leukemias and Lymphomas Study Sheet (L154)", data: window.Test_Review_L154 },
    { name: "Cardio3-Review: Anticoagulants (L164)", data: window.Test_Review_L164 },
    { name: "Cardio3-Review: Fibrinolytics, Antiplatelets, and Antidotes (L165)", data: window.Test_Review_L165 },
    // FOM Pathology Review Handout (Plummer, FOM lecture 128), Neoplasia section only (handout pages 5-9).
    { name: "Cardio3-Review: Pathology Review Handout - Neoplasia (FOM128)", data: window.Test_Review_FOM128 },

    // GI Block Review Lectures: 20-item first-order recall drills on earlier lectures revisited for
    // PPOM III. The "GI-Review:" prefix routes them to Section VIII and groups them under "Review
    // Lectures". L54 is the same deck (and the same set) as in the CPR Block 3 review group, listed
    // here too because it is assigned for both blocks. L123 is one deck covering lectures 123 and 124.
    { name: "GI-Review: Fibrous Proteins - Collagen and Elastin (FOM18)", data: window.Test_Review_FOM18 },
    { name: "GI-Review: Metabolism Pathways (FOM22)", data: window.Test_Review_FOM22 },
    { name: "GI-Review: Aphasias and Common Stroke Syndromes (L54)", data: window.Test_Review_L54 },
    { name: "GI-Review: Pelvis and Perineum I (FOM68)", data: window.Test_Review_FOM68 },
    { name: "GI-Review: Pelvis and Perineum II (FOM69)", data: window.Test_Review_FOM69 },
    { name: "GI-Review: Adaptive Immunity I and II (L123)", data: window.Test_Review_L123 },
    { name: "GI-OMM: Cranial Nerve Entrapment [Recall] (GI1)", data: window.Test_GI1_Recall },
    { name: "GI-OMM: Cranial Nerve Entrapment [Boards] (GI1)", data: window.Test_GI1_Boards },
    { name: "GI-OMM: Osteopathic Considerations of Dizziness [Recall] (GI2)", data: window.Test_GI2_Recall },
    { name: "GI-OMM: Osteopathic Considerations of Dizziness [Boards] (GI2)", data: window.Test_GI2_Boards },
    { name: "GI-DPR: GI Clinical Decision Making [Recall] (GI4)", data: window.Test_GI4_Recall },
    { name: "GI-DPR: GI Clinical Decision Making [Boards] (GI4)", data: window.Test_GI4_Boards },
    { name: "GI-Histology: Upper GI System [Recall] (GI5)", data: window.Test_GI5_Recall },
    { name: "GI-Histology: Upper GI System [Boards] (GI5)", data: window.Test_GI5_Boards },
    { name: "GI-Physiology: Oropharynx and Esophagus [Recall] (GI6)", data: window.Test_GI6_Recall },
    { name: "GI-Physiology: Oropharynx and Esophagus [Boards] (GI6)", data: window.Test_GI6_Boards },
    { name: "GI-Physiology: Stomach [Recall] (GI7)", data: window.Test_GI7_Recall },
    { name: "GI-Physiology: Stomach [Boards] (GI7)", data: window.Test_GI7_Boards },
    { name: "GI-Pathology: Oropharynx [Recall] (GI8)", data: window.Test_GI8_Recall },
    { name: "GI-Pathology: Oropharynx [Boards] (GI8)", data: window.Test_GI8_Boards },
    { name: "GI-Pathology: Esophageal and Gastric Neoplasms [Recall] (GI9)", data: window.Test_GI9_Recall },
    { name: "GI-Pathology: Esophageal and Gastric Neoplasms [Boards] (GI9)", data: window.Test_GI9_Boards },
    { name: "GI-Clinical: Disorders of Esophageal Function [Recall] (GI10)", data: window.Test_GI10_Recall },
    { name: "GI-Clinical: Disorders of Esophageal Function [Boards] (GI10)", data: window.Test_GI10_Boards },
    { name: "GI-Clinical: Peptic Ulcer and Gastritis [Recall] (GI11)", data: window.Test_GI11_Recall },
    { name: "GI-Clinical: Peptic Ulcer and Gastritis [Boards] (GI11)", data: window.Test_GI11_Boards },
    { name: "GI-Pharmacology: Gastric Acidity, PUD and GERD Drugs [Recall] (GI12)", data: window.Test_GI12_Recall },
    { name: "GI-Pharmacology: Gastric Acidity, PUD and GERD Drugs [Boards] (GI12)", data: window.Test_GI12_Boards },
    { name: "GI-Histology: Liver, Gallbladder and Pancreas [Recall] (GI13)", data: window.Test_GI13_Recall },
    { name: "GI-Histology: Liver, Gallbladder and Pancreas [Boards] (GI13)", data: window.Test_GI13_Boards },
    { name: "GI-Physiology: Liver [Recall] (GI14)", data: window.Test_GI14_Recall },
    { name: "GI-Physiology: Liver [Boards] (GI14)", data: window.Test_GI14_Boards },
    { name: "GI-Biochemistry: Heme Metabolism and Jaundice [Recall] (GI15)", data: window.Test_GI15_Recall },
    { name: "GI-Biochemistry: Heme Metabolism and Jaundice [Boards] (GI15)", data: window.Test_GI15_Boards },
    { name: "GI-Physiology: Exocrine Pancreas [Recall] (GI16)", data: window.Test_GI16_Recall },
    { name: "GI-Physiology: Exocrine Pancreas [Boards] (GI16)", data: window.Test_GI16_Boards },
    { name: "GI-OMM: Osteopathic Considerations of Headaches [Recall] (GI17)", data: window.Test_GI17_Recall },
    { name: "GI-OMM: Osteopathic Considerations of Headaches [Boards] (GI17)", data: window.Test_GI17_Boards },
    { name: "GI-OMM: OMM and the Newborn [Recall] (GI18)", data: window.Test_GI18_Recall },
    { name: "GI-OMM: OMM and the Newborn [Boards] (GI18)", data: window.Test_GI18_Boards },
    { name: "GI-OMM: Venous Sinus Drainage and Sacral Techniques [Recall] (GI19)", data: window.Test_GI19_Recall },
    { name: "GI-OMM: Venous Sinus Drainage and Sacral Techniques [Boards] (GI19)", data: window.Test_GI19_Boards },
    { name: "GI-Pathology: Pancreas [Recall] (GI20)", data: window.Test_GI20_Recall },
    { name: "GI-Pathology: Pancreas [Boards] (GI20)", data: window.Test_GI20_Boards },
    { name: "GI-Pathology: Hepatobiliary Disorders [Recall] (GI21)", data: window.Test_GI21_Recall },
    { name: "GI-Pathology: Hepatobiliary Disorders [Boards] (GI21)", data: window.Test_GI21_Boards },
    { name: "GI-Clinical: Evaluation of Biliary Disease [Recall] (GI22)", data: window.Test_GI22_Recall },
    { name: "GI-Clinical: Evaluation of Biliary Disease [Boards] (GI22)", data: window.Test_GI22_Boards },
    { name: "GI-Clinical: Hepatitis [Recall] (GI23)", data: window.Test_GI23_Recall },
    { name: "GI-Clinical: Hepatitis [Boards] (GI23)", data: window.Test_GI23_Boards },
    { name: "GI-Clinical: Pancreatitis [Recall] (GI24)", data: window.Test_GI24_Recall },
    { name: "GI-Clinical: Pancreatitis [Boards] (GI24)", data: window.Test_GI24_Boards },
    { name: "GI-Radiology: Medical Imaging of the GI Tract [Recall] (GI25)", data: window.Test_GI25_Recall },
    { name: "GI-Radiology: Medical Imaging of the GI Tract [Boards] (GI25)", data: window.Test_GI25_Boards },
    { name: "GI-OMM: Osteopathic Considerations of Otitis Media [Recall] (GI26)", data: window.Test_GI26_Recall },
    { name: "GI-OMM: Osteopathic Considerations of Otitis Media [Boards] (GI26)", data: window.Test_GI26_Boards },
    { name: "GI-OMM: Osteopathic Considerations of TMJ [Recall] (GI27)", data: window.Test_GI27_Recall },
    { name: "GI-OMM: Osteopathic Considerations of TMJ [Boards] (GI27)", data: window.Test_GI27_Boards },
    { name: "GI-Pharmacology: Antiemetics and Pancreatic and Biliary Drugs [Recall] (GI29)", data: window.Test_GI29_Recall },
    { name: "GI-Pharmacology: Antiemetics and Pancreatic and Biliary Drugs [Boards] (GI29)", data: window.Test_GI29_Boards },
    { name: "GI-Biochemistry: Fatty Acid Breakdown [Recall] (GI30)", data: window.Test_GI30_Recall },
    { name: "GI-Biochemistry: Fatty Acid Breakdown [Boards] (GI30)", data: window.Test_GI30_Boards },
    { name: "GI-Biochemistry: Fatty Acid Synthesis [Recall] (GI31)", data: window.Test_GI31_Recall },
    { name: "GI-Biochemistry: Fatty Acid Synthesis [Boards] (GI31)", data: window.Test_GI31_Boards },
    { name: "GI-Histology: Lower GI System [Recall] (GI32)", data: window.Test_GI32_Recall },
    { name: "GI-Histology: Lower GI System [Boards] (GI32)", data: window.Test_GI32_Boards },
    { name: "GI-Physiology: Small Intestine [Recall] (GI33)", data: window.Test_GI33_Recall },
    { name: "GI-Physiology: Small Intestine [Boards] (GI33)", data: window.Test_GI33_Boards },
    { name: "GI-Physiology: Large Intestine [Recall] (GI34)", data: window.Test_GI34_Recall },
    { name: "GI-Physiology: Large Intestine [Boards] (GI34)", data: window.Test_GI34_Boards },
    { name: "GI-Nutrition: Requirements and Malnutrition [Recall] (GI35)", data: window.Test_GI35_Recall },
    { name: "GI-Nutrition: Requirements and Malnutrition [Boards] (GI35)", data: window.Test_GI35_Boards },
    { name: "GI-Pathology: Inflammatory Bowel Disease [Recall] (GI36)", data: window.Test_GI36_Recall },
    { name: "GI-Pathology: Inflammatory Bowel Disease [Boards] (GI36)", data: window.Test_GI36_Boards },
    { name: "GI-Clinical: Malabsorption Disorders [Recall] (GI38)", data: window.Test_GI38_Recall },
    { name: "GI-Clinical: Malabsorption Disorders [Boards] (GI38)", data: window.Test_GI38_Boards },
    { name: "GI-Pharmacology: Inflammatory Bowel Disease Drugs [Recall] (GI39)", data: window.Test_GI39_Recall },
    { name: "GI-Pharmacology: Inflammatory Bowel Disease Drugs [Boards] (GI39)", data: window.Test_GI39_Boards },
    { name: "GI-Clinical: Disorders of Gut-Brain Interaction [Recall] (GI40)", data: window.Test_GI40_Recall },
    { name: "GI-Clinical: Disorders of Gut-Brain Interaction [Boards] (GI40)", data: window.Test_GI40_Boards },
    { name: "GI-Biochemistry: Complex Lipids [Recall] (GI41)", data: window.Test_GI41_Recall },
    { name: "GI-Biochemistry: Complex Lipids [Boards] (GI41)", data: window.Test_GI41_Boards },
    { name: "GI-Clinical: Colonic Neoplasias [Recall] (GI42)", data: window.Test_GI42_Recall },
    { name: "GI-Clinical: Colonic Neoplasias [Boards] (GI42)", data: window.Test_GI42_Boards },
    { name: "GI-OMM: OMM and Early Childhood [Recall] (GI43)", data: window.Test_GI43_Recall },
    { name: "GI-OMM: OMM and Early Childhood [Boards] (GI43)", data: window.Test_GI43_Boards },
    { name: "GI-OMM: Osteopathic Considerations of GI Issues [Recall] (GI44)", data: window.Test_GI44_Recall },
    { name: "GI-OMM: Osteopathic Considerations of GI Issues [Boards] (GI44)", data: window.Test_GI44_Boards },
    { name: "GI-OMM: Pelvic and Sacral Techniques [Recall] (GI45)", data: window.Test_GI45_Recall },
    { name: "GI-OMM: Pelvic and Sacral Techniques [Boards] (GI45)", data: window.Test_GI45_Boards },
    { name: "GI-Pharmacology: Disorders of Bowel Motility and Water Flux [Recall] (GI46)", data: window.Test_GI46_Recall },
    { name: "GI-Pharmacology: Disorders of Bowel Motility and Water Flux [Boards] (GI46)", data: window.Test_GI46_Boards },
    { name: "GI-Surgery: Acute Abdomen [Recall] (GI47)", data: window.Test_GI47_Recall },
    { name: "GI-Surgery: Acute Abdomen [Boards] (GI47)", data: window.Test_GI47_Boards },
    { name: "GI-Surgery: Hernias [Recall] (GI48)", data: window.Test_GI48_Recall },
    { name: "GI-Surgery: Hernias [Boards] (GI48)", data: window.Test_GI48_Boards },
    { name: "GI-Biochemistry: Amino Acid Metabolism I [Recall] (GI49)", data: window.Test_GI49_Recall },
    { name: "GI-Biochemistry: Amino Acid Metabolism I [Boards] (GI49)", data: window.Test_GI49_Boards },
    { name: "GI-Clinical: Vascular Diseases of the GI Tract [Recall] (GI50)", data: window.Test_GI50_Recall },
    { name: "GI-Clinical: Vascular Diseases of the GI Tract [Boards] (GI50)", data: window.Test_GI50_Boards },
    { name: "GI-Toxicology: Poisoned Patient and Gastric Decontamination [Recall] (GI51)", data: window.Test_GI51_Recall },
    { name: "GI-Toxicology: Poisoned Patient and Gastric Decontamination [Boards] (GI51)", data: window.Test_GI51_Boards },
    { name: "GI-Toxicology: Caustic and Foreign Body Ingestions [Recall] (GI52)", data: window.Test_GI52_Recall },
    { name: "GI-Toxicology: Caustic and Foreign Body Ingestions [Boards] (GI52)", data: window.Test_GI52_Boards },
    { name: "GI-Biochemistry: Urea Cycle [Recall] (GI53)", data: window.Test_GI53_Recall },
    { name: "GI-Biochemistry: Urea Cycle [Boards] (GI53)", data: window.Test_GI53_Boards },
];

if (typeof window !== "undefined") {
    window.testsToLoad = testsToLoad;
}
