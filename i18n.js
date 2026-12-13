/* FOCUS landing page — client-side i18n (no external services). */
(function () {
  'use strict';

  var STORAGE_KEY = 'focus-lang';

  var translations = {
    en: {
      metaDescription: 'FOCUS is an Android app that helps you stay focused, manage your tasks, and spend less time distracted by your phone.',
      pageTitle: 'FOCUS — Less distraction. More focus.',
      navFeatures: 'Features',
      navScreenshots: 'Screenshots',
      navAbout: 'About',
      eyebrow: 'Android application',
      heroTitle1: 'Less distraction.',
      heroTitle2: 'More focus.',
      heroSubtitle: 'FOCUS is an Android app designed to help you stay focused, manage your tasks, and spend less time distracted by your phone.',
      exploreBtn: 'Explore FOCUS',
      altMain: 'FOCUS app main screen',
      mainCaption: 'FOCUS main screen',
      featuresTitle: 'Features',
      featuresSub: 'Everything you need to design focus sessions and keep your tasks in view.',
      card1Title: 'Focus sessions',
      card1Text: 'Choose which apps to block during your focus time.',
      card2Title: 'App blocking',
      card2Text: 'Restrict distracting apps during your focus sessions.',
      card3Title: 'Focus and break timer',
      card3Text: 'Balance concentration with regular breaks.',
      card4Title: 'Task manager',
      card4Text: 'Keep your important tasks close.',
      card5Title: 'Session history',
      card5Text: 'Track your completed focus sessions.',
      card6Title: 'Dark and light themes',
      card6Text: 'Choose the look you prefer.',
      card7Title: 'Multilingual interface',
      card7Text: 'English, Russian, and Simplified Chinese.',
      screenshotsTitle: 'Screenshots',
      screenshotsSub: 'A look at the FOCUS app in action.',
      altShot1: 'FOCUS screenshot 1',
      altShot2: 'FOCUS screenshot 2',
      altShot3: 'FOCUS screenshot 3',
      altShot4: 'FOCUS screenshot 4',
      altShot5: 'FOCUS screenshot 5',
      altShot6: 'FOCUS screenshot 6',
      shotCaption1: 'FOCUS screenshot 1',
      shotCaption2: 'FOCUS screenshot 2',
      shotCaption3: 'FOCUS screenshot 3',
      shotCaption4: 'FOCUS screenshot 4',
      shotCaption5: 'FOCUS screenshot 5',
      shotCaption6: 'FOCUS screenshot 6',
      aboutTitle: 'About',
      aboutSub: 'FOCUS helps you create space for what matters, one session at a time.',
      aboutIndependence: 'FOCUS is an independent project created with the help of AI-powered development tools.',
      platform: 'Platform: Android',
      availability: 'FOCUS v1.1 is available now — download it above.',
      navDownload: 'Download',
      downloadBtn: 'Download FOCUS',
      downloadTitle: 'Download FOCUS',
      downloadSub: 'Free Android app. No accounts, no ads — everything works offline.',
      downloadVersion: 'Version 1.1',
      downloadSize: 'APK size: 2.8 MB',
      downloadShaLabel: 'SHA-256:',
      installSteps: 'Installation: download the APK, allow installation from this source when Android asks, open FOCUS and follow the short setup wizard.',
      installWarning: 'Android may warn about installing apps from outside a store. Only install from sources you trust, and verify the SHA-256 checksum above before opening the file.',
      footerTagline: 'Less distraction. More focus.',
      footerNote: 'FOCUS is an Android application.'
    },
    ru: {
      metaDescription: 'FOCUS — это Android-приложение, которое помогает оставаться в фокусе, управлять задачами и тратить меньше времени на отвлечения от телефона.',
      pageTitle: 'FOCUS — Меньше отвлечений. Больше фокуса.',
      navFeatures: 'Возможности',
      navScreenshots: 'Скриншоты',
      navAbout: 'О приложении',
      eyebrow: 'Android-приложение',
      heroTitle1: 'Меньше отвлечений.',
      heroTitle2: 'Больше фокуса.',
      heroSubtitle: 'FOCUS — это Android-приложение, которое помогает оставаться в фокусе, управлять задачами и тратить меньше времени на отвлечения от телефона.',
      exploreBtn: 'Обзор FOCUS',
      altMain: 'Основной экран приложения FOCUS',
      mainCaption: 'Основной экран FOCUS',
      featuresTitle: 'Возможности',
      featuresSub: 'Всё необходимое для построения фокусных сессий и ведения задач.',
      card1Title: 'Фокусные сессии',
      card1Text: 'Выберите, какие приложения блокировать во время фокусного времени.',
      card2Title: 'Блокировка приложений',
      card2Text: 'Ограничьте отвлекающие приложения во время фокусных сессий.',
      card3Title: 'Таймер фокуса и перерыва',
      card3Text: 'Сбалансируйте концентрацию с регулярными перерывами.',
      card4Title: 'Менеджер задач',
      card4Text: 'Держите важные задачи в поле зрения.',
      card5Title: 'История сессий',
      card5Text: 'Отслеживайте завершённые фокусные сессии.',
      card6Title: 'Тёмная и светлая темы',
      card6Text: 'Выберите вид, который вам нравится.',
      card7Title: 'Многоязычный интерфейс',
      card7Text: 'Английский, Русский и упрощённый китайский.',
      screenshotsTitle: 'Скриншоты',
      screenshotsSub: 'Взгляд на приложение FOCUS в действии.',
      altShot1: 'Скриншот FOCUS 1',
      altShot2: 'Скриншот FOCUS 2',
      altShot3: 'Скриншот FOCUS 3',
      altShot4: 'Скриншот FOCUS 4',
      altShot5: 'Скриншот FOCUS 5',
      altShot6: 'Скриншот FOCUS 6',
      shotCaption1: 'Скриншот FOCUS 1',
      shotCaption2: 'Скриншот FOCUS 2',
      shotCaption3: 'Скриншот FOCUS 3',
      shotCaption4: 'Скриншот FOCUS 4',
      shotCaption5: 'Скриншот FOCUS 5',
      shotCaption6: 'Скриншот FOCUS 6',
      aboutTitle: 'О приложении',
      aboutSub: 'FOCUS помогает создавать пространство для того, что важно, одна сессия за раз.',
      aboutIndependence: 'FOCUS — независимый проект, созданный с помощью инструментов с ИИ-помощью.',
      platform: 'Платформа: Android',
      availability: 'FOCUS v1.1 уже доступен — скачайте его выше.',
      navDownload: 'Скачать',
      downloadBtn: 'Скачать FOCUS',
      downloadTitle: 'Скачать FOCUS',
      downloadSub: 'Бесплатное Android-приложение. Без аккаунтов и рекламы — всё работает офлайн.',
      downloadVersion: 'Версия 1.1',
      downloadSize: 'Размер APK: 2,8 МБ',
      downloadShaLabel: 'SHA-256:',
      installSteps: 'Установка: скачайте APK, разрешите установку из этого источника, когда Android спросит, откройте FOCUS и пройдите короткую настройку.',
      installWarning: 'Android может предупредить об установке приложений не из магазина. Устанавливайте только из доверенных источников и проверьте контрольную сумму SHA-256 выше, прежде чем открывать файл.',
      footerTagline: 'Меньше отвлечений. Больше фокуса.',
      footerNote: 'FOCUS — это Android-приложение.'
    },
    zh: {
      metaDescription: 'FOCUS 是一个 Android 应用，旨在帮助你保持专注、管理任务，并减少被手机分心的时间。',
      pageTitle: 'FOCUS — 更少分心。更多专注。',
      navFeatures: '功能',
      navScreenshots: '截图',
      navAbout: '关于',
      eyebrow: 'Android 应用',
      heroTitle1: '更少分心。',
      heroTitle2: '更多专注。',
      heroSubtitle: 'FOCUS 是一个 Android 应用，旨在帮助你保持专注、管理任务，并减少被手机分心的时间。',
      exploreBtn: '探索 FOCUS',
      altMain: 'FOCUS 应用主屏幕',
      mainCaption: 'FOCUS 主屏幕',
      featuresTitle: '功能',
      featuresSub: '所有所需，用于设计专注会话并保持任务在视野中。',
      card1Title: '专注会话',
      card1Text: '选择在专注时间期间要阻止的应用程序。',
      card2Title: '应用阻止',
      card2Text: '在专注会话期间限制分心的应用。',
      card3Title: '专注与休息计时',
      card3Text: '在专注与休息之间取得平衡。',
      card4Title: '任务管理器',
      card4Text: '让重要任务保持在视野中。',
      card5Title: '会话历史',
      card5Text: '跟踪已完成的专注会话。',
      card6Title: '深色与浅色主题',
      card6Text: '选择你偏好的外观。',
      card7Title: '多语言界面',
      card7Text: '支持 English、Russian 和简体中文。',
      screenshotsTitle: '截图',
      screenshotsSub: 'FOCUS 应用在行动中的一瞥。',
      altShot1: 'FOCUS 截图 1',
      altShot2: 'FOCUS 截图 2',
      altShot3: 'FOCUS 截图 3',
      altShot4: 'FOCUS 截图 4',
      altShot5: 'FOCUS 截图 5',
      altShot6: 'FOCUS 截图 6',
      shotCaption1: 'FOCUS 截图 1',
      shotCaption2: 'FOCUS 截图 2',
      shotCaption3: 'FOCUS 截图 3',
      shotCaption4: 'FOCUS 截图 4',
      shotCaption5: 'FOCUS 截图 5',
      shotCaption6: 'FOCUS 截图 6',
      aboutTitle: '关于',
      aboutSub: 'FOCUS 帮助你创建空间，留出真正重要的事，一次专注会话之后。',
      aboutIndependence: 'FOCUS 是一个由人工智能开发工具协助创建的独立项目。',
      platform: '平台：Android',
      availability: 'FOCUS v1.1 现已发布——请在上方下载。',
      navDownload: '下载',
      downloadBtn: '下载 FOCUS',
      downloadTitle: '下载 FOCUS',
      downloadSub: '免费的 Android 应用。无需账户、没有广告——全部离线工作。',
      downloadVersion: '版本 1.1',
      downloadSize: 'APK 大小：2.8 MB',
      downloadShaLabel: 'SHA-256：',
      installSteps: '安装：下载 APK，在 Android 询问时允许从此来源安装，打开 FOCUS 并完成简短的设置向导。',
      installWarning: 'Android 可能会警告从商店以外安装应用。请仅从可信来源安装，并在打开文件前核对上方的 SHA-256 校验值。',
      footerTagline: '更少分心。更多专注。',
      footerNote: 'FOCUS 是一个 Android 应用。'
    }
  };

  var SUPPORTED = ['en', 'ru', 'zh'];

  function detectLanguage() {
    var raw = (navigator.language || navigator.userLanguage || 'en');
    var two = raw.split('-')[0].toLowerCase();
    if (two === 'ru') return 'ru';
    if (two === 'zh') return 'zh';
    return 'en';
  }

  function getStoredLanguage() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored && translations[stored]) return stored;
    } catch (e) { /* localStorage unavailable */ }
    return null;
  }

  function storeLanguage(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* ignore */ }
  }

  var currentLang = getStoredLanguage() || detectLanguage();

  function applyTranslations() {
    var dict = translations[currentLang];
    var elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!(key in dict)) return;
      var text = dict[key];
      if (el.tagName === 'IMG') {
        el.setAttribute('alt', text);
      } else if (el.tagName === 'META') {
        el.setAttribute('content', text);
      } else if (el.tagName === 'TITLE') {
        document.title = text;
      } else {
        el.textContent = text;
      }
    });
    var htmlLangMap = { en: 'en', ru: 'ru', zh: 'zh-CN' };
    document.documentElement.lang = htmlLangMap[currentLang] || currentLang;
    var meta = document.querySelector('meta[name="description"]');
    if (meta && 'metaDescription' in dict) {
      meta.setAttribute('content', dict.metaDescription);
    }
    var buttons = document.querySelectorAll('.lang-btn');
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === currentLang ? 'true' : 'false');
    });
  }

  function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    applyTranslations();
    storeLanguage(lang);
  }

  function init() {
    applyTranslations();
    var buttons = document.querySelectorAll('.lang-btn');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.getAttribute('data-lang'));
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
