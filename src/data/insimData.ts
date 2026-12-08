export type Language = 'fr' | 'ar';

export type ProgramFilterCategory =
  | 'all'
  | 'management'
  | 'finance'
  | 'commerce'
  | 'tech';

export interface LocalizedText {
  fr: string;
  ar: string;
}

export interface ProgramItem {
  id: string;
  title: LocalizedText;
  tag: LocalizedText;
  category: Exclude<ProgramFilterCategory, 'all'>;
  shortDescription: LocalizedText;
  overview: LocalizedText;
  levels: LocalizedText[];
  duration: LocalizedText;
  format: LocalizedText;
  modules: LocalizedText[];
  careers: LocalizedText[];
}

export interface EngagementItem {
  id: string;
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface NewsArticle {
  id: string;
  kicker: LocalizedText;
  kickerColorClass: string;
  title: LocalizedText;
  summary: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  date: LocalizedText;
  location: LocalizedText;
  body: LocalizedText[];
  highlights: LocalizedText[];
}

export const INSIM_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrAUZZ_P5AOzcxP0rgw8PiW52FkJHaUZcmzzgS6uXC2cnjnhWd7Dje32gg2SS8Tpjkx1kk4ZuBoqwTCO5LhOBTKwpacw2ucd8GU8NIenYD4fl0lCrVpPY7YG9baxWZVI6pglH-jwA1Odg2MsIPvHrTBPy53aQ6QA1f_l9zpVxnQme0JEpjAhyyRK5rZoURISnVeGuwWVBVAG8cKVy4qh9Vrn9QN2fVbjT_gn7FO03MaL9CtCOcAtas9ga3U',
  heroCampus:
    'https://lh3.googleusercontent.com/aida/ALJJyrCKg5OtSg4TsXuZXH7RDKkOsrUWcZ0JyXTjd7pSg0v1hpdv5uvunNNlMWNsP8CrxxZk6lDstwtW18xGgcSq4J5VxdPExchl_kKeUCGoNWg7r2gXq6vCl9Bn05naY-LWQC3uK_kF3Igs9pZHIoL2vHM8mjyeCSk_92y7NCML-b7vMb2zUnqcuncnLHn3WLb2GFbBL8XhhCfNWRBaxbzxr3Tjo9mobM_tVIiC8jcYdBZdOcs6tg',
  corporateTraining:
    'https://lh3.googleusercontent.com/aida/ALJJyrDNr_JPG-S2g3oHZB4hHOub55qhjEMErbft1svDMMBtx6j2XmD1JUGhikeeRAIHMjHhAVS3p4963edrxrRg5dIpEL3U6UHwYsk-SufIJr3LvcKFnwMV83J-QIXewlRAboeNUisEXXaN6TlR3Jv66sKk0ETN7lEur0AYf-xbAETgFxqJf-w4A4u0Gw2G_9tXnYMykC0pazEg0vC-tECITrhnZZ6DEq6bF3dI4JbyBBRJ2qjG-lJ0HJxTNiAZ',
  campusLife:
    'https://lh3.googleusercontent.com/aida/ALJJyrC7XyjOY-EGq7txXTPcp7imBtYnP8Lx6w-406AwyxQSvVGF8eFFf6Vz4CS6VVtv-DDOxnxs7JbUbgCHb3qt6mksfzogwTgLV22wc0z32c7-735EfDGXzzsrcfVEcObgy1BCaUbwMGBLKyUcUIzE5QdKAN9pwnCDxqW847qYVKEsUBvbZQHCB_XdloE0pfcALqTKvbFKNoUDWm9jQkiOwJ4yYEZfdgUgdGkw6_gg--ek1eKrxg',
  newsSeminar:
    'https://lh3.googleusercontent.com/aida/ALJJyrDxoUYcak6yRVYTz_hHX_hJ2rphb4hki4iAYhxN-DpaC2mT3tWUD0t45rqnpOl0AsOOrc_BsIoMoEXScTO53zVJOaGtqcTsZgo0s99wAC6fWuqFCPPJ9CU9JypIHN18l2eMLdBu9tDlLuBKJ9CGvVG3ZWxzVvdrKUrHxzZbpRsIJYBAeqYFBhQknw_rr0W7CeWFXr64aYKqlzzXFgkvhVv8x0fLatRW6sL1FT4NB9ts8UNkRw6i',
} as const;

export const INSIM_CONTACT = {
  phonesDisplay: '0560 04 16 98 / 0560 04 16 94',
  primaryPhoneRaw: '0560041698',
  primaryPhoneDisplay: '0560 04 16 98',
  email: 'insim.blida@gmail.com',
  address: {
    fr: '23, Avenue 11 Décembre 1960, Ben Boulaid, Arrêt El Djenina, Blida, Algérie',
    ar: '23، شارع 11 ديسمبر 1960، بن بولعيد، محطة الجنينة، البليدة، الجزائر',
  },
  shortAddress: {
    fr: '23, Avenue 11 Décembre 1960 à Ben Boulaid (Blida)',
    ar: '23 شارع 11 ديسمبر 1960 ببن بولعيد (البليدة)',
  },
} as const;

export const UI_COPY = {
  fr: {
    pageTitle: 'INSIM Blida — Institut International de Management | Accueil',
    topBarTitle: 'Institut International de Management — Campus de Blida',
    brandName: 'INSIM Blida',
    brandSub: 'Campus de Blida',
    nav: {
      home: 'Accueil',
      institute: "L'Institut",
      programs: 'Nos formations',
      corporate: 'Formation en entreprise',
      campus: "Vie de l'institut",
      news: 'Actualités',
      contact: 'Contact',
      preRegister: 'Pré-inscription',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      mainNavLabel: 'Navigation principale',
      mobileNavLabel: 'Navigation mobile',
    },
    hero: {
      kicker: 'Institut International de Management — Blida',
      title: 'Construisez votre avenir avec une formation tournée vers le monde professionnel.',
      subtitle:
        'INSIM Blida accompagne les étudiants et les professionnels dans le développement de leurs compétences à travers des formations adaptées aux exigences du monde du travail.',
      primaryCta: 'Découvrir nos formations',
      secondaryCta: 'Nous contacter',
      imageAlt: "Étudiants et apprenants lors d'un séminaire de management à INSIM Blida",
      fallbackLabel: 'Campus INSIM Blida',
    },
    institut: {
      kicker: "L'Institut",
      title: 'Un pôle de formation en management ancré à Blida.',
      p1: "Affilié au réseau INSIM, l'Institut International de Management de Blida développe des parcours de formation initiale, de perfectionnement professionnel et de conseil destinés aux futurs cadres, managers et organisations de la région.",
      p2Prefix: 'Situé au ',
      p2Suffix:
        ", le campus met l'accent sur la maîtrise des outils de gestion, l'ouverture internationale et l'adéquation concrète avec les réalités de l'entreprise.",
      cta: "Découvrir l'institut et notre approche",
    },
    programs: {
      kicker: 'Catalogue des formations',
      title: "Huit domaines de formation structurés pour l'entreprise.",
      viewAll: 'Voir tout le catalogue',
      filterAria: 'Filtrer les formations par domaine',
      learnMore: 'En savoir plus',
    },
    engagements: {
      kicker: 'Nos engagements',
      title: 'Pourquoi choisir INSIM Blida.',
    },
    corporate: {
      kicker: 'Formation en entreprise',
      title: 'Développez les compétences de vos équipes.',
      subtitle:
        'INSIM Blida accompagne les directions des ressources humaines et les dirigeants à travers des programmes de formation continue, des séminaires thématiques et des dispositifs sur mesure.',
      cta: 'Demander une consultation',
      imageAlt: "Séminaire de formation continue pour cadres et dirigeants d'entreprise",
      fallbackLabel: 'Formation en entreprise',
    },
    campus: {
      kicker: "Vie de l'institut",
      title: "Un cadre d'apprentissage structuré au cœur de Blida.",
      p1: "Au-delà des cours, la vie sur le campus favorise les échanges entre étudiants, la participation à des conférences thématiques et la préparation progressive à l'intégration professionnelle.",
      p2: "Le projet inclut également une vision d'évolution vers un espace numérique étudiant dédié (consultation d'emploi du temps, ressources pédagogiques et suivi académique).",
      imageAlt: "Étudiants collaborant dans un espace d'étude moderne sur le campus",
      fallbackLabel: 'Vie du campus',
    },
    news: {
      kicker: 'Actualités & Événements',
      title: 'Temps forts et annonces du campus.',
      editorialNote: 'Exemples éditoriaux — contenus à valider avec INSIM Blida',
    },
    ctaBanner: {
      title: 'Prêt à rejoindre INSIM Blida ou à former vos équipes ?',
      subtitle:
        "Échangez avec notre équipe pédagogique pour obtenir le programme détaillé, les conditions d'admission ou une proposition de formation sur mesure.",
      button: "Envoyer ma demande d'inscription",
    },
    footer: {
      description:
        'Institut International de Management – Blida. Formation professionnelle, management et accompagnement des entreprises.',
      navTitle: 'Navigation',
      domainsTitle: 'Domaines',
      campusTitle: 'Campus de Blida',
      domainLinks: [
        { label: 'Management et Gestion', filter: 'management' as ProgramFilterCategory },
        { label: 'Finance et Comptabilité', filter: 'finance' as ProgramFilterCategory },
        { label: 'Commerce International & Marketing', filter: 'commerce' as ProgramFilterCategory },
        { label: 'Ressources Humaines & HSE', filter: 'tech' as ProgramFilterCategory },
        { label: 'Informatique & Banque', filter: 'all' as ProgramFilterCategory },
      ],
      noticeLeft:
        "INSIM Blida — Concept de site web institutionnel (non officiel, non approuvé par l'établissement).",
      noticeRight: 'Proposition de transformation digitale par BITA Agency.',
    },
    modals: {
      close: 'Fermer',
      programKickerPrefix: 'Filière de formation · ',
      closeProgram: 'Fermer la fiche formation',
      durationLabel: 'Durée indicative',
      formatLabel: 'Organisation',
      levelsTitle: 'Niveaux et formats accessibles',
      modulesTitle: 'Axes du programme',
      careersTitle: 'Débouchés professionnels',
      enrollProgram: 'Se pré-inscrire à cette formation',
      institutKicker: 'Présentation institutionnelle',
      institutTitle: 'INSIM Blida — Approche pédagogique et ancrage régional',
      closeInstitut: 'Fermer la présentation',
      institutBody:
        "L'Institut International de Management (INSIM) de Blida accompagne les étudiants, jeunes diplômés et cadres d'entreprise dans l'acquisition de compétences directement mobilisables en milieu professionnel.",
      pedagogyTitle: 'Pédagogie appliquée',
      pedagogyDesc:
        "Des études de cas réels, ateliers pratiques et intervenants issus du monde économique pour rapprocher l'apprentissage des standards de l'entreprise.",
      campusAccessTitle: 'Campus accessible',
      campusAccessPrefix: 'Situé au ',
      campusAccessSuffix:
        ', à proximité des principaux axes de transport de la wilaya de Blida.',
      digitalVisionTitle: 'Évolution vers le campus numérique',
      digitalVisionDesc:
        "Ce dispositif s'inscrit dans une feuille de route progressive incluant la mise à disposition des emplois du temps, supports de cours et suivi administratif en ligne pour les apprenants.",
      bookAppointment: 'Prendre rendez-vous sur le campus',
      closeArticle: "Fermer l'article",
      keyPoints: 'Points clés',
      inquireInfo: 'Demander des informations',
      regKicker: 'INSIM Blida · Admission & Conseil',
      regTitleStudent: 'Demande de pré-inscription',
      regTitleCorporate: 'Demande de consultation entreprise',
      closeReg: 'Fermer le formulaire',
      successTitle: 'Votre demande a bien été enregistrée',
      successRef: 'Référence de dossier :',
      successApplicant: 'Demandeur :',
      successProgram: 'Domaine sélectionné :',
      successTeamSize: 'Effectif concerné :',
      successLevel: 'Niveau souhaité :',
      successContact: 'Coordonnées de suivi :',
      successFollowupPrefix:
        'Notre équipe pédagogique à Blida vous recontactera sous 24 à 48 heures ouvrées. Pour un échange immédiat, appelez le ',
      backHome: "Retour à l'accueil",
      tabStudent: 'Candidat / Étudiant',
      tabCorporate: 'Entreprise (B2B)',
      fullNameLabel: 'Nom et prénom *',
      fullNamePlaceholder: 'Ex. Amine Benali',
      companyLabel: 'Entreprise / Organisme *',
      companyPlaceholder: 'Ex. Groupe Industriel Mitidja',
      levelLabel: 'Cycle souhaité',
      levelOptions: [
        'BTS / Technicien Supérieur',
        'Licence Professionnelle',
        'Master / MBA',
        'Formation qualifiante / Cycle court',
      ],
      emailLabel: 'Adresse e-mail *',
      emailPlaceholder: 'nom@exemple.dz',
      phoneLabel: 'Téléphone *',
      phonePlaceholder: '0560 XX XX XX',
      programLabel: 'Domaine de formation',
      teamSizeLabel: 'Effectif à former',
      teamSizeOptions: [
        '1 à 4 collaborateurs',
        '5 à 15 collaborateurs',
        'Plus de 15 collaborateurs',
      ],
      messageLabel: 'Précisions complémentaires (optionnel)',
      messagePlaceholderCorporate:
        'Précisez vos besoins (intra-entreprise, thématiques, période souhaitée)...',
      messagePlaceholderStudent:
        "Précisez votre parcours actuel ou vos questions sur l'admission...",
      campusShortPrefix: 'Campus : ',
      cancel: 'Annuler',
      submit: 'Envoyer ma demande',
      errors: {
        fullName: 'Veuillez renseigner votre nom complet.',
        companyName: 'Veuillez indiquer le nom de votre entreprise ou organisme.',
        email: 'Veuillez saisir une adresse e-mail valide.',
        phone: 'Veuillez saisir un numéro de téléphone valide (ex. 0560 04 16 98).',
      },
    },
  },
  ar: {
    pageTitle: 'معهد INSIM البليدة — المعهد الدولي للإدارة والتسيير | الرئيسية',
    topBarTitle: 'المعهد الدولي للإدارة والتسيير — فرع البليدة',
    brandName: 'INSIM البليدة',
    brandSub: 'فرع البليدة',
    nav: {
      home: 'الرئيسية',
      institute: 'المعهد',
      programs: 'تكويناتنا',
      corporate: 'التكوين للمؤسسات',
      campus: 'حياة المعهد',
      news: 'الأخبار والفعاليات',
      contact: 'اتصل بنا',
      preRegister: 'التسجيل الأولي',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      mainNavLabel: 'التنقل الرئيسي',
      mobileNavLabel: 'التنقل عبر الهاتف',
    },
    hero: {
      kicker: 'المعهد الدولي للإدارة والتسيير — البليدة',
      title: 'ابنِ مستقبلك عبر تكوين مهني موجّه نحو متطلبات عالم الشغل.',
      subtitle:
        'يرافق معهد INSIM البليدة الطلبة والمهنيين في تطوير مهاراتهم من خلال مسارات تكوينية متكيفة مع متطلبات سوق العمل والمؤسسات.',
      primaryCta: 'اكتشف تكويناتنا',
      secondaryCta: 'تواصل معنا',
      imageAlt: 'طلبة ومتربصون خلال ندوة في التسيير والإدارة بمعهد INSIM البليدة',
      fallbackLabel: 'حرم INSIM البليدة',
    },
    institut: {
      kicker: 'عن المعهد',
      title: 'قطب للتكوين في الإدارة والتسيير متجذّر في ولاية البليدة.',
      p1: 'يندرج المعهد الدولي للإدارة والتسيير بالبليدة ضمن شبكة INSIM، حيث يطوّر مسارات للتكوين الأولي، وتحسين المستوى المهني، والاستشارة لفائدة الإطارات المستقبلية، والمسيرين، والمؤسسات في المنطقة.',
      p2Prefix: 'يقع المعهد في ',
      p2Suffix:
        '، ويركز على التمكن من أدوات التسيير الحديثة، والانفتاح الدولي، والملاءمة الفعلية مع واقع المؤسسات الاقتصادية.',
      cta: 'اكتشف المعهد ومنهجيتنا',
    },
    programs: {
      kicker: 'دليل التكوينات',
      title: 'ثمانية مجالات تكوينية مهيكلة لخدمة المؤسسة.',
      viewAll: 'عرض كامل الدليل',
      filterAria: 'تصفية التكوينات حسب المجال',
      learnMore: 'اكتشف التفاصيل',
    },
    engagements: {
      kicker: 'التزاماتنا',
      title: 'لماذا تختار معهد INSIM البليدة.',
    },
    corporate: {
      kicker: 'التكوين للمؤسسات',
      title: 'طوّر كفاءات فرق عملك ومواردك البشرية.',
      subtitle:
        'يرافق معهد INSIM البليدة مديريات الموارد البشرية والمسيرين عبر برامج للتكوين المستمر، وندوات تطبيقية متخصصة، ودورات مصممة حسب احتياجات كل مؤسسة.',
      cta: 'طلب استشارة تكوينية',
      imageAlt: 'ندوة تكوين مستمر لفائدة الإطارات ومسيري المؤسسات',
      fallbackLabel: 'التكوين للمؤسسات',
    },
    campus: {
      kicker: 'حياة المعهد',
      title: 'بيئة تعليمية منظمة في قلب مدينة البليدة.',
      p1: 'إلى جانب الدروس التطبيقية، تشجع الحياة داخل المعهد على التبادل بين الطلبة، والمشاركة في الندوات الموضوعاتية، والتهيئة التدريجية للاندماج المهني.',
      p2: 'يتضمن المشروع أيضًا رؤية مستقبلية لتطوير فضاء رقمي مخصص للطلبة يتيح الاطلاع على جداول التوقيت، والموارد البيداغوجية، والمتابعة الأكاديمية.',
      imageAlt: 'طلبة يتعاونون في فضاء دراسي حديث داخل الحرم الجامعي',
      fallbackLabel: 'الحياة الطلابية',
    },
    news: {
      kicker: 'الأخبار والفعاليات',
      title: 'أبرز المحطات وإعلانات المعهد.',
      editorialNote: 'نماذج تحريرية — محتوى قابل للمصادقة مع إدارة INSIM البليدة',
    },
    ctaBanner: {
      title: 'هل أنت مستعد للالتحاق بمعهد INSIM البليدة أو لتكوين فرق مؤسستك؟',
      subtitle:
        'تواصل مع فريقنا البيداغوجي للحصول على البرنامج المفصل، شروط القبول، أو عرض تكويني مخصص لمؤسستك.',
      button: 'إرسال طلب التسجيل',
    },
    footer: {
      description:
        'المعهد الدولي للإدارة والتسيير – البليدة. التكوين المهني، التسيير، ومرافقة المؤسسات.',
      navTitle: 'روابط الموقع',
      domainsTitle: 'مجالات التكوين',
      campusTitle: 'فرع البليدة',
      domainLinks: [
        { label: 'الإدارة والتسيير', filter: 'management' as ProgramFilterCategory },
        { label: 'المالية والمحاسبة', filter: 'finance' as ProgramFilterCategory },
        { label: 'التجارة الدولية والتسويق', filter: 'commerce' as ProgramFilterCategory },
        { label: 'الموارد البشرية والصحة والسلامة HSE', filter: 'tech' as ProgramFilterCategory },
        { label: 'الإعلام الآلي والبنوك', filter: 'all' as ProgramFilterCategory },
      ],
      noticeLeft: 'INSIM البليدة — نموذج موقع مؤسساتي (نسخة تجريبية غير رسمية).',
      noticeRight: 'مقترح للتحول الرقمي من إعداد BITA Agency.',
    },
    modals: {
      close: 'إغلاق',
      programKickerPrefix: 'مسار التكوين · ',
      closeProgram: 'إغلاق بطاقة التكوين',
      durationLabel: 'المدة التقديرية',
      formatLabel: 'نمط التكوين',
      levelsTitle: 'المستويات والصيغ المتاحة',
      modulesTitle: 'محاور البرنامج',
      careersTitle: 'الآفاق المهنية',
      enrollProgram: 'التسجيل الأولي في هذا التخصص',
      institutKicker: 'تقديم مؤسساتي',
      institutTitle: 'INSIM البليدة — المقاربة البيداغوجية والحضور الجهوي',
      closeInstitut: 'إغلاق التقديم',
      institutBody:
        'يرافق المعهد الدولي للإدارة والتسيير (INSIM) بالبليدة الطلبة وحاملي الشهادات وإطارات المؤسسات في اكتساب كفاءات عملية قابلة للتوظيف الفوري في المحيط المهني.',
      pedagogyTitle: 'بيداغوجيا تطبيقية',
      pedagogyDesc:
        'دراسات حالة واقعية، وورشات عملية، ومؤطرون من عالم الاقتصاد لربط التعلم بمتطلبات المؤسسة.',
      campusAccessTitle: 'موقع سهل الوصول',
      campusAccessPrefix: 'يقع في ',
      campusAccessSuffix: '، بالقرب من أهم محاور النقل في ولاية البليدة.',
      digitalVisionTitle: 'التطور نحو الفضاء الرقمي',
      digitalVisionDesc:
        'يندرج هذا المشروع ضمن خارطة طريق تدريجية تشمل إتاحة جداول الدروس، والدعائم البيداغوجية، والمتابعة الإدارية عن بعد للطلبة.',
      bookAppointment: 'حجز موعد في المعهد',
      closeArticle: 'إغلاق المقال',
      keyPoints: 'نقاط أساسية',
      inquireInfo: 'طلب معلومات إضافية',
      regKicker: 'INSIM البليدة · القبول والاستشارة',
      regTitleStudent: 'طلب التسجيل الأولي',
      regTitleCorporate: 'طلب استشارة للمؤسسات',
      closeReg: 'إغلاق الاستمارة',
      successTitle: 'تم تسجيل طلبكم بنجاح',
      successRef: 'الرقم المرجعي للملف:',
      successApplicant: 'صاحب الطلب:',
      successProgram: 'التخصص المختار:',
      successTeamSize: 'عدد الموظفين المعنيين:',
      successLevel: 'المستوى المطلوب:',
      successContact: 'بيانات التواصل:',
      successFollowupPrefix:
        'سيتواصل معكم فريقنا البيداغوجي بالبليدة خلال 24 إلى 48 ساعة عمل. للاستفسار الفوري، يرجى الاتصال بالرقم ',
      backHome: 'العودة إلى الرئيسية',
      tabStudent: 'مترشح / طالب',
      tabCorporate: 'مؤسسة (B2B)',
      fullNameLabel: 'الاسم واللقب *',
      fullNamePlaceholder: 'مثال: أمين بن علي',
      companyLabel: 'اسم المؤسسة / الهيئة *',
      companyPlaceholder: 'مثال: مجمع متيجة الصناعي',
      levelLabel: 'المستوى المطلوب',
      levelOptions: [
        'تقني سامي (BTS / TS)',
        'ليسانس مهنية',
        'ماستر / MBA',
        'تكوين تأهيلي / دورة قصيرة',
      ],
      emailLabel: 'البريد الإلكتروني *',
      emailPlaceholder: 'name@example.dz',
      phoneLabel: 'رقم الهاتف *',
      phonePlaceholder: '0560 XX XX XX',
      programLabel: 'مجال التكوين',
      teamSizeLabel: 'العدد المعني بالتكوين',
      teamSizeOptions: ['من 1 إلى 4 موظفين', 'من 5 إلى 15 موظفًا', 'أكثر من 15 موظفًا'],
      messageLabel: 'تفاصيل إضافية (اختياري)',
      messagePlaceholderCorporate:
        'حدد احتياجات مؤسستك (التكوين الداخلي، المحاور المطلوبة، الفترة المقترحة)...',
      messagePlaceholderStudent: 'اذكر مستواك الدراسي الحالي أو استفساراتك حول القبول...',
      campusShortPrefix: 'المقر: ',
      cancel: 'إلغاء',
      submit: 'إرسال الطلب',
      errors: {
        fullName: 'يرجى إدخال الاسم واللقب بالكامل.',
        companyName: 'يرجى إدخال اسم المؤسسة أو الهيئة.',
        email: 'يرجى إدخال بريد إلكتروني صحيح.',
        phone: 'يرجى إدخال رقم هاتف صحيح (مثال: 0560 04 16 98).',
      },
    },
  },
} as const;

export const FILTER_OPTIONS: { id: ProgramFilterCategory; label: LocalizedText }[] = [
  { id: 'all', label: { fr: 'Tous les domaines', ar: 'جميع المجالات' } },
  { id: 'management', label: { fr: 'Management & Gestion', ar: 'الإدارة والتسيير' } },
  { id: 'finance', label: { fr: 'Finance & Banque', ar: 'المالية والبنوك' } },
  { id: 'commerce', label: { fr: 'Commerce & Marketing', ar: 'التجارة والتسويق' } },
  { id: 'tech', label: { fr: 'RH, IT & HSE', ar: 'الموارد البشرية، الإعلام الآلي و HSE' } },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'management-gestion',
    title: { fr: 'Management et Gestion', ar: 'الإدارة والتسيير' },
    tag: { fr: 'Management', ar: 'الإدارة' },
    category: 'management',
    shortDescription: {
      fr: "Pilotage d'organisation, stratégie d'entreprise et conduite de projets opérationnels.",
      ar: 'قيادة المؤسسات، استراتيجية الأعمال، وإدارة المشاريع العملية.',
    },
    overview: {
      fr: "Ce parcours forme des managers polyvalents capables d'analyser l'environnement économique, de structurer les opérations internes et de piloter la performance d'une unité ou d'une entreprise.",
      ar: 'يُعد هذا المسار مسيرين متعددي الكفاءات قادرين على تحليل المحيط الاقتصادي، وهيكلة العمليات الداخلية، وقيادة الأداء داخل الوحدات والمؤسسات.',
    },
    levels: [
      { fr: 'BTS / TS', ar: 'تقني سامي (BTS / TS)' },
      { fr: 'Licence Professionnelle', ar: 'ليسانس مهنية' },
      { fr: 'Master / MBA', ar: 'ماستر / MBA' },
      { fr: 'Cycle court', ar: 'دورة قصيرة' },
    ],
    duration: {
      fr: '6 à 24 mois selon le cycle',
      ar: 'من 6 إلى 24 شهرًا حسب المسار',
    },
    format: {
      fr: 'Présentiel — Campus de Blida (cours du jour ou du soir)',
      ar: 'حضوري — مقر البليدة (دروس صباحية أو مسائية)',
    },
    modules: [
      {
        fr: 'Stratégie et diagnostic d’entreprise',
        ar: 'استراتيجية المؤسسة والتشخيص التنظيمي',
      },
      {
        fr: 'Gestion opérationnelle de projets',
        ar: 'التسيير العملي للمشاريع',
      },
      {
        fr: 'Leadership et conduite du changement',
        ar: 'القيادة وإدارة التغيير',
      },
      {
        fr: 'Tableaux de bord et pilotage de la performance',
        ar: 'لوحات القيادة ومؤشرات الأداء',
      },
    ],
    careers: [
      { fr: 'Chef de projet opérationnel', ar: 'رئيس مشروع عملي' },
      { fr: 'Responsable d’unité de gestion', ar: 'مسؤول وحدة تسيير' },
      { fr: 'Consultant en organisation', ar: 'مستشار في التنظيم' },
      { fr: 'Adjoint de direction', ar: 'مساعد إدارة عامة' },
    ],
  },
  {
    id: 'finance-comptabilite',
    title: { fr: 'Finance et Comptabilité', ar: 'المالية والمحاسبة' },
    tag: { fr: 'Finance', ar: 'المالية' },
    category: 'finance',
    shortDescription: {
      fr: 'Analyse financière, contrôle de gestion, fiscalité et normes comptables appliquées.',
      ar: 'التحليل المالي، مراقبة التسيير، الجباية، والمعايير المحاسبية التطبيقية.',
    },
    overview: {
      fr: 'Une formation rigoureuse orientée vers la maîtrise du système comptable financier (SCF), l’audit interne, l’élaboration budgétaire et l’aide à la décision d’investissement.',
      ar: 'تكوين دقيق موجه لإتقان النظام المحاسبي المالي (SCF)، والتدقيق الداخلي، وإعداد الميزانيات، والمساعدة على اتخاذ قرارات الاستثمار.',
    },
    levels: [
      { fr: 'BTS / TS', ar: 'تقني سامي (BTS / TS)' },
      { fr: 'Licence Professionnelle', ar: 'ليسانس مهنية' },
      { fr: 'Master Finance', ar: 'ماستر مالية' },
      { fr: 'Perfectionnement', ar: 'تحسين المستوى' },
    ],
    duration: {
      fr: '6 à 24 mois selon le cycle',
      ar: 'من 6 إلى 24 شهرًا حسب المسار',
    },
    format: {
      fr: 'Présentiel — Études de cas et logiciels comptables',
      ar: 'حضوري — دراسات حالة وبرمجيات محاسبية',
    },
    modules: [
      {
        fr: 'Comptabilité approfondie et normes SCF',
        ar: 'المحاسبة المعمقة ومعايير النظام المحاسبي المالي',
      },
      {
        fr: 'Analyse financière et gestion de trésorerie',
        ar: 'التحليل المالي وتسيير الخزينة',
      },
      {
        fr: 'Contrôle de gestion et comptabilité analytique',
        ar: 'مراقبة التسيير والمحاسبة التحليلية',
      },
      {
        fr: 'Fiscalité de l’entreprise et audit interne',
        ar: 'جباية المؤسسة والتدقيق الداخلي',
      },
    ],
    careers: [
      { fr: 'Contrôleur de gestion', ar: 'مراقب تسيير' },
      { fr: 'Analyste financier', ar: 'محلل مالي' },
      { fr: 'Responsable comptable et fiscal', ar: 'مسؤول المحاسبة والجباية' },
      { fr: 'Auditeur interne', ar: 'مدقق داخلي' },
    ],
  },
  {
    id: 'commerce-international',
    title: { fr: 'Commerce International', ar: 'التجارة الدولية' },
    tag: { fr: 'Commerce', ar: 'التجارة' },
    category: 'commerce',
    shortDescription: {
      fr: "Opérations d'import-export, logistique internationale, douanes et négociation.",
      ar: 'عمليات الاستيراد والتصدير، اللوجستيك الدولي، الجمارك، والتفاوض التجاري.',
    },
    overview: {
      fr: 'Conçu pour répondre aux besoins des entreprises importatrices et exportatrices, ce programme couvre les Incoterms, le financement documentaire, la réglementation douanière et la chaîne logistique.',
      ar: 'صُمم هذا البرنامج لتلبية احتياجات مؤسسات الاستيراد والتصدير، ويغطي مصطلحات التجارة الدولية (Incoterms)، والاعتماد المستندي، والتشريع الجمركي، وسلسلة الإمداد.',
    },
    levels: [
      { fr: 'BTS / TS', ar: 'تقني سامي (BTS / TS)' },
      { fr: 'Licence Professionnelle', ar: 'ليسانس مهنية' },
      { fr: 'Master Commerce', ar: 'ماستر تجارة دولية' },
      { fr: 'Séminaire métier', ar: 'ندوة مهنية' },
    ],
    duration: {
      fr: '6 à 24 mois selon le cycle',
      ar: 'من 6 إلى 24 شهرًا حسب المسار',
    },
    format: {
      fr: 'Présentiel — Mises en situation import/export',
      ar: 'حضوري — تطبيقات عملية في الاستيراد والتصدير',
    },
    modules: [
      {
        fr: 'Incoterms et contrats internationaux',
        ar: 'مصطلحات التجارة الدولية والعقود التجارية',
      },
      {
        fr: 'Procédures douanières et transit',
        ar: 'الإجراءات الجمركية والعبور',
      },
      {
        fr: 'Moyens de paiement internationaux (Crédoc)',
        ar: 'وسائل الدفع الدولية والاعتماد المستندي',
      },
      {
        fr: 'Logistique, transport et supply chain',
        ar: 'اللوجستيك، النقل الدولي وسلسلة الإمداد',
      },
    ],
    careers: [
      { fr: 'Chargé des opérations import-export', ar: 'مكلف بعمليات الاستيراد والتصدير' },
      { fr: 'Responsable transit et douane', ar: 'مسؤول العبور والجمارك' },
      { fr: 'Coordinateur logistique internationale', ar: 'منسق اللوجستيك الدولي' },
      { fr: 'Acheteur international', ar: 'مكلف بالمشتريات الدولية' },
    ],
  },
  {
    id: 'marketing',
    title: { fr: 'Marketing', ar: 'التسويق' },
    tag: { fr: 'Marketing', ar: 'التسويق' },
    category: 'commerce',
    shortDescription: {
      fr: 'Stratégie de marque, marketing digital, études de marché et développement commercial.',
      ar: 'استراتيجية العلامة التجارية، التسويق الرقمي، دراسات السوق، والتطوير التجاري.',
    },
    overview: {
      fr: 'Un programme ancré dans la réalité des marchés algérien et international, combinant fondamentaux du marketing stratégique, négociation commerciale et leviers numériques d’acquisition.',
      ar: 'برنامج متجذر في واقع السوق الجزائرية والدولية، يجمع بين أسس التسويق الاستراتيجي، والتفاوض التجاري، وأدوات الاستقطاب الرقمي.',
    },
    levels: [
      { fr: 'BTS / TS', ar: 'تقني سامي (BTS / TS)' },
      { fr: 'Licence Professionnelle', ar: 'ليسانس مهنية' },
      { fr: 'Master Marketing', ar: 'ماستر تسويق' },
      { fr: 'Atelier intensif', ar: 'ورشة مكثفة' },
    ],
    duration: {
      fr: '6 à 24 mois selon le cycle',
      ar: 'من 6 إلى 24 شهرًا حسب المسار',
    },
    format: {
      fr: 'Présentiel — Ateliers campagnes et études de marché',
      ar: 'حضوري — ورشات الحملات التسويقية ودراسات السوق',
    },
    modules: [
      {
        fr: 'Études de marché et comportement du consommateur',
        ar: 'دراسات السوق وسلوك المستهلك',
      },
      {
        fr: 'Stratégie de marque et positionnement',
        ar: 'استراتيجية العلامة التجارية والتموقع',
      },
      {
        fr: 'Marketing digital, contenu et performance',
        ar: 'التسويق الرقمي وصناعة المحتوى والأداء',
      },
      {
        fr: 'Management de la force de vente',
        ar: 'إدارة القوة البيعية والتنشيط التجاري',
      },
    ],
    careers: [
      { fr: 'Chef de produit', ar: 'رئيس منتج' },
      { fr: 'Responsable marketing digital', ar: 'مسؤول التسويق الرقمي' },
      { fr: 'Chargé d’études commerciales', ar: 'مكلف بالدراسات التجارية' },
      { fr: 'Responsable développement commercial', ar: 'مسؤول التطوير التجاري' },
    ],
  },
  {
    id: 'ressources-humaines',
    title: { fr: 'Ressources Humaines', ar: 'الموارد البشرية' },
    tag: { fr: 'RH', ar: 'الموارد البشرية' },
    category: 'tech',
    shortDescription: {
      fr: 'Recrutement, gestion des compétences, droit du travail et administration du personnel.',
      ar: 'التوظيف، تسيير الكفاءات، قانون العمل، وإدارة شؤون المستخدمين.',
    },
    overview: {
      fr: 'Ce cursus prépare les professionnels RH à structurer la politique sociale de l’entreprise, gérer les processus de recrutement, piloter les plans de formation et assurer la conformité légale.',
      ar: 'يُهيئ هذا التكوين المختصين في الموارد البشرية لهيكلة السياسة الاجتماعية للمؤسسة، وتسيير عمليات التوظيف، وقيادة مخططات التكوين، وضمان المطابقة القانونية.',
    },
    levels: [
      { fr: 'BTS / TS', ar: 'تقني سامي (BTS / TS)' },
      { fr: 'Licence Professionnelle', ar: 'ليسانس مهنية' },
      { fr: 'Master GRH', ar: 'ماستر تسيير الموارد البشرية' },
      { fr: 'Cycle RH entreprise', ar: 'دورة للمؤسسات' },
    ],
    duration: {
      fr: '6 à 24 mois selon le cycle',
      ar: 'من 6 إلى 24 شهرًا حسب المسار',
    },
    format: {
      fr: 'Présentiel — Études de cas juridiques et paie',
      ar: 'حضوري — دراسات حالة قانونية وتسيير الأجور',
    },
    modules: [
      {
        fr: 'Droit du travail algérien et relations sociales',
        ar: 'قانون العمل الجزائري والعلاقات المهنية',
      },
      {
        fr: 'Gestion de la paie et administration du personnel',
        ar: 'تسيير الأجور وإدارة المستخدمين',
      },
      {
        fr: 'Recrutement, intégration et GPEC',
        ar: 'التوظيف والإدماج والتسيير التقديري للكفاءات',
      },
      {
        fr: 'Ingénierie de formation et évaluation',
        ar: 'هندسة التكوين وتقييم الأداء',
      },
    ],
    careers: [
      { fr: 'Chargé de recrutement et formation', ar: 'مكلف بالتوظيف والتكوين' },
      { fr: 'Gestionnaire paie et administration RH', ar: 'مسير الأجور وإدارة الموارد البشرية' },
      { fr: 'Responsable des ressources humaines', ar: 'مسؤول الموارد البشرية' },
      { fr: 'Consultant en développement RH', ar: 'مستشار في تطوير الموارد البشرية' },
    ],
  },
  {
    id: 'informatique',
    title: { fr: 'Informatique', ar: 'الإعلام الآلي' },
    tag: { fr: 'Informatique', ar: 'الإعلام الآلي' },
    category: 'tech',
    shortDescription: {
      fr: "Systèmes d'information, outils numériques de gestion et transformation digitale.",
      ar: 'أنظمة المعلومات، الأدوات الرقمية للتسيير، والتحول الرقمي.',
    },
    overview: {
      fr: 'Une formation pragmatique reliant l’ingénierie informatique aux besoins des organisations : administration système, développement d’applications de gestion et sécurité des données.',
      ar: 'تكوين عملي يربط هندسة الإعلام الآلي باحتياجات المؤسسات: إدارة الأنظمة، وتطوير تطبيقات التسيير، وأمن المعطيات.',
    },
    levels: [
      { fr: 'BTS / TS', ar: 'تقني سامي (BTS / TS)' },
      { fr: 'Licence Professionnelle', ar: 'ليسانس مهنية' },
      { fr: 'Certifications pratiques', ar: 'شهادات تطبيقية' },
    ],
    duration: {
      fr: '12 à 24 mois selon le cycle',
      ar: 'من 12 إلى 24 شهرًا حسب المسار',
    },
    format: {
      fr: 'Présentiel — Salles équipées et projets applicatifs',
      ar: 'حضوري — قاعات مجهزة ومشاريع تطبيقية',
    },
    modules: [
      {
        fr: 'Architecture des systèmes d’information',
        ar: 'هندسة أنظمة المعلومات',
      },
      {
        fr: 'Bases de données et développement applicatif',
        ar: 'قواعد البيانات وتطوير التطبيقات',
      },
      {
        fr: 'Réseaux d’entreprise et sécurité informatique',
        ar: 'شبكات المؤسسات والأمن المعلوماتي',
      },
      {
        fr: 'Outils collaboratifs et transformation digitale',
        ar: 'الأدوات التعاونية والتحول الرقمي',
      },
    ],
    careers: [
      { fr: 'Administrateur systèmes et réseaux', ar: 'مدير الأنظمة والشبكات' },
      { fr: 'Développeur d’applications de gestion', ar: 'مطور تطبيقات التسيير' },
      { fr: 'Chargé de support et infrastructure IT', ar: 'مكلف بالدعم والبنية التحتية الرقمية' },
      { fr: 'Coordinateur transformation numérique', ar: 'منسق التحول الرقمي' },
    ],
  },
  {
    id: 'banque-assurance',
    title: { fr: 'Banque et Assurance', ar: 'البنوك والتأمينات' },
    tag: { fr: 'Banque', ar: 'البنوك' },
    category: 'finance',
    shortDescription: {
      fr: "Opérations bancaires, gestion des risques, produits d'assurance et relation client.",
      ar: 'العمليات البنكية، تسيير المخاطر، منتجات التأمين، وعلاقة الزبائن.',
    },
    overview: {
      fr: 'Orientée vers les métiers de la banque de détail, du financement des entreprises et de l’assurance, cette filière développe la maîtrise technique des opérations et du conseil clientèle.',
      ar: 'تخصص موجه لمهن البنوك، وتمويل المؤسسات، والتأمينات، يطوّر التحكم التقني في العمليات المالية والاستشارة لفائدة الزبائن.',
    },
    levels: [
      { fr: 'BTS / TS', ar: 'تقني سامي (BTS / TS)' },
      { fr: 'Licence Professionnelle', ar: 'ليسانس مهنية' },
      { fr: 'Master Banque & Assurance', ar: 'ماستر بنوك وتأمينات' },
    ],
    duration: {
      fr: '12 à 24 mois selon le cycle',
      ar: 'من 12 إلى 24 شهرًا حسب المسار',
    },
    format: {
      fr: 'Présentiel — Simulations d’opérations bancaires',
      ar: 'حضوري — محاكاة العمليات البنكية والتأمينية',
    },
    modules: [
      {
        fr: 'Techniques bancaires et financement des PME',
        ar: 'التقنيات البنكية وتمويل المؤسسات الصغيرة والمتوسطة',
      },
      {
        fr: 'Analyse du risque crédit et conformité',
        ar: 'تحليل مخاطر القروض والمطابقة التنظيمية',
      },
      {
        fr: 'Produits d’assurance de personnes et dommages',
        ar: 'منتجات تأمين الأشخاص والأضرار',
      },
      {
        fr: 'Conseil patrimonial et relation client',
        ar: 'الاستشارة المالية وإدارة علاقة الزبائن',
      },
    ],
    careers: [
      { fr: 'Chargé de clientèle entreprises ou particuliers', ar: 'مكلف بزبائن المؤسسات أو الأفراد' },
      { fr: 'Analyste crédit bancaire', ar: 'محلل قروض بنكية' },
      { fr: 'Souscripteur ou conseiller en assurance', ar: 'مستشار في التأمينات' },
      { fr: 'Gestionnaire de sinistres', ar: 'مسير ملفات التعويض والأضرار' },
    ],
  },
  {
    id: 'management-hse',
    title: { fr: 'Management HSE', ar: 'إدارة الصحة والسلامة والبيئة HSE' },
    tag: { fr: 'HSE', ar: 'HSE' },
    category: 'tech',
    shortDescription: {
      fr: 'Hygiène, sécurité, environnement et prévention des risques en entreprise.',
      ar: 'النظافة، الأمن، البيئة، والوقاية من المخاطر المهنية داخل المؤسسة.',
    },
    overview: {
      fr: 'Indispensable dans les secteurs industriels, logistiques et du bâtiment, ce parcours forme à l’évaluation des risques professionnels, aux référentiels ISO et à la gestion des plans d’urgence.',
      ar: 'مسار أساسي في قطاعات الصناعة واللوجستيك والبناء، يؤهل لتقييم المخاطر المهنية، وتطبيق معايير ISO، وتسيير مخططات الطوارئ.',
    },
    levels: [
      { fr: 'Formation qualifiante', ar: 'تكوين تأهيلي' },
      { fr: 'BTS / TS HSE', ar: 'تقني سامي HSE' },
      { fr: 'Cycle perfectionnement', ar: 'دورة تحسين المستوى' },
    ],
    duration: {
      fr: '6 à 18 mois selon le cycle',
      ar: 'من 6 إلى 18 شهرًا حسب المسار',
    },
    format: {
      fr: 'Présentiel — Audits de terrain et études réglementaires',
      ar: 'حضوري — تدقيق ميداني ودراسات تنظيمية',
    },
    modules: [
      {
        fr: 'Identification et évaluation des risques professionnels',
        ar: 'تحديد وتقييم المخاطر المهنية',
      },
      {
        fr: 'Normes ISO 45001 et ISO 14001',
        ar: 'معايير الجودة والسلامة ISO 45001 و ISO 14001',
      },
      {
        fr: 'Sécurité industrielle et plans d’intervention',
        ar: 'الأمن الصناعي ومخططات التدخل والطوارئ',
      },
      {
        fr: 'Audits HSE et culture prévention',
        ar: 'تدقيق HSE وترسيخ ثقافة الوقاية',
      },
    ],
    careers: [
      { fr: 'Animateur ou superviseur HSE', ar: 'منشط أو مشرف HSE' },
      { fr: 'Responsable prévention des risques', ar: 'مسؤول الوقاية من المخاطر' },
      { fr: 'Auditeur qualité-sécurité-environnement', ar: 'مدقق جودة وأمن وبيئة' },
      { fr: 'Coordinateur conformité site industriel', ar: 'منسق المطابقة في المواقع الصناعية' },
    ],
  },
];

export const ENGAGEMENTS: EngagementItem[] = [
  {
    id: 'employabilite',
    icon: 'work',
    title: {
      fr: 'Formations orientées employabilité',
      ar: 'تكوينات موجّهة نحو قابلية التوظيف',
    },
    description: {
      fr: 'Des contenus pédagogiques conçus autour des compétences concrètes recherchées par les entreprises algériennes et internationales.',
      ar: 'محتويات بيداغوجية مصممة حول الكفاءات العملية التي تبحث عنها المؤسسات الجزائرية والدولية.',
    },
  },
  {
    id: 'groupe-insim',
    icon: 'hub',
    title: {
      fr: 'Appartenance au groupe INSIM',
      ar: 'الانتماء إلى شبكة ومجموعة INSIM',
    },
    description: {
      fr: "Le campus de Blida s'inscrit dans la continuité méthodologique et l'exigence académique du réseau INSIM.",
      ar: 'يندرج فرع البليدة ضمن الاستمرارية المنهجية والصرامة الأكاديمية لشبكة معاهد INSIM.',
    },
  },
  {
    id: 'encadrement',
    icon: 'groups',
    title: {
      fr: 'Encadrement de proximité',
      ar: 'تأطير ومتابعة عن قرب',
    },
    description: {
      fr: 'Un suivi attentif des apprenants, combinant apports théoriques structurés et mises en situation pratiques.',
      ar: 'مرافقة دقيقة للمتربصين تجمع بين التأصيل النظري المنظم والتطبيقات الميدانية العملية.',
    },
  },
  {
    id: 'passerelle',
    icon: 'corporate_fare',
    title: {
      fr: 'Passerelle avec les organisations',
      ar: 'جسر تواصل مع المؤسسات',
    },
    description: {
      fr: 'Une double vocation dédiée autant aux étudiants qu’aux entreprises souhaitant renforcer le capital humain de leurs équipes.',
      ar: 'رسالة مزدوجة موجهة للطلبة والمؤسسات الراغبة في تطوير رأسمالها البشري وكفاءات فرقها.',
    },
  },
];

export const CORPORATE_PILLARS: LocalizedText[] = [
  { fr: 'Formation professionnelle continue', ar: 'التكوين المهني المستمر' },
  { fr: 'Séminaires et ateliers', ar: 'الندوات والورشات التطبيقية' },
  { fr: 'Programmes sur mesure', ar: 'برامج مصممة حسب الطلب' },
  { fr: 'Accompagnement et conseil', ar: 'المرافقة والاستشارة' },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'conference-management-insertion',
    kicker: { fr: 'Conférence • Exemple', ar: 'ندوة • نموذج' },
    kickerColorClass: 'text-light-tertiary',
    title: {
      fr: "Rencontre autour du management et de l'insertion professionnelle",
      ar: 'لقاء حول التسيير والاندماج المهني في سوق العمل',
    },
    summary: {
      fr: "Espace éditorial prévu pour relayer les conférences, tables rondes et interventions d'experts sur le campus.",
      ar: 'فضاء تحريري مخصص لنشر الندوات، والطاولات المستديرة، ومداخلات الخبراء داخل المعهد.',
    },
    image: INSIM_IMAGES.newsSeminar,
    imageAlt: {
      fr: "Conférence et séminaire professionnel à l'institut",
      ar: 'ندوة وملتقى مهني في المعهد',
    },
    date: {
      fr: 'À planifier — Calendrier académique',
      ar: 'قيد البرمجة — الرزنامة الأكاديمية',
    },
    location: {
      fr: 'Campus INSIM Blida, Ben Boulaid',
      ar: 'مقر INSIM البليدة، بن بولعيد',
    },
    body: [
      {
        fr: "Cette rencontre réunit des responsables d'entreprises de la région de Blida et de la Mitidja, des enseignants-praticiens et les promotions en cours de formation.",
        ar: 'يجمع هذا اللقاء مسؤولي مؤسسات اقتصادية من ولاية البليدة ومنطقة متيجة، وأساتذة ممارسين، والدفعات الحالية من الطلبة.',
      },
      {
        fr: "Les échanges portent sur les attentes concrètes des recruteurs dans les métiers du management, de la finance et du commerce, ainsi que sur la préparation aux entretiens et à la prise de poste.",
        ar: 'تتمحور النقاشات حول التطلعات العملية لأرباب العمل في مهن الإدارة والمالية والتجارة، وكيفية التحضير لمقابلات التوظيف والاندماج في منصب العمل.',
      },
      {
        fr: "Cet emplacement éditorial permet à INSIM Blida de publier les comptes rendus de conférences, les programmes d'intervenants et les invitations ouvertes aux étudiants comme aux partenaires professionnels.",
        ar: 'يتيح هذا الفضاء التحريري لمعهد INSIM البليدة نشر ملخصات الندوات وبرامج المتدخلين والدعوات المفتوحة للطلبة والشركاء المهنيين.',
      },
    ],
    highlights: [
      {
        fr: 'Table ronde avec des dirigeants et DRH locaux',
        ar: 'طاولة مستديرة مع مسيرين ومديري موارد بشرية محليين',
      },
      {
        fr: 'Ateliers de relecture de CV et simulation d’entretien',
        ar: 'ورشات لمراجعة السيرة الذاتية ومحاكاة مقابلات العمل',
      },
      {
        fr: 'Échanges directs sur les opportunités de stage',
        ar: 'تبادل مباشر حول فرص التربص الميداني',
      },
    ],
  },
  {
    id: 'ateliers-perfectionnement-rh',
    kicker: { fr: 'Séminaire • Exemple', ar: 'ملتقى • نموذج' },
    kickerColorClass: 'text-light-secondary',
    title: {
      fr: 'Ateliers de perfectionnement pour les cadres et responsables RH',
      ar: 'ورشات تحسين المستوى لفائدة الإطارات ومسؤولي الموارد البشرية',
    },
    summary: {
      fr: 'Présentation des sessions inter-entreprises et des cycles courts organisés à Blida.',
      ar: 'عرض الدورات المشتركة بين المؤسسات والمسارات القصيرة المنظمة بالبليدة.',
    },
    image: INSIM_IMAGES.corporateTraining,
    imageAlt: {
      fr: 'Atelier de formation en entreprise',
      ar: 'ورشة تكوينية لفائدة المؤسسات',
    },
    date: {
      fr: 'Sessions trimestrielles — Inter-entreprises',
      ar: 'دورات فصلية — مشتركة بين المؤسسات',
    },
    location: {
      fr: 'Salles séminaires — INSIM Blida',
      ar: 'قاعات الندوات — INSIM البليدة',
    },
    body: [
      {
        fr: "Les séminaires inter-entreprises d'INSIM Blida s'adressent aux cadres opérationnels, chefs de service et responsables des ressources humaines souhaitant actualiser leurs pratiques sur des thématiques ciblées.",
        ar: 'تستهدف الملتقيات المشتركة لمعهد INSIM البليدة الإطارات العملية ورؤساء المصالح ومسؤولي الموارد البشرية الراغبين في تحديث ممارساتهم المهنية حول مواضيع دقيقة.',
      },
      {
        fr: 'Organisés en petits groupes pour favoriser le retour d’expérience, ces ateliers privilégient les cas pratiques : législation du travail, pilotage budgétaire, gestion des conflits et management d’équipe.',
        ar: 'تُنظم هذه الورشات في مجموعات مصغرة لتعزيز تبادل الخبرات، مع التركيز على التطبيقات العملية: تشريع العمل، وتسيير الميزانية، وحل النزاعات، وقيادة الفرق.',
      },
      {
        fr: 'Les entreprises peuvent également solliciter l’adaptation de ces modules en format intra-entreprise selon leur calendrier et leurs objectifs.',
        ar: 'كما يمكن للمؤسسات طلب تكييف هذه الوحدات في صيغة تكوين داخلي وفق رزنامتها وأهدافها الخاصة.',
      },
    ],
    highlights: [
      {
        fr: 'Groupes restreints de 10 à 16 participants',
        ar: 'أفواج مصغرة من 10 إلى 16 مشاركًا',
      },
      {
        fr: 'Supports méthodologiques et grilles opérationnelles remis',
        ar: 'تسليم دعائم منهجية وأدوات عمل تطبيقية',
      },
      {
        fr: 'Attestation de participation délivrée en fin de cycle',
        ar: 'تسليم شهادة مشاركة في نهاية الدورة',
      },
    ],
  },
  {
    id: 'ouverture-pre-inscriptions',
    kicker: { fr: 'Annonce • Exemple', ar: 'إعلان • نموذج' },
    kickerColorClass: 'text-light-primary',
    title: {
      fr: "Ouverture des demandes d'information et pré-inscriptions",
      ar: 'فتح باب الاستعلام والتسجيلات الأولية للدخول التكويني',
    },
    summary: {
      fr: "Communiqué type dédié aux calendriers de rentrée, modalités d'admission et journées d'accueil.",
      ar: 'بيان نموذجي مخصص لرزنامة الدخول، وشروط القبول، وأيام الاستقبال والتوجيه.',
    },
    image: INSIM_IMAGES.campusLife,
    imageAlt: {
      fr: 'Activités étudiantes sur le campus',
      ar: 'أنشطة طلابية في المعهد',
    },
    date: {
      fr: 'Inscriptions ouvertes — Campus de Blida',
      ar: 'التسجيلات مفتوحة — فرع البليدة',
    },
    location: {
      fr: '23, Avenue 11 Décembre 1960, Ben Boulaid, Blida',
      ar: '23 شارع 11 ديسمبر 1960، بن بولعيد، البليدة',
    },
    body: [
      {
        fr: "L'équipe d'orientation d'INSIM Blida accueille les candidats et leurs familles pour présenter l'ensemble des huit filières de formation, les niveaux d'accès et les modalités d'organisation des cours.",
        ar: 'يستقبل فريق التوجيه بمعهد INSIM البليدة المترشحين وعائلاتهم لتقديم التخصصات الثمانية، ومستويات الالتحاق، ونظام تنظيم الدروس.',
      },
      {
        fr: 'Les demandes de pré-inscription peuvent être initiées en ligne via le formulaire dédié afin de réserver un entretien d’orientation ou d’obtenir la brochure détaillée du programme souhaité.',
        ar: 'يمكن تقديم طلبات التسجيل الأولي عبر الاستمارة الإلكترونية المخصصة لحجز موعد توجيه أو الحصول على المطوية المفصلة للبرنامج المرغوب.',
      },
      {
        fr: "Des journées d'accueil sont régulièrement programmées sur le campus afin de découvrir les salles de cours, rencontrer l'équipe pédagogique et finaliser les dossiers administratifs.",
        ar: 'تُنظم أيام استقبال بانتظام داخل المعهد لاكتشاف القاعات، واللقاء مع الطاقم البيداغوجي، واستكمال الملفات الإدارية.',
      },
    ],
    highlights: [
      {
        fr: 'Entretien d’orientation personnalisé sur rendez-vous',
        ar: 'مقابلة توجيه شخصية حسب الموعد',
      },
      {
        fr: 'Dossier d’admission simplifié et accompagnement administratif',
        ar: 'ملف قبول مبسط ومرافقة إدارية متواصلة',
      },
      {
        fr: 'Information directe par téléphone au 0560 04 16 98',
        ar: 'استعلام مباشر عبر الهاتف على الرقم 98 16 04 0560',
      },
    ],
  },
];
