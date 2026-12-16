import { budget } from './core.mjs';
import './share.mjs';
const $ = id => document.getElementById(id);
function render() {
  try {
    const capacity = $('capacity').valueAsNumber;
    const r = budget({ text: $('text').value, capacity, initial: $('initial').value });
    $('error').textContent = ''; $('output').hidden = false;
    $('required').textContent = r.required; $('shifts').textContent = r.shifts;
    $('status').textContent = !r.characters ? 'Empty input: nothing to convert.' : r.overflowAt === null ?
      `All ${r.characters} characters fit. ${r.remaining} six-bit slots remain.` :
      `Stops before character ${r.overflowAt}. ${r.accepted} of ${r.characters} characters fit; full conversion needs ${r.shortfall} additional slots.`;
    $('comparison').textContent = `${r.networkBits} bits in the eight-bit-per-character transmission baseline. Full toy destination: ${r.destinationBits} bits (${r.required} × 6). ${r.characters ? `${r.expansion.toFixed(2)}× as many destination slots as characters.` : 'Expansion ratio is not meaningful for empty input.'}`;
    $('accepted').textContent = r.acceptedText || '(empty)';
    $('capacity-bar').style.width = `${capacity ? 100 * r.used / capacity : 0}%`;
    $('usage').textContent = `${r.used} / ${capacity} slots used by the accepted prefix; ${r.remaining} unused. A marker and its character must fit together.`;
    $('trace').replaceChildren(...r.rows.slice(0, 100).map(row => {
      const tr = document.createElement('tr');
      for (const value of [row.position, JSON.stringify(row.character), row.shift ? `→ ${row.shift}` : 'none', row.cumulative, row.fits ? 'yes' : 'no']) {
        const td = document.createElement('td'); td.textContent = value; tr.append(td);
      }
      return tr;
    }));
  } catch (error) { $('error').textContent = error.message; $('output').hidden = true; }
}
for (const id of ['text', 'capacity', 'initial']) $(id).addEventListener('input', render);
function example(text) { $('text').value = text; $('capacity').value = 6; $('initial').value = 'upper'; render(); }
$('example').addEventListener('click', () => example('aAaA'));
$('steady').addEventListener('click', () => example('AAAA'));
$('fit').addEventListener('click', () => {
  try { $('capacity').value = budget({ text: $('text').value, initial: $('initial').value, capacity: 4000 }).required; }
  catch { /* render reports validation errors without retaining previous output */ }
  render();
});
render();
