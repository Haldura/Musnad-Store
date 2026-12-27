// Text pages: privacy, terms and "not found". Each entry is [Arabic, English]; sections are [heading, paragraph, when].
// when: true = only while the store accepts orders, false = only while it does not,
// 'claude' or 'web' = only on that host (see HOST in app.js), missing = always.
const PAGES = {
  privacy: {
    title: ['سياسة الخصوصية', 'Privacy policy'], date: ['آخر تحديث: 27 ديسمبر 2026', 'Last updated: December 27, 2026'],
    body: [
      [['باختصار', 'In short'], ['هذا الموقع لا يطلب بيانات بطاقتك أو حسابك البنكي، ولا يستخدم كوكيز تتبّع أو إعلانات أو أدوات إحصاء.', 'This site does not ask for your card or bank details, and it uses no tracking cookies, ads or analytics tools.']],
      [['ما يُحفظ في متصفحك', 'What is saved in your browser'], ['محتوى السلة، ومنه العبارات التي تكتبها على قطعتك، واللغة ومنطقة الشحن اللتان اخترتهما، وإغلاقك لتنبيه الخصوصية. تبقى هذه البيانات على جهازك، ولا يصلنا منها إلا ما ترسله أنت. لحذفها امسح بيانات الموقع من إعدادات المتصفح.', 'Your cart, including any phrase you write for a garment, the language and shipping region you chose, and whether you closed the privacy notice. This stays on your device, and only what you choose to send reaches us. To delete it, clear this site\'s data in your browser settings.']],
      [['الاستضافة', 'Hosting'], ['الصفحة مستضافة على منصة Claude التابعة لشركة Anthropic. قد تعالج المنصة بيانات تقنية مثل عنوان الإنترنت ونوع المتصفح وفق سياستها الخاصة، ولا نتحكم نحن في ذلك.', 'This page is hosted on Claude, a platform run by Anthropic. The platform may process technical data such as your IP address and browser type under its own policy, which we do not control.'], 'claude'],
      [['الاستضافة', 'Hosting'], ['الموقع مستضاف على GitHub Pages. قد تسجّل GitHub بيانات تقنية مثل عنوان الإنترنت لأغراض الأمان وفق سياستها الخاصة، ولا نتحكم نحن في ذلك.', 'This site is hosted on GitHub Pages. GitHub may log technical data such as your IP address for security, under its own policy, which we do not control.'], 'web'],
      [['الطلبات والدفع', 'Orders and payment'], ['المتجر نموذج تجريبي. زر إتمام الطلب لا يرسل طلبًا ولا يطلب بيانات دفع.', 'The store is a prototype. The order button sends no order and asks for no payment details.'], false],
      [['الطلب عبر واتساب', 'Ordering on WhatsApp'], ['عند الضغط على زر الإرسال يُفتح واتساب برسالة فيها محتوى سلتك. إذا أرسلتها، يصلنا رقمك وما تكتبه لنا، مثل اسمك وعنوانك، ونستخدمه لتجهيز طلبك وشحنه والتواصل معك بشأنه. يخضع واتساب لسياسة الخصوصية الخاصة به.', 'The send button opens WhatsApp with a message listing your cart. If you send it, we receive your number and what you write to us, such as your name and address, and we use it to prepare and ship your order and contact you about it. WhatsApp has its own privacy policy.'], true],
      [['الدفع', 'Payment'], ['يتم الدفع عبر Zelle من تطبيق بنكك، وليس داخل هذا الموقع.', 'You pay with Zelle from your own banking app, not on this site.'], true],
      [['التغييرات', 'Changes'], ['إذا تغيّرت طريقة تعاملنا مع البيانات، سنحدّث هذه الصفحة وتاريخها.', 'If the way we handle data changes, we will update this page and its date.']],
    ],
  },
  terms: {
    title: ['الشروط والأحكام', 'Terms and conditions'], date: ['آخر تحديث: 27 ديسمبر 2026', 'Last updated: December 27, 2026'],
    body: [
      [['متجر تجريبي', 'A prototype store'], ['هذا الموقع نموذج للعرض. لا يُعدّ أي شيء فيه عرضًا للبيع، ولا ينشأ عن استخدامه طلب أو عقد شراء أو خصم مالي.', 'This site is a demonstration. Nothing on it is an offer for sale, and using it creates no order, purchase contract or charge.'], false],
      [['الطلب والدفع', 'Orders and payment'], ['إرسال الطلب عبر واتساب طلب مبدئي. يصبح مؤكدًا بعد أن نؤكد لك التوفر والسعر النهائي والشحن. الدفع عبر Zelle بعد التأكيد، ونشحن بعد وصول المبلغ.', 'An order sent on WhatsApp is a request. It is confirmed once we confirm availability, the final price and shipping. You pay with Zelle after that, and we ship once the payment arrives.'], true],
      [['الاسترجاع', 'Returns'], ['إذا وصلك منتج فيه عيب أو خلل، راسلنا على واتساب مع صور توضحه. بعد التأكد من العيب نسترجع المنتج ونعيد لك المبلغ.', 'If your item arrives defective or damaged, message us on WhatsApp with photos of the problem. Once we confirm the defect, we take the item back and refund you.'], true],
      [['المنتجات والأسعار', 'Products and prices'], ['المنتجات والأسعار والكميات ورسوم الشحن عينات وقد تتغير. الصور مولّدة بالذكاء الاصطناعي لتوضيح الفكرة، وقد يختلف المنتج الفعلي عنها.', 'Products, prices, stock and shipping fees are samples and may change. Photos are AI-generated to show the idea, and an actual product may look different.'], false],
      [['المنتجات والصور', 'Products and photos'], ['قد تتغير الأسعار والكميات قبل تأكيد الطلب. بعض الصور مولّد بالذكاء الاصطناعي للتوضيح، وقد يختلف المنتج الفعلي عنها.', 'Prices and stock may change before your order is confirmed. Some photos are AI-generated for illustration, and the actual product may look different.'], true],
      [['التصاميم الخاصة', 'Custom designs'], ['أنت مسؤول عن العبارة التي تكتبها. لا تكتب نصًا مسيئًا أو مخالفًا للقانون أو مملوكًا لغيرك.', 'You are responsible for the phrase you write. Do not use text that is abusive, unlawful or owned by someone else.']],
      [['الشعار والمحتوى', 'Logo and content'], ['لا تستخدم اسم مُسند وشعاره وتصاميمه لأغراض تجارية دون إذن.', 'Do not use the Musnad name, logo or designs commercially without permission.']],
      [['قبل البيع الفعلي', 'Before real sales begin'], ['سننشر هنا شروط الدفع والشحن والإرجاع وبيانات التواصل قبل استقبال أي طلب حقيقي.', 'We will publish payment, shipping, return and contact details here before accepting any real order.'], false],
      [['التواصل', 'Contact'], ['واتساب: \u2066+1 661 866 5659\u2069', 'WhatsApp: +1 661 866 5659'], true],
    ],
  },
  missing: {
    title: ['هذه الصفحة غير موجودة', 'This page does not exist'], date: ['', ''],
    body: [[['', ''], ['ربما تغيّر الرابط أو كُتب خطأ. منتجاتنا كلها في صفحة المتجر.', 'The link may have changed or been mistyped. All our products are on the store page.']]],
  },
};
