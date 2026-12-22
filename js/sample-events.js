// ── The sample news board ────────────────────────────────────
// Questline has no company behind it, so its events are examples. They used to
// carry fixed dates, and once those passed the board said "Now live" and
// "Window closed" on one card. Here each window is worked out from today, and
// its status, words and countdown all come from that one window.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const day = (d) => `${MONTHS[d.getMonth()]} ${d.getDate()}`;

/**
 * The window that is open today or opens next, for an event that repeats every
 * quarter. `from` and `to` are [months after the quarter starts, day]; a
 * negative month is before it. Also names the quarter the window belongs to.
 */
export function quarterWindow(from, to, today = new Date()) {
  const now = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const first = Math.floor(now.getMonth() / 3) * 3;
  for (const step of [0, 3, 6]) {
    const start = new Date(now.getFullYear(), first + step + from[0], from[1]);
    const end = new Date(now.getFullYear(), first + step + to[0], to[1]);
    if (end >= now) {
      const quarter = new Date(now.getFullYear(), first + step, 1);
      return { live: start <= now, start: iso(start), end: iso(end), period: `${day(start)} to ${day(end)}`, opens: day(start), quarter: `Q${quarter.getMonth() / 3 + 1}` };
    }
  }
  return null;
}

/** An open window counts down to its end; one still to come says when it opens and counts nothing. */
function timing(win, label) {
  return win.live
    ? { kicker: 'Sample event · Open now', deadline: win.end, deadlineLabel: label, period: win.period }
    : { kicker: `Sample event · Opens ${win.opens}`, deadlineLabel: 'Dates', period: win.period };
}

export function sampleBanners(today = new Date()) {
  const planning = quarterWindow([-1, 15], [0, 15], today);
  const review = quarterWindow([0, 20], [0, 31], today);
  const certs = quarterWindow([-1, 15], [0, 10], today);
  return [
    {
      id: 'q3-planning',
      accent: 'azure',
      icon: 'compass-drafting',
      ...timing(planning, 'Specs due'),
      title: `${planning.quarter} Planning Window`,
      blurb: planning.live
        ? 'The planning gates are open. Stake your claims before the specs lock.'
        : 'The planning gates open soon. Pick the work you want to bring.',
      cta: 'Read the brief',
      sections: [
        { heading: 'What this is',
          body: 'An example of a quarterly planning window. Teams gather candidate projects, size them, and rank them against company objectives. Final specs are due before the window closes.' },
        { heading: 'What to do in one',
          body: `Draft specs for any project you want to land in ${planning.quarter} and tie each one to an objective. Get an early gut-check from a senior engineer so review week goes smoothly. Open the Chapters tab to onboard step by step.` },
      ],
    },
    {
      id: 'roadmap-lock',
      accent: 'gold',
      icon: 'flag-checkered',
      ...timing(review, 'Plan locks'),
      title: 'Roadmap Review & Plan Lock',
      blurb: 'One last review pass before the quarter is sealed. Speak now or carry it over.',
      cta: 'View the roadmap',
      sections: [
        { heading: 'What this is',
          body: 'An example of a final roadmap review. Leadership and team leads go over the proposed roadmap before commitments are locked. Dependencies and cross-team conflicts get surfaced and resolved here.' },
        { heading: 'What to do in one',
          body: 'Flag any dependency your work has on another team and confirm the capacity line is realistic. After lock, new scope means dropping something else.' },
      ],
    },
    {
      id: 'cert-season',
      accent: 'gold',
      icon: 'award',
      ...timing(certs, 'Submissions close'),
      title: 'Certification Season',
      blurb: 'Log your credentials and see which ones count toward your class.',
      cta: 'Open your profile',
      href: '#profile',
      sections: [],
    },
    {
      id: 'whats-changing',
      accent: 'violet',
      icon: 'rss-square',
      kicker: 'Sample briefing',
      title: 'What is changing, in brief',
      blurb: 'Six shifts to one ranked backlog and continuous delivery.',
      deadlineLabel: 'Briefing',
      period: 'Read in two minutes',
      cta: 'Read the six shifts',
      reader: 'shifts',
      sections: [],
    },
  ];
}
