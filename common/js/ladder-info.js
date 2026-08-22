/* Sopānam — Ladder of Fall explainer (Bhagavad Gītā 2.62–63)
   Shared across the dashboard, day entry, and Clarity pages. */

const LADDER_INFO_RUNGS = [
  { n: 0, name: 'Equanimity', tag: 'The base state',
    text: 'No object has yet drawn the mind outward. This is <b>pure witnessing</b> — attention rests in itself, unentangled, before any perception has taken hold.' },
  { n: 1, name: 'Dhyāna', tag: 'Dwelling',
    text: 'The mind begins <b>repeatedly dwelling</b> on a sense object — turning it over, replaying it. Nothing has gone wrong yet; this is simply where every fall quietly begins.' },
  { n: 2, name: 'Saṅga', tag: 'Attachment forms',
    text: 'Dwelling ripens into <b>attachment</b>. The mind starts treating the object as something it needs — a subtle shift from noticing to needing.' },
  { n: 3, name: 'Kāma', tag: 'Desire arises',
    text: 'Attachment matures into <b>desire</b> — a longing to obtain, keep, or avoid the object. The mind is now oriented around getting its way.' },
  { n: 4, name: 'Krodha', tag: 'Anger, when desire is blocked',
    text: 'When desire meets an obstacle, it turns to <b>anger</b>. This is desire\'s own energy, redirected — anger rarely appears without a thwarted want beneath it.' },
  { n: 5, name: 'Sammoha', tag: 'Delusion clouds judgement',
    text: 'Anger clouds discrimination. <b>Delusion</b> sets in — right and wrong, wise and unwise, begin to blur together.' },
  { n: 6, name: 'Smṛti-vibhrama', tag: 'Right memory is lost',
    text: 'Delusion corrupts memory — not facts, but the memory of one\'s own values and learning. <b>Right recollection</b> of what one actually knows to be true is lost.' },
  { n: 7, name: 'Buddhi-nāśa', tag: 'The fall',
    text: 'Without memory of one\'s values, the <b>intellect</b> — the very faculty of discrimination — collapses. The Gītā\'s own words for this last step are direct: <i>buddhi-nāśāt praṇaśyati</i>, "with the destruction of the intellect, one is utterly lost."' },
];

function showLadderInfo() {
  const rungsHtml = LADDER_INFO_RUNGS.map(r => `
    <div class="li-rung">
      <div class="li-rung-head"><span class="li-n">${r.n}</span><b>${r.name}</b><span class="li-tag">${r.tag}</span></div>
      <p>${r.text}</p>
    </div>`).join('');

  document.getElementById('ladderInfoBody').innerHTML = `
    <p>Two verses of the Gītā trace an exact causal chain — not eight unrelated moods, but one thought,
    left unwatched, <b>unfolding step by step</b> into a fall. Each rung below is the natural continuation
    of the one above it.</p>
    <div class="li-rungs">${rungsHtml}</div>
    <div class="li-law">
      <h4>The governing Law: <i>as you think, so you become</i></h4>
      <p>This is the principle the Ladder makes visible. The fall is never a single event — it is a
      <b>direction of thought, sustained</b>. What begins as an innocent moment of dwelling, if left
      unattended, compounds on itself, rung by rung.</p>
      <p>And critically: <b>the descent is not linear</b>. The further down the ladder a thought is allowed
      to travel, the harder — and more costly — the climb back becomes. Someone who catches themselves at
      Dhyāna or Saṅga (rung 1–2) has to redirect a single thought. Someone who has fallen all the way to
      Buddhi-nāśa (rung 7) has lost the very faculty — discrimination — needed to even recognise that a fall
      has happened. <b>More effort is required, and it becomes more difficult</b>, the lower one goes.</p>
    </div>
    <div class="li-summary">
      <b>In short:</b> the aim of logging an incident here isn't to record how far a thought fell — it's to
      get faster at noticing it early. The earlier a dwelling thought is caught, the less effort equanimity
      costs to recover. Watched over weeks and months, this is what real steadiness looks like: not the
      absence of disturbance, but catching it sooner, and returning to rung 0 faster, each time.
    </div>`;
  openModal('ladderInfoModal');
}
