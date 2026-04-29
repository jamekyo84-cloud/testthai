/* -------------------------------------------------------------------- */
/* Thai Karaoke — demo glue code                                        */
/* -------------------------------------------------------------------- */
import {
  toKaraoke,
  convertThaiName,
  syllabify,
} from './thai-karaoke.js';

/* ----- helpers ---------------------------------------------------- */
const $ = (id) => document.getElementById(id);

function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove('show'), 1600);
}

async function copyText(value) {
  if (!value || value === '—') return;
  try {
    await navigator.clipboard.writeText(value);
    showToast('คัดลอกแล้ว');
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = value;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('คัดลอกแล้ว');
  }
}

/* ----- name converter -------------------------------------------- */
const fnInput = $('firstName');
const lnInput = $('lastName');
const outFirst = $('outFirst');
const outLast = $('outLast');
const outFull = $('outFull');

function updateName() {
  const first = fnInput.value;
  const last = lnInput.value;
  const r = convertThaiName(first || '', last || '');
  outFirst.textContent = r.karaoke.firstName || '—';
  outLast.textContent = r.karaoke.lastName || '—';
  outFull.textContent = r.karaoke.fullName || '—';
}

fnInput.addEventListener('input', updateName);
lnInput.addEventListener('input', updateName);

document.querySelectorAll('.chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    fnInput.value = btn.dataset.first || '';
    lnInput.value = btn.dataset.last || '';
    updateName();
    fnInput.focus();
  });
});

document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = $(btn.dataset.copy);
    if (target) copyText(target.textContent);
  });
});

/* ----- free-form text converter ---------------------------------- */
const textIn = $('textIn');
const textOut = $('textOut');
const syllRow = $('syllRow');

function currentTextOptions() {
  const sep = document.querySelector('input[name="sep"]:checked').value;
  const cap = document.querySelector('input[name="cap"]:checked').value;
  return { syllableSeparator: sep, capitalization: cap };
}

function updateText() {
  const value = textIn.value;
  const opts = currentTextOptions();
  textOut.value = toKaraoke(value, opts);
  renderSyllables(value);
}

function renderSyllables(value) {
  syllRow.innerHTML = '';
  if (!value || !value.trim()) {
    const placeholder = document.createElement('span');
    placeholder.className = 'muted';
    placeholder.textContent = 'พิมพ์ในช่องด้านบนเพื่อดูการตัดพยางค์';
    syllRow.appendChild(placeholder);
    return;
  }
  const tokens = value.split(/(\s+)/);
  for (const tok of tokens) {
    if (!tok) continue;
    if (/^\s+$/.test(tok)) {
      const sp = document.createElement('span');
      sp.style.width = '14px';
      syllRow.appendChild(sp);
      continue;
    }
    const isThai = [...tok].some(
      (c) => (c.codePointAt(0) ?? 0) >= 0x0e00 && (c.codePointAt(0) ?? 0) <= 0x0e7f
    );
    if (!isThai) {
      const pill = document.createElement('span');
      pill.className = 'syll-pill';
      pill.innerHTML = `<span class="syll-thai">${escapeHtml(tok)}</span><span class="syll-roman">${escapeHtml(tok)}</span>`;
      syllRow.appendChild(pill);
      continue;
    }
    const syllables = syllabify(tok);
    for (const s of syllables) {
      const pill = document.createElement('span');
      pill.className = 'syll-pill';
      pill.innerHTML =
        `<span class="syll-thai">${escapeHtml(s.thai)}</span>` +
        `<span class="syll-roman">${escapeHtml(s.roman || '∅')}</span>`;
      syllRow.appendChild(pill);
    }
  }
}

function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

textIn.addEventListener('input', updateText);
document
  .querySelectorAll('input[name="sep"], input[name="cap"]')
  .forEach((r) => r.addEventListener('change', updateText));

$('copyText').addEventListener('click', () => copyText(textOut.value));
$('clearText').addEventListener('click', () => {
  textIn.value = '';
  updateText();
  textIn.focus();
});

/* ----- prefill on first load ------------------------------------- */
window.addEventListener('DOMContentLoaded', () => {
  fnInput.value = 'สมชาย';
  lnInput.value = 'ใจดี';
  textIn.value = 'สวัสดี ครับ ผมชื่อ สมชาย ใจดี เบอร์ ๐๒-๑๒๓-๔๕๖๗';
  updateName();
  updateText();
});
