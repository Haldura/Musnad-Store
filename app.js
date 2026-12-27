{
const $ = id => document.getElementById(id);
// Where the page runs: 'claude' (shared database), 'dev' (your own computer) or 'web' (GitHub Pages or any other host).
// On the web, products and fees come only from products.json and store.json, and product management is off.
const HOST = window.claude?.use ? 'claude' : /^(localhost|127\.0\.0\.1)?$/.test(location.hostname) ? 'dev' : 'web';
const PHONE = '16618665659'; // the store's WhatsApp number, shown to customers
// Owner settings: accepting orders, custom garment prices, and shipping fee + free-shipping minimum
// inside California (ship, free) and for other states (shipOut, freeOut). Empty fee = agreed on WhatsApp.
let shop = { open: false, ship: null, free: null, shipOut: null, freeOut: null, tee: 35, hoodie: 62 };
const CATS = { honey: ['عسل', 'Honey'], raisins: ['زبيب', 'Raisins'], almonds: ['لوز', 'Almonds'], janbiya: ['جنابي', 'Janbiyas'], shawls: ['شيلان', 'Shawls'], apparel: ['ملابس', 'Apparel'], other: ['منتجات أخرى', 'More'] };
const ARTS = { honey: ['برطمان', 'Jar'], raisins: ['زبيب', 'Raisins'], almonds: ['لوز', 'Almonds'], janbiya: ['جنبية', 'Janbiya'], shawl: ['شال', 'Shawl'], tee: ['تيشيرت', 'T-shirt'], hoodie: ['هودي', 'Hoodie'], box: ['صندوق', 'Box'] };
const COLORS = [['#16181d', 'أسود', 'Black'], ['#f4f1ea', 'أبيض', 'White'], ['#7d2f1c', 'آجري', 'Brick'], ['#c9a13b', 'عسلي', 'Honey'], ['#23406e', 'كحلي', 'Navy'], ['#6b7075', 'رمادي', 'Gray']];
const PHRASES = ['اليمن\nالسعيد', 'أصل\nالعرب', 'لا بد من صنعا\nوإن طال السفر', 'حيّا بكم', 'عدن', 'حضرموت', 'تعز', 'Made of\nSana\'a'];
const FONTS = [['Reem Kufi', 'كوفي', 'Kufi'], ['Aref Ruqaa', 'رقعة', 'Ruqaa'], ['Lalezar', 'عريض', 'Bold'], ['musnad', 'مسند', 'Musnad']];
const SIZES = ['S', 'M', 'L', 'XL', '2XL'];
const T = {
  brand: ['مُسند', 'Musnad'], shop: ['المنتجات', 'Products'], design: ['صمّم قطعتك', 'Design your own'], cart: ['السلة', 'Cart'],
  h1: ['من اليمن إلى باب بيتك في أمريكا', 'From Yemen to your door in America'],
  lead: ['عسل وزبيب ولوز وجنابي وشيلان، وملابس تحمل عبارات يمنية تختارها أو تكتبها بنفسك.', 'Honey, raisins, almonds, janbiyas and shawls, plus clothing with Yemeni phrases you pick or write yourself.'],
  browse: ['تسوّق الآن', 'Shop now'], orDesign: ['أو صمّم قطعتك', 'Or design your own'], privacy: ['سياسة الخصوصية', 'Privacy policy'], terms: ['الشروط والأحكام', 'Terms and conditions'], sample: ['المنتجات والأسعار والصور هنا عينات للتجربة.', 'Products, prices and photos here are samples.'],
  piece: ['القطعة', 'Garment'], color: ['اللون', 'Color'], ready: ['عبارة جاهزة', 'Ready phrases'], own: ['أو اكتب عبارتك (حتى 3 أسطر)', 'Or write your own (up to 3 lines)'], font: ['الخط', 'Lettering'], size: ['المقاس', 'Size'],
  add: ['أضف للسلة', 'Add to cart'], admin: ['إدارة المنتجات', 'Manage products'], newp: ['إضافة منتج', 'Add product'], editp: ['تعديل المنتج', 'Edit product'],
  footOpen: ['الطلب عبر واتساب، والدفع بـZelle بعد تأكيد الطلب.', 'Order on WhatsApp and pay with Zelle once we confirm.'],
  foot: ['نموذج تجريبي: لا يستقبل دفعًا ولا طلبات حقيقية.', 'Prototype: it takes no payments or real orders.'],
  nAr: ['الاسم بالعربي', 'Arabic name'], nEn: ['الاسم بالإنجليزي', 'English name'], cat: ['القسم', 'Category'], look: ['الرسم المؤقت', 'Placeholder drawing'], pr: ['السعر بالدولار', 'Price (USD)'], st: ['الكمية المتوفرة', 'Stock'],
  dAr: ['الوصف بالعربي', 'Arabic description'], dEn: ['الوصف بالإنجليزي', 'English description'], szs: ['المقاسات (اختياري)', 'Sizes (optional)'], tone: ['اللون', 'Color'], prn: ['العبارة المطبوعة (للملابس)', 'Printed phrase (apparel)'],
  photo: ['صورة المنتج', 'Product photo'], rmimg: ['إزالة الصورة', 'Remove photo'], vis: ['ظاهر في المتجر', 'Visible in store'], save: ['حفظ', 'Save'], cancel: ['إلغاء', 'Cancel'],
  all: ['الكل', 'All'], search: ['ابحث عن منتج', 'Search products'], none: ['لا توجد منتجات مطابقة.', 'No matching products.'], wait: ['جارٍ تحميل المنتجات…', 'Loading products…'],
  out: ['نفد', 'Sold out'], left: ['متوفر', 'In stock'], hide: ['إخفاء', 'Hide'], show: ['إظهار', 'Show'], edit: ['تعديل', 'Edit'], del: ['حذف', 'Delete'], undo: ['تراجع', 'Undo'], hidden: ['مخفي', 'Hidden'],
  added: ['أضيف إلى السلة', 'Added to cart'], deleted: ['حُذف المنتج', 'Product deleted'], saved: ['تم الحفظ', 'Saved'], fail: ['تعذّر الحفظ. حاول مرة أخرى.', 'Could not save. Try again.'],
  empty: ['سلتك فارغة.', 'Your cart is empty.'], sub: ['المجموع', 'Subtotal'], ship: ['الشحن', 'Shipping'], free: ['مجاني', 'Free'], total: ['الإجمالي', 'Total'], pay: ['إتمام الطلب (تجريبي)', 'Place order (demo)'],
  done: ['تمت التجربة. لم يُرسل طلب ولم يُخصم أي مبلغ.', 'Demo complete. No order was sent and nothing was charged.'], tax: ['ضريبة المبيعات تُحسب لاحقًا حسب الولاية.', 'Sales tax will depend on the state.'],
  send: ['أرسل الطلب عبر واتساب', 'Send order on WhatsApp'], copy: ['نسخ نص الطلب', 'Copy order text'], copied: ['نُسخ نص الطلب', 'Order text copied'], noCopy: ['تعذّر النسخ', 'Could not copy'], clear: ['إفراغ السلة', 'Empty cart'],
  later: ['نحددها عند التأكيد', 'Confirmed with your order'], totalNo: ['الإجمالي قبل الشحن', 'Total before shipping'],
  how: ['نؤكد لك التوفر والتكلفة، ثم نرسل بيانات الدفع عبر Zelle. لا تدفع قبل التأكيد.', 'We confirm availability and cost, then send Zelle payment details. Do not pay before we confirm.'],
  sent: ['افتح واتساب واضغط إرسال ليصلنا طلبك. إن لم يُفتح، انسخ نص الطلب وأرسله إلى', 'Press send in WhatsApp so your order reaches us. If it did not open, copy the order text and send it to'],
  mHi: ['السلام عليكم، أريد طلب:', 'Hello, I would like to order:'], mName: ['الاسم', 'Name'], mZip: ['الولاية والرمز البريدي', 'State and ZIP code'], qty: ['الكمية', 'Qty'],
  setT: ['الطلبات والشحن', 'Orders and shipping'], sOpen: ['استقبال الطلبات عبر واتساب', 'Accept orders on WhatsApp'], sShip: ['رسوم الشحن داخل كاليفورنيا', 'Shipping fee in California'], sFree: ['شحن مجاني داخل كاليفورنيا من', 'Free shipping in California from'], sShipO: ['رسوم الشحن لباقي الولايات', 'Shipping fee, other states'], sFreeO: ['شحن مجاني لباقي الولايات من', 'Free shipping, other states from'],
  reg: ['أين نشحن طلبك؟', 'Where should we ship?'], ca: ['كاليفورنيا', 'California'], us: ['ولاية أخرى', 'Another state'], pickReg: ['اختر الولاية', 'Choose your state'], sTee: ['سعر تيشيرت التصميم الخاص', 'Custom T-shirt price'], sHoodie: ['سعر هودي التصميم الخاص', 'Custom hoodie price'],
  sHelp: ['اترك رسوم الشحن فارغة لتحددها لكل زبون في واتساب. لا تفعّل استقبال الطلبات قبل وضع أسعارك الحقيقية.', 'Leave the shipping fee empty to agree it with each customer on WhatsApp. Turn on orders only after entering your real prices.'], eNum: ['اكتب صفرًا أو أكثر، أو اترك الحقل فارغًا', 'Enter zero or more, or leave it empty'],
  custom: ['تصميم خاص', 'Custom design'], write: ['اكتب عبارة أولًا', 'Write a phrase first'], more: ['للشحن المجاني أضف', 'For free shipping add'],
  live: ['التعديلات تُحفظ وتظهر على كل أجهزتك.', 'Changes are saved and appear on all your devices.'], local: ['وضع محلي: التعديلات تُحفظ في هذا المتصفح فقط.', 'Local mode: changes are saved in this browser only.'], conn: ['جارٍ الاتصال بقاعدة البيانات…', 'Connecting to the database…'],
  read: ['سجّل الدخول بحساب صاحب المتجر لإدارة المنتجات.', 'Sign in as the store owner to manage products.'],
  notice: ['لا نستخدم كوكيز تتبّع. نحفظ السلة واللغة في متصفحك فقط.', 'We use no tracking cookies. Your cart and language are saved only in your browser.'], ok: ['حسنًا', 'OK'],
  eReq: ['اكتب الاسم', 'Enter a name'], ePrice: ['اكتب سعرًا أكبر من صفر', 'Enter a price above zero'], eStock: ['اكتب عددًا صحيحًا، صفر أو أكثر', 'Enter a whole number, zero or more'], eSizes: ['افصل المقاسات بفواصل، مثل S, M, L', 'Separate sizes with commas, like S, M, L'], eImg: ['اختر صورة PNG أو JPG أو WebP أصغر من 15 ميجابايت', 'Choose a PNG, JPG or WebP under 15 MB'], eLines: ['العبارة 3 أسطر كحد أقصى', 'Use 3 lines at most'],
  upg: ['جارٍ رفع الصورة…', 'Uploading photo…'], has: ['توجد صورة محفوظة. اختر ملفًا لاستبدالها.', 'A photo is saved. Choose a file to replace it.'], no: ['بدون صورة يظهر الرسم المؤقت.', 'Without a photo the drawing is shown.'], many: ['لا تتوفر كمية أكبر', 'No more in stock'], close: ['إغلاق', 'Close'], minus: ['إنقاص', 'Decrease'], plus: ['زيادة', 'Increase'],
};
const mem = { get(k, d) { try { return JSON.parse(localStorage.getItem('qm-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('qm-' + k, JSON.stringify(v)); } catch {} } };
let S = { lang: mem.get('lang', 0), cat: 'all', q: '', aq: '', cart: mem.get('cart', []), region: mem.get('region', null), form: null, st: { kind: 'hoodie', color: '#16181d', text: PHRASES[0], font: 'Reem Kufi', size: 'L' } };
let items = [], mode = 'wait', db = null, assets = null, view = null, size = null, undo = null, timer;
const t = k => T[k][S.lang], pick = a => a[S.lang], usd = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);
const name = p => (S.lang ? p.en : p.ar) || p.ar || p.en, desc = p => S.lang ? p.dEn : p.dAr;
const find = id => items.find(p => p.id === id);

// Arabic letters to Musnad, the ancient South Arabian script
const MUS = Object.fromEntries([...'هلحمقوشربتسكنخصفاعضجدغطزذيثظ'].map((c, i) => [c, String.fromCodePoint([0x10A60, 0x10A61, 0x10A62, 0x10A63, 0x10A64, 0x10A65, 0x10A66, 0x10A67, 0x10A68, 0x10A69, 0x10A6A, 0x10A6B, 0x10A6C, 0x10A6D, 0x10A6E, 0x10A70, 0x10A71, 0x10A72, 0x10A73, 0x10A74, 0x10A75, 0x10A76, 0x10A77, 0x10A78, 0x10A79, 0x10A7A, 0x10A7B, 0x10A7C][i])]));
const musnad = s => [...s.replace(/[\u064B-\u0652]/g, '').replace(/[أإآء]/g, 'ا').replace(/ة/g, 'ت').replace(/[ىئ]/g, 'ي').replace(/ؤ/g, 'و')].map(c => MUS[c] || c).join('');
const wear = s => ({ art: s.kind, tone: s.color, print: s.font === 'musnad' ? musnad(s.text) : s.text, font: s.font === 'musnad' ? 'Noto Sans Old South Arabian' : s.font });
// A product's img is a file in photos/, an uploaded asset id, or a data: URI (local mode)
const shipped = p => /^photos\/[\w-]+\.jpg$/.test(p.img || '');
const imgUrl = p => shipped(p) ? p.img : /^[\w-]+$/.test(p.img || '') ? '/_blob/' + p.img : /^data:image\/(jpeg|png|webp);/.test(p.img || '') ? p.img : '';
const pic = (p, sizes = '(max-width:600px) 50vw, 300px') => imgUrl(p) ? `<img src="${esc(imgUrl(p))}" ${shipped(p) ? `srcset="${p.img.replace('.jpg', '-s.jpg')} 540w, ${p.img} 1080w" sizes="${sizes}"` : ''} alt="${esc(name(p))}" loading="lazy">` : artSvg(p);
const opt = (g, v, label, on, extra = '') => `<button type="button" data-a="opt" data-g="${g}" data-v="${esc(v)}" aria-pressed="${on}" ${extra}>${label}</button>`;

function toast(m, act) { clearTimeout(timer); $('toast').innerHTML = `<span>${esc(m)}</span>${act ? `<button data-a="undo">${t('undo')}</button>` : ''}`; $('toast').hidden = false; if ($('toast').showPopover) { $('toast').hidePopover(); $('toast').showPopover(); } /* above open dialogs */ timer = setTimeout(() => { $('toast').hidden = true; }, act ? 8000 : 3000); }

// Category tiles: [background matching the photo's top edge, photo]
const TILES = { honey: ['#fdba02', 'sidr-honey'], raisins: ['#fa5a95', 'black-raisins'], almonds: ['#fece36', 'khawlani-almonds'], janbiya: ['#b1d6ce', 'janbiya-display'], shawls: ['#fdd342', 'sanaani-shawl'], apparel: ['#fd8232', 'musnad-logo-hoodie'] };
function drawTiles() { $('tiles').innerHTML = Object.entries(TILES).map(([c, [bg, photo]]) => `<button data-a="goCat" data-v="${c}" style="--c:${bg}"><span>${pick(CATS[c])}</span><img src="photos/${photo}-s.jpg" alt="" width="540" height="540"></button>`).join(''); }
function drawShop() {
  $('chips').innerHTML = ['all', ...Object.keys(CATS).filter(c => items.some(p => p.cat === c && p.active))].map(c => `<button data-a="cat" data-v="${c}" aria-pressed="${S.cat === c}">${c === 'all' ? t('all') : pick(CATS[c])}</button>`).join('');
  const q = S.q.trim().toLowerCase(), L = items.filter(p => p.active && (S.cat === 'all' || p.cat === S.cat) && (!q || [p.ar, p.en, p.dAr, p.dEn].join(' ').toLowerCase().includes(q)));
  $('grid').innerHTML = L.map(p => `<article class="card"><button class="pic" data-a="open" data-id="${esc(p.id)}" aria-label="${esc(name(p))}">${pic(p)}</button><h3>${esc(name(p))}</h3><div class="row"><span class="price">${usd(p.price)}</span><button class="btn" data-a="quick" data-id="${esc(p.id)}" ${p.stock > 0 ? '' : 'disabled'}>${p.stock > 0 ? t('add') : t('out')}</button></div></article>`).join('') || `<p class="empty">${mode === 'wait' ? t('wait') : t('none')}</p>`;
}
function drawAdmin() {
  $('amode').textContent = t({ live: 'live', local: 'local', wait: 'conn', read: 'read' }[mode]);
  const can = mode === 'live' || mode === 'local'; // visitors who are not signed in only browse
  $('sf').hidden = !can;
  $('newB').hidden = $('aq').hidden = $('alist').hidden = mode === 'read'; $('flink').hidden = !can;
  const q = S.aq.trim().toLowerCase();
  $('alist').innerHTML = items.filter(p => !q || (p.ar + ' ' + p.en).toLowerCase().includes(q)).map(p => `<div class="ar ${p.active ? '' : 'off'}"><div class="pic">${pic(p, '72px')}</div><div class="nm"><b>${esc(name(p))}</b><span class="note">${esc(pick(CATS[p.cat] || CATS.other))}، ${t('left')}: ${Number(p.stock)}${p.active ? '' : '، ' + t('hidden')}</span></div><span class="price">${usd(p.price)}</span><div class="act">${['edit', 'toggle', 'del'].map(a => `<button class="btn line ${a === 'del' ? 'danger' : ''}" data-a="${a}" data-id="${esc(p.id)}">${a === 'toggle' ? t(p.active ? 'hide' : 'show') : t(a)}</button>`).join('')}</div></div>`).join('').replaceAll('، ', S.lang ? ', ' : '، ') || `<p class="empty">${mode === 'wait' ? t('wait') : t('none')}</p>`;
}
function drawStudio(all = true) {
  const s = S.st;
  $('prev').innerHTML = artSvg({ ...wear(s), bare: true }); $('sprice').textContent = usd(shop[s.kind]);
  if (!all) return;
  $('oKind').innerHTML = ['tee', 'hoodie'].map(k => opt('kind', k, pick(ARTS[k]), s.kind === k)).join('');
  $('oColor').innerHTML = COLORS.map(c => opt('color', c[0], '', s.color === c[0], `class="sw" style="background:${c[0]}" aria-label="${c[S.lang + 1]}" title="${c[S.lang + 1]}"`)).join('');
  $('oPhrase').innerHTML = PHRASES.map(p => opt('text', p, esc(p.replace('\n', ' ')), s.text === p)).join('');
  $('oFont').innerHTML = FONTS.map(f => opt('font', f[0], f[S.lang + 1], s.font === f[0])).join('');
  $('oSize').innerHTML = SIZES.map(z => opt('size', z, z, s.size === z)).join('');
  if ($('stext').value !== s.text) $('stext').value = s.text;
}
const line = c => c.st ? { ...wear(c.st), ar: T.custom[0], en: T.custom[1], price: shop[c.st.kind], stock: 99 } : find(c.id);
// The order as a WhatsApp message, in the customer's language
function orderText(L, sub, ship) {
  const rows = L.map(({ c, p }, i) => {
    const o = c.st ? [pick(ARTS[c.st.kind]), COLORS.find(x => x[0] === c.st.color)?.[S.lang + 1], FONTS.find(f => f[0] === c.st.font)?.[S.lang + 1], `"${c.st.text.replace(/\n/g, ' / ')}"`] : [];
    return `${i + 1}. ${[name(p), ...o, c.size && `${t('size')} ${c.size}`, `${t('qty')} ${c.n}`, usd(p.price * c.n)].filter(Boolean).join(' - ')}`;
  });
  return [t('mHi'), '', ...rows, '', `${t('ship')}${S.region ? ` (${t(S.region)})` : ''}: ${ship === null ? t('later') : ship ? usd(ship) : t('free')}`, `${t(ship === null ? 'totalNo' : 'total')}: ${usd(sub + (ship || 0))}`, '', `${t('mName')}: `, `${t('mZip')}: `].join('\n');
}
let order = '', opened = false; // message for the current cart; whether its WhatsApp link was pressed
function drawCart() {
  mem.set('cart', S.cart);
  const L = S.cart.map((c, i) => ({ c, i, p: line(c) })).filter(x => x.p && (x.c.st || x.p.active)), sub = L.reduce((a, x) => a + x.p.price * x.c.n, 0), zones = shop.ship !== null || shop.shipOut !== null, need = zones && !S.region;
  const [fee, free] = !S.region ? [null, null] : S.region === 'ca' ? [shop.ship, shop.free] : [shop.shipOut, shop.freeOut], ship = fee === null ? null : free !== null && sub >= free ? 0 : fee;
  order = orderText(L, sub, ship);
  $('cartN').textContent = L.reduce((a, x) => a + x.c.n, 0);
  $('cd').innerHTML = `<button class="x" data-a="close" aria-label="${t('close')}">×</button><div class="in"><h2>${t('cart')}</h2>${L.map(({ c, i, p }) => `<div class="li"><div class="pic">${pic(p, '84px')}</div><div><b>${esc(name(p))}</b><div class="note">${esc([c.st && c.st.text.replace(/\n/g, ' '), c.size].filter(Boolean).join(' · '))}</div><div class="qty"><button data-a="qty" data-i="${i}" data-d="-1" aria-label="${t('minus')}">−</button><span>${c.n}</span><button data-a="qty" data-i="${i}" data-d="1" aria-label="${t('plus')}" ${c.n >= p.stock ? 'disabled' : ''}>+</button></div></div><b>${usd(p.price * c.n)}</b></div>`).join('') || `<p class="empty">${t('empty')}</p>`}
${L.length ? `<div class="sumr">${zones ? `<b id="regL">${t('reg')}</b><div class="opts" role="group" aria-labelledby="regL">${['ca', 'us'].map(r => opt('region', r, t(r), S.region === r)).join('')}</div>` : ''}<div><span>${t('sub')}</span><span>${usd(sub)}</span></div><div><span>${t('ship')}</span><span>${need ? t('pickReg') : ship === null ? t('later') : ship ? usd(ship) : t('free')}</span></div>${ship && free !== null ? `<p class="note">${t('more')} ${usd(free - sub)}</p>` : ''}<div class="tot"><span>${t(ship === null ? 'totalNo' : 'total')}</span><span>${usd(sub + (ship || 0))}</span></div>${shop.open ? checkout(need) : `<p class="note">${t('tax')}</p><button class="btn" data-a="pay">${t('pay')}</button>`}</div>` : ''}</div>`;
}
const checkout = need => need ? `<p class="note">${t('how')}</p><button class="btn send" data-a="needReg">${t('send')}</button>` : `<p class="note">${t(opened ? 'sent' : 'how')}${opened ? ` <bdi dir="ltr">+1 661 866 5659</bdi>` : ''}</p><a class="btn send" data-a="sent" target="_blank" rel="noopener" href="https://wa.me/${PHONE}?text=${encodeURIComponent(order).replace(/'/g, '%27')}">${t('send')}</a>${opened ? `<button class="btn line" data-a="copy">${t('copy')}</button><button class="btn line" data-a="clear">${t('clear')}</button>` : ''}`;
function drawProduct() {
  const p = find(view); if (!p) { $('pd').close(); return; }
  if (p.sizes?.length && !p.sizes.includes(size)) size = p.sizes.includes('L') ? 'L' : p.sizes[0];
  $('pd').innerHTML = `<button class="x" data-a="close" aria-label="${t('close')}">×</button><div class="in"><div class="pic">${pic(p, '(max-width:620px) 100vw, 480px')}</div><div class="txt"><h2>${esc(name(p))}</h2><span class="price">${usd(p.price)}</span><p>${esc(desc(p))}</p>${p.sizes?.length ? `<div class="opts">${p.sizes.map(z => opt('psize', z, esc(z), z === size)).join('')}</div>` : ''}<p class="note">${p.stock > 0 ? t('left') + ': ' + Number(p.stock) : t('out')}</p><button class="btn" data-a="add" data-id="${esc(p.id)}" ${p.stock > 0 ? '' : 'disabled'}>${t('add')}</button></div></div>`;
}
function drawAll() {
  document.documentElement.lang = S.lang ? 'en' : 'ar'; document.documentElement.dir = S.lang ? 'ltr' : 'rtl';
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
  $('foot').textContent = t(shop.open ? 'footOpen' : 'foot'); $('sample').hidden = shop.open;
  $('lang').textContent = S.lang ? 'العربية' : 'English';
  for (const i of ['q', 'aq']) { $(i).placeholder = t('search'); $(i).setAttribute('aria-label', t('search')); if ($(i).value !== S[i]) $(i).value = S[i]; }
  const fill = (id, o) => { const v = $(id).value; $(id).innerHTML = Object.entries(o).map(([k, a]) => `<option value="${k}">${pick(a)}</option>`).join(''); if (v) $(id).value = v; };
  drawTiles(); fill('f-cat', CATS); fill('f-art', ARTS);
  drawShop(); drawAdmin(); drawStudio(); drawCart(); route();
}
// Views: the store (with its sections), product management, and the text pages. An unknown address gets "not found".
let shown = null;
function route() {
  const h = location.hash.slice(1), store = ['', 'home', 'store', 'shop', 'design'].includes(h) || h.startsWith('comment-');
  const v = store ? 'store' : h === 'manage' && HOST !== 'web' ? 'admin' : 'page', key = v === 'page' ? (Object.hasOwn(PAGES, h) ? h : 'missing') : v;
  for (const id of ['store', 'admin', 'page']) $(id).hidden = id !== v;
  if (v === 'page') {
    const p = PAGES[key];
    $('page').innerHTML = `<h1>${pick(p.title)}</h1>${pick(p.date) ? `<p class="note">${pick(p.date)}</p>` : ''}${p.body.filter(x => x[2] === undefined || x[2] === shop.open || x[2] === HOST).map(([a, b]) => `${pick(a) ? `<h2>${pick(a)}</h2>` : ''}<p>${pick(b)}</p>`).join('')}<a class="btn" href="#shop">${t('browse')}</a>`;
  }
  document.title = (v === 'store' ? '' : (v === 'admin' ? t('admin') : pick(PAGES[key].title)) + ' | ') + (S.lang ? 'Musnad store' : 'متجر مُسند');
  if (key !== shown) { const first = shown === null; shown = key; if (v !== 'store' || h === 'home') scrollTo(0, 0); else if (h && !first || ['shop', 'design'].includes(h)) $(h)?.scrollIntoView(); } else if (h === 'home') scrollTo(0, 0);
}

// Saving: the shared database when published, this browser when opened locally
async function put(p) {
  if (mode === 'live') { const { id, ...d } = p; await db.doc('products/' + id).set(d); }
  else if (mode === 'local') { setItems([...items.filter(x => x.id !== p.id), p]); mem.set('products', items); }
  else throw new Error('not connected');
}
async function drop(id) {
  if (mode === 'live') await db.doc('products/' + id).delete();
  else if (mode === 'local') { setItems(items.filter(x => x.id !== id)); mem.set('products', items); }
  else throw new Error('not connected');
}
// Settings come from store.json, then from the database when it answers
const num = v => v === null || v === undefined || v === '' || !(+v >= 0) ? null : +v;
function setShop(d) { shop = { open: d.open === true, ship: num(d.ship), free: num(d.free), shipOut: num(d.shipOut), freeOut: num(d.freeOut), tee: num(d.tee) || 35, hoodie: num(d.hoodie) || 62 }; if (!dirty) fillSet(shop); drawAll(); }
let dirty = false; // the owner is editing the settings form
const SF = ['ship', 'free', 'shipOut', 'freeOut', 'tee', 'hoodie'];
const fillSet = v => { $('s-open').checked = v.open; for (const k of SF) $('s-' + k).value = v[k] ?? ''; };
const readSet = () => ({ open: $('s-open').checked, ...Object.fromEntries(SF.map(k => [k, $('s-' + k).value])) });
function setItems(a) { items = a.map(p => ({ ...p, price: +p.price || 0, stock: +p.stock || 0, sizes: Array.isArray(p.sizes) ? p.sizes : [] })).sort((x, y) => (x.order || 0) - (y.order || 0)); drawShop(); drawAdmin(); drawCart(); if ($('pd').open) drawProduct(); }
const attempt = async (f, ok, act) => { try { await f(); if (ok) toast(ok, act); return true; } catch (e) { console.error(e); toast(t('fail')); return false; } };

function addTo(c) {
  const same = S.cart.find(x => x.id === c.id && x.size === c.size && JSON.stringify(x.st) === JSON.stringify(c.st)), max = line(c)?.stock ?? 0;
  if (same && same.n >= max) return toast(t('many'));
  opened = false;
  if (same) same.n++; else S.cart.push({ ...c, n: 1 });
  drawCart(); toast(t('added'));
}

const F = ['ar', 'en', 'cat', 'art', 'price', 'stock', 'dAr', 'dEn', 'sizes', 'tone', 'print', 'active'];
const readForm = () => Object.fromEntries(F.map(k => [k, k === 'active' ? $('f-active').checked : $('f-' + k).value]));
function openForm(p, vals) {
  S.form = { id: p?.id || null, img: vals ? vals.img : p?.img || '' };
  const v = vals || { ar: '', en: '', cat: 'other', art: 'box', price: '', stock: 10, dAr: '', dEn: '', tone: '#059669', print: '', active: true, ...p, sizes: (p?.sizes || []).join(', ') };
  for (const k of F) if (k === 'active') $('f-active').checked = v.active; else $('f-' + k).value = v[k] ?? '';
  $('f-img').value = ''; document.querySelectorAll('#pf [aria-invalid]').forEach(e => setErr(e.id, '')); $('ftitle').textContent = t(p ? 'editp' : 'newp'); formImg();
  $('upl').hidden = mode === 'live' && !assets; $('fd').showModal();
}
function formImg() { $('imgs').textContent = t(S.form.img ? 'has' : 'no'); $('rmimg').hidden = !S.form.img; }
async function shrink(file) {
  const b = await createImageBitmap(file), k = Math.min(1, 1000 / Math.max(b.width, b.height)), c = document.createElement('canvas');
  c.width = b.width * k; c.height = b.height * k; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(b, 0, 0, c.width, c.height); return c;
}

// Form checks, shown under each field in the page's language
function setErr(id, m) {
  const e = $(id); if (!e) return; let s = $(id + '-e');
  if (!m) { e.removeAttribute('aria-invalid'); e.removeAttribute('aria-describedby'); s?.remove(); return; }
  if (!s) { s = document.createElement('span'); s.id = id + '-e'; s.className = 'err'; e.after(s); }
  s.textContent = m; e.setAttribute('aria-invalid', 'true'); e.setAttribute('aria-describedby', s.id);
}
function checkForm() {
  const v = readForm(), z = v.sizes.split(/[,،]/).map(s => s.trim()).filter(Boolean), file = $('f-img').files[0];
  const bad = { 'f-ar': !v.ar.trim() && 'eReq', 'f-en': !v.en.trim() && 'eReq', 'f-price': !(+v.price > 0) && 'ePrice', 'f-stock': !(v.stock !== '' && Number.isInteger(+v.stock) && +v.stock >= 0) && 'eStock',
    'f-sizes': (z.length > 12 || z.some(s => s.length > 8)) && 'eSizes', 'f-img': file && (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 15e6) && 'eImg' };
  for (const id in bad) setErr(id, bad[id] ? t(bad[id]) : '');
  const first = Object.keys(bad).find(id => bad[id]); if (first) $(first).focus(); return !first;
}

const A = {
  okNotice() { mem.set('notice', 1); $('notice').hidden = true; },
  lang() { S.lang = S.lang ? 0 : 1; mem.set('lang', S.lang); drawAll(); },
  cart() { drawCart(); $('cd').showModal(); },
  close(b) { b.closest('dialog').close(); },
  cat(b) { S.cat = b.dataset.v; drawShop(); },
  goCat(b) { S.cat = b.dataset.v; S.q = $('q').value = ''; drawShop(); $('shop').scrollIntoView(); },
  open(b) { view = b.dataset.id; drawProduct(); $('pd').showModal(); },
  quick(b) { const p = find(b.dataset.id); if (p.sizes.length) A.open(b); else addTo({ id: p.id }); },
  add(b) { const p = find(b.dataset.id); $('pd').close(); addTo({ id: p.id, ...(p.sizes.length ? { size } : {}) }); },
  opt(b) { const { g, v } = b.dataset; if (g === 'psize') { size = v; drawProduct(); } else if (g === 'region') { S.region = v; mem.set('region', v); drawCart(); } else { S.st[g] = v; drawStudio(); } document.querySelector(`[data-g="${g}"][data-v="${CSS.escape(v)}"]`)?.focus({ preventScroll: true }); },
  addCustom() { if (!S.st.text.trim()) { toast(t('write')); $('stext').focus(); return; } if (S.st.text.trim().split('\n').length > 3) { toast(t('eLines')); $('stext').focus(); return; } addTo({ id: 'custom', size: S.st.size, st: { kind: S.st.kind, color: S.st.color, text: S.st.text.trim(), font: S.st.font } }); },
  qty(b) { const c = S.cart[b.dataset.i]; c.n += +b.dataset.d; if (c.n < 1) S.cart.splice(b.dataset.i, 1); drawCart(); },
  needReg() { toast(t('pickReg')); document.querySelector('[data-g=region]')?.focus(); },
  sent() { opened = true; setTimeout(drawCart, 400); }, // the link itself opens WhatsApp; we cannot tell if the message was sent
  async copy() { try { await navigator.clipboard.writeText(order); toast(t('copied')); } catch { toast(t('noCopy')); } },
  clear() { S.cart = []; opened = false; drawCart(); },
  pay() { S.cart = []; drawCart(); $('cd').close(); toast(t('done')); },
  new() { openForm(null); },
  edit(b) { openForm(find(b.dataset.id)); },
  toggle(b) { const p = find(b.dataset.id); attempt(() => put({ ...p, active: !p.active }), t('saved')); },
  async del(b) { const p = find(b.dataset.id); b.disabled = true; undo = p; if (!await attempt(() => drop(p.id), t('deleted'), true)) b.disabled = false; },
  undo() { if (undo) { attempt(() => put(undo), t('saved')); undo = null; } },
  rmimg() { S.form.img = ''; $('f-img').value = ''; formImg(); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) A[b.dataset.a](b); else if (e.target.tagName === 'DIALOG' && e.target.id !== 'fd') e.target.close(); });
$('q').oninput = e => { S.q = e.target.value; drawShop(); };
$('aq').oninput = e => { S.aq = e.target.value; drawAdmin(); };
$('stext').oninput = e => { S.st.text = e.target.value; drawStudio(false); $('oPhrase').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === S.st.text)); };
$('fd').onclose = () => { S.form = null; };
$('pf').onsubmit = async e => {
  e.preventDefault(); if (!checkForm()) return; const f = S.form, v = readForm(), old = f.id && find(f.id), file = $('f-img').files[0]; $('fsave').disabled = true;
  const ok = await attempt(async () => {
    let img = f.img;
    if (file) {
      $('imgs').textContent = t('upg'); const c = await shrink(file);
      img = mode === 'live' ? (await assets.upload(await new Promise(r => c.toBlob(r, 'image/jpeg', .85)))).id : c.toDataURL('image/jpeg', .7);
    }
    await put({ ...(old || {}), ...v, id: f.id || 'p' + Date.now().toString(36), order: old?.order ?? Math.max(0, ...items.map(p => p.order || 0)) + 1, price: +v.price, stock: Math.floor(+v.stock), sizes: v.sizes.split(/[,،]/).map(s => s.trim()).filter(Boolean), img });
  }, t('saved'));
  $('fsave').disabled = false; if (ok) $('fd').close(); else if (S.form) formImg();
};
$('sf').oninput = e => { dirty = true; setErr(e.target.id, ''); };
$('sf').onsubmit = async e => {
  e.preventDefault(); const v = readSet(); let bad = null;
  for (const k of SF) { const x = $('s-' + k), need = k === 'tee' || k === 'hoodie', no = !x.validity.valid || (need ? !(+v[k] > 0) : v[k] !== '' && !(+v[k] >= 0)); setErr('s-' + k, no ? t(need ? 'ePrice' : 'eNum') : ''); if (no) bad ??= x; }
  if (bad) return bad.focus();
  const d = { open: v.open, ...Object.fromEntries(SF.map(k => [k, num(v[k])])) }; $('ssave').disabled = true;
  if (await attempt(async () => { if (mode === 'live') await db.doc('settings/store').set(d); else if (mode === 'local') mem.set('shop', d); else throw new Error('not connected'); }, t('saved'))) { dirty = false; setShop(d); }
  $('ssave').disabled = false;
};
addEventListener('hashchange', route);
$('pf').oninput = e => setErr(e.target.id, '');

async function connect() {
  const local = async () => {
    if (mode !== 'wait') return;
    const saved = mem.get('products', null) || await fetch('products.json').then(r => r.json()).catch(() => []);
    if (mode === 'wait') { mode = 'local'; setItems(saved); }
  };
  const sample = () => fetch('products.json').then(r => r.json()).catch(() => []);
  setShop({ ...await fetch('store.json').then(r => r.json()).catch(() => ({})), ...(HOST === 'dev' ? mem.get('shop', {}) : {}) });
  if (HOST === 'web') { mode = 'read'; return setItems(await sample()); }
  if (HOST === 'dev') return local();
  const slow = setTimeout(async () => { if (!items.length) { const a = await sample(); if (mode === 'wait' && !items.length) setItems(a); } }, 1500); // view only until the database answers
  window.claude.use('assets').then(a => { assets = a; }).catch(() => {});
  db = await window.claude.use('db').catch(() => null);
  if (!db) { clearTimeout(slow); mode = 'read'; setItems(items.length ? items : await sample()); return; }
  db.doc('settings/store').onSnapshot(s => { if (s.exists) setShop(s.data()); }, console.error);
  db.collection('products').onSnapshot(s => {
    if (s.metadata?.fromCache && !s.docs.length) return;
    clearTimeout(slow); mode = 'live'; setItems(s.docs.map(d => ({ ...d.data(), id: d.id })));
  }, err => { console.error(err); clearTimeout(slow); toast(t('fail')); });
}
function start(d) {
  if (d?.st) { const { set, ...rest } = d; S = { ...S, ...rest, form: null }; }
  drawQamariya($('qam')); drawAll(); $('notice').hidden = !!mem.get('notice', 0); connect();
  if (d?.set) { fillSet(d.set); dirty = true; }
  if (d?.form) openForm(d.form.id ? { id: d.form.id } : null, d.form);
  window.claude?.hot?.snapshot?.(() => ({ ...S, ...(dirty ? { set: readSet() } : {}), form: S.form && { ...readForm(), ...S.form } }));
}
const hot = window.claude?.hot; hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
}
