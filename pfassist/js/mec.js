// Critères de recevabilité médicale : guide national de PF (Ministère de la Santé, 2019) en référence
// principale ("n", sinon identique à "c"), et OMS MEC 5e éd. 2015 ("c") avec les mises à jour
// de la 6e éd. OMS 2025 signalées par "mec6". "nn" = situation non traitée par le guide national.
// Une catégorie est un nombre, "3/4" (selon la sévérité) ou [initiation, continuation].
var MEC_METHODS = ["coc", "pop", "dmpa", "imp", "diu"];
var MEC_LABEL = {
  coc: { fr: "COC", ar: "الحبوب المركبة" },
  pop: { fr: "POP", ar: "حبوب البروجستين" },
  dmpa: { fr: "Injectable", ar: "الحقنة" },
  imp: { fr: "Implant", ar: "الغرسة" },
  diu: { fr: "DIU-Cu", ar: "اللولب النحاسي" }
};

// Chaque question : id, groupe, libellé, type ("yn" oui/non ou "sel" liste) et
// pour chaque option : catégories par méthode (méthodes absentes = 1).
var MEC_GROUPS = [
  { id: "gen", fr: "Âge, parité, grossesse", ar: "السن، عدد الولادات، الحمل" },
  { id: "pp", fr: "Post-partum / post-abortum / allaitement", ar: "بعد الولادة / بعد الإجهاض / الرضاعة" },
  { id: "cv", fr: "Cardiovasculaire", ar: "القلب والشرايين" },
  { id: "neuro", fr: "Céphalées, neurologie", ar: "الصداع والأعصاب" },
  { id: "gyn", fr: "Gynécologie, seins", ar: "أمراض النساء والثدي" },
  { id: "inf", fr: "Infections, IST, VIH", ar: "الالتهابات والأمراض المنقولة جنسيا والسيدا" },
  { id: "endo", fr: "Endocrinien, digestif, sang", ar: "الغدد، الجهاز الهضمي، الدم" },
  { id: "med", fr: "Médicaments", ar: "الأدوية" }
];

var MEC_Q = [
  { id: "preg", g: "gen", t: "yn", fr: "Grossesse connue ou fortement suspectée ?", ar: "حمل مؤكد أو مشتبه فيه بقوة؟",
    opts: { yes: { preg: true } } },
  { id: "age", g: "gen", t: "sel", fr: "Âge", ar: "السن",
    opts: {
      a1: { fr: "< 18 ans", ar: "أقل من 18 سنة", c: { dmpa: 2, diu: 2 }, n: { dmpa: 3, imp: 3, diu: 2 } },
      a2: { fr: "18–19 ans", ar: "18–19 سنة", c: { diu: 2 }, n: {} },
      a3: { fr: "20–34 ans", ar: "20–34 سنة", c: {} },
      a4: { fr: "35–39 ans", ar: "35–39 سنة", c: {} },
      a5: { fr: "40–45 ans", ar: "40–45 سنة", c: { coc: 2 }, n: { coc: 3, dmpa: 2, imp: 2 } },
      a6: { fr: "> 45 ans", ar: "أكثر من 45 سنة", c: { coc: 2, dmpa: 2 }, n: { coc: 3, dmpa: 2, imp: 2 } }
    }, def: "a3" },
  { id: "nullip", g: "gen", t: "yn", fr: "Nullipare (jamais accouché) ?", ar: "لم يسبق لها الولادة؟",
    opts: { yes: { c: { diu: 2 }, n: { dmpa: 3, imp: 3, diu: 3 } } } },
  { id: "geu", g: "gen", t: "yn", fr: "Antécédent de grossesse extra-utérine ?", ar: "سوابق حمل خارج الرحم؟",
    opts: { yes: { c: { pop: 2 } } } },

  { id: "sit", g: "pp", t: "sel", fr: "Situation actuelle", ar: "الوضعية الحالية",
    opts: {
      none: { fr: "Ni accouchement < 6 mois, ni avortement récent", ar: "لا ولادة منذ أقل من 6 أشهر ولا إجهاض حديث", c: {} },
      pp: { fr: "Post-partum (accouchement < 6 mois ou allaitement)", ar: "بعد الولادة (أقل من 6 أشهر أو مرضعة)", c: {} },
      ab1: { fr: "Post-abortum 1er trimestre", ar: "بعد إجهاض في الثلث الأول", c: {}, n: { diu: 3 } },
      ab2: { fr: "Post-abortum 2e trimestre", ar: "بعد إجهاض في الثلث الثاني", c: { diu: 2 }, n: { diu: 3 } },
      abs: { fr: "Immédiatement après un avortement septique", ar: "مباشرة بعد إجهاض إنتاني", c: { diu: 4 } }
    }, def: "none" },
  { id: "bf", g: "pp", t: "yn", show: { sit: "pp" }, fr: "Allaite-t-elle ?", ar: "هل ترضع؟", opts: { yes: {} } },
  { id: "ppd", g: "pp", t: "sel", show: { sit: "pp" }, fr: "Délai depuis l'accouchement", ar: "المدة منذ الولادة",
    opts: {
      d0: { fr: "< 48 heures", ar: "أقل من 48 ساعة" },
      d1: { fr: "48 h à < 21 jours", ar: "من 48 ساعة إلى أقل من 21 يوما" },
      d2: { fr: "21 jours à < 4 semaines", ar: "من 21 يوما إلى أقل من 4 أسابيع" },
      d3: { fr: "4 à < 6 semaines", ar: "من 4 إلى أقل من 6 أسابيع" },
      d4: { fr: "6 semaines à < 3 mois", ar: "من 6 أسابيع إلى أقل من 3 أشهر" },
      d4b: { fr: "3 à < 6 mois", ar: "من 3 إلى أقل من 6 أشهر" },
      d5: { fr: "≥ 6 mois", ar: "6 أشهر أو أكثر" }
    }, def: "d4" },
  { id: "ces", g: "pp", t: "yn", show: { sit: "pp" }, fr: "Accouchement par césarienne ?", ar: "ولادة قيصرية؟", opts: { yes: {} } },
  { id: "vte_pp", g: "pp", t: "yn", show: { sit: "pp" }, nn: true, fr: "Autres facteurs de risque de TEV (≥ 35 ans, ATCD TEV, thrombophilie, immobilisation, transfusion, IMC ≥ 30, hémorragie du post-partum, césarienne récente, pré-éclampsie, tabac) ?",
    ar: "عوامل خطر أخرى للجلطات (35 سنة فأكثر، سوابق جلطة، خلل التخثر، عدم الحركة، نقل دم، مؤشر كتلة ≥ 30، نزيف بعد الولادة، قيصرية حديثة، تسمم الحمل، تدخين)؟",
    opts: { yes: {} } },
  { id: "sepsis", g: "pp", t: "yn", show: { sit: "pp" }, fr: "Sepsis puerpéral ?", ar: "حمى/إنتان النفاس؟",
    opts: { yes: { c: { diu: 4 } } } },

  { id: "smoke", g: "cv", t: "sel", fr: "Tabagisme", ar: "التدخين",
    opts: {
      no: { fr: "Non", ar: "لا", c: {} },
      lt15: { fr: "Oui, < 15 cigarettes/jour", ar: "نعم، أقل من 15 سيجارة يوميا", c: {} },
      ge15: { fr: "Oui, ≥ 15 cigarettes/jour", ar: "نعم، 15 سيجارة أو أكثر يوميا", c: {} }
    }, def: "no" },
  { id: "bmi", g: "cv", t: "yn", fr: "Obésité (IMC ≥ 30) ?", ar: "سمنة (مؤشر كتلة الجسم ≥ 30)؟",
    opts: { yes: { c: { coc: 2 }, n: { coc: 3, imp: 2 } } } },
  { id: "multi", g: "cv", t: "yn", fr: "Plusieurs facteurs de risque cardiovasculaire (âge, tabac, diabète, HTA, dyslipidémie) ?", ar: "عدة عوامل خطر قلبية (السن، التدخين، السكري، الضغط، الدهون)؟",
    opts: { yes: { c: { coc: "3/4", pop: 2, dmpa: 3, imp: 2 }, n: { coc: 4, pop: 2, dmpa: 3, imp: 2 } } } },
  { id: "hta", g: "cv", t: "sel", fr: "Tension artérielle", ar: "ضغط الدم",
    opts: {
      no: { fr: "Normale", ar: "عادي", c: {} },
      hx: { fr: "ATCD d'HTA, TA non mesurable", ar: "سوابق ارتفاع الضغط دون إمكانية القياس", c: { coc: 3, pop: 2, dmpa: 2, imp: 2 }, nn: true },
      ctl: { fr: "HTA bien contrôlée sous traitement", ar: "ضغط مرتفع متحكم فيه بالعلاج", c: { coc: 3, dmpa: 2 } },
      s1: { fr: "TAS 140–159 ou TAD 90–99", ar: "الانقباضي 140–159 أو الانبساطي 90–99", c: { coc: 3, dmpa: 2 }, n: { coc: 4, pop: 2, dmpa: 3, imp: 2 } },
      s2: { fr: "TAS ≥ 160 ou TAD ≥ 100", ar: "الانقباضي ≥ 160 أو الانبساطي ≥ 100", c: { coc: 4, pop: 2, dmpa: 3, imp: 2 } },
      vasc: { fr: "Atteinte vasculaire", ar: "مرض وعائي", c: { coc: 4, pop: 2, dmpa: 3, imp: 2 } }
    }, def: "no" },
  { id: "htag", g: "cv", t: "yn", fr: "ATCD d'HTA gravidique (TA actuelle normale) ?", ar: "سوابق ارتفاع الضغط أثناء الحمل (الضغط الحالي عادي)؟",
    opts: { yes: { c: { coc: 2 }, n: { coc: 3 } } } },
  { id: "tvp", g: "cv", t: "sel", fr: "Thrombose veineuse profonde / embolie pulmonaire", ar: "جلطة الأوردة العميقة / الانسداد الرئوي",
    opts: {
      no: { fr: "Non", ar: "لا", c: {} },
      fam: { fr: "ATCD familial (1er degré)", ar: "سوابق عائلية (الدرجة الأولى)", c: { coc: 2 }, n: { coc: 3 } },
      hx: { fr: "ATCD personnel", ar: "سوابق شخصية", c: { coc: 4, pop: 2, dmpa: 2, imp: 2 } },
      acute: { fr: "TVP/EP aiguë", ar: "جلطة حادة", c: { coc: 4, pop: 3, dmpa: 3, imp: 3, diu: 2 }, n: { coc: 4, pop: 3, dmpa: 3, imp: 4 } },
      ac: { fr: "Sous anticoagulant ≥ 3 mois", ar: "تحت مضادات التخثر منذ 3 أشهر أو أكثر", c: { coc: 4, pop: 2, dmpa: 2, imp: 2, diu: 2 }, n: { coc: 4, pop: 2, dmpa: 2, imp: 3, diu: 2 } }
    }, def: "no" },
  { id: "surg", g: "cv", t: "yn", fr: "Chirurgie majeure avec immobilisation prolongée ?", ar: "عملية جراحية كبرى مع عدم الحركة لمدة طويلة؟",
    opts: { yes: { c: { coc: 4, pop: 2, dmpa: 2, imp: 2 } } } },
  { id: "thrombo", g: "cv", t: "yn", fr: "Mutation thrombogène connue (thrombophilie) ?", ar: "خلل وراثي معروف في التخثر؟",
    opts: { yes: { c: { coc: 4, pop: 2, dmpa: 2, imp: 2 } } } },
  { id: "varic", g: "cv", t: "yn", fr: "Varices ?", ar: "دوالي؟",
    opts: { yes: { c: {}, n: { coc: 3 } } } },
  { id: "tvs", g: "cv", t: "yn", fr: "Thrombose veineuse superficielle ?", ar: "جلطة في الأوردة السطحية؟",
    opts: { yes: { c: { coc: 3 }, nn: true } } },
  { id: "ihd", g: "cv", t: "yn", fr: "Cardiopathie ischémique (actuelle ou ATCD) ?", ar: "مرض الشرايين التاجية (حالي أو سابق)؟",
    opts: { yes: { c: { coc: 4, pop: [2, 3], dmpa: 3, imp: [2, 3] }, n: { coc: 4, pop: 3, dmpa: 3, imp: 3, diu: 2 } } } },
  { id: "avc", g: "cv", t: "yn", fr: "Accident vasculaire cérébral (ATCD) ?", ar: "سوابق جلطة دماغية؟",
    opts: { yes: { c: { coc: 4, pop: [2, 3], dmpa: 3, imp: [2, 3] }, n: { coc: 4, pop: 3, dmpa: 3, imp: 3, diu: 2 } } } },
  { id: "lipid", g: "cv", t: "yn", fr: "Dyslipidémie connue ?", ar: "اضطراب معروف في الدهون؟",
    opts: { yes: { c: { coc: 2, pop: 2, dmpa: 2, imp: 2 }, n: { coc: 3, pop: 2, dmpa: 3, imp: 2 } } } },
  { id: "valv", g: "cv", t: "sel", fr: "Valvulopathie cardiaque", ar: "مرض صمامات القلب",
    opts: {
      no: { fr: "Non", ar: "لا", c: {} },
      simple: { fr: "Non compliquée", ar: "غير معقد", c: { coc: 2 }, n: { coc: 3, diu: 2 } },
      comp: { fr: "Compliquée (HTAP, FA, ATCD d'endocardite)", ar: "معقد (ارتفاع ضغط الشريان الرئوي، رجفان أذيني، سوابق التهاب الشغاف)", c: { coc: 4, diu: 2 }, n: { coc: 4, imp: 2, diu: 4 } }
    }, def: "no" },
  { id: "lupus", g: "cv", t: "yn", fr: "Lupus avec anticorps antiphospholipides positifs ?", ar: "ذئبة حمراء مع أجسام مضادة للفوسفوليبيد إيجابية؟",
    opts: { yes: { c: { coc: 4, pop: 3, dmpa: 3, imp: 3 } } } },

  { id: "head", g: "neuro", t: "sel", fr: "Céphalées", ar: "الصداع",
    opts: {
      no: { fr: "Non", ar: "لا", c: {} },
      nm: { fr: "Céphalées non migraineuses", ar: "صداع غير شقيقي", c: { coc: [1, 2] }, n: {} },
      mwo: { fr: "Migraine sans aura", ar: "شقيقة بدون هالة", c: { pop: [1, 2], dmpa: 2, imp: 2 }, n: { coc: 4, pop: 2, dmpa: 2, imp: 2 } },
      mwa: { fr: "Migraine avec aura (troubles visuels/sensitifs avant la céphalée)", ar: "شقيقة مع هالة (اضطرابات بصرية أو حسية قبل الصداع)", c: { coc: 4, pop: [2, 3], dmpa: [2, 3], imp: [2, 3] }, n: { coc: 4, pop: 3, dmpa: 3, imp: 3 } }
    }, def: "no" },
  { id: "epil", g: "neuro", t: "yn", fr: "Épilepsie ? (voir aussi Médicaments)", ar: "صرع؟ (انظر أيضا الأدوية)",
    opts: { yes: { c: {}, n: { coc: 3, pop: 3 } } } },
  { id: "depr", g: "neuro", t: "yn", fr: "Troubles dépressifs ?", ar: "اضطرابات اكتئابية؟",
    opts: { yes: { c: {}, n: { coc: 3 } } } },

  { id: "bleed", g: "gyn", t: "yn", fr: "Saignements vaginaux inexpliqués (suspects, non encore explorés) ?", ar: "نزيف مهبلي غير مفسر (مشتبه، لم يفحص بعد)؟",
    opts: { yes: { c: { coc: 2, pop: 2, dmpa: 3, imp: 3, diu: [4, 2] }, n: { coc: 4, pop: 4, dmpa: 4, imp: 3, diu: [4, 2] } } } },
  { id: "heavy", g: "gyn", t: "yn", fr: "Règles abondantes ou prolongées ?", ar: "حيض غزير أو طويل؟",
    opts: { yes: { c: { pop: 2, dmpa: 2, imp: 2, diu: 2 }, n: { pop: 2, dmpa: 2, imp: 3, diu: 3 } } } },
  { id: "dysm", g: "gyn", t: "yn", fr: "Dysménorrhée sévère ?", ar: "آلام حيض شديدة؟", opts: { yes: { c: { diu: 2 } } } },
  { id: "endom", g: "gyn", t: "yn", fr: "Endométriose ?", ar: "انتباذ بطاني رحمي؟", opts: { yes: { c: { diu: 2 } } } },
  { id: "fib", g: "gyn", t: "sel", fr: "Fibromes / anomalie utérine", ar: "أورام ليفية / تشوه الرحم",
    opts: {
      no: { fr: "Non", ar: "لا", c: {} },
      nd: { fr: "Fibrome sans déformation de la cavité", ar: "ورم ليفي دون تشويه تجويف الرحم", c: {}, n: { coc: 2, diu: 3 } },
      d: { fr: "Déformation de la cavité utérine", ar: "تشوه تجويف الرحم", c: { diu: 4 }, n: { coc: 2, diu: 4 } }
    }, def: "no" },
  { id: "cin", g: "gyn", t: "yn", fr: "Néoplasie cervicale intra-épithéliale (CIN) ?", ar: "آفة ما قبل سرطانية في عنق الرحم (CIN)؟",
    opts: { yes: { c: { coc: 2, dmpa: 2, imp: 2 } } } },
  { id: "cxca", g: "gyn", t: "yn", fr: "Cancer du col en attente de traitement ?", ar: "سرطان عنق الرحم في انتظار العلاج؟",
    opts: { yes: { c: { coc: 2, dmpa: 2, imp: 2, diu: [4, 2] } } } },
  { id: "endoca", g: "gyn", t: "yn", fr: "Cancer de l'endomètre ?", ar: "سرطان بطانة الرحم؟", opts: { yes: { c: { diu: [4, 2] }, n: { imp: [2, 1], diu: 4 } } } },
  { id: "ovca", g: "gyn", t: "yn", fr: "Cancer de l'ovaire (ou suspicion) ?", ar: "سرطان المبيض (أو الاشتباه فيه)؟", opts: { yes: { c: { diu: [3, 2] }, n: { imp: [2, 1], diu: [3, 2] } } } },
  { id: "breast", g: "gyn", t: "sel", fr: "Sein", ar: "الثدي",
    opts: {
      no: { fr: "Normal", ar: "عادي", c: {} },
      fam: { fr: "ATCD familial de cancer du sein", ar: "سوابق عائلية لسرطان الثدي", c: {}, n: { coc: 3 } },
      ben: { fr: "Mastopathie bénigne", ar: "اعتلال حميد للثدي", c: {}, n: { coc: 3, pop: 2 } },
      mass: { fr: "Masse non diagnostiquée", ar: "كتلة غير مشخصة", c: { coc: 2, pop: 2, dmpa: 2, imp: 2 }, n: { coc: 4, pop: 2, dmpa: 2, imp: 2 } },
      ca: { fr: "Cancer du sein actuel", ar: "سرطان الثدي حالي", c: { coc: 4, pop: 4, dmpa: 4, imp: 4 } },
      past: { fr: "ATCD de cancer du sein, sans récidive depuis 5 ans", ar: "سوابق سرطان الثدي دون عودة منذ 5 سنوات", c: { coc: 3, pop: 3, dmpa: 3, imp: 3 } }
    }, def: "no" },
  { id: "gtd", g: "gyn", t: "sel", fr: "Maladie trophoblastique gestationnelle (môle)", ar: "مرض الأرومة الغاذية (الحمل العنقودي)",
    opts: {
      no: { fr: "Non", ar: "لا", c: {} },
      dec: { fr: "β-hCG en baisse ou indétectable (bénigne)", ar: "β-hCG في انخفاض أو غير قابل للكشف (حميد)", c: { diu: 3 } },
      pers: { fr: "β-hCG persistante ou maladie maligne", ar: "β-hCG مستمر أو مرض خبيث", c: { diu: 4 } }
    }, def: "no" },

  { id: "pid", g: "inf", t: "sel", fr: "Maladie inflammatoire pelvienne (MIP)", ar: "التهاب الحوض",
    opts: {
      no: { fr: "Non", ar: "لا", c: {} },
      past: { fr: "ATCD (sans grossesse depuis)", ar: "سوابق (دون حمل بعدها)", c: { diu: 2 }, n: { diu: 3 } },
      cur: { fr: "MIP actuelle", ar: "التهاب حالي", c: { diu: [4, 2] }, n: { diu: 4 } }
    }, def: "no" },
  { id: "sti", g: "inf", t: "sel", fr: "IST", ar: "الأمراض المنقولة جنسيا",
    opts: {
      no: { fr: "Non", ar: "لا", c: {} },
      purul: { fr: "Cervicite purulente, chlamydia ou gonococcie actuelle", ar: "التهاب صديدي لعنق الرحم أو كلاميديا أو سيلان حالي", c: { diu: [4, 2] }, n: { diu: [4, 3] } },
      other: { fr: "Autre IST (hors VIH et hépatite)", ar: "مرض منقول جنسيا آخر (غير السيدا والتهاب الكبد)", c: { diu: 2 } },
      vag: { fr: "Vaginite (trichomonas, vaginose bactérienne)", ar: "التهاب المهبل (المشعرات، الالتهاب البكتيري)", c: { diu: 2 }, n: { diu: [3, 2] } },
      risk: { fr: "Risque accru d'IST", ar: "خطر مرتفع للإصابة", c: { diu: 2 }, n: { diu: [3, 2] } }
    }, def: "no" },
  { id: "hiv", g: "inf", t: "sel", fr: "VIH", ar: "فيروس السيدا",
    opts: {
      no: { fr: "Non / statut inconnu", ar: "لا / غير معروف", c: {} },
      risk: { fr: "Risque élevé d'infection à VIH", ar: "خطر مرتفع للإصابة", c: {}, n: { diu: 2 } },
      s12: { fr: "VIH stade OMS 1 ou 2", ar: "سيدا المرحلة 1 أو 2", c: { diu: 2 } },
      s34: { fr: "VIH stade OMS 3 ou 4", ar: "سيدا المرحلة 3 أو 4", c: { diu: [3, 2] }, n: { diu: [4, 2] } },
      arv: { fr: "VIH sous traitement ARV", ar: "سيدا تحت العلاج بمضادات الفيروسات", c: { diu: 2 }, n: { coc: 2, pop: 2, dmpa: 2, imp: 2, diu: [3, 2] } }
    }, def: "no" },
  { id: "tbp", g: "inf", t: "yn", fr: "Tuberculose pelvienne connue ?", ar: "سل حوضي معروف؟", opts: { yes: { c: { diu: [4, 3] } } } },

  { id: "diab", g: "endo", t: "sel", fr: "Diabète", ar: "السكري",
    opts: {
      no: { fr: "Non", ar: "لا", c: {} },
      gest: { fr: "ATCD de diabète gestationnel seulement", ar: "سوابق سكري الحمل فقط", c: {}, n: { coc: 2 } },
      nv: { fr: "Diabète sans complication vasculaire", ar: "سكري دون مضاعفات وعائية", c: { coc: 2, pop: 2, dmpa: 2, imp: 2 } },
      v: { fr: "Néphro/rétino/neuropathie, autre atteinte vasculaire ou diabète > 20 ans", ar: "اعتلال الكلى أو الشبكية أو الأعصاب أو مرض وعائي آخر أو سكري لأكثر من 20 سنة", c: { coc: "3/4", pop: 2, dmpa: 3, imp: 2 }, n: { coc: 4, pop: 2, dmpa: 3, imp: 2 } }
    }, def: "no" },
  { id: "gall", g: "endo", t: "sel", fr: "Vésicule biliaire", ar: "المرارة",
    opts: {
      no: { fr: "Non", ar: "لا", c: {} },
      asym: { fr: "Lithiase asymptomatique ou traitée par cholécystectomie", ar: "حصى دون أعراض أو عولجت باستئصال المرارة", c: { coc: 2, pop: 2, dmpa: 2, imp: 2 } },
      sym: { fr: "Symptomatique actuelle ou traitée médicalement", ar: "أعراض حالية أو علاج دوائي", c: { coc: 3, pop: 2, dmpa: 2, imp: 2 }, n: { coc: 4, pop: 2, dmpa: 2, imp: 2 } }
    }, def: "no" },
  { id: "chol", g: "endo", t: "sel", fr: "ATCD de cholestase", ar: "سوابق ركود صفراوي",
    opts: {
      no: { fr: "Non", ar: "لا", c: {} },
      preg: { fr: "Liée à la grossesse", ar: "مرتبط بالحمل", c: { coc: 2 }, n: { coc: 4, pop: 2, dmpa: 2, imp: 2 } },
      coc: { fr: "Liée aux COC", ar: "مرتبط بالحبوب المركبة", c: { coc: 3, pop: 2, dmpa: 2, imp: 2 }, n: { coc: 4, pop: 2, dmpa: 2, imp: 2 } }
    }, def: "no" },
  { id: "hep", g: "endo", t: "sel", fr: "Hépatite virale", ar: "التهاب الكبد الفيروسي",
    opts: {
      no: { fr: "Non", ar: "لا", c: {} },
      act: { fr: "Aiguë ou évolutive (poussée)", ar: "حاد أو نشط (نوبة)", c: { coc: ["3/4", 2] }, n: { coc: 4, pop: 3, dmpa: 3, imp: 4 } },
      car: { fr: "Porteuse saine / chronique", ar: "حاملة للفيروس / مزمن", c: {}, n: { coc: 3, pop: 3, dmpa: 3 } }
    }, def: "no" },
  { id: "cirr", g: "endo", t: "sel", fr: "Cirrhose", ar: "تشمع الكبد",
    opts: {
      no: { fr: "Non", ar: "لا", c: {} },
      mild: { fr: "Légère (compensée)", ar: "خفيف (معاوض)", c: {}, n: { coc: 4, pop: 4, dmpa: 4, imp: 4 } },
      sev: { fr: "Sévère (décompensée)", ar: "شديد (غير معاوض)", c: { coc: 4, pop: 3, dmpa: 3, imp: 3 }, n: { coc: 4, pop: 4, dmpa: 4, imp: 4, diu: 2 } }
    }, def: "no" },
  { id: "liver", g: "endo", t: "sel", fr: "Tumeur du foie", ar: "ورم الكبد",
    opts: {
      no: { fr: "Non", ar: "لا", c: {} },
      fnh: { fr: "Hyperplasie nodulaire focale", ar: "فرط تنسج عقدي بؤري", c: { coc: 2, pop: 2, dmpa: 2, imp: 2 }, nn: true },
      aden: { fr: "Adénome hépatocellulaire", ar: "ورم غدي كبدي", c: { coc: 4, pop: 3, dmpa: 3, imp: 3 }, n: { coc: 4, pop: 4, dmpa: 3, imp: 3 } },
      mal: { fr: "Tumeur maligne (hépatome)", ar: "ورم خبيث", c: { coc: 4, pop: 3, dmpa: 3, imp: 3 }, n: { coc: 4, pop: 4, dmpa: 4, imp: 4 } }
    }, def: "no" },
  { id: "bari", g: "endo", t: "yn", fr: "Chirurgie bariatrique malabsorptive (bypass) ?", ar: "جراحة السمنة من نوع سوء الامتصاص (bypass)؟",
    opts: { yes: { c: { coc: 3, pop: 3 }, nn: true } } },
  { id: "sickle", g: "endo", t: "yn", fr: "Drépanocytose ?", ar: "فقر الدم المنجلي؟", opts: { yes: { c: { coc: 2, diu: 2 }, n: { coc: 2, imp: 2, diu: 2 } } } },
  { id: "anemia", g: "endo", t: "yn", fr: "Anémie ferriprive ou thalassémie ?", ar: "فقر الدم بنقص الحديد أو التلاسيميا؟", opts: { yes: { c: { diu: 2 }, n: { imp: 2, diu: 2 } } } },

  { id: "anticonv", g: "med", t: "yn", fr: "Anticonvulsivant inducteur (phénytoïne, carbamazépine, barbituriques, primidone, topiramate, oxcarbazépine) ?", ar: "مضاد صرع محفز للإنزيمات (فينيتوين، كاربامازيبين، باربيتورات، بريميدون، توبيرامات، أوكسكاربازيبين)؟",
    opts: { yes: { c: { coc: 3, pop: 3, imp: 2 }, n: { coc: 4, pop: 4, imp: 3 } } } },
  { id: "lamo", g: "med", t: "yn", fr: "Lamotrigine en monothérapie ?", ar: "لاموتريجين وحده؟", opts: { yes: { c: { coc: 3 }, nn: true } } },
  { id: "rif", g: "med", t: "yn", fr: "Rifampicine ou rifabutine ?", ar: "ريفامبيسين أو ريفابوتين؟", opts: { yes: { c: { coc: 3, pop: 3, imp: 2 }, n: { coc: 4, pop: 4, imp: 3 } } } },
  { id: "abx", g: "med", t: "sel", fr: "Autres anti-infectieux", ar: "مضادات عدوى أخرى",
    opts: {
      no: { fr: "Non", ar: "لا", c: {} },
      gris: { fr: "Griséofulvine", ar: "غريزيوفولفين", c: { coc: 2, pop: 2, imp: 2 } },
      oth: { fr: "Autre antibiotique", ar: "مضاد حيوي آخر", c: {}, n: { coc: 2, pop: 2, imp: 2 } }
    }, def: "no" },
  { id: "efv", g: "med", t: "yn", fr: "Antirétroviral contenant de l'éfavirenz ?", ar: "مضاد فيروسات يحتوي على إيفافيرنز؟",
    opts: { yes: { c: { coc: 2, pop: 2, imp: 2 }, n: { coc: 2, pop: 2, imp: 2, diu: [3, 2] }, mec6: true } } }
];

function mecVal(c) {
  // valeur numérique utilisée pour retenir la catégorie la plus restrictive
  if (Array.isArray(c)) return Math.max(mecVal(c[0]), mecVal(c[1]));
  if (c === "3/4") return 3.5;
  return c;
}

// Contribution du post-partum / âge + tabac / migraine selon l'âge (règles croisées).
// c = OMS, n = guide national 2019.
function mecDerived(a) {
  var out = [];
  var age = a.age || "a3";
  var ge35 = (age === "a4" || age === "a5" || age === "a6");
  if (a.smoke === "lt15") out.push({ q: "smoke", c: { coc: ge35 ? 3 : 2 }, n: { coc: ge35 ? 4 : 2 },
    fr: ge35 ? "Tabac < 15 cig/j et âge ≥ 35 ans" : "Tabac et âge < 35 ans", ar: ge35 ? "تدخين أقل من 15 سيجارة والسن 35 فأكثر" : "تدخين والسن أقل من 35" });
  if (a.smoke === "ge15") out.push({ q: "smoke", c: { coc: ge35 ? 4 : 2 }, n: { coc: ge35 ? 4 : 2 },
    fr: ge35 ? "Tabac ≥ 15 cig/j et âge ≥ 35 ans" : "Tabac et âge < 35 ans", ar: ge35 ? "تدخين 15 سيجارة فأكثر والسن 35 فأكثر" : "تدخين والسن أقل من 35" });
  if (a.sit === "pp") {
    var bf = a.bf === "yes", d = a.ppd || "d4", vte = a.vte_pp === "yes", ces = a.ces === "yes", c = {}, n;
    var lt6w = (d === "d0" || d === "d1" || d === "d2" || d === "d3");
    if (bf) {
      if (d === "d0") c = { coc: 4, pop: 2, dmpa: 2, imp: 2, diu: 1 };
      else if (d === "d1" || d === "d2") c = { coc: 4, pop: 2, dmpa: 2, imp: 2, diu: 3 };
      else if (d === "d3") c = { coc: 4, pop: 2, dmpa: 2, imp: 2 };
      else if (d === "d4" || d === "d4b") c = { coc: 3 };
      else c = { coc: 2 };
    } else {
      if (d === "d0") c = { coc: 4 };
      else if (d === "d1") c = { coc: 4, diu: 3 };
      else if (d === "d2") c = { coc: vte ? 3 : 2, diu: 3 };
      else if (d === "d3") c = { coc: vte ? 3 : 2 };
    }
    // Guide national 2019 : < 6 semaines, PI/implant/DIU cat. 4 ; DIU après césarienne seulement à partir de 3 mois.
    if (lt6w) n = { coc: 4, pop: (bf || d === "d0" || d === "d1") ? 2 : 1, dmpa: 4, imp: 4, diu: 4 };
    else n = { coc: bf ? 3 : 1, diu: (ces && d === "d4") ? 4 : 1 };
    var ppQ = MEC_Q.filter(function (q) { return q.id === "ppd"; })[0];
    out.push({ q: "ppd", c: c, n: n, mec6: bf && lt6w,
      fr: "Post-partum " + (bf ? "allaitante" : "non allaitante") + ", " + ppQ.opts[d].fr + (ces ? ", césarienne" : ""),
      ar: "بعد الولادة " + (bf ? "مرضعة" : "غير مرضعة") + "، " + ppQ.opts[d].ar + (ces ? "، قيصرية" : "") });
  }
  return out;
}

// Calcule, pour chaque méthode, la catégorie nationale 2019 (cat) et OMS (who) la plus restrictive.
function mecCompute(a) {
  var res = {};
  MEC_METHODS.forEach(function (m) { res[m] = { cat: 1, v: 1, who: 1, wv: 1, why: [] }; });
  var contribs = [];
  MEC_Q.forEach(function (q) {
    if (q.id === "smoke" || q.id === "ppd" || q.id === "bf" || q.id === "vte_pp" || q.id === "ces") return;
    if (q.show) { var k = Object.keys(q.show)[0]; if (a[k] !== q.show[k]) return; }
    var v = a[q.id]; if (!v || !q.opts[v] || !q.opts[v].c) return;
    var o = q.opts[v];
    var lbl = q.t === "yn" ? { fr: q.fr.replace(/ \?$/, ""), ar: q.ar.replace(/؟$/, "") } : { fr: q.fr + " : " + o.fr, ar: q.ar + ": " + o.ar };
    var c = o.c;
    if (q.id === "head" && v === "mwo") { // OMS : COC selon l'âge ; national : 4 quel que soit l'âge
      var ge35 = /a[456]/.test(a.age || "");
      c = Object.assign({}, o.c, { coc: ge35 ? [3, 4] : [2, 3] });
      lbl.fr += ge35 ? " (≥ 35 ans)" : " (< 35 ans)"; lbl.ar += ge35 ? " (35 سنة فأكثر)" : " (أقل من 35 سنة)";
    }
    contribs.push({ q: q.id, c: c, n: o.n, nn: o.nn, fr: lbl.fr, ar: lbl.ar, mec6: o.mec6 });
  });
  contribs = contribs.concat(mecDerived(a));
  contribs.forEach(function (ct) {
    var nat = ct.n || ct.c;
    MEC_METHODS.forEach(function (m) {
      var w = ct.c[m] === undefined ? 1 : ct.c[m], nc = nat[m] === undefined ? 1 : nat[m];
      var wv = mecVal(w), nv = mecVal(nc);
      if (wv <= 1 && nv <= 1) return;
      res[m].why.push({ cat: nc, who: w, nn: ct.nn, fr: ct.fr, ar: ct.ar, mec6: ct.mec6 });
      // à valeur égale, une catégorie simple prime sur [I, C]
      if (nv > res[m].v || (nv === res[m].v && Array.isArray(res[m].cat) && !Array.isArray(nc))) { res[m].v = nv; res[m].cat = nc; }
      if (wv > res[m].wv || (wv === res[m].wv && Array.isArray(res[m].who) && !Array.isArray(w))) { res[m].wv = wv; res[m].who = w; }
    });
  });
  MEC_METHODS.forEach(function (m) { res[m].why.sort(function (x, y) { return mecVal(y.cat) - mecVal(x.cat) || mecVal(y.who) - mecVal(x.who); }); });
  return { preg: a.preg === "yes", res: res };
}

function mecFmt(c) {
  if (Array.isArray(c)) return (c[0] === c[1]) ? String(c[0]) : ("I " + c[0] + " / C " + c[1]);
  return String(c);
}
