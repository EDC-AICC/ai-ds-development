/* How a typed answer is compared with the accepted ones in {% answer %}.
   Only text in, true or false out; nothing here touches the page. */

/* "$1,840.00" and "1840" are the same answer; so are "Completed." and
   "completed". */
export function norm(s) {
  return String(s).toLowerCase().trim().replace(/\s+/g, " ")
    .replace(/^["'$]+/, "").replace(/["'.]+$/, "").replace(/(\d),(?=\d{3}(\D|$))/g, "$1");
}

/* The whole of what was typed against one accepted answer. */
export function same(a, b) {
  a = norm(a); b = norm(b);
  if (a === b) return true;
  return a !== "" && b !== "" && !isNaN(a) && !isNaN(b) && Number(a) === Number(b);
}

/* The one number in what was typed, so "3000 dollars", "$3,000 a week",
   "3k" and "two contracts" are read as 3000, 3000, 3000 and 2. null when
   there is no number, or more than one ("2 of the 6"). */
const WORDS = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
const MULTIPLIERS = { k: 1e3, thousand: 1e3, million: 1e6 };
function theNumber(s) {
  const text = norm(s).replace(/[a-z]+/g, (w) => (Object.hasOwn(WORDS, w) ? String(WORDS[w]) : w));
  const pattern = /(^|[^a-z0-9.])(-?\d+(?:\.\d+)?)(?:\s*(k|thousand|million)(?![a-z]))?/g;
  const found = [];
  for (const m of text.matchAll(pattern)) {
    const n = Number(m[2]) * (m[3] ? MULTIPLIERS[m[3]] : 1);
    if (!found.includes(n)) found.push(n);
  }
  return found.length === 1 ? found[0] : null;
}

/* The number in what was typed against an accepted answer that is a number.
   An accepted answer in words ("Clinic B") is only ever compared whole. */
export function sameNumber(expected, typed) {
  expected = norm(expected);
  if (expected === "" || isNaN(expected)) return false;
  const n = theNumber(typed);
  return n !== null && n === Number(expected);
}
