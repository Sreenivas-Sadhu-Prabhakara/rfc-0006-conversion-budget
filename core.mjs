export function budget({ text, capacity = 32, initial = 'upper' } = {}) {
  if (typeof text !== 'string' || text.length > 2000) throw new RangeError('Use at most 2,000 characters.');
  if (!/^[A-Za-z0-9 .,!?\-\n]*$/.test(text)) throw new TypeError('Use A–Z, a–z, digits, spaces, newlines and . , ! ? - only. This toy alphabet has no other symbols.');
  if (!Number.isInteger(capacity) || capacity < 0 || capacity > 4000) throw new RangeError('Capacity must be an integer from 0 to 4,000 six-bit slots.');
  if (!['upper', 'lower'].includes(initial)) throw new TypeError('Initial case must be upper or lower.');
  let state = initial, required = 0, shifts = 0, used = 0, accepted = 0, stopped = false;
  const rows = [];
  for (const [index, character] of Array.from(text).entries()) {
    const next = /[A-Z]/.test(character) ? 'upper' : /[a-z]/.test(character) ? 'lower' : state;
    const shift = next !== state;
    const slots = shift ? 2 : 1;
    if (shift) shifts++;
    required += slots;
    const fits = !stopped && used + slots <= capacity;
    if (fits) { used += slots; accepted++; } else stopped = true;
    rows.push({ position: index + 1, character, shift: shift ? next : null, slots, cumulative: required, fits });
    state = next;
  }
  return { characters: text.length, networkBits: text.length * 8, required, shifts,
    destinationBits: required * 6, used, accepted, remaining: capacity - used,
    shortfall: Math.max(0, required - capacity), overflowAt: accepted < text.length ? accepted + 1 : null,
    acceptedText: text.slice(0, accepted), expansion: text.length ? required / text.length : 1, rows };
}
