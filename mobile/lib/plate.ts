// Extrai uma placa brasileira (padrão antigo AAA9999 ou Mercosul AAA9A99) de um
// texto bruto reconhecido por OCR, corrigindo confusões comuns entre letras e
// números (O/0, I/1, Z/2, S/5, B/8, G/6) posição a posição.
const OLD_PATTERN = [false, false, false, true, true, true, true];
const MERCOSUL_PATTERN = [false, false, false, true, false, true, true];
const OLD_RE = /^[A-Z]{3}[0-9]{4}$/;
const MERCOSUL_RE = /^[A-Z]{3}[0-9][A-Z][0-9]{2}$/;

const LETTER_TO_DIGIT: Record<string, string> = { O: '0', I: '1', Z: '2', S: '5', B: '8', G: '6' };
const DIGIT_TO_LETTER: Record<string, string> = { '0': 'O', '1': 'I', '2': 'Z', '5': 'S', '8': 'B', '6': 'G' };

function fix(chunk: string, wantDigit: boolean[]): string {
  return chunk
    .split('')
    .map((ch, idx) => {
      if (wantDigit[idx]) return /[0-9]/.test(ch) ? ch : LETTER_TO_DIGIT[ch] ?? ch;
      return /[A-Z]/.test(ch) ? ch : DIGIT_TO_LETTER[ch] ?? ch;
    })
    .join('');
}

export function extractPlateFromText(raw: string): string | null {
  const clean = (raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  for (let i = 0; i + 7 <= clean.length; i++) {
    const chunk = clean.slice(i, i + 7);
    const oldFixed = fix(chunk, OLD_PATTERN);
    if (OLD_RE.test(oldFixed)) return oldFixed;
    const mercosulFixed = fix(chunk, MERCOSUL_PATTERN);
    if (MERCOSUL_RE.test(mercosulFixed)) return mercosulFixed;
  }
  return null;
}

export function isValidPlate(value: string): boolean {
  const clean = value.toUpperCase().replace(/[^A-Z0-9]/g, '');
  return OLD_RE.test(clean) || MERCOSUL_RE.test(clean);
}
