// Fiches des méthodes du Programme National de Planification Familiale (PNPF).
// Chaque texte est bilingue {fr, ar}. Les références renvoient à REFS (refs.js).
var METHODS = [
{
  id: "coc", tag: "COC",
  name: { fr: "Pilule combinée (COC)", ar: "الحبوب المركبة (COC)" },
  short: { fr: "Œstrogène + progestatif, 1 comprimé par jour.", ar: "إستروجين + بروجستين، حبة واحدة يوميا." },
  eff: {
    fr: "Utilisation typique : ~7 grossesses / 100 femmes la 1re année. Utilisation parfaite : 0,3.",
    ar: "الاستعمال المعتاد: حوالي 7 حالات حمل لكل 100 امرأة في السنة الأولى. الاستعمال المثالي: 0,3."
  },
  use: {
    fr: [
      "Débuter idéalement le 1er jour des règles, au plus tard le 5e jour : aucune protection supplémentaire.",
      "Après le 5e jour ou en aménorrhée : exclure une grossesse et utiliser préservatif ou abstinence pendant 7 jours.",
      "Post-partum (guide national 2019) : allaitante, pas avant 6 semaines (cat. 4), puis généralement déconseillée (cat. 3) ; non allaitante, à partir de 6 semaines.",
      "1 comprimé chaque jour à la même heure. Plaquette de 21 cp : 7 jours d'arrêt puis nouvelle plaquette. Plaquette de 28 cp : enchaîner sans arrêt.",
      "Post-abortum : début immédiat (le jour même).",
      "Relais d'un injectable : débuter à la date prévue de la prochaine injection.",
      "Vomissements dans les 2 h après la prise : reprendre un comprimé."
    ],
    ar: [
      "يفضل البدء في اليوم الأول من الحيض، وعلى الأكثر في اليوم الخامس: لا حاجة لوسيلة إضافية.",
      "بعد اليوم الخامس: يجب استبعاد الحمل واستعمال العازل أو الامتناع لمدة 7 أيام.",
      "حبة واحدة يوميا في نفس الوقت. شريط 21 حبة: توقف 7 أيام ثم شريط جديد. شريط 28 حبة: المتابعة دون توقف.",
      "بعد الإجهاض: البدء فورا (في نفس اليوم).",
      "عند الانتقال من الحقنة: البدء في تاريخ الحقنة المقبلة.",
      "قيء خلال ساعتين بعد أخذ الحبة: تؤخذ حبة أخرى."
    ]
  },
  adv: {
    fr: ["Réversible, retour rapide de la fertilité", "Règles plus régulières et moins abondantes, moins de dysménorrhée", "Réduit le risque de cancer de l'endomètre et de l'ovaire"],
    ar: ["وسيلة عكوسة، رجوع سريع للخصوبة", "حيض أكثر انتظاما وأقل غزارة وألما", "تقلل خطر سرطان بطانة الرحم والمبيض"]
  },
  se: [
    { fr: "Saignements irréguliers / spotting", ar: "نزيف غير منتظم / تبقيع",
      todo: { fr: "Rassurer : fréquent les 3 premiers mois, non dangereux. Vérifier oublis, vomissements/diarrhée, interactions (rifampicine, anticonvulsivants). Si gênant : ibuprofène 800 mg × 3/j pendant 5 j. Si persistance : changer de formulation ; rechercher une autre cause (grossesse, infection, lésion).",
              ar: "الطمأنة: شائع في الأشهر الثلاثة الأولى وغير خطير. التحقق من النسيان والقيء/الإسهال والتداخلات الدوائية (ريفامبيسين، مضادات الصرع). إذا كان مزعجا: إيبوبروفين 800 ملغ 3 مرات يوميا لمدة 5 أيام. إذا استمر: تغيير نوع الحبوب والبحث عن سبب آخر (حمل، التهاب، آفة)." } },
    { fr: "Absence de règles", ar: "انقطاع الحيض",
      todo: { fr: "Rassurer (pas d'accumulation de sang). Exclure une grossesse si oublis de comprimés.",
              ar: "الطمأنة (الدم لا يتجمع في الجسم). استبعاد الحمل في حالة نسيان الحبوب." } },
    { fr: "Nausées", ar: "غثيان",
      todo: { fr: "Prendre le comprimé au coucher ou pendant un repas. Diminue en général après 3 mois.",
              ar: "أخذ الحبة عند النوم أو مع الأكل. يتحسن غالبا بعد 3 أشهر." } },
    { fr: "Céphalées ordinaires", ar: "صداع عادي",
      todo: { fr: "Paracétamol ou ibuprofène. Rechercher une migraine avec aura (troubles visuels avant la céphalée) : arrêter la COC et proposer une méthode sans œstrogène.",
              ar: "باراسيتامول أو إيبوبروفين. البحث عن الشقيقة مع هالة (اضطرابات بصرية قبل الصداع): إيقاف الحبوب المركبة واقتراح وسيلة بدون إستروجين." } },
    { fr: "Tension mammaire", ar: "ألم الثديين",
      todo: { fr: "Soutien-gorge adapté, compresses, antalgique. Si persistance : pilule progestative.",
              ar: "حمالة صدر مناسبة، كمادات، مسكن. إذا استمر: حبوب البروجستين فقط." } },
    { fr: "Variation de poids, humeur, acné", ar: "تغير الوزن أو المزاج، حب الشباب",
      todo: { fr: "Écouter, conseiller (alimentation). Changements d'humeur sévères : orienter. L'acné s'améliore souvent.",
              ar: "الاستماع والنصح (التغذية). تغيرات المزاج الشديدة: توجيه. حب الشباب يتحسن غالبا." } },
    { fr: "Élévation de la TA (> 140/90)", ar: "ارتفاع الضغط (> 140/90)",
      todo: { fr: "Contrôler la TA. Si confirmée : arrêter la COC, proposer une méthode sans œstrogène et orienter (normes PF Maroc 2007).",
              ar: "مراقبة الضغط. إذا تأكد الارتفاع: إيقاف الحبوب المركبة واقتراح وسيلة بدون إستروجين والتوجيه (معايير PF المغرب 2007)." } }
  ],
  alert: {
    fr: ["Douleur abdominale sévère", "Douleur thoracique, essoufflement", "Céphalée sévère inhabituelle", "Troubles de la vue (flou, perte)", "Douleur/gonflement important d'une jambe", "Jaunisse", "→ Arrêter, méthode non hormonale en attendant, référer en urgence."],
    ar: ["ألم شديد في البطن", "ألم في الصدر أو ضيق في التنفس", "صداع شديد غير معتاد", "اضطرابات في الرؤية", "ألم أو انتفاخ شديد في إحدى الساقين", "اصفرار (يرقان)", "← الإيقاف واستعمال وسيلة غير هرمونية مؤقتا والتوجيه المستعجل."]
  },
  fert: { fr: "Retour rapide de la fertilité après l'arrêt.", ar: "رجوع سريع للخصوبة بعد التوقف." },
  follow: { fr: "Guide national 2019 : examen général (interrogatoire, poids, TA) tous les 3 mois et examen clinique complet, y compris gynécologique, tous les 6 mois ; fournir 3 mois de pilules (3 plaquettes) à la 1re consultation et aux visites de suivi.", ar: "الدليل الوطني 2019: فحص عام (الاستجواب، الوزن، الضغط) كل 3 أشهر وفحص سريري كامل بما فيه فحص النساء كل 6 أشهر؛ تسليم 3 أشهر من الحبوب (3 أشرطة) في الزيارة الأولى وزيارات المتابعة." },
  src: ["ms2011", "ms2019", "ms2007", "ghb", "spr"]
},
{
  id: "pop", tag: "POP",
  name: { fr: "Pilule progestative (POP / PMP)", ar: "حبوب البروجستين فقط (POP)" },
  short: { fr: "Progestatif seul, 1 comprimé par jour sans arrêt. Adaptée à l'allaitement.", ar: "بروجستين فقط، حبة يوميا دون توقف. مناسبة للمرضعات." },
  eff: {
    fr: "Allaitante : ~1 grossesse / 100 femmes la 1re année (typique). Non allaitante : ~7 (typique), 0,3 (parfaite).",
    ar: "عند المرضع: حوالي 1 حمل لكل 100 امرأة في السنة الأولى. عند غير المرضع: حوالي 7 (استعمال معتاد)، 0,3 (مثالي)."
  },
  use: {
    fr: [
      "1 comprimé chaque jour à la même heure, sans interruption entre les plaquettes.",
      "Début dans les 5 jours suivant le début des règles : aucune protection supplémentaire.",
      "Plus de 5 jours après le début des règles ou en aménorrhée : exclure une grossesse et protection supplémentaire 7 jours (guide national 2019 ; OMS : 2 jours).",
      "Allaitante : peut généralement démarrer avant 6 semaines (cat. 2), cat. 1 ensuite (guide national 2019 et OMS).",
      "Non allaitante : après 21 jours avec retour des règles, comme une femme ayant des cycles réguliers (guide national 2019 ; cat. 2 avant 21 jours). OMS : à tout moment.",
      "Post-abortum : début immédiat.",
      "Retard de prise > 3 heures = comprimé oublié (voir Calculateur)."
    ],
    ar: [
      "حبة يوميا في نفس الوقت بدون توقف بين الأشرطة.",
      "البدء خلال 5 أيام من بداية الحيض: لا حاجة لوسيلة إضافية.",
      "بعد ذلك: استبعاد الحمل ووسيلة إضافية لمدة يومين (OMS؛ الأداة 2011: 48 ساعة إذا بدأت بين اليوم 2 و5).",
      "المرضع: حسب OMS في أي وقت بعد الولادة (فئة 2 قبل 6 أسابيع). الأداة الوطنية 2011 / معايير 2007: الانتظار 6 أسابيع؛ غير المرضع: ابتداء من الأسبوع الثالث.",
      "غير المرضع: في أي وقت، حتى مباشرة بعد الولادة.",
      "بعد الإجهاض: البدء فورا.",
      "التأخر أكثر من 3 ساعات = حبة منسية (انظر الحاسبة)."
    ]
  },
  adv: {
    fr: ["Sans œstrogène : possible pendant l'allaitement et en cas de contre-indication aux œstrogènes", "N'affecte pas la quantité de lait", "Retour rapide de la fertilité"],
    ar: ["بدون إستروجين: ممكنة أثناء الرضاعة وعند موانع الإستروجين", "لا تؤثر على كمية الحليب", "رجوع سريع للخصوبة"]
  },
  se: [
    { fr: "Saignements irréguliers (très fréquents)", ar: "نزيف غير منتظم (شائع جدا)",
      todo: { fr: "Rassurer. Vérifier la régularité de la prise. Si gênant : ibuprofène 800 mg × 3/j pendant 5 j. Rechercher une autre cause si persistance.",
              ar: "الطمأنة. التحقق من انتظام الأخذ. إذا كان مزعجا: إيبوبروفين 800 ملغ 3 مرات يوميا لمدة 5 أيام. البحث عن سبب آخر إذا استمر." } },
    { fr: "Aménorrhée", ar: "انقطاع الحيض",
      todo: { fr: "Normale surtout chez l'allaitante. Si prise irrégulière ou non allaitante : test de grossesse.",
              ar: "طبيعي خاصة عند المرضع. عند عدم انتظام الأخذ أو عند غير المرضع: اختبار الحمل." } },
    { fr: "Saignements abondants ou prolongés", ar: "نزيف غزير أو طويل",
      todo: { fr: "Ibuprofène 5 j. Rechercher anémie (fer), grossesse, pathologie gynécologique. Proposer une autre méthode si souhaité.",
              ar: "إيبوبروفين لمدة 5 أيام. البحث عن فقر الدم (حديد)، الحمل، مرض نسائي. اقتراح وسيلة أخرى عند الرغبة." } },
    { fr: "Céphalées, tension mammaire, humeur", ar: "صداع، ألم الثديين، تغير المزاج",
      todo: { fr: "Antalgiques simples, écoute. Migraine avec aura apparue sous POP : envisager une méthode non hormonale.",
              ar: "مسكنات بسيطة واستماع. ظهور شقيقة مع هالة: التفكير في وسيلة غير هرمونية." } }
  ],
  alert: {
    fr: ["Douleur abdominale basse sévère, surtout avec retard de règles ou malaise : suspecter une grossesse extra-utérine → référer en urgence."],
    ar: ["ألم شديد أسفل البطن خاصة مع تأخر الحيض أو دوخة: الاشتباه في حمل خارج الرحم ← توجيه مستعجل."]
  },
  fert: { fr: "Retour immédiat de la fertilité.", ar: "رجوع فوري للخصوبة." },
  follow: { fr: "Guide national 2019 : examen général tous les 3 mois et examen clinique complet, y compris gynécologique, tous les 6 mois ; fournir 3 plaquettes. Femme allaitante : revenir au sevrage ou quand les tétées diminuent nettement.", ar: "الدليل الوطني 2019: فحص عام كل 3 أشهر وفحص سريري كامل بما فيه فحص النساء كل 6 أشهر؛ تسليم 3 أشرطة. المرضع: العودة عند الفطام أو عند انخفاض الرضاعات بشكل واضح." },
  src: ["ms2011", "ms2019", "ms2007", "ghb", "spr"]
},
{
  id: "dmpa", tag: "INJ",
  name: { fr: "Injectable progestatif (AMPR / DMPA)", ar: "الحقنة (AMPR / DMPA)" },
  short: { fr: "AMPR (DMPA) 150 mg IM tous les 3 mois. NET-EN 200 mg IM tous les 2 mois.", ar: "AMPR (DMPA) 150 ملغ في العضل كل 3 أشهر. NET-EN 200 ملغ في العضل كل شهرين." },
  eff: {
    fr: "Utilisation typique : ~4 grossesses / 100 femmes la 1re année. Utilisation parfaite : 0,2.",
    ar: "الاستعمال المعتاد: حوالي 4 حالات حمل لكل 100 امرأة في السنة الأولى. المثالي: 0,2."
  },
  use: {
    fr: [
      "AMPR 150 mg toutes les 13 semaines (3 mois), NET-EN 200 mg tous les 2 mois ; injection IM profonde (deltoïde ou fessier), ne pas masser le point d'injection.",
      "Guide national 2019 : injection possible jusqu'à 2 semaines avant la date ; retard toléré sans protection : 14 jours (AMPR) ou 7 jours (NET-EN) ; au-delà, éliminer une grossesse avant d'injecter. OMS : 4 semaines (AMPR), 2 semaines (NET-EN). Ne pas alterner AMPR et NET-EN.",
      "Dans les 5 jours suivant le début des règles : pas de protection supplémentaire (guide national 2019 ; OMS : 7 jours). Plus tard ou en aménorrhée : éliminer une grossesse + protection 7 jours.",
      "Allaitante : pas avant 6 semaines (guide national 2019, cat. 4) ; de 6 semaines à 6 mois, allaitement exclusif et aménorrhée : sans protection supplémentaire. OMS MEC 6e éd. (2025) : cat. 2 avant 6 semaines.",
      "Non allaitante : après 6 semaines, règles revenues (guide national 2019). OMS : à tout moment.",
      "Post-abortum : immédiatement.",
      "Normes 2007 : la 1re dose par un médecin ; les suivantes par sage-femme ou infirmier(e)."
    ],
    ar: [
      "حقن عضلي عميق (الكتف أو الأرداف) كل 13 أسبوعا؛ عدم تدليك مكان الحقن.",
      "OMS: حتى أسبوعين قبل أو 4 أسابيع بعد الموعد دون وسيلة إضافية (NET-EN: أسبوعان). الأداة الوطنية 2011 (أكثر حذرا): تأخر حتى أسبوع أو أسبوعين حسب المنتوج؛ بعد ذلك: العازل + استشارة لاستبعاد الحمل.",
      "خلال 7 أيام من بداية الحيض: لا حاجة لوسيلة إضافية. بعد ذلك: استبعاد الحمل + وسيلة إضافية 7 أيام.",
      "المرضع: الطبعة السادسة لمعايير OMS (2025) فئة 2 قبل 6 أسابيع (كانت 3). المعايير الوطنية (2007، 2019): ابتداء من 6 أسابيع بعد الولادة.",
      "غير المرضع: في أي وقت بعد الولادة.",
      "بعد الإجهاض: فورا.",
      "معايير 2007: الجرعة الأولى من طرف طبيب، والجرعات التالية من طرف قابلة أو ممرض(ة)."
    ]
  },
  adv: {
    fr: ["Discrète, une injection tous les 3 mois", "Sans œstrogène, compatible avec l'allaitement", "Réduit le risque de cancer de l'endomètre et d'anémie"],
    ar: ["وسيلة سرية، حقنة كل 3 أشهر", "بدون إستروجين، متوافقة مع الرضاعة", "تقلل خطر سرطان بطانة الرحم وفقر الدم"]
  },
  se: [
    { fr: "Saignements irréguliers (premiers mois)", ar: "نزيف غير منتظم (الأشهر الأولى)",
      todo: { fr: "Rassurer : fréquent, diminue avec le temps. Si gênant : ibuprofène 800 mg × 3/j pendant 5 j.",
              ar: "الطمأنة: شائع ويقل مع الوقت. إذا كان مزعجا: إيبوبروفين 800 ملغ 3 مرات يوميا لمدة 5 أيام." } },
    { fr: "Aménorrhée", ar: "انقطاع الحيض",
      todo: { fr: "Rassurer : fréquente et sans danger, le sang ne « s'accumule » pas. Pas de test de grossesse systématique si injections à temps.",
              ar: "الطمأنة: شائع وغير خطير، الدم لا \"يتجمع\" في الجسم. لا حاجة لاختبار الحمل إذا كانت الحقن في وقتها." } },
    { fr: "Saignements abondants ou prolongés", ar: "نزيف غزير أو طويل",
      todo: { fr: "AINS 5 jours ou, si éligible, COC 21 jours. Rechercher anémie et autre cause. Si persistance : changer de méthode.",
              ar: "مضادات الالتهاب لمدة 5 أيام أو، إذا كانت مؤهلة، حبوب مركبة لمدة 21 يوما. البحث عن فقر الدم وسبب آخر. إذا استمر: تغيير الوسيلة." } },
    { fr: "Prise de poids", ar: "زيادة الوزن",
      todo: { fr: "En moyenne 1–2 kg/an. Conseils alimentaires ; changer de méthode si inacceptable.",
              ar: "في المتوسط 1–2 كلغ في السنة. نصائح غذائية؛ تغيير الوسيلة إذا لم تقبلها." } },
    { fr: "Céphalées, humeur, baisse de libido", ar: "صداع، مزاج، نقص الرغبة",
      todo: { fr: "Antalgiques, écoute. Migraine avec aura apparue sous injectable : envisager une méthode non hormonale.",
              ar: "مسكنات واستماع. ظهور شقيقة مع هالة: التفكير في وسيلة غير هرمونية." } }
  ],
  alert: {
    fr: ["Saignement très abondant ou prolongé", "Céphalées sévères répétées ou vision trouble", "Douleur pelvienne sévère", "Infection / abcès au point d'injection", "→ Consulter / référer."],
    ar: ["نزيف غزير جدا أو طويل", "صداع شديد متكرر أو رؤية ضبابية", "ألم شديد في الحوض", "التهاب أو خراج في مكان الحقن", "← الاستشارة / التوجيه."]
  },
  fert: { fr: "Retour retardé (guide national 2019) : en moyenne 6 mois après la dernière injection de NET-EN et 10 mois après l'AMPR, quelle que soit la durée d'utilisation. Aucune stérilité définitive. À expliquer avant de commencer.", ar: "رجوع متأخر للخصوبة (الدليل الوطني 2019): في المتوسط 6 أشهر بعد آخر حقنة NET-EN و10 أشهر بعد AMPR، مهما كانت مدة الاستعمال. لا عقم نهائي. يجب شرح ذلك قبل البدء." },
  follow: { fr: "AMPR tous les 3 mois, NET-EN tous les 2 mois ; injection possible 2 semaines avant ; retard toléré sans protection : 14 jours (AMPR) ou 7 jours (NET-EN) selon le guide national 2019 ; au-delà, éliminer une grossesse. Examen général tous les 3 mois, examen complet tous les 6 mois (voir Suivi).", ar: "AMPR كل 3 أشهر، NET-EN كل شهرين؛ يمكن الحقن قبل الموعد بأسبوعين؛ التأخر المسموح دون وسيلة إضافية: 14 يوما (AMPR) أو 7 أيام (NET-EN) حسب الدليل الوطني 2019؛ بعد ذلك يجب استبعاد الحمل. فحص عام كل 3 أشهر وفحص كامل كل 6 أشهر." },
  src: ["ms2011", "ms2019", "ms2007", "ghb", "spr", "mec6"]
},
{
  id: "diu", tag: "DIU",
  name: { fr: "DIU au cuivre (TCu380A)", ar: "اللولب النحاسي (TCu380A)" },
  short: { fr: "Dispositif intra-utérin au cuivre, efficace 10 ans (étiquette ; OMS : jusqu'à 12 ans).", ar: "لولب داخل الرحم بالنحاس، فعال 10 سنوات (حسب المصنع؛ OMS: حتى 12 سنة)." },
  eff: {
    fr: "< 1 grossesse / 100 femmes la 1re année (0,6–0,8). Aussi contraception d'urgence (dans les 5 jours) : > 99 % d'efficacité.",
    ar: "أقل من 1 حمل لكل 100 امرأة في السنة الأولى (0,6–0,8). يستعمل أيضا كمنع حمل استعجالي (خلال 5 أيام): فعالية أكثر من 99%."
  },
  use: {
    fr: [
      "Insertion par un prestataire formé, avec asepsie stricte, après examen pelvien (exclure infection et grossesse).",
      "Pendant les 5 premiers jours des règles, de préférence les derniers (guide national 2019) ; en aménorrhée hors post-partum : à tout moment si grossesse éliminée. OMS : à tout moment du cycle si grossesse exclue.",
      "Post-partum : à partir de 6 semaines, ou 3 mois après une césarienne (guide national 2019 ; cat. 4 avant). OMS : dans les 48 h ou à partir de 4 semaines.",
      "Post-abortum : à éviter immédiatement après un avortement (guide national 2019 : cat. 3 ; septique : cat. 4). OMS : immédiatement si pas d'infection.",
      "Pas d'antibioprophylaxie lors de la pose (guide national 2019).",
      "Montrer les fils ; expliquer qu'elle peut vérifier après les règles.",
      "Prévenir le malaise vagal : prémédication 30 min avant si besoin (normes 2007)."
    ],
    ar: [
      "يتم الإدخال من طرف مهني مكون، مع تعقيم صارم، بعد فحص الحوض (استبعاد الالتهاب والحمل).",
      "في أي وقت من الدورة إذا تم استبعاد الحمل (OMS)؛ المعيار الوطني 2007: يفضل في نهاية الحيض.",
      "بعد الولادة (OMS): خلال 48 ساعة أو ابتداء من 4 أسابيع؛ بين 48 ساعة و4 أسابيع: فئة 3. الأداة الوطنية 2011: ابتداء من 6 أسابيع (3 أشهر بعد القيصرية).",
      "بعد الإجهاض: حسب OMS فورا إذا لم يكن هناك التهاب (الثلث الثاني: فئة 2؛ إجهاض إنتاني: فئة 4). الأداة الوطنية 2011: الانتظار 6 أسابيع.",
      "إظهار الخيوط وشرح إمكانية التحقق منها بعد الحيض.",
      "الوقاية من الإغماء: دواء قبل 30 دقيقة عند الحاجة (معايير 2007)."
    ]
  },
  adv: {
    fr: ["Très efficace, longue durée, sans hormone", "Retour immédiat de la fertilité après retrait", "Compatible avec l'allaitement"],
    ar: ["فعال جدا، طويل المدة، بدون هرمونات", "رجوع فوري للخصوبة بعد النزع", "متوافق مع الرضاعة"]
  },
  se: [
    { fr: "Règles plus abondantes/longues, crampes (3–6 premiers mois)", ar: "حيض أكثر غزارة أو طولا، تقلصات (3–6 أشهر الأولى)",
      todo: { fr: "Rassurer. Ibuprofène pendant les règles (AINS 5 j). Normes 2007 : hémostatique 3 cp/j × 5 j ; antispasmodique si crampes. Fer si anémie. Si persistance ou très abondant : exclure pathologie, envisager le retrait.",
              ar: "الطمأنة. إيبوبروفين أثناء الحيض (5 أيام). معايير 2007: دواء مرقئ 3 حبات يوميا لمدة 5 أيام؛ مضاد للتشنج عند التقلصات. حديد عند فقر الدم. إذا استمر أو كان غزيرا جدا: استبعاد مرض آخر والتفكير في النزع." } },
    { fr: "Douleur pelvienne sévère", ar: "ألم حوضي شديد",
      todo: { fr: "Rechercher : infection (MIP), grossesse extra-utérine, expulsion partielle, perforation. Si aucune cause : antispasmodiques/AINS.",
              ar: "البحث عن: التهاب الحوض، حمل خارج الرحم، طرد جزئي، ثقب. إذا لم يوجد سبب: مضادات التشنج أو الالتهاب." } },
    { fr: "Fils non visibles", ar: "عدم رؤية الخيوط",
      todo: { fr: "Exclure grossesse et expulsion ; contraception d'appoint ; échographie ou référence.",
              ar: "استبعاد الحمل والطرد؛ وسيلة إضافية مؤقتة؛ فحص بالصدى أو توجيه." } },
    { fr: "Infection génitale haute (MIP)", ar: "التهاب الحوض",
      todo: { fr: "OMS : traiter par antibiotiques ; le retrait n'est pas nécessaire si elle souhaite garder le DIU ; retirer si pas d'amélioration. (Normes 2007 : retrait + antibiothérapie prolongée.)",
              ar: "OMS: العلاج بالمضادات الحيوية؛ النزع غير ضروري إذا رغبت في الاحتفاظ باللولب؛ النزع إذا لم يحدث تحسن. (معايير 2007: النزع + علاج طويل بالمضادات الحيوية.)" } },
    { fr: "Grossesse sous DIU", ar: "حمل مع اللولب",
      todo: { fr: "Exclure une GEU. Si fils visibles et < 13 SA : retirer le DIU (normes 2007). Sinon : suivi prénatal rapproché, référer.",
              ar: "استبعاد الحمل خارج الرحم. إذا كانت الخيوط ظاهرة وأقل من 13 أسبوعا: نزع اللولب (معايير 2007). وإلا: متابعة قريبة للحمل وتوجيه." } }
  ],
  alert: {
    fr: ["Retard de règles ou signes de grossesse", "Douleur abdominale basse sévère, fièvre, pertes anormales", "Fils absents, plus longs, ou DIU senti", "→ Revenir rapidement."],
    ar: ["تأخر الحيض أو علامات الحمل", "ألم شديد أسفل البطن، حمى، إفرازات غير طبيعية", "غياب الخيوط أو طولها أو الإحساس باللولب", "← العودة بسرعة."]
  },
  fert: { fr: "Retour immédiat après retrait.", ar: "رجوع فوري بعد النزع." },
  follow: { fr: "Guide national 2019 : contrôle après les premières règles suivant la pose, examen clinique complet 3 mois après, puis tous les 6 mois ; revenir à tout moment en cas de problème et pour le retrait. Pas d'antibioprophylaxie à la pose. OMS : une visite à 3–6 semaines.", ar: "الدليل الوطني 2019: مراقبة بعد أول حيض يلي التركيب، فحص سريري كامل بعد 3 أشهر، ثم كل 6 أشهر؛ العودة في أي وقت عند وجود مشكل وللنزع. لا حاجة لمضاد حيوي وقائي. OMS: زيارة بعد 3–6 أسابيع." },
  src: ["ms2011", "ms2019", "ms2007", "ghb", "spr"]
},
{
  id: "imp", tag: "IMP",
  name: { fr: "Implant contraceptif", ar: "الغرسة تحت الجلد (Implant)" },
  short: { fr: "Bâtonnet(s) sous-cutané(s) au bras. Lévonorgestrel (ex. Jadelle, 5 ans) ou étonogestrel (ex. Implanon, 3 ans).", ar: "عصية (أو عصيتان) تحت جلد الذراع. ليفونورجستريل (مثل Jadelle، 5 سنوات) أو إيتونوجستريل (مثل Implanon، 3 سنوات)." },
  eff: {
    fr: "La plus efficace des méthodes réversibles : ~0,1 grossesse / 100 femmes la 1re année.",
    ar: "أكثر الوسائل العكوسة فعالية: حوالي 0,1 حمل لكل 100 امرأة في السنة الأولى."
  },
  use: {
    fr: [
      "Pose et retrait par un prestataire formé, sous anesthésie locale, face interne du bras non dominant.",
      "Dans les 5 jours suivant le début des règles : pas de protection supplémentaire (guide national 2019 ; OMS : 7 jours). Plus tard : éliminer une grossesse + protection 7 jours.",
      "Allaitante : pas avant 6 semaines (guide national 2019, cat. 4) ; de 6 semaines à 6 mois, allaitement exclusif et aménorrhée : sans protection supplémentaire. OMS : cat. 2 avant 6 semaines.",
      "Non allaitante : à partir de 6 semaines (guide national 2019 ; OMS : immédiatement). Post-abortum : immédiatement, sans protection supplémentaire.",
      "Remettre une carte avec la date de pose et la date de retrait prévue."
    ],
    ar: [
      "الوضع والنزع من طرف مهني مكون، تحت تخدير موضعي، في الجهة الداخلية للذراع غير المستعملة.",
      "خلال 7 أيام من بداية الحيض: لا حاجة لوسيلة إضافية. بعد ذلك: استبعاد الحمل + وسيلة إضافية 7 أيام.",
      "المرضع: في أي وقت بعد الولادة (فئة 2 قبل 6 أسابيع حسب OMS).",
      "غير المرضع وبعد الإجهاض: فورا.",
      "تسليم بطاقة بتاريخ الوضع وتاريخ النزع المرتقب."
    ]
  },
  adv: {
    fr: ["Très efficace, longue durée, rien à faire au quotidien", "Sans œstrogène, compatible avec l'allaitement", "Retour rapide de la fertilité après retrait"],
    ar: ["فعالة جدا، طويلة المدة، لا تتطلب أي شيء يوميا", "بدون إستروجين، متوافقة مع الرضاعة", "رجوع سريع للخصوبة بعد النزع"]
  },
  se: [
    { fr: "Saignements irréguliers ou prolongés", ar: "نزيف غير منتظم أو طويل",
      todo: { fr: "Rassurer. Si gênant : ibuprofène 800 mg × 3/j pendant 5 j ou, si éligible, COC 21 jours. Exclure une autre cause.",
              ar: "الطمأنة. إذا كان مزعجا: إيبوبروفين 800 ملغ 3 مرات يوميا لمدة 5 أيام أو، إذا كانت مؤهلة، حبوب مركبة لمدة 21 يوما. استبعاد سبب آخر." } },
    { fr: "Aménorrhée", ar: "انقطاع الحيض",
      todo: { fr: "Rassurer : sans danger.", ar: "الطمأنة: غير خطير." } },
    { fr: "Douleur, ecchymose au site", ar: "ألم أو كدمة في مكان الوضع",
      todo: { fr: "Compresse froide 2 jours, antalgique. Disparaît en quelques jours.", ar: "كمادة باردة لمدة يومين، مسكن. يختفي خلال أيام." } },
    { fr: "Infection au site de pose", ar: "التهاب مكان الوضع",
      todo: { fr: "Nettoyer, antibiotique oral 7 jours, revoir. Abcès : incision-drainage, antibiotique et retrait de l'implant.",
              ar: "التنظيف، مضاد حيوي عن طريق الفم 7 أيام، المراجعة. خراج: فتح وتصريف، مضاد حيوي ونزع الغرسة." } },
    { fr: "Céphalées, tension mammaire, poids, humeur", ar: "صداع، ألم الثديين، الوزن، المزاج",
      todo: { fr: "Antalgiques, écoute, conseils. Changer de méthode si inacceptable.", ar: "مسكنات، استماع، نصائح. تغيير الوسيلة إذا لم تقبلها." } }
  ],
  alert: {
    fr: ["Pus, chaleur, douleur au bras qui persistent", "Bâtonnet qui sort", "Douleur abdominale basse sévère (GEU rare)", "→ Revenir."],
    ar: ["قيح أو حرارة أو ألم مستمر في الذراع", "خروج العصية", "ألم شديد أسفل البطن (حمل خارج الرحم نادر)", "← العودة."]
  },
  fert: { fr: "Retour rapide après retrait.", ar: "رجوع سريع بعد النزع." },
  follow: { fr: "Guide national 2019 : contrôle du point d'insertion à 1 semaine, puis examen clinique complet à 3 mois, 6 mois, 1 an et ensuite chaque année ; revenir à tout moment en cas de problème et pour le retrait (voir Suivi). OMS : pas de visite systématique.", ar: "الدليل الوطني 2019: مراقبة مكان الإدخال بعد أسبوع، ثم فحص سريري كامل بعد 3 أشهر و6 أشهر وسنة ثم كل سنة؛ العودة في أي وقت عند وجود مشكل وللنزع. OMS: لا زيارة منتظمة." },
  src: ["ms2011", "ms2019", "ghb", "spr", "mec6"]
},
{
  id: "condom", tag: "PRES",
  name: { fr: "Préservatif masculin", ar: "العازل الذكري (Préservatif)" },
  short: { fr: "Seule méthode qui protège aussi contre les IST/VIH (double protection).", ar: "الوسيلة الوحيدة التي تحمي أيضا من الأمراض المنقولة جنسيا والسيدا (حماية مزدوجة)." },
  eff: { fr: "Utilisation typique : ~13 grossesses / 100 femmes la 1re année. Parfaite : 2.", ar: "الاستعمال المعتاد: حوالي 13 حالة حمل لكل 100 امرأة في السنة الأولى. المثالي: 2." },
  use: {
    fr: ["Un préservatif neuf à chaque rapport, mis avant tout contact.", "Vérifier la date de péremption, ouvrir sans objet tranchant.", "Dérouler sur le pénis en érection en pinçant le réservoir.", "Retirer après éjaculation en tenant la base.", "N'utiliser que des lubrifiants à base d'eau.", "En cas de rupture ou glissement : contraception d'urgence."],
    ar: ["عازل جديد في كل علاقة، يوضع قبل أي تلامس.", "التحقق من تاريخ الصلاحية والفتح بدون أداة حادة.", "فرده على العضو المنتصب مع الضغط على الطرف.", "السحب بعد القذف مع الإمساك بالقاعدة.", "استعمال المزلقات المائية فقط.", "عند التمزق أو الانزلاق: منع الحمل الاستعجالي."]
  },
  adv: { fr: ["Protection IST/VIH", "Sans effet hormonal", "Accessible, implique le partenaire"], ar: ["حماية من الأمراض المنقولة جنسيا", "بدون تأثير هرموني", "سهل الحصول، يشرك الزوج"] },
  se: [
    { fr: "Allergie au latex (rare)", ar: "حساسية من اللاتكس (نادرة)", todo: { fr: "Préservatif sans latex ou autre méthode.", ar: "عازل بدون لاتكس أو وسيلة أخرى." } },
    { fr: "Rupture / glissement", ar: "تمزق أو انزلاق", todo: { fr: "Contraception d'urgence dès que possible ; revoir la technique.", ar: "منع الحمل الاستعجالي في أقرب وقت؛ مراجعة طريقة الاستعمال." } }
  ],
  alert: { fr: [], ar: [] },
  fert: { fr: "Aucun effet sur la fertilité.", ar: "لا تأثير على الخصوبة." },
  follow: { fr: "Pas de suivi particulier ; approvisionnement suffisant.", ar: "لا متابعة خاصة؛ تزويد بكمية كافية." },
  src: ["ms2011", "ms2019", "ghb"]
},
{
  id: "mama", tag: "MAMA",
  name: { fr: "MAMA (allaitement maternel et aménorrhée)", ar: "طريقة الرضاعة الطبيعية وانقطاع الحيض (MAMA)" },
  short: { fr: "Méthode temporaire du post-partum fondée sur l'allaitement.", ar: "وسيلة مؤقتة بعد الولادة تعتمد على الرضاعة." },
  eff: { fr: "Utilisation typique : ~2 grossesses / 100 femmes dans les 6 premiers mois. Parfaite : 0,9.", ar: "الاستعمال المعتاد: حوالي 2 حمل لكل 100 امرأة في الأشهر الستة الأولى. المثالي: 0,9." },
  use: {
    fr: ["Efficace SEULEMENT si les 3 conditions sont réunies :", "1) Pas de retour des règles ;", "2) Allaitement exclusif ou quasi exclusif, jour et nuit (tétées fréquentes, pas de longue pause) ;", "3) Bébé de moins de 6 mois.", "Dès qu'une condition manque : commencer une autre méthode (POP, implant, injectable, DIU…). Prévoir le relais dès la consultation post-natale."],
    ar: ["فعالة فقط إذا اجتمعت الشروط الثلاثة:", "1) عدم رجوع الحيض؛", "2) رضاعة طبيعية حصرية أو شبه حصرية، ليلا ونهارا (رضعات متكررة دون انقطاع طويل)؛", "3) عمر الرضيع أقل من 6 أشهر.", "بمجرد غياب أحد الشروط: البدء في وسيلة أخرى (حبوب البروجستين، الغرسة، الحقنة، اللولب…). التخطيط للانتقال منذ استشارة ما بعد الولادة."]
  },
  adv: { fr: ["Gratuite, naturelle, bénéfique pour l'enfant", "Débute dès l'accouchement"], ar: ["مجانية وطبيعية ومفيدة للطفل", "تبدأ منذ الولادة"] },
  se: [ { fr: "Aucun effet secondaire propre", ar: "لا آثار جانبية خاصة", todo: { fr: "Accompagner l'allaitement ; vérifier régulièrement les 3 critères.", ar: "مرافقة الرضاعة؛ التحقق بانتظام من الشروط الثلاثة." } } ],
  alert: { fr: [], ar: [] },
  fert: { fr: "La fertilité peut revenir avant les premières règles.", ar: "قد ترجع الخصوبة قبل أول حيض." },
  follow: { fr: "À chaque contact : vérifier les 3 critères et proposer le relais.", ar: "في كل لقاء: التحقق من الشروط الثلاثة واقتراح الانتقال لوسيلة أخرى." },
  src: ["ms2011", "ms2019", "ghb"]
},
{
  id: "pcu", tag: "PCU",
  name: { fr: "Contraception d'urgence (PCU)", ar: "منع الحمل الاستعجالي (PCU)" },
  short: { fr: "Lévonorgestrel 1,5 mg en prise unique (ou DIU au cuivre) après un rapport non protégé.", ar: "ليفونورجستريل 1,5 ملغ جرعة واحدة (أو اللولب النحاسي) بعد علاقة غير محمية." },
  eff: { fr: "LNG : si 100 femmes ont un rapport au milieu du cycle, ~8 grossesses sans PCU, ~1 avec. Plus efficace si prise tôt. DIU-Cu : > 99 %.", ar: "LNG: إذا كانت لـ100 امرأة علاقة في منتصف الدورة، حوالي 8 حالات حمل بدون PCU وحوالي 1 معها. أكثر فعالية كلما أخذت مبكرا. اللولب النحاسي: أكثر من 99%." },
  use: {
    fr: ["Prendre le plus tôt possible après le rapport ; possible jusqu'à 120 h (5 jours), efficacité décroissante (guide national 2019 et OMS).", "LNG 1,5 mg : 1 comprimé (ou 2 × 0,75 mg en une prise) ; UPA 30 mg : 1 comprimé. UPA plus efficace entre 72 et 120 h.", "Vomissement dans les 2 h (LNG) ou 3 h (UPA) : reprendre une dose.", "Peut être fournie à l'avance pour être prise dès que possible (guide 2019).", "Indications : rapport non protégé, rupture de préservatif, oublis de pilule, injection en retard, violence sexuelle (aucune restriction).", "Après LNG : débuter ou reprendre immédiatement une méthode régulière + protection 7 jours (2 jours pour POP).", "Ulipristal (si disponible) : attendre 5 jours avant une méthode hormonale ; éviter l'allaitement 1 semaine (guide 2019).", "Utilisation répétée : non dangereuse, mais signal pour un counseling vers une méthode régulière."],
    ar: ["تؤخذ في أقرب وقت ممكن بعد العلاقة؛ ممكنة حتى 120 ساعة (5 أيام) مع تناقص الفعالية (الدليل الوطني 2019 وOMS).", "LNG 1,5 ملغ: حبة واحدة (أو حبتان 0,75 ملغ في نفس الوقت).", "قيء خلال ساعتين: إعادة الجرعة.", "دواعي الاستعمال: علاقة غير محمية، تمزق العازل، نسيان الحبوب، تأخر الحقنة، عنف جنسي (بدون أي قيد).", "بعد LNG: البدء أو الاستمرار فورا في وسيلة منتظمة + وسيلة إضافية 7 أيام (يومان لحبوب البروجستين).", "أوليبريستال (إذا توفر): الانتظار 5 أيام قبل وسيلة هرمونية؛ تجنب الرضاعة أسبوعا (دليل 2019).", "الاستعمال المتكرر: غير خطير لكنه مؤشر لإرشاد نحو وسيلة منتظمة."]
  },
  adv: { fr: ["Pas d'examen préalable nécessaire", "N'interrompt pas une grossesse établie, sans effet sur le fœtus"], ar: ["لا تحتاج لفحص مسبق", "لا توقف حملا قائما ولا تضر الجنين"] },
  se: [
    { fr: "Nausées, vomissements", ar: "غثيان، قيء", todo: { fr: "Prendre avec de la nourriture ; vomissement < 2 h : reprendre une dose.", ar: "تؤخذ مع الأكل؛ قيء خلال أقل من ساعتين: إعادة الجرعة." } },
    { fr: "Saignements irréguliers, règles en avance ou en retard", ar: "نزيف غير منتظم، حيض مبكر أو متأخر", todo: { fr: "Rassurer. Si règles en retard de plus de 7 jours : test de grossesse.", ar: "الطمأنة. إذا تأخر الحيض أكثر من 7 أيام: اختبار الحمل." } },
    { fr: "Céphalées, tension mammaire, fatigue", ar: "صداع، ألم الثديين، تعب", todo: { fr: "Antalgique simple ; disparaît en quelques jours.", ar: "مسكن بسيط؛ يختفي خلال أيام." } }
  ],
  alert: { fr: ["Douleur abdominale basse sévère ou retard de règles : exclure une grossesse (y compris extra-utérine)."], ar: ["ألم شديد أسفل البطن أو تأخر الحيض: استبعاد الحمل (بما فيه خارج الرحم)."] },
  fert: { fr: "Aucun effet sur la fertilité future ; ne protège pas des rapports suivants.", ar: "لا تأثير على الخصوبة المستقبلية؛ لا تحمي من العلاقات التالية." },
  follow: { fr: "Proposer une méthode régulière ; test de grossesse si retard de règles.", ar: "اقتراح وسيلة منتظمة؛ اختبار الحمل عند تأخر الحيض." },
  src: ["ms2011", "ms2019", "ghb", "spr"]
},
{
  id: "ster", tag: "LT",
  name: { fr: "Contraception chirurgicale volontaire (ligature des trompes)", ar: "التعقيم الجراحي الإرادي (ربط قناتي فالوب)" },
  short: { fr: "Méthode permanente. Normes 2007 : réalisée au bloc par un médecin compétent, avec consentement éclairé écrit. Vasectomie : méthode permanente masculine.", ar: "وسيلة دائمة. معايير 2007: تجرى في غرفة العمليات من طرف طبيب مختص، مع موافقة مكتوبة مستنيرة. قطع القناة المنوية: وسيلة دائمة للرجل." },
  eff: { fr: "~0,5 grossesse / 100 femmes la 1re année. Vasectomie : ~0,1–0,15 (après 3 mois).", ar: "حوالي 0,5 حمل لكل 100 امرأة في السنة الأولى. قطع القناة المنوية: حوالي 0,1–0,15 (بعد 3 أشهر)." },
  use: {
    fr: ["Counseling approfondi : méthode IRRÉVERSIBLE ; vérifier que la décision est libre, informée, sans pression.", "Informer sur les méthodes réversibles de longue durée (DIU, implant) comme alternatives.", "Risque de regret plus élevé : femme jeune, peu d'enfants, décision au moment d'une crise ou d'un accouchement difficile.", "Moment : à tout moment si grossesse exclue ; post-partum dans les 7 jours ou à partir de 6 semaines ; post-abortum immédiatement si pas d'infection.", "Formulaire de consentement éclairé signé (annexe des normes 2007).", "Classement OMS : A (accepter), C (prudence), R (retarder), S (cadre spécialisé) — non calculé dans cette app."],
    ar: ["إرشاد معمق: وسيلة لا رجعة فيها؛ التأكد أن القرار حر ومستنير ودون ضغط.", "إعلامها بالوسائل العكوسة الطويلة المدة (اللولب، الغرسة) كبدائل.", "خطر الندم أكبر: امرأة شابة، عدد قليل من الأطفال، قرار في وقت أزمة أو ولادة صعبة.", "التوقيت: في أي وقت إذا تم استبعاد الحمل؛ بعد الولادة خلال 7 أيام أو ابتداء من 6 أسابيع؛ بعد الإجهاض فورا إذا لم يكن هناك التهاب.", "استمارة موافقة مستنيرة موقعة (ملحق معايير 2007).", "تصنيف OMS: A (قبول)، C (حذر)، D (تأجيل)، S (وسط متخصص) — غير محسوب في هذا التطبيق."]
  },
  adv: { fr: ["Permanente, très efficace", "Aucun effet hormonal à long terme"], ar: ["دائمة وفعالة جدا", "بدون تأثير هرموني على المدى الطويل"] },
  se: [
    { fr: "Douleur post-opératoire", ar: "ألم بعد العملية", todo: { fr: "Antalgiques, repos 2–3 jours.", ar: "مسكنات وراحة 2–3 أيام." } },
    { fr: "Infection de plaie / hématome", ar: "التهاب الجرح / ورم دموي", todo: { fr: "Soins locaux, antibiotiques si infection, abcès : drainage. Référer si besoin.", ar: "علاج موضعي، مضادات حيوية عند الالتهاب، خراج: تصريف. التوجيه عند الحاجة." } }
  ],
  alert: { fr: ["Fièvre, douleur abdominale croissante, saignement, pus au niveau de la plaie", "Signes de grossesse plus tard : exclure une GEU", "→ Revenir immédiatement."], ar: ["حمى، ألم متزايد في البطن، نزيف، قيح في الجرح", "علامات الحمل لاحقا: استبعاد الحمل خارج الرحم", "← العودة فورا."] },
  fert: { fr: "Permanente.", ar: "دائمة." },
  follow: { fr: "Contrôle de la plaie à 7 jours.", ar: "مراقبة الجرح بعد 7 أيام." },
  src: ["ms2011", "ms2007", "ms2019", "ghb"]
}
];
