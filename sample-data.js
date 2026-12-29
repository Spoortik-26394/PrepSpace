/* Made-up demo content, loaded only when a visitor clicks "Try it with sample data". */
window.sampleData = () => {
  const roles = [["tpm", "Technical Program Manager", 1], ["embedded", "Embedded Software Engineer", 0], ["safety", "System Safety Engineer", 3]];
  const plan = {
    "tpm": {
      "Program execution": [
        "Program planning and milestones",
        "Risk and dependency management",
        "Agile and sprint planning",
        "Program KPIs and metrics"
      ],
      "Technical depth": [
        "System design basics",
        "Requirements traceability",
        "Software release management"
      ],
      "Leadership": [
        "Stakeholder management",
        "Behavioral stories in STAR format",
        "Influence without authority"
      ]
    },
    "embedded": {
      "Programming": [
        "C and C++ for embedded",
        "RTOS scheduling and synchronization",
        "Interrupts and memory management"
      ],
      "Automotive stack": [
        "AUTOSAR Classic and Adaptive",
        "CAN and automotive Ethernet",
        "UDS diagnostics (ISO 14229)"
      ],
      "Safety and security": [
        "ISO 26262 overview",
        "Secure boot and HSM",
        "Safety mechanisms and diagnostics"
      ],
      "Tools": [
        "JTAG debugging",
        "HIL and SIL testing"
      ]
    },
    "safety": {
      "Functional safety": [
        "ISO 26262 overview",
        "Safety lifecycle",
        "ASIL decomposition",
        "Safety goals and FSRs"
      ],
      "Safety analysis": [
        "FMEA and FMEDA",
        "Fault tree analysis",
        "SPFM, LFM and PMHF"
      ],
      "Systems engineering": [
        "Requirements traceability",
        "System architecture",
        "Technical safety requirements and HSI"
      ],
      "Automotive safety": [
        "SOTIF (ISO 21448)",
        "Safety mechanisms and diagnostics",
        "Safety validation"
      ]
    }
  };
  const inDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const out = [], ids = {}, done = { tpm: 6, embedded: 4, safety: 5 }, date = { tpm: 9, embedded: 23, safety: 16 };
  let n = 0;
  roles.forEach(([id, name, color], i) => out.push(['roles', id, { name, color, order: i, date: inDays(date[id]), jd: '' }]));
  for (const role in plan) {
    let k = 0;
    for (const cat in plan[role]) for (const name of plan[role][cat]) {
      if (!ids[name]) { ids[name] = 't' + Object.keys(ids).length; out.push(['topics', ids[name], { name, notes: '' }]); }
      const status = k < done[role] ? 2 : k < done[role] + 2 ? 1 : 0, flag = k === done[role] - 1;
      out.push(['links', role + '_' + ids[name], { role, topic: ids[name], cat, need: k % 5 === 4 ? 'nice' : 'must', status, doneAt: status === 2 ? Date.now() - ((k * 5 + n) % 7) * 864e5 : 0, flag, on: flag ? inDays(3 + n % 5) : '', read: [], order: ++n }]);
      k++;
    }
  }
  const t = ids['FMEA and FMEDA'];
  out.push(['docs', 'demo1', { title: 'FMEDA study notes', kind: 'note', text: 'Sample note. Replace it with your own.', topics: [t], at: Date.now() }]);
  out.push(['comments', 'demo1', { doc: 'demo1', text: 'Go over the difference between SPFM and LFM.', at: Date.now(), done: false }]);
  return out;
};
