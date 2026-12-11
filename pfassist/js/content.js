// Références citées dans l'application.
var REFS = {
  ms2011: { fr: "Ministère de la Santé, Direction de la Population, Division de la PF. « Outil d'aide à la prise de décision à l'usage des prestataires de la Planification Familiale ». Édition 2011 (adaptation d'un outil OMS, avec UNFPA et OMS).", ar: "وزارة الصحة، مديرية السكان، قسم التخطيط العائلي. \"أداة المساعدة على اتخاذ القرار لفائدة مقدمي خدمات التخطيط العائلي\". طبعة 2011.", url: "" },
  ms2019: { fr: "Ministère de la Santé, PNPF. « Guide de planification familiale : critères de recevabilité et sélection de recommandations pratiques ». Adaptation des documents OMS MEC 2015 (5e éd.) et SPR 2017 (3e éd.), version 2019.", ar: "وزارة الصحة، البرنامج الوطني للتخطيط العائلي. \"دليل التخطيط العائلي: معايير الأهلية وتوصيات عملية مختارة\"، صيغة 2019 (تكييف لمعايير OMS 2015 و2017).", url: "sante.gov.ma/Publications/Guides-Manuels/Documents/2023/Critères recevabilté PF 2019.pdf" },
  ms2007: { fr: "Ministère de la Santé, Direction de la Population, Division de la PF. « Les standards des méthodes de planification familiale au Maroc ». 2007 (dépôt légal 0141/2007).", ar: "وزارة الصحة، مديرية السكان. \"معايير طرق التخطيط العائلي بالمغرب\". 2007.", url: "sante.gov.ma/Publications/Guides-Manuels/Documents/les standards PF.pdf" },
  mec6: { fr: "OMS. Medical eligibility criteria for contraceptive use, 6e édition, novembre 2025 (changements utilisés : injectables progestatifs chez l'allaitante < 6 semaines : catégorie 2 au lieu de 3 ; interactions antirétroviraux).", ar: "OMS. معايير الأهلية الطبية لاستعمال موانع الحمل، الطبعة السادسة، نونبر 2025.", url: "who.int/publications/i/item/9789240115583" },
  mec5: { fr: "OMS. Medical eligibility criteria for contraceptive use, 5e édition, 2015 (base du tableau).", ar: "OMS. معايير الأهلية الطبية، الطبعة الخامسة، 2015.", url: "who.int/publications/i/item/9789241549158" },
  spr: { fr: "OMS. Selected practice recommendations for contraceptive use, 3e édition, 2016/2017 (oublis de pilule, retards d'injection, début des méthodes).", ar: "OMS. توصيات عملية مختارة لاستعمال موانع الحمل، الطبعة الثالثة، 2016.", url: "" },
  ghb: { fr: "OMS / Johns Hopkins CCP. Planification familiale : un manuel à l'intention des prestataires de services du monde entier (Global Handbook), édition 2022 (taux d'efficacité, prise en charge des effets secondaires).", ar: "OMS. الدليل العالمي لمقدمي خدمات التخطيط العائلي، طبعة 2022.", url: "fphandbook.org" },
};

// Section 3 : quand débuter chaque méthode après l'accouchement ou l'avortement.
var TIMING = [
  { m: { fr: "MAMA", ar: "MAMA" },
    bf: { who: { fr: "Dès l'accouchement, si les 3 critères sont remplis (jusqu'à 6 mois).", ar: "منذ الولادة إذا توفرت الشروط الثلاثة (حتى 6 أشهر)." }, },
    nbf: { who: { fr: "Non applicable.", ar: "غير معنية." } },
    ab: { who: { fr: "Non applicable.", ar: "غير معنية." } } },
  { m: { fr: "POP", ar: "حبوب البروجستين" },
    bf: { who: { fr: "À tout moment, même immédiatement (cat. 2 avant 6 semaines).", ar: "في أي وقت حتى مباشرة بعد الولادة (فئة 2 قبل 6 أسابيع)." }, ma: { fr: "Avant 6 semaines, peut généralement démarrer (cat. 2) ; cat. 1 ensuite.", ar: "قبل 6 أسابيع يمكن البدء عموما (فئة 2)؛ فئة 1 بعد ذلك." } },
    nbf: { who: { fr: "Immédiatement (cat. 1).", ar: "فورا (فئة 1)." }, ma: { fr: "Cat. 2 avant 21 jours ; après 21 jours avec retour des règles : comme une femme ayant des cycles réguliers.", ar: "فئة 2 قبل 21 يوما؛ بعد 21 يوما مع رجوع الحيض: مثل امرأة ذات دورة منتظمة." } },
    ab: { who: { fr: "Immédiatement.", ar: "فورا." }, ma: { fr: "Immédiatement, sans protection supplémentaire.", ar: "فورا، دون وسيلة إضافية." } } },
  { m: { fr: "Injectable (DMPA)", ar: "الحقنة (DMPA)" },
    bf: { who: { fr: "MEC 6e éd. 2025 : possible avant 6 semaines (cat. 2, était 3) ; cat. 1 dès 6 semaines.", ar: "الطبعة السادسة 2025: ممكنة قبل 6 أسابيع (فئة 2، كانت 3)؛ فئة 1 ابتداء من 6 أسابيع." }, ma: { fr: "Pas avant 6 semaines (cat. 4). Entre 6 semaines et 6 mois, allaitement exclusif et aménorrhée : 1re injection sans protection supplémentaire.", ar: "ليس قبل 6 أسابيع (فئة 4). بين 6 أسابيع و6 أشهر مع رضاعة حصرية وانقطاع الحيض: الحقنة الأولى دون وسيلة إضافية." } },
    nbf: { who: { fr: "Immédiatement (cat. 1).", ar: "فورا (فئة 1)." }, ma: { fr: "Après 6 semaines (cat. 4 avant), règles revenues.", ar: "بعد 6 أسابيع (فئة 4 قبلها) مع رجوع الحيض." } },
    ab: { who: { fr: "Immédiatement.", ar: "فورا." }, ma: { fr: "Immédiatement après l'avortement.", ar: "فورا بعد الإجهاض." } } },
  { m: { fr: "Implant", ar: "الغرسة" },
    bf: { who: { fr: "À tout moment (cat. 2 avant 6 semaines).", ar: "في أي وقت (فئة 2 قبل 6 أسابيع)." }, ma: { fr: "Pas avant 6 semaines (cat. 4). Entre 6 semaines et 6 mois, allaitement exclusif et aménorrhée : pose sans protection supplémentaire.", ar: "ليس قبل 6 أسابيع (فئة 4). بين 6 أسابيع و6 أشهر مع رضاعة حصرية وانقطاع الحيض: التركيب دون وسيلة إضافية." } },
    nbf: { who: { fr: "Immédiatement (cat. 1).", ar: "فورا (فئة 1)." }, ma: { fr: "À partir de 6 semaines (cat. 4 avant). Sans retour des règles : éliminer une grossesse + 7 jours de protection.", ar: "ابتداء من 6 أسابيع (فئة 4 قبلها). دون رجوع الحيض: استبعاد الحمل + 7 أيام وسيلة إضافية." } },
    ab: { who: { fr: "Immédiatement.", ar: "فورا." }, ma: { fr: "Immédiatement, sans protection supplémentaire.", ar: "فورا، دون وسيلة إضافية." } } },
  { m: { fr: "DIU au cuivre", ar: "اللولب النحاسي" },
    bf: { who: { fr: "< 48 h (cat. 1) ou ≥ 4 semaines. Éviter entre 48 h et 4 semaines (cat. 3). Sepsis puerpéral : cat. 4.", ar: "خلال 48 ساعة (فئة 1) أو بعد 4 أسابيع. تجنب ما بين 48 ساعة و4 أسابيع (فئة 3). إنتان النفاس: فئة 4." }, ma: { fr: "Pas avant 6 semaines (cat. 4). À partir de 6 semaines hors césarienne ; à partir de 3 mois après césarienne. Sepsis puerpéral : cat. 4.", ar: "ليس قبل 6 أسابيع (فئة 4). ابتداء من 6 أسابيع دون قيصرية؛ ابتداء من 3 أشهر بعد القيصرية. إنتان النفاس: فئة 4." } },
    nbf: { who: { fr: "Idem allaitante.", ar: "نفس المرضع." }, ma: { fr: "Idem allaitante : 6 semaines, ou 3 mois après césarienne.", ar: "نفس المرضع: 6 أسابيع، أو 3 أشهر بعد القيصرية." } },
    ab: { who: { fr: "Immédiatement si pas d'infection (2e trimestre cat. 2 ; septique cat. 4).", ar: "فورا إذا لم يكن هناك التهاب (الثلث الثاني فئة 2؛ إنتاني فئة 4)." }, ma: { fr: "À éviter immédiatement après un avortement (cat. 3 ; septique cat. 4).", ar: "يجب تجنبه مباشرة بعد الإجهاض (فئة 3؛ إنتاني فئة 4)." } } },
  { m: { fr: "COC", ar: "الحبوب المركبة" },
    bf: { who: { fr: "Pas avant 6 mois si possible : < 6 sem. cat. 4 ; 6 sem.–6 mois cat. 3 ; ≥ 6 mois cat. 2.", ar: "ليس قبل 6 أشهر إن أمكن: أقل من 6 أسابيع فئة 4؛ 6 أسابيع–6 أشهر فئة 3؛ 6 أشهر فأكثر فئة 2." }, ma: { fr: "< 6 semaines : ne pas utiliser (cat. 4). Au-delà, généralement déconseillée (cat. 3) sauf si aucune autre méthode n'est disponible ou acceptable.", ar: "أقل من 6 أسابيع: لا تستعمل (فئة 4). بعد ذلك لا ينصح بها عموما (فئة 3) إلا في غياب وسيلة أخرى مناسبة." } },
    nbf: { who: { fr: "À partir de 21 jours (42 jours si autres facteurs de risque de TEV).", ar: "ابتداء من 21 يوما (42 يوما عند وجود عوامل خطر أخرى للجلطات)." }, ma: { fr: "À partir de 6 semaines (cat. 4 avant).", ar: "ابتداء من 6 أسابيع (فئة 4 قبلها)." } },
    ab: { who: { fr: "Immédiatement.", ar: "فورا." }, ma: { fr: "Immédiatement après l'avortement.", ar: "فورا بعد الإجهاض." } } },
  { m: { fr: "Préservatif", ar: "العازل" },
    bf: { who: { fr: "Dès la reprise des rapports.", ar: "منذ استئناف العلاقات." } },
    nbf: { who: { fr: "Dès la reprise des rapports.", ar: "منذ استئناف العلاقات." } },
    ab: { who: { fr: "Immédiatement.", ar: "فورا." } } },
  { m: { fr: "Ligature des trompes", ar: "ربط القناتين" },
    bf: { who: { fr: "Dans les 7 jours ou à partir de 6 semaines.", ar: "خلال 7 أيام أو ابتداء من 6 أسابيع." } },
    nbf: { who: { fr: "Dans les 7 jours ou à partir de 6 semaines.", ar: "خلال 7 أيام أو ابتداء من 6 أسابيع." } },
    ab: { who: { fr: "Immédiatement si pas d'infection ni d'hémorragie.", ar: "فورا إذا لم يكن هناك التهاب أو نزيف." } } }
];

var TIMING_NOTES = {
  fr: [
    "Une nouvelle grossesse est possible dès 2 semaines après un avortement (outil 2011) et dès 4 semaines après l'accouchement chez la femme non allaitante.",
    "Post-abortum : si la méthode est débutée dans les 7 jours, pas de protection supplémentaire (OMS).",
    "Non allaitante, ≥ 21 jours après l'accouchement sans retour des règles : exclure une grossesse et protection supplémentaire 7 jours (2 jours pour POP).",
    "Allaitante en aménorrhée ≥ 6 mois : exclure une grossesse et protection supplémentaire 7 jours (2 jours pour POP).",
    "Conseiller un espacement d'au moins 2 ans entre les naissances (outil 2011).",
    "Guide national 2019 : pas d'antibioprophylaxie lors de la pose d'un DIU ; fournir 3 mois de pilules à la première consultation."
  ],
  ar: [
    "حمل جديد ممكن بعد أسبوعين فقط من الإجهاض (أداة 2011) وبعد 4 أسابيع من الولادة عند غير المرضع.",
    "بعد الإجهاض: إذا بدأت الوسيلة خلال 7 أيام، لا حاجة لوسيلة إضافية (OMS).",
    "غير مرضع بعد 21 يوما من الولادة دون رجوع الحيض: استبعاد الحمل ووسيلة إضافية 7 أيام (يومان لحبوب البروجستين).",
    "مرضع في انقطاع الحيض بعد 6 أشهر: استبعاد الحمل ووسيلة إضافية 7 أيام (يومان لحبوب البروجستين).",
    "النصح بمباعدة لا تقل عن سنتين بين الولادات (أداة 2011).",
    "الدليل الوطني 2019: لا حاجة لمضاد حيوي وقائي عند تركيب اللولب؛ تسليم 3 أشهر من الحبوب في الزيارة الأولى."
  ]
};

// Section 6 : counseling
var COUNSEL = {
  steps: [
    { t: { fr: "1. Bienvenue (Accueil)", ar: "1. الترحيب (الاستقبال)" },
      p: { fr: ["Accueillir chaleureusement, se présenter.", "Demander le motif : 1re visite ou visite de suivi.", "Assurer la confidentialité, un endroit calme."],
           ar: ["الاستقبال بحرارة والتعريف بالنفس.", "السؤال عن سبب الزيارة: زيارة أولى أم متابعة.", "ضمان السرية ومكان هادئ."] } },
    { t: { fr: "2. Écoute", ar: "2. الإنصات" },
      p: { fr: ["Inviter la cliente à parler et poser des questions.", "Dire clairement que vous voulez l'écouter et que l'entretien est confidentiel.", "Dissiper les doutes et les craintes, corriger les rumeurs.", "Prendre toutes les remarques au sérieux."],
           ar: ["دعوة السيدة للكلام وطرح الأسئلة.", "التأكيد أنك تريد الاستماع إليها وأن الحديث سري.", "تبديد الشكوك والمخاوف وتصحيح الإشاعات.", "أخذ كل الملاحظات بجدية."] } },
    { t: { fr: "3. Évaluation clinique et classement", ar: "3. التقييم السريري والتصنيف" },
      p: { fr: ["Anamnèse, TA (HTA si ≥ 14/9), poids, conjonctives, seins, cœur, membres.", "Examen pelvien selon la méthode (obligatoire pour le DIU).", "Utiliser l'onglet « Éligibilité » et la liste « Éliminer une grossesse ».", "Examens essentiels (guide 2019, classe A) : poids/IMC pour toutes les méthodes hormonales, TA et examen des seins pour la COC, examen pelvien et évaluation du risque d'IST pour le DIU. Frottis, hémoglobine et bilans : non nécessaires pour débuter.", "Proposer le dépistage du cancer du col après 30 ans."],
           ar: ["السوابق، ضغط الدم (مرتفع إذا ≥ 14/9)، الوزن، الملتحمة، الثدي، القلب، الأطراف.", "فحص الحوض حسب الوسيلة (ضروري للولب).", "استعمال قسم \"الأهلية\" ولائحة \"التأكد أنها ليست حاملا\".", "التحاليل الإضافية ليست منهجية.", "اقتراح الكشف عن سرطان عنق الرحم بعد 30 سنة."] } },
    { t: { fr: "4. Décision", ar: "4. القرار" },
      p: { fr: ["Cliente en bonne santé → approvisionnement, contrôle.", "Problèmes mineurs → gestion, réapprovisionnement.", "Problèmes graves → référer.", "Le choix appartient à la cliente : choix libre et éclairé, sans pression."],
           ar: ["سيدة بصحة جيدة ← التزويد والمراقبة.", "مشاكل بسيطة ← التكفل وإعادة التزويد.", "مشاكل خطيرة ← التوجيه.", "الاختيار للسيدة: اختيار حر ومستنير دون ضغط."] } },
    { t: { fr: "5. Expliquer la méthode choisie", ar: "5. شرح الوسيلة المختارة" },
      p: { fr: ["Mode d'emploi (montrer la plaquette, la maquette du DIU).", "Effets secondaires attendus : les annoncer réduit les abandons.", "Signes d'alarme qui doivent la faire revenir.", "Double protection (préservatif) si risque d'IST/VIH."],
           ar: ["طريقة الاستعمال (إظهار الشريط، نموذج اللولب).", "الآثار الجانبية المتوقعة: الإخبار بها يقلل التخلي عن الوسيلة.", "علامات الخطر التي تستوجب العودة.", "الحماية المزدوجة (العازل) عند خطر الأمراض المنقولة جنسيا."] } },
    { t: { fr: "6. Retour / suivi", ar: "6. العودة / المتابعة" },
      p: { fr: ["Donner la date du prochain rendez-vous (onglet « Suivi »).", "Elle peut revenir à tout moment, pour un problème ou pour changer de méthode.", "Retour : satisfaite ? problèmes ? effets secondaires ? → gérer ou aider à choisir une autre méthode."],
           ar: ["إعطاء تاريخ الموعد القادم (قسم \"المتابعة\").", "يمكنها العودة في أي وقت عند وجود مشكل أو لتغيير الوسيلة.", "في العودة: هل هي راضية؟ مشاكل؟ آثار جانبية؟ ← التكفل أو المساعدة على اختيار وسيلة أخرى."] } }
  ],
  tips: {
    fr: ["Parler simplement, en darija ou en amazigh si besoin ; utiliser des supports visuels.", "Respecter la vie privée ; ne jamais juger.", "Proposer de venir avec le conjoint, sans l'imposer : certaines femmes risquent des violences si elles en parlent.", "Si la cliente veut utiliser une méthode sans en parler à son conjoint, l'aider à choisir une méthode appropriée.", "Femme victime de violence : environnement favorable, soutien, orientation vers une structure de prise en charge.", "Femme > 40 ans : la grossesse reste possible jusqu'à la ménopause ; continuer la contraception 1 an après les dernières règles.", "VIH : préservatif systématique en plus de la méthode choisie ; orienter vers le dépistage (volontaire, gratuit et confidentiel)."],
    ar: ["التحدث ببساطة، بالدارجة أو الأمازيغية عند الحاجة؛ استعمال وسائل مرئية.", "احترام الخصوصية؛ عدم إصدار الأحكام.", "اقتراح الحضور مع الزوج دون فرض ذلك: بعض النساء قد يتعرضن للعنف إن تحدثن عن الموضوع.", "إذا أرادت السيدة استعمال وسيلة دون إخبار زوجها، مساعدتها على اختيار وسيلة مناسبة.", "امرأة ضحية عنف: بيئة مساعدة، دعم، توجيه نحو بنية للتكفل.", "امرأة فوق 40 سنة: الحمل ممكن حتى سن اليأس؛ متابعة منع الحمل سنة بعد آخر حيض.", "السيدا: العازل دائما بالإضافة إلى الوسيلة المختارة؛ التوجيه للكشف (طوعي ومجاني وسري)."]
  },
  myths: [
    { f: { fr: "La contraception rend stérile.", ar: "موانع الحمل تسبب العقم." }, v: { fr: "Seule la ligature des trompes est définitive. La fertilité revient après l'arrêt (plus tard pour l'injectable).", ar: "فقط ربط القناتين نهائي. الخصوبة ترجع بعد التوقف (متأخرة قليلا مع الحقنة)." } },
    { f: { fr: "Si une grossesse survient sous contraception, l'enfant aura des malformations.", ar: "إذا حدث حمل مع وسيلة منع الحمل سيكون للطفل تشوهات." }, v: { fr: "Aucune méthode n'entraîne de malformations.", ar: "لا توجد وسيلة تسبب تشوهات خلقية." } },
    { f: { fr: "Il faut faire des pauses de pilule.", ar: "يجب التوقف عن الحبوب من حين لآخر." }, v: { fr: "Toutes les méthodes peuvent être utilisées de nombreuses années, sous surveillance.", ar: "يمكن استعمال كل الوسائل لسنوات عديدة تحت المراقبة." } },
    { f: { fr: "Le sang s'accumule dans l'utérus avec l'injectable.", ar: "الدم يتجمع في الرحم مع الحقنة." }, v: { fr: "Faux : la muqueuse ne se développe pas, il n'y a rien à accumuler.", ar: "خطأ: بطانة الرحم لا تنمو، فلا شيء يتجمع." } },
    { f: { fr: "Le DIU « pique » le mari.", ar: "اللولب \"يوخز\" الزوج." }, v: { fr: "Si les fils sont coupés à la bonne longueur, le mari ne sent rien.", ar: "إذا قطعت الخيوط بالطول المناسب لا يحس الزوج بشيء." } },
    { f: { fr: "Le DIU monte au foie ou au cœur.", ar: "اللولب يصعد إلى الكبد أو القلب." }, v: { fr: "Il reste dans l'utérus. Une perforation (rare, à l'insertion) le place dans l'abdomen sans perforer les organes.", ar: "يبقى داخل الرحم. الثقب (نادر عند الإدخال) قد يجعله في البطن دون ثقب الأعضاء." } },
    { f: { fr: "Le DIU donne une infection / interdit de porter du poids.", ar: "اللولب يسبب الالتهاب / يمنع حمل الأثقال." }, v: { fr: "Il ne cause pas d'infection (une infection sur DIU doit être traitée). Éviter les charges lourdes seulement les 2 premières semaines.", ar: "لا يسبب الالتهاب (يجب علاج أي التهاب). تجنب حمل الأثقال فقط في الأسبوعين الأولين." } },
    { f: { fr: "La pilule fait grossir / la contraception est mauvaise pour la santé.", ar: "الحبوب تسمن / موانع الحمل مضرة بالصحة." }, v: { fr: "Seules les méthodes hormonales peuvent faire varier le poids, souvent peu. L'espacement des naissances protège la santé de la mère et de l'enfant.", ar: "فقط الوسائل الهرمونية قد تغير الوزن وغالبا قليلا. المباعدة بين الولادات تحمي صحة الأم والطفل." } },
    { f: { fr: "Sans pénétration, pas de grossesse ni d'IST.", ar: "دون إيلاج لا حمل ولا أمراض منقولة." }, v: { fr: "Rare mais possible.", ar: "نادر لكنه ممكن." } },
    { f: { fr: "L'implant se déplace dans le corps.", ar: "الغرسة تتحرك داخل الجسم." }, v: { fr: "Il reste sous la peau du bras, là où il a été posé.", ar: "تبقى تحت جلد الذراع حيث وضعت." } }
  ]
};

// Guide national 2019 (repris de l'OMS) : « éliminer une grossesse »
var PREG_CHECK = {
  intro: { fr: "Guide national 2019 : si elle ne présente AUCUN symptôme ou signe de grossesse et répond OUI à au moins UN critère, la grossesse peut être éliminée.", ar: "الدليل الوطني 2019: إذا لم تكن لديها أي علامة أو عرض للحمل وأجابت بنعم على معيار واحد على الأقل، يمكن استبعاد الحمل." },
  q: [
    { fr: "Pas de rapports sexuels depuis les dernières règles normales.", ar: "لا علاقة جنسية منذ آخر حيض عادي." },
    { fr: "Utilisation régulière et correcte d'une méthode contraceptive fiable.", ar: "استعمال منتظم وصحيح لوسيلة فعالة." },
    { fr: "Dans les 5 jours qui suivent le premier jour des règles.", ar: "خلال 5 أيام بعد أول يوم من الحيض." },
    { fr: "Dans les 7 premiers jours suivant un avortement ou une fausse couche.", ar: "خلال 7 أيام الأولى بعد إجهاض." },
    { fr: "Allaitement exclusif, aménorrhée et accouchement il y a moins de 6 mois.", ar: "رضاعة حصرية وانقطاع الحيض والولادة منذ أقل من 6 أشهر." }
  ],
  who: { fr: "La liste OMS ajoute : accouchement il y a moins de 4 semaines, et accepte jusqu'à 7 jours après le début des règles (12 jours pour le DIU).", ar: "لائحة OMS تضيف: ولادة منذ أقل من 4 أسابيع، وتقبل حتى 7 أيام بعد بداية الحيض (12 يوما للولب)." },
  no: { fr: "Si NON à toutes : la grossesse ne peut pas être exclue → test de grossesse ou attendre les prochaines règles ; donner des préservatifs en attendant.", ar: "إذا أجابت بلا على الكل: لا يمكن استبعاد الحمل ← اختبار الحمل أو انتظار الحيض القادم؛ تسليم العوازل في الانتظار." }
};
