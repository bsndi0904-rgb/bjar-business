(() => {
  "use strict";

  const translations = {
    en: {
      skip: "Skip to content", menu: "Open navigation menu", mainNavLabel: "Main navigation", footerNavLabel: "Footer navigation", dashboardAlt: "Illustrative BJAR BUSINESS dashboard concept", brandHome: "BJAR BUSINESS home", badiniOption: "Zakho Badini (Latin) — review pending", badiniPending: "Zakho Badini Latin is not enabled yet: all website text is awaiting review by a native Zakho Badini speaker. English remains active to avoid unverified or mixed-dialect text.", navHome: "Home", navFeatures: "Features", navDownload: "Download", navPro: "PRO", navAbout: "About", navSupport: "Support", navPrivacy: "Privacy", languageLabel: "Choose language", getStarted: "Get started",
      heroEyebrow: "BUSINESS, IN BETTER ORDER", heroTitle: "Run your business<br><span class=\"text-gradient\">with clarity.</span>", heroLead: "Meet BJAR BUSINESS — practical tools to bring your everyday business operations into one clear, manageable place.", exploreFeatures: "Explore features", downloadApp: "Download the app", heroProof: "Designed for Android and Windows", previewGreeting: "Good business starts with a clear view.", previewDashLabel: "BUSINESS OVERVIEW", previewPanelOverview: "OVERVIEW", featureInventory: "Inventory management", featureSales: "Sales management", previewTrack: "Keep records organized", previewSales: "Review sales activity", previewActivity: "Business activity", previewReady: "One place for your business essentials", previewTagTitle: "Stay organized", previewTagText: "Focus on what matters", previewCaption: "Illustrative dashboard concept", heroFootnote: "A practical toolkit for the day-to-day.",
      featuresEyebrow: "BUILT AROUND YOUR WORK", featuresTitle: "The essentials.<br><span class=\"text-muted\">All in one place.</span>", featuresLead: "A connected set of business tools to help you keep track of the work that keeps your business moving.", featurePurchases: "Purchases", descInventory: "Keep product and stock records organized and easy to review.", descSales: "Record sales and follow the activity of your business.", descPurchases: "Keep purchase records alongside your other business activity.", featureSuppliers: "Suppliers", descSuppliers: "Maintain supplier information in one organized place.", featureCustomers: "Customers", descCustomers: "Keep customer records accessible for everyday work.", featureInvoices: "Invoices", descInvoices: "Create and manage business invoices and records.", featureReturns: "Returns and refunds", descReturns: "Handle return and refund records with clarity.", featureReports: "Business reports", descReports: "Review business information through helpful reports.",
      downloadEyebrow: "GET BJAR BUSINESS", downloadTitle: "Your business,<br><span class=\"text-muted\">where you need it.</span>", downloadLead: "Choose your platform. Official customer app download links will appear here when they are ready.", androidTitle: "Android", androidSubtitle: "For your mobile device", windowsTitle: "Windows", windowsSubtitle: "For your desktop or laptop", customerApp: "Customer App", customerAppDesc: "For day-to-day business use", comingSoon: "Coming Soon", downloadNote: "Only official public customer app downloads will be linked here. Private application tools and development files are not distributed on this website.",
      proEyebrow: "A MORE FOCUSED EXPERIENCE", proTitle: "Make room for<br><span class=\"text-gradient\">what matters.</span>", proLead: "BJAR BUSINESS PRO is intended to offer an upgraded experience without advertisements. Official plans and availability will be announced here when confirmed.", proBenefit: "An experience without advertisements", proFuture: "More details to be announced", inPreparation: "IN PREPARATION", proCardTitle: "BJAR BUSINESS PRO", proCardDesc: "An upgraded, ad-free experience.", fastPay: "FastPay QR payment", paymentFuture: "Official payment details will be added after verification.", paymentComing: "PRO payment is coming soon.",
      aboutEyebrow: "ABOUT THE PROJECT", aboutTitle: "Business tools,<br><span class=\"text-muted\">built with purpose.</span>", aboutLead: "BJAR BUSINESS is a software project focused on bringing useful business management tools together for Android and Windows.", visionTitle: "The vision", visionText: "Make everyday business work more organized and accessible through clear, practical software.", ownerTitle: "Owner & Developer", builtForTitle: "Built for", builtForText: "Android and Windows business users.",
      supportEyebrow: "HERE TO HELP", supportTitle: "Let’s make business<br><span class=\"text-muted\">work better.</span>", supportLead: "For questions about BJAR BUSINESS, contact details will be published here once officially configured.", contactTitle: "Contact & support", contactUnavailable: "Official contact details are not yet configured.", contactUs: "Contact us", footerTagline: "Clear tools for the business you’re building.", rights: "All rights reserved.", footerOwner: "An independent project by Bjar Sndi.", backTop: "Back to top",
      privacyTitle: "Privacy Policy", privacyIntro: "This initial privacy notice describes the information-handling approach for the BJAR BUSINESS public website. It is not a substitute for confirming the actual services and practices before publication.", privacyUpdated: "Last updated: December 4, 2026", privacyConfirm: "Publication review required: confirm the website hosting provider, analytics or advertising configuration, contact details, and any data collected by the software applications before publishing a final policy.", privacyCollectTitle: "Information collected", privacyCollectText: "This static website does not provide account registration, forms, or a direct connection to BJAR BUSINESS production systems. Your browser may store your language preference in local storage. The hosting provider may receive standard technical request data when serving pages; confirm the provider’s logging practices before publication.", privacyUseTitle: "How information is used", privacyUseText: "The language preference is used only to remember your selected website language on this device. Technical request data, if retained by the hosting provider, is governed by that provider’s policies and should be confirmed before publication.", privacyProtectTitle: "Data protection", privacyProtectText: "No payment information, passwords, private application data, or sensitive account information should be submitted through this website. The website must not be used to connect to production databases. Confirm any applicable retention, access, and security practices before publication.", privacyThirdTitle: "Third-party services", privacyThirdText: "This website is designed to use local static assets and does not intentionally embed analytics, tracking, or external fonts. GitHub Pages or another configured host may process technical request data. Any additional service must be disclosed here before it is enabled.", privacyAdsTitle: "Advertising", privacyAdsText: "The website itself does not display advertisements. Any advertising within the BJAR BUSINESS applications is separate and must be described in the relevant application privacy notice after its practices are confirmed.", privacyContactTitle: "Contact information", privacyContactText: "Official privacy contact information has not been configured. Please do not publish this policy as final until a verified contact method and the details marked for confirmation have been added.", privacyBack: "Back to BJAR BUSINESS", notFoundTitle: "This page isn’t here.", notFoundText: "The page may have moved or the address may be incorrect.", goHome: "Go to homepage"
    },
    ar: {
      skip: "انتقل إلى المحتوى", menu: "فتح قائمة التنقل", mainNavLabel: "القائمة الرئيسية", footerNavLabel: "قائمة التذييل", dashboardAlt: "تصور توضيحي للوحة BJAR BUSINESS", brandHome: "الصفحة الرئيسية لـ BJAR BUSINESS", badiniOption: "كردية بادينية زاخو (لاتينية) — بانتظار المراجعة", badiniPending: "لم يتم تفعيل البادينية الزاخوية بالحروف اللاتينية بعد؛ جميع نصوص الموقع بانتظار مراجعة متحدث أصلي من زاخو. تبقى الإنجليزية مفعّلة لتجنب نصوص غير موثقة أو من لهجات أخرى.", navHome: "الرئيسية", navFeatures: "الميزات", navDownload: "التنزيل", navPro: "PRO", navAbout: "حول المشروع", navSupport: "الدعم", navPrivacy: "الخصوصية", languageLabel: "اختر اللغة", getStarted: "ابدأ الآن",
      heroEyebrow: "أعمالك، بتنظيم أفضل", heroTitle: "أدِر أعمالك<br><span class=\"text-gradient\">بوضوح.</span>", heroLead: "تعرّف على BJAR BUSINESS — أدوات عملية تجمع عمليات عملك اليومية في مكان واضح وسهل الإدارة.", exploreFeatures: "استكشف الميزات", downloadApp: "تنزيل التطبيق", heroProof: "مصمم لأجهزة Android وWindows", previewGreeting: "الأعمال الناجحة تبدأ برؤية واضحة.", previewDashLabel: "نظرة عامة على الأعمال", previewPanelOverview: "نظرة عامة", featureInventory: "إدارة المخزون", featureSales: "إدارة المبيعات", previewTrack: "نظّم سجلاتك", previewSales: "راجع نشاط المبيعات", previewActivity: "نشاط الأعمال", previewReady: "مكان واحد لأساسيات عملك", previewTagTitle: "حافظ على التنظيم", previewTagText: "ركّز على ما يهم", previewCaption: "تصور توضيحي للوحة التحكم", heroFootnote: "أدوات عملية لاحتياجاتك اليومية.",
      featuresEyebrow: "مصمم ليلائم عملك", featuresTitle: "الأساسيات.<br><span class=\"text-muted\">كلها في مكان واحد.</span>", featuresLead: "مجموعة مترابطة من أدوات الأعمال لمساعدتك على متابعة المهام التي تحرّك عملك.", featurePurchases: "المشتريات", descInventory: "نظّم سجلات المنتجات والمخزون واجعل مراجعتها سهلة.", descSales: "سجّل المبيعات وتابع نشاط عملك.", descPurchases: "احتفظ بسجلات المشتريات مع بقية أنشطة عملك.", featureSuppliers: "المورّدون", descSuppliers: "احتفظ بمعلومات المورّدين في مكان واحد ومنظم.", featureCustomers: "العملاء", descCustomers: "اجعل سجلات العملاء متاحة لأعمالك اليومية.", featureInvoices: "الفواتير", descInvoices: "أنشئ فواتير الأعمال وسجلاتها وأدِرها.", featureReturns: "المرتجعات والمبالغ المستردة", descReturns: "تعامل بوضوح مع سجلات المرتجعات والمبالغ المستردة.", featureReports: "تقارير الأعمال", descReports: "راجع معلومات عملك من خلال تقارير مفيدة.",
      downloadEyebrow: "احصل على BJAR BUSINESS", downloadTitle: "عملك،<br><span class=\"text-muted\">حيثما تحتاج إليه.</span>", downloadLead: "اختر المنصة. ستظهر روابط التنزيل الرسمية لتطبيق العملاء عند توفرها.", androidTitle: "Android", androidSubtitle: "لهاتفك المحمول", windowsTitle: "Windows", windowsSubtitle: "للحاسوب المكتبي أو المحمول", customerApp: "تطبيق العملاء", customerAppDesc: "للاستخدام اليومي في العمل", comingSoon: "قريبًا", downloadNote: "ستُضاف هنا روابط التنزيل العامة الرسمية لتطبيق العملاء فقط. لن تُوزّع الأدوات الخاصة أو ملفات التطوير عبر هذا الموقع.",
      proEyebrow: "تجربة أكثر تركيزًا", proTitle: "مساحة أكبر<br><span class=\"text-gradient\">لما يهم.</span>", proLead: "يهدف BJAR BUSINESS PRO إلى تقديم تجربة مطوّرة دون إعلانات. سنعلن عن الخطط والتوفر الرسميين هنا بعد تأكيدهما.", proBenefit: "تجربة خالية من الإعلانات", proFuture: "سيُعلن عن مزيد من التفاصيل", inPreparation: "قيد الإعداد", proCardTitle: "BJAR BUSINESS PRO", proCardDesc: "تجربة مطوّرة دون إعلانات.", fastPay: "الدفع عبر رمز FastPay QR", paymentFuture: "ستُضاف تفاصيل الدفع الرسمية بعد التحقق منها.", paymentComing: "الدفع مقابل PRO سيكون متاحًا قريبًا.",
      aboutEyebrow: "عن المشروع", aboutTitle: "أدوات للأعمال،<br><span class=\"text-muted\">برؤية هادفة.</span>", aboutLead: "BJAR BUSINESS مشروع برمجي يركز على جمع أدوات مفيدة لإدارة الأعمال لأجهزة Android وWindows.", visionTitle: "الرؤية", visionText: "جعل الأعمال اليومية أكثر تنظيمًا وسهولة من خلال برامج واضحة وعملية.", ownerTitle: "المالك والمطوّر", builtForTitle: "مصمم لـ", builtForText: "مستخدمي الأعمال على Android وWindows.",
      supportEyebrow: "نحن هنا للمساعدة", supportTitle: "لنجعل الأعمال<br><span class=\"text-muted\">أفضل أداءً.</span>", supportLead: "للاستفسارات حول BJAR BUSINESS، ستُنشر تفاصيل التواصل هنا بعد إعدادها رسميًا.", contactTitle: "التواصل والدعم", contactUnavailable: "لم يتم إعداد معلومات التواصل الرسمية بعد.", contactUs: "تواصل معنا", footerTagline: "أدوات واضحة للعمل الذي تبنيه.", rights: "جميع الحقوق محفوظة.", footerOwner: "مشروع مستقل من تطوير Bjar Sndi.", backTop: "العودة إلى الأعلى",
      privacyTitle: "سياسة الخصوصية", privacyIntro: "يوضح إشعار الخصوصية الأولي هذا نهج التعامل مع المعلومات في موقع BJAR BUSINESS العام. ولا يغني عن التحقق من الخدمات والممارسات الفعلية قبل النشر.", privacyUpdated: "آخر تحديث: 4 ديسمبر 2026", privacyConfirm: "تتطلب مراجعة قبل النشر: تأكد من مزود استضافة الموقع، وإعدادات التحليلات أو الإعلانات، ومعلومات التواصل، وأي بيانات تجمعها التطبيقات قبل اعتماد السياسة النهائية.", privacyCollectTitle: "المعلومات التي يتم جمعها", privacyCollectText: "هذا الموقع الثابت لا يوفر تسجيل حساب أو نماذج، ولا يتصل مباشرة بأنظمة BJAR BUSINESS الإنتاجية. قد يحفظ متصفحك تفضيل اللغة في التخزين المحلي. وقد يتلقى مزود الاستضافة بيانات تقنية اعتيادية للطلبات عند عرض الصفحات؛ يجب التحقق من ممارسات تسجيل البيانات لدى المزود قبل النشر.", privacyUseTitle: "كيفية استخدام المعلومات", privacyUseText: "يُستخدم تفضيل اللغة فقط لتذكّر اللغة التي اخترتها لهذا الموقع على هذا الجهاز. وتخضع بيانات الطلبات التقنية، إن احتفظ بها مزود الاستضافة، لسياسات ذلك المزود، وينبغي التحقق منها قبل النشر.", privacyProtectTitle: "حماية البيانات", privacyProtectText: "لا ترسل معلومات الدفع أو كلمات المرور أو بيانات التطبيق الخاصة أو معلومات الحساب الحساسة عبر هذا الموقع. يجب ألا يُستخدم الموقع للاتصال بقواعد بيانات الإنتاج. تحقق من ممارسات الاحتفاظ بالبيانات والوصول إليها وأمانها قبل النشر.", privacyThirdTitle: "خدمات الجهات الخارجية", privacyThirdText: "صُمم هذا الموقع لاستخدام ملفات محلية ثابتة، ولا يضمّن عمدًا أدوات تحليل أو تتبع أو خطوطًا خارجية. قد تعالج GitHub Pages أو خدمة الاستضافة المُعدّة بيانات الطلبات التقنية. يجب الإفصاح هنا عن أي خدمة إضافية قبل تفعيلها.", privacyAdsTitle: "الإعلانات", privacyAdsText: "لا يعرض الموقع إعلانات. وأي إعلانات داخل تطبيقات BJAR BUSINESS منفصلة، ويجب توضيحها في إشعار الخصوصية الخاص بالتطبيق بعد التحقق من ممارساتها.", privacyContactTitle: "معلومات التواصل", privacyContactText: "لم تُعدّ معلومات التواصل الرسمية المتعلقة بالخصوصية بعد. لا تنشر هذه السياسة بصفتها نهائية قبل إضافة وسيلة تواصل موثّقة وتأكيد التفاصيل المذكورة للمراجعة.", privacyBack: "العودة إلى BJAR BUSINESS", notFoundTitle: "هذه الصفحة غير موجودة.", notFoundText: "ربما نُقلت الصفحة أو أن العنوان غير صحيح.", goHome: "الانتقال إلى الصفحة الرئيسية"
    },
    /* Only enter Zakho Badini Latin text checked by a native speaker. */
    badini: {}
  };

  const config = window.BJAR_SITE_CONFIG || { downloads: {}, contact: {} };
  const languageSelect = document.getElementById("language-select");
  const translationNote = document.getElementById("translation-note");
  const requiredTranslationKeys = Object.keys(translations.en);
  const missingBadiniKeys = requiredTranslationKeys.filter((key) => typeof translations.badini[key] !== "string" || !translations.badini[key].trim());
  const badiniReady = missingBadiniKeys.length === 0;
  const badiniOption = languageSelect && languageSelect.querySelector('option[value="badini"]');
  if (badiniOption && !badiniReady) badiniOption.disabled = true;
  if (!badiniReady) console.warn("Zakho Badini is unavailable pending native-speaker review.", missingBadiniKeys);
  const defaultTitle = document.title;
  const pageMetaDescription = document.querySelector('meta[name="description"]');
  const defaultDescription = pageMetaDescription ? pageMetaDescription.content : "";

  function applyLanguage(language) {
    const requestedLanguage = Object.prototype.hasOwnProperty.call(translations, language) ? language : "en";
    const badiniUnavailable = !badiniReady;
    const selected = requestedLanguage === "badini" && badiniUnavailable ? "en" : requestedLanguage;
    const dictionary = translations[selected];
    document.documentElement.lang = selected;
    document.documentElement.dir = selected === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      const baseValue = translations.en[key];
      if (baseValue) element.innerHTML = baseValue;
      const value = dictionary[key];
      if (value) element.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      const key = element.dataset.i18nAria;
      const baseValue = translations.en[key];
      if (baseValue) element.setAttribute("aria-label", baseValue);
      const value = dictionary[key];
      if (value) element.setAttribute("aria-label", value);
    });
    if (languageSelect) {
      languageSelect.value = selected;
      languageSelect.setAttribute("aria-label", dictionary.languageLabel || translations.en.languageLabel);
    }
    if (translationNote) {
      translationNote.textContent = badiniUnavailable ? dictionary.badiniPending : "";
      translationNote.hidden = !badiniUnavailable;
    }
    if (selected === "ar") {
      if (document.body.dataset.page === "privacy") {
        document.title = "سياسة الخصوصية — BJAR BUSINESS";
      } else if (document.body.dataset.page === "not-found") {
        document.title = "الصفحة غير موجودة — BJAR BUSINESS";
      } else {
        document.title = "BJAR BUSINESS — أدِر أعمالك بوضوح";
      }
      if (pageMetaDescription) pageMetaDescription.content = "أدوات عملية لإدارة المخزون والمبيعات والمشتريات والعملاء والأعمال اليومية.";
    } else {
      if (document.body.dataset.page === "privacy") document.title = "Privacy Policy — BJAR BUSINESS";
      else if (document.body.dataset.page === "not-found") document.title = "Page not found — BJAR BUSINESS";
      else document.title = defaultTitle;
      if (pageMetaDescription) pageMetaDescription.content = defaultDescription;
    }
    return selected;
  }

  function setConfiguredLink(link, value, allowedProtocols) {
    if (!value || typeof value !== "string") return false;
    try {
      const url = new URL(value, window.location.href);
      if (!allowedProtocols.includes(url.protocol)) {
        console.error("Configured public link uses an unsupported protocol.", value);
        return false;
      }
      link.href = value;
      link.removeAttribute("aria-disabled");
      link.removeAttribute("tabindex");
      return true;
    } catch (error) {
      console.error("Configured public link is not a valid URL.", error);
      return false;
    }
  }

  document.querySelectorAll("[data-download]").forEach((link) => {
    if (setConfiguredLink(link, config.downloads && config.downloads[link.dataset.download], ["https:"])) {
      link.classList.remove("download-link-disabled");
    } else {
      link.classList.add("download-link-disabled");
      link.addEventListener("click", (event) => event.preventDefault());
    }
  });

  const contactLink = document.getElementById("contact-link");
  const contactStatus = document.getElementById("contact-status");
  if (contactLink && setConfiguredLink(contactLink, config.contact && config.contact.url, ["https:", "mailto:", "tel:"])) {
    contactLink.hidden = false;
    if (contactStatus) contactStatus.hidden = true;
  } else if (contactLink) {
    contactLink.addEventListener("click", (event) => event.preventDefault());
  }

  let savedLanguage = "en";
  try {
    const storedLanguage = window.localStorage.getItem("bjar-business-language");
    if (storedLanguage && Object.prototype.hasOwnProperty.call(translations, storedLanguage)) savedLanguage = storedLanguage;
  } catch (error) {
    // Language selection still works when browser storage is unavailable.
  }
  const activeLanguage = applyLanguage(savedLanguage);
  if (activeLanguage !== savedLanguage) {
    try {
      window.localStorage.setItem("bjar-business-language", activeLanguage);
    } catch (error) {
      // The active language remains available for this page view.
    }
  }
  if (languageSelect) {
    languageSelect.addEventListener("change", () => {
      applyLanguage(languageSelect.value);
      try {
        window.localStorage.setItem("bjar-business-language", languageSelect.value);
      } catch (error) {
        // Keep the selected language for this page view if storage is unavailable.
      }
    });
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("primary-nav");
  function closeMenu() {
    if (!menuToggle || !navigation) return;
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("is-open", !isOpen);
    });
    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    document.addEventListener("click", (event) => {
      if (!navigation.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
