// Illustrations: every product without a photo gets one of these drawings.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const safeTone = t => /^#[0-9a-f]{6}$/i.test(t) ? t : '#059669';
const isDark = h => { const n = parseInt(h.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 < 140; };

// The stained-glass window (qamariya) on the first screen.
function drawQamariya(el) {
  const cx = 300, cy = 372, cols = ['#e8b21d', '#c8202f', '#0f8f96', '#2456b8', '#2f8f4e', '#e6702a'];
  const pt = (r, a) => [(cx - r * Math.cos(a)).toFixed(1), (cy - r * Math.sin(a)).toFixed(1)].join(' ');
  let s = `<path d="M20 392V350A280 280 0 0 1 580 350V392Z" fill="#064e3b"/><path d="M32 384V352A268 268 0 0 1 568 352V384Z" fill="#fff"/>`;
  const ring = (r1, r2, n, off, petal) => {
    for (let i = 0; i < n; i++) {
      const g = .018 * 250 / r2, a = Math.PI * i / n + g, b = Math.PI * (i + 1) / n - g, m = (a + b) / 2;
      const d = petal ? `M${pt(r1, a)}L${pt(r2 - 26, a)}Q${pt(r2 + 4, a)} ${pt(r2, m)}Q${pt(r2 + 4, b)} ${pt(r2 - 26, b)}L${pt(r1, b)}Z`
        : `M${pt(r1, a)}L${pt(r2, a)}A${r2} ${r2} 0 0 1 ${pt(r2, b)}L${pt(r1, b)}A${r1} ${r1} 0 0 0 ${pt(r1, a)}Z`;
      const c = cols[(Math.min(i, n - 1 - i) + off) % cols.length];
      s += `<path d="${d}" fill="${c}"/>`;
      if (petal) s += `<path d="M${pt(r1 + 14, m)}L${pt(r2 - 30, m - .035)}L${pt(r2 - 14, m)}L${pt(r2 - 30, m + .035)}Z" fill="#fff" opacity=".45"/>`;
    }
  };
  ring(188, 258, 16, 0, true); ring(138, 178, 12, 2); ring(74, 128, 8, 4, true);
  s += `<path d="M${pt(62, 0)}A62 62 0 0 1 ${pt(62, Math.PI)}Z" fill="#e8b21d"/><path d="M${pt(38, 0)}A38 38 0 0 1 ${pt(38, Math.PI)}Z" fill="#fff3c4"/>`;
  s += `<rect x="6" y="384" width="588" height="20" fill="#fff"/><rect x="6" y="404" width="588" height="8" fill="#064e3b"/>`;
  for (let i = 0; i < 14; i++) s += `<path d="M${20 + i * 40} 456l20-26 20 26z" fill="none" stroke="#fff" stroke-width="5"/>`;
  el.innerHTML = s;
}

const ART = {
  honey: t => `<rect width="400" height="400" fill="#ffaa00"/><path d="M0 300h400v100H0z" fill="#e88f00"/><path d="M130 345l210 0 60 40v15H190z" fill="#b86a00"/>
<rect x="112" y="122" width="176" height="224" rx="26" fill="${t}"/><path d="M240 122h22a26 26 0 0 1 26 26v172a26 26 0 0 1-26 26h-22z" fill="#000" opacity=".2"/><rect x="126" y="142" width="12" height="180" rx="6" fill="#fff" opacity=".5"/>
<rect x="122" y="76" width="156" height="50" rx="8" fill="#fff"/><path d="M240 76h30a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8h-30z" fill="#d9cfc6"/>
<rect x="112" y="192" width="176" height="96" fill="#fff"/><path d="M200 208l27 16v32l-27 16-27-16v-32z" fill="${t}"/><path d="M200 222l15 9v18l-15 9-15-9v-18z" fill="#f3c64a"/>`,
  bowl: (t, bg, bits) => `<rect width="400" height="400" fill="${bg}"/><ellipse cx="225" cy="338" rx="150" ry="22" fill="#000" opacity=".22"/>${bits}
<path d="M56 214h288c0 76-58 124-144 124S56 290 56 214z" fill="#fff"/><path d="M344 214c0 76-58 124-144 124 60-14 96-58 100-124z" fill="#cfd8d6"/><path d="M66 238 88 262 110 238 132 262 154 238 176 262 198 238 220 262 242 238 264 262 286 238 308 262 332 238" fill="none" stroke="#0e6f76" stroke-width="7"/>`,
  raisins: t => { let b = ''; for (let i = 0; i < 46; i++) { const r = Math.floor(i / 11), x = 82 + (i % 11) * 24 + r * 9 - (r > 2 ? -30 : 0), y = 206 - r * 21 + (i * 7 % 9); if (Math.abs(x - 200) < 140 - r * 30) b += `<g transform="rotate(${i * 47 % 180} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="21" ry="12" fill="${t}"/><path d="M${x - 14} ${y - 3}q14-7 26 0" stroke="#fff" stroke-width="2.5" opacity=".4" fill="none"/></g>`; } return ART.bowl(t, isDark(t) ? '#ff5fb0' : '#064e3b', b); },
  almonds: t => { let b = ''; for (let i = 0; i < 40; i++) { const r = Math.floor(i / 9), x = 78 + (i % 9) * 31 + r * 8, y = 204 - r * 24 + (i * 5 % 9); if (Math.abs(x - 200) < 140 - r * 32) b += `<g transform="translate(${x} ${y}) rotate(${i * 53 % 180})"><path d="M-27 0Q-8-19 14-13 27-8 27 0 27 8 14 13-8 19-27 0z" fill="${t}"/><path d="M-20 0Q0-7 22 0M-14 5Q4 8 18 5" stroke="#5a2a0c" stroke-width="2" opacity=".55" fill="none"/></g>`; } return ART.bowl(t, '#10b981', b); },
  janbiya: t => `<rect width="400" height="400" fill="#a7f3d0"/><rect y="150" width="400" height="74" fill="${t}"/><path d="M0 162h400M0 212h400" stroke="#e8b21d" stroke-width="6"/><path d="${Array.from({ length: 11 }, (_, i) => `M${i * 40 - 10} 187l15-14 15 14-15 14z`).join('')}" fill="#e8b21d"/>
<path d="M196 150V262Q198 336 296 318" fill="none" stroke="#000" opacity=".18" stroke-width="62" stroke-linecap="round" transform="translate(12 12)"/>
<path d="M196 150V262Q198 336 296 318" fill="none" stroke="#174f37" stroke-width="60" stroke-linecap="round"/><path d="M184 156V264Q190 346 290 330" fill="none" stroke="#2f8b63" stroke-width="10" stroke-linecap="round"/>
<path d="M166 176h60M166 200h60M166 236h60" stroke="#dfe5e8" stroke-width="10"/><circle cx="302" cy="316" r="17" fill="#dfe5e8"/><circle cx="302" cy="316" r="7" fill="#8f9ba1"/>
<path d="M152 42q44 16 88 0l8 24q-32 10-34 34 2 24 24 38v18h-84v-18q22-14 24-38-2-24-34-34z" fill="#6b3a16"/><path d="M212 48q16-2 28-6l8 24q-32 10-34 34 2 24 24 38v18h-26z" fill="#42200a"/><circle cx="196" cy="68" r="11" fill="#f0c43c"/><circle cx="196" cy="132" r="11" fill="#f0c43c"/><path d="M150 146h92v14h-92z" fill="#dfe5e8"/>`,
  shawl: t => { let g = ''; for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) g += `<path d="M${100 + x * 43} ${98 + y * 45}l16-16 16 16-16 16z" fill="#fff" opacity="${(x + y) % 2 ? .9 : .45}"/>`; let f = ''; for (let i = 0; i < 20; i++) f += `<path d="M${84 + i * 12.4} 318v${26 + i % 2 * 8}" stroke="${t}" stroke-width="5" stroke-linecap="round"/>`; return `<rect width="400" height="400" fill="${isDark(t) ? '#ffc94d' : '#064e3b'}"/><path d="M92 74h248v256H92z" fill="#000" opacity=".15"/><rect x="78" y="56" width="248" height="262" fill="${t}"/><path d="M90 68h224v238H90z" fill="none" stroke="#fff" stroke-width="5"/>${g}<path d="M202 56h124v262H202z" fill="#000" opacity=".12"/>${f}`; },
  box: t => `<rect width="400" height="400" fill="${t}"/><path d="M90 160l110-46 110 46v136l-110 48-110-48z" fill="#d9a066"/><path d="M200 206l110-46v136l-110 48z" fill="#a86f38"/><path d="M90 160l110-46 110 46-110 46z" fill="#efc592"/><path d="M138 140l110 46v40l-22 9v-40l-110-46z" fill="#fff"/>`,
  wear: (t, hood, text, font, bare, logo) => {
    const ink = isDark(t) ? '#fff' : '#1b1b1b', L = String(text || '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 3);
    const len = Math.max(1, ...L.map(s => [...s].length)), fs = Math.min(hood ? 36 : 50, (hood ? 200 : 215) / len / .52, 116 / Math.max(1, L.length * 1.05)), y0 = (hood ? 226 : 196) - (L.length - 1) * fs * .6 + fs * .3;
    const tx = L.map((s, i) => `<text x="200" y="${(y0 + i * fs * 1.2).toFixed(1)}" text-anchor="middle" font-size="${fs.toFixed(1)}" fill="${ink}" style="font-family:'${esc(font)}','Noto Sans Old South Arabian','Reem Kufi',sans-serif">${esc(s)}</text>`).join('');
    const body = hood ? 'M142 92 82 118Q58 130 52 164L26 316 74 326 108 200V352H292V200L326 326 374 316 348 164Q342 130 318 118L258 92Q200 130 142 92Z' : 'M146 70 86 92 24 158 72 204 108 174V346H292V174L328 204 376 158 314 92 254 70Q200 116 146 70Z';
    return `${bare ? '' : `<rect width="400" height="400" fill="${isDark(t) ? '#ff8a3d' : '#ff5fb0'}"/>`}<path d="${body}" transform="translate(9 12)" fill="#000" opacity=".2"/><path d="${body}" fill="${t}"/>
<path d="M108 200V346M292 200V346" stroke="#000" opacity=".28" stroke-width="3"/>${hood ? `<path d="M138 94Q132 34 200 28 268 34 262 94 200 146 138 94Z" fill="${t}"/><path d="M158 92Q156 52 200 48 244 52 242 92 200 126 158 92Z" fill="#000" opacity=".42"/><path d="M184 118v32M216 118v32" stroke="${ink}" stroke-width="4" stroke-linecap="round"/><path d="M146 334 162 282H238L254 334Z" fill="#000" opacity=".16"/><path d="M108 336h184v16H108z" fill="#000" opacity=".2"/>` : `<path d="M146 70Q200 116 254 70L244 66Q200 98 156 66Z" fill="#000" opacity=".3"/>`}${logo ? `<image href="logo/full.png" x="${hood ? 160 : 152}" y="${hood ? 158 : 130}" width="${hood ? 80 : 96}" height="${hood ? 118 : 146}"/>` : tx}`;
  },
};
const artSvg = p => {
  const t = safeTone(p.tone), inner = p.art === 'tee' || p.art === 'hoodie' ? ART.wear(t, p.art === 'hoodie', p.print, p.font || 'Reem Kufi', p.bare, p.logo === true)
    : (['honey', 'raisins', 'almonds', 'janbiya', 'shawl'].includes(p.art) ? ART[p.art] : ART.box)(t);
  return `<svg viewBox="0 0 400 400" aria-hidden="true">${p.bare ? inner.replace(/^<rect width="400" height="400"[^>]*>(<path d="M0 300h400v100H0z"[^>]*>)?/, '') : inner}</svg>`;
};
