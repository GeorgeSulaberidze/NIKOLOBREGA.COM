(() => {
  const translations = new Map(Object.entries({
    'Home': 'მთავარი',
    'Leather': 'ტყავი',
    'Silver': 'ვერცხლი',
    'Metal': 'მეტალი',
    'Wooden': 'ხე',
    'Acetate': 'აცეტატი',
    'Accessories': 'აქსესუარები',
    'Watches': 'საათები',
    'About': 'ჩვენ შესახებ',
    'Contact': 'კონტაქტი',
    'All Products': 'ყველა პროდუქტი',
    'About us': 'ჩვენ შესახებ',
    'Delivery Information': 'მიწოდების ინფორმაცია',
    'Privacy Policy': 'კონფიდენციალურობის პოლიტიკა',
    'Terms & Condition': 'წესები და პირობები',
    'Contact Us': 'დაგვიკავშირდით',
    'My Account': 'ჩემი ანგარიში',
    'Sign In': 'შესვლა',
    'View Cart': 'კალათის ნახვა',
    'My Wishlist': 'რჩეულები',
    'Track My Order': 'შეკვეთის თვალყურის დევნება',
    'Help': 'დახმარება',
    'Install App': 'აპლიკაციის ინსტალაცია',
    'From App Store or Google Play': 'App Store-იდან ან Google Play-დან',
    'Secured Payment Gateways': 'გადახდის დაცული სისტემები',
    'Follow us': 'გამოგვყევით',
    'Address': 'მისამართი',
    'Address :': 'მისამართი:',
    'Phone': 'ტელეფონი',
    'Phone :': 'ტელეფონი:',
    'Hours': 'სამუშაო საათები',
    'Hours :': 'სამუშაო საათები:',
    'Monday to Sunday: 11:00AM TO - 20:00PM': 'ორშაბათიდან კვირის ჩათვლით: 11:00–20:00',
    'Sign Up For Newsletters': 'გამოიწერეთ სიახლეები',
    'Get E-mail updates about our latest shop and special offers.': 'მიიღეთ ელფოსტით ინფორმაცია ახალ პროდუქტებსა და სპეციალურ შეთავაზებებზე.',
    'Get E-mail updates about our latest shop and': 'მიიღეთ ელფოსტით ინფორმაცია ჩვენს ახალ პროდუქტებსა და',
    'special offers.': 'სპეციალურ შეთავაზებებზე.',
    'Your email adress': 'თქვენი ელფოსტის მისამართი',
    'Sign Up': 'გამოწერა',
    'GET IN TOUCH': 'დაგვიკავშირდით',
    'Visit Our Store location or contact us': 'ეწვიეთ ჩვენს მაღაზიას ან დაგვიკავშირდით',
    'Our Store': 'ჩვენი მაღაზია',
    'LEAVE A MESSAGE': 'მოგვწერეთ',
    'Your Name': 'თქვენი სახელი',
    'E-mail': 'ელფოსტა',
    'Subject': 'თემა',
    'Your Message': 'თქვენი შეტყობინება',
    'Submit': 'გაგზავნა',
    'Product Details': 'პროდუქტის დეტალები',
    'Select Size': 'აირჩიეთ ზომა',
    'Add To Cart': 'კალათაში დამატება',
    'Gender - Male': 'სქესი — მამაკაცი',
    'Gender - Unysex': 'სქესი — უნისექსი',
    'Gender - Male ': 'სქესი — მამაკაცი',
    'Gender - Unysex ': 'სქესი — უნისექსი',
    'Small - 135MM': 'პატარა — 135 მმ',
    'Standart - 140MM': 'სტანდარტული — 140 მმ',
    'Medium - 145MM': 'საშუალო — 145 მმ',
    'Big - 150MM': 'დიდი — 150 მმ',
    'metals': 'მეტალი',
    'silvers': 'ვერცხლი',
    'leather': 'ტყავი',
    'woodens': 'ხე',
    'accessories': 'აქსესუარები',
    'watches': 'საათები',
    'LIMITED EDITION': 'შეზღუდული გამოშვება',
  }));

  const categoryTranslations = new Map([
    ['Leather', 'ტყავი'], ['Silver', 'ვერცხლი'], ['Metal', 'მეტალი'],
    ['Wooden', 'ხე'], ['Acetate', 'აცეტატი'], ['Accessories', 'აქსესუარები'],
    ['Watches', 'საათები'], ['All Products', 'ყველა პროდუქტი'],
  ]);
  const savedLanguage = localStorage.getItem('site-language');
  let language = savedLanguage === 'en' ? 'en' : 'ka';
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const normalize = value => value.replace(/\s+/g, ' ').trim();

  function translateTextNode(node) {
    if (node.parentElement?.closest('#prodetails .single-pro-details > span')) return;
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    const source = originalText.get(node);
    const trimmed = normalize(source);
    let translated = translations.get(trimmed);
    if (!translated) {
      const breadcrumb = trimmed.match(/^Home\s*\/\s*(.+)$/i);
      if (breadcrumb) translated = `მთავარი / ${breadcrumb[1]}`;
    }
    if (!translated) return;
    if (language === 'ka') {
      const leading = source.match(/^\s*/)?.[0] || '';
      const trailing = source.match(/\s*$/)?.[0] || '';
      node.nodeValue = `${leading}${translated}${trailing}`;
    } else {
      node.nodeValue = source;
    }
  }

  function translateAttributes(element) {
    if (!originalAttributes.has(element)) originalAttributes.set(element, new Map());
    const saved = originalAttributes.get(element);
    ['placeholder', 'aria-label', 'title'].forEach(attribute => {
      if (!element.hasAttribute(attribute)) return;
      if (!saved.has(attribute)) saved.set(attribute, element.getAttribute(attribute));
      const source = saved.get(attribute);
      const translated = translations.get(normalize(source));
      if (translated) element.setAttribute(attribute, language === 'ka' ? translated : source);
    });
  }

  function applyLanguage() {
    document.documentElement.lang = language === 'ka' ? 'ka' : 'en';
    document.querySelectorAll('[data-language-content]').forEach(content => {
      content.hidden = content.dataset.languageContent !== language;
    });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateTextNode(walker.currentNode);
    document.querySelectorAll('input, textarea, button, a, select, option').forEach(translateAttributes);
    document.querySelectorAll('[data-language-option]').forEach(button => {
      const selected = button.dataset.languageOption === language;
      button.setAttribute('aria-pressed', String(selected));
      button.classList.toggle('is-selected', selected);
    });
  }

  function addLanguageSwitcher() {
    const navbar = document.getElementById('navbar');
    if (!navbar || navbar.querySelector('.language-switch')) return;
    const item = document.createElement('li');
    item.className = 'language-switch';
    item.setAttribute('aria-label', 'Language');
    item.innerHTML = '<button type="button" data-language-option="ka" aria-label="ქართული">ქარ</button><span aria-hidden="true">|</span><button type="button" data-language-option="en" aria-label="English">EN</button>';
    const close = navbar.querySelector('#close');
    if (close) navbar.insertBefore(item, close);
    else navbar.append(item);
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-language-option]');
    if (!button) return;
    language = button.dataset.languageOption;
    localStorage.setItem('site-language', language);
    applyLanguage();
  });

  addLanguageSwitcher();
  applyLanguage();
  new MutationObserver(() => {
    addLanguageSwitcher();
    applyLanguage();
  }).observe(document.body, { childList: true, subtree: true });
})();
