import {
  BIOMARKERS,
  EDUCATIONAL_DISCLAIMER,
  GLOSSARY,
  PANEL_ORDER,
  SAMPLE_PANELS,
  analyzeLabInput,
  checklistToMarkdown,
  convertUnit,
  formatSampleAsText,
  generateQuestionChecklist,
  normalizeMarkerName,
  parseLabText
} from "./lab_engine.js";

const elements = {
  themeToggle: document.querySelector("#themeToggle"),
  themeIcon: document.querySelector("#themeIcon"),
  themeLabel: document.querySelector("#themeLabel"),
  labInput: document.querySelector("#labInput"),
  analyzeBtn: document.querySelector("#analyzeBtn"),
  clearBtn: document.querySelector("#clearBtn"),
  formatBtn: document.querySelector("#formatBtn"),
  formatGuide: document.querySelector("#formatGuide"),
  messages: document.querySelector("#messages"),
  inputCountBadge: document.querySelector("#inputCountBadge"),
  sampleList: document.querySelector("#sampleList"),
  metricToggle: document.querySelector("#metricToggle"),
  summaryStrip: document.querySelector("#summaryStrip"),
  resultsContainer: document.querySelector("#resultsContainer"),
  questionLanguage: document.querySelector("#questionLanguage"),
  checklistOutput: document.querySelector("#checklistOutput"),
  copyMarkdownBtn: document.querySelector("#copyMarkdownBtn"),
  downloadMarkdownBtn: document.querySelector("#downloadMarkdownBtn"),
  downloadJsonBtn: document.querySelector("#downloadJsonBtn"),
  printBtn: document.querySelector("#printBtn"),
  glossaryGrid: document.querySelector("#glossaryGrid"),
  glossarySearch: document.querySelector("#glossarySearch"),
  printSheet: document.querySelector("#printSheet")
};

const markerMap = new Map(BIOMARKERS.map((marker) => [marker.id, marker]));
const state = {
  analysis: null,
  checklist: null,
  metricUnits: false,
  questionLanguage: "en",
  glossaryMode: "both",
  glossaryQuery: ""
};

const liveRegion = document.createElement("div");
liveRegion.className = "sr-only";
liveRegion.setAttribute("aria-live", "polite");
document.body.append(liveRegion);

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function announce(message) {
  liveRegion.textContent = "";
  window.setTimeout(() => {
    liveRegion.textContent = message;
  }, 20);
}

function setTheme(theme) {
  const normalized = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = normalized;
  elements.themeToggle.setAttribute("aria-pressed", String(normalized === "dark"));
  elements.themeIcon.textContent = normalized === "dark" ? "◑" : "◐";
  elements.themeLabel.textContent = normalized === "dark" ? "Light theme" : "Dark theme";
  try {
    localStorage.setItem("medread-theme", normalized);
  } catch {
  }
}

function initialTheme() {
  try {
    const saved = localStorage.getItem("medread-theme");
    if (saved === "dark" || saved === "light") {
      return saved;
    }
  } catch {
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function formatValue(value, precision = 1) {
  return Number(value).toFixed(precision).replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1");
}

function displayValues(entry) {
  const marker = markerMap.get(entry.id);
  if (state.metricUnits && marker.conversion) {
    const target = marker.conversion.unit;
    return {
      value: convertUnit(entry.id, entry.value, marker.unit, target),
      low: convertUnit(entry.id, marker.reference.low, marker.unit, target),
      high: convertUnit(entry.id, marker.reference.high, marker.unit, target),
      unit: target,
      precision: 2,
      converted: true
    };
  }
  return {
    value: entry.value,
    low: marker.reference.low,
    high: marker.reference.high,
    unit: marker.unit,
    precision: marker.precision,
    converted: false
  };
}

function clamp(number, min, max) {
  return Math.min(max, Math.max(min, number));
}

function markerShape(status, x, y) {
  if (status === "high") {
    return `<path class="range-marker" d="M ${x} ${y - 10} L ${x - 8} ${y + 6} L ${x + 8} ${y + 6} Z"></path>`;
  }
  if (status === "low") {
    return `<path class="range-marker" d="M ${x - 8} ${y - 6} L ${x + 8} ${y - 6} L ${x} ${y + 10} Z"></path>`;
  }
  return `<circle class="range-marker" cx="${x}" cy="${y}" r="7.5"></circle>`;
}

function rangeSvg(entry) {
  const display = displayValues(entry);
  const geometry = entry.geometry;
  const x0 = 52;
  const width = 536;
  const lowX = x0 + (geometry.lowPercent / 100) * width;
  const highX = x0 + (geometry.highPercent / 100) * width;
  const valueX = x0 + (geometry.valuePercent / 100) * width;
  const bandWidth = Math.max(2, highX - lowX);
  const markerY = 62;
  const labelX = clamp(valueX, 74, 566);
  const lowLabelX = clamp(lowX, 66, 540);
  const highLabelX = clamp(highX, 100, 574);
  const valueText = `${formatValue(display.value, display.precision)} ${display.unit}`;
  const lowText = formatValue(display.low, display.precision);
  const highText = formatValue(display.high, display.precision);
  const title = `${entry.displayName}: ${valueText}, ${entry.statusLabel}`;
  const description = `The reference band runs from ${lowText} to ${highText} ${display.unit}. The result marker is positioned at ${geometry.valuePercent}% of the displayed scale.`;

  return `
    <svg class="range-svg" viewBox="0 0 640 118" role="img" aria-labelledby="title-${entry.id} desc-${entry.id}" focusable="false">
      <title id="title-${entry.id}">${escapeHtml(title)}</title>
      <desc id="desc-${entry.id}">${escapeHtml(description)}</desc>
      <text class="range-text" x="${labelX}" y="18" text-anchor="middle">${escapeHtml(valueText)}</text>
      <line class="range-marker-line" x1="${valueX}" x2="${valueX}" y1="27" y2="86"></line>
      <rect class="range-track" x="${x0}" y="48" width="${width}" height="20" rx="10"></rect>
      <rect class="range-band" x="${lowX}" y="48" width="${bandWidth}" height="20" rx="4"></rect>
      <line class="range-band-edge" x1="${lowX}" x2="${lowX}" y1="44" y2="72"></line>
      <line class="range-band-edge" x1="${highX}" x2="${highX}" y1="44" y2="72"></line>
      ${markerShape(entry.status, valueX, markerY)}
      <text class="range-text-muted" x="${lowLabelX}" y="94" text-anchor="middle">low ${escapeHtml(lowText)}</text>
      <text class="range-text-muted" x="${highLabelX}" y="94" text-anchor="middle">high ${escapeHtml(highText)}</text>
      <text class="range-text-muted" x="${x0}" y="112" text-anchor="start">Reference band shown: ${escapeHtml(lowText)}–${escapeHtml(highText)} ${escapeHtml(display.unit)}</text>
    </svg>`;
}

function statusBadge(entry) {
  return `<span class="status-badge status-badge--${entry.status}"><span aria-hidden="true">${entry.statusIcon}</span> ${entry.statusShortLabel}</span>`;
}

function resultCard(entry) {
  const display = displayValues(entry);
  const conversionNote = display.converted
    ? `<span>Converted locally from ${formatValue(entry.value, entry.precision)} ${escapeHtml(entry.unit)}</span>`
    : "";
  const comparatorNote = entry.comparator
    ? `<p class="comparator-note">The pasted report used “${escapeHtml(entry.comparator)}”, so the number is a boundary reported by the laboratory rather than an exact value.</p>`
    : "";
  return `
    <article class="result-card" data-status="${entry.status}">
      <div class="result-card__inner">
        <div class="result-card__topline">
          <div>
            <h4>${escapeHtml(entry.displayName)}</h4>
            <small>${escapeHtml(entry.shortName)} · ${escapeHtml(entry.panel)}</small>
          </div>
          ${statusBadge(entry)}
        </div>
        <div class="result-numbers">
          <span class="result-value">${escapeHtml(formatValue(display.value, display.precision))} ${escapeHtml(display.unit)}</span>
          <span class="result-reference">reference ${escapeHtml(formatValue(display.low, display.precision))}–${escapeHtml(formatValue(display.high, display.precision))} ${escapeHtml(display.unit)}</span>
          ${conversionNote}
        </div>
        <div class="range-wrap">${rangeSvg(entry)}</div>
        <p class="explanation"><strong>What it measures:</strong> ${escapeHtml(entry.explanation.en)}</p>
        <details>
          <summary>Explicación en español</summary>
          <p class="explanation">${escapeHtml(entry.explanation.es)}</p>
        </details>
        ${comparatorNote}
      </div>
    </article>`;
}

function renderSamples() {
  elements.sampleList.innerHTML = SAMPLE_PANELS.map((sample) => {
    const analysis = analyzeLabInput(formatSampleAsText(sample));
    const count = analysis.flagged.length;
    return `
      <article class="sample-card">
        <h4>${escapeHtml(sample.title)}</h4>
        <p>${escapeHtml(sample.description)}</p>
        <div class="sample-card__footer">
          <span>${count} flagged</span>
          <button class="button" type="button" data-sample-id="${escapeHtml(sample.id)}">Load sample</button>
        </div>
      </article>`;
  }).join("");
}

function renderMessages() {
  if (!state.analysis) {
    elements.messages.innerHTML = "";
    return;
  }
  const messages = [];
  for (const warning of state.analysis.warnings) {
    messages.push(`<div class="message message--warning"><span aria-hidden="true">!</span><span>Line ${warning.line}: ${escapeHtml(warning.message)}</span></div>`);
  }
  for (const error of state.analysis.errors) {
    messages.push(`<div class="message message--error"><span aria-hidden="true">×</span><span>${escapeHtml(error.inputName)}: ${escapeHtml(error.message)}</span></div>`);
  }
  if (!messages.length && state.analysis.entries.length) {
    messages.push(`<div class="message message--ok"><span aria-hidden="true">✓</span><span>Parsed ${state.analysis.entries.length} recognized markers locally.</span></div>`);
  }
  elements.messages.innerHTML = messages.join("");
}

function updateInputCount() {
  const parsed = parseLabText(elements.labInput.value);
  const count = parsed.entries.length;
  elements.inputCountBadge.textContent = `${count} marker${count === 1 ? "" : "s"}`;
}

function renderSummary() {
  const counts = state.analysis?.counts ?? { low: 0, normal: 0, high: 0 };
  const total = state.analysis?.entries.length ?? 0;
  const tiles = [
    { label: "recognized markers", value: total },
    { label: "within band", value: counts.normal },
    { label: "below band", value: counts.low },
    { label: "above band", value: counts.high }
  ];
  elements.summaryStrip.innerHTML = tiles.map((tile) => `
    <div class="summary-tile"><strong>${tile.value}</strong><span>${tile.label}</span></div>
  `).join("");
}

function renderResults() {
  if (!state.analysis || !state.analysis.entries.length) {
    elements.resultsContainer.innerHTML = `
      <div class="empty-state">
        <strong>No recognized lab markers yet</strong>
        <p>Paste a panel or load one of the educational samples, then choose “Analyze locally.”</p>
      </div>`;
    return;
  }

  elements.resultsContainer.innerHTML = PANEL_ORDER.map((panel) => {
    const entries = state.analysis.entries.filter((entry) => entry.panel === panel);
    if (!entries.length) {
      return "";
    }
    const flagged = entries.filter((entry) => entry.status !== "normal").length;
    return `
      <section class="panel-section" aria-labelledby="panel-${panel}">
        <div class="panel-section__heading">
          <h3 id="panel-${panel}">${panel === "Lipid" ? "Lipid panel" : panel}</h3>
          <span>${entries.length} markers · ${flagged} flagged</span>
        </div>
        <div class="result-grid">${entries.map(resultCard).join("")}</div>
      </section>`;
  }).join("");
}

function questionInputId(sectionIndex, itemIndex, questionIndex) {
  return `question-${sectionIndex}-${itemIndex}-${questionIndex}`;
}

function renderChecklist() {
  if (!state.analysis) {
    state.checklist = null;
    elements.checklistOutput.innerHTML = `
      <div class="empty-state">
        <strong>No checklist yet</strong>
        <p>Analyze a panel first. Flagged markers will become visit questions here.</p>
      </div>`;
    return;
  }

  const options = state.questionLanguage === "both"
    ? { bilingual: true }
    : { language: state.questionLanguage };
  state.checklist = generateQuestionChecklist(state.analysis, options);

  const sections = state.checklist.sections.map((section, sectionIndex) => `
    <div class="question-group">
      <h4>${escapeHtml(section.panel)}</h4>
      ${section.items.map((item, itemIndex) => `
        <article class="question-item">
          <div class="question-item__meta">
            <strong>${escapeHtml(item.displayName)} (${escapeHtml(item.shortName)})</strong>
            <span class="status-badge status-badge--${item.status}"><span aria-hidden="true">${item.statusIcon}</span> ${escapeHtml(item.status.toUpperCase())}</span>
          </div>
          ${item.questions.map((question, questionIndex) => {
            const id = questionInputId(sectionIndex, itemIndex, questionIndex);
            return `<label class="question-check" for="${id}">
              <input id="${id}" type="checkbox" checked data-section="${sectionIndex}" data-item="${itemIndex}" data-question="${questionIndex}" value="${escapeHtml(question)}">
              <span>${escapeHtml(question)}</span>
            </label>`;
          }).join("")}
        </article>`).join("")}
    </div>`).join("");

  const noFlagged = state.checklist.sections.length
    ? ""
    : `<p class="checklist-note">No markers were outside the educational reference bands in this input. The general preparation questions are still included.</p>`;

  elements.checklistOutput.innerHTML = `
    <div class="checklist-title-row">
      <h3>${escapeHtml(state.checklist.title)}</h3>
      <span class="count-pill">${state.checklist.flaggedCount} flagged</span>
    </div>
    <p class="checklist-note">${escapeHtml(state.checklist.disclaimer)} ${escapeHtml(state.checklist.referenceNote)}</p>
    <div class="question-group">
      <h4>Before the visit</h4>
      ${state.checklist.generalQuestions.map((question, index) => `
        <label class="question-check" for="general-${index}">
          <input id="general-${index}" type="checkbox" checked data-general="true" value="${escapeHtml(question)}">
          <span>${escapeHtml(question)}</span>
        </label>`).join("")}
    </div>
    ${noFlagged}
    ${sections}`;
}

function renderAll() {
  renderMessages();
  renderSummary();
  renderResults();
  renderChecklist();
}

function analyzeCurrentText() {
  const text = elements.labInput.value;
  try {
    state.analysis = analyzeLabInput(text);
    renderAll();
    const count = state.analysis.entries.length;
    announce(count ? `Analysis complete with ${count} markers.` : "No recognized markers were found.");
  } catch (error) {
    elements.messages.innerHTML = `<div class="message message--error"><span aria-hidden="true">×</span><span>${escapeHtml(error.message)}</span></div>`;
  }
}

function loadSample(sampleId) {
  const sample = SAMPLE_PANELS.find((candidate) => candidate.id === sampleId);
  if (!sample) {
    return;
  }
  elements.labInput.value = formatSampleAsText(sample);
  updateInputCount();
  analyzeCurrentText();
  document.querySelector("#resultsHeading")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function clearInput() {
  elements.labInput.value = "";
  state.analysis = null;
  state.checklist = null;
  updateInputCount();
  renderAll();
  announce("Local lab text cleared.");
}

function collectSelectedChecklist() {
  if (!state.checklist) {
    return null;
  }
  const generalQuestions = [...elements.checklistOutput.querySelectorAll("input[data-general]:checked")]
    .map((input) => input.value);
  const sections = state.checklist.sections.map((section, sectionIndex) => {
    const items = section.items.map((item, itemIndex) => {
      const questions = item.questions.filter((question, questionIndex) => {
        const input = document.getElementById(questionInputId(sectionIndex, itemIndex, questionIndex));
        return input?.checked;
      });
      return { ...item, questions };
    }).filter((item) => item.questions.length);
    return { ...section, items };
  }).filter((section) => section.items.length);
  return {
    ...state.checklist,
    generalQuestions,
    sections
  };
}

function exportJsonPayload() {
  const checklist = collectSelectedChecklist();
  return JSON.stringify({
    application: "MedRead Clear",
    exportKind: "doctor-visit-question-checklist",
    disclaimer: EDUCATIONAL_DISCLAIMER,
    checklist,
    analyzedMarkers: state.analysis?.entries.map((entry) => ({
      id: entry.id,
      panel: entry.panel,
      shortName: entry.shortName,
      value: entry.value,
      unit: entry.unit,
      status: entry.status,
      reference: entry.reference
    })) ?? []
  }, null, 2);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    announce("Markdown checklist copied to clipboard.");
    return;
  } catch {
  }
  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.insetInlineStart = "-9999px";
  document.body.append(helper);
  helper.select();
  document.execCommand("copy");
  helper.remove();
  announce("Markdown checklist copied to clipboard.");
}

function downloadFile(filename, text, type) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 500);
  announce(`${filename} downloaded locally.`);
}

function printableHtml() {
  const selected = collectSelectedChecklist();
  if (!selected) {
    return "";
  }
  const sections = selected.sections.map((section) => `
    <h2>${escapeHtml(section.panel)}</h2>
    ${section.items.map((item) => `
      <h3>${escapeHtml(item.displayName)} (${escapeHtml(item.shortName)}) — ${escapeHtml(item.status.toUpperCase())}</h3>
      <p class="print-meta">Result: ${escapeHtml(formatValue(item.value, 2))} ${escapeHtml(item.unit)} · Educational reference: ${escapeHtml(formatValue(item.reference.low, 2))}–${escapeHtml(formatValue(item.reference.high, 2))} ${escapeHtml(item.unit)}</p>
      <ul>${item.questions.map((question) => `<li>${escapeHtml(question)}</li>`).join("")}</ul>
    `).join("")}
  `).join("");
  return `
    <h1>${escapeHtml(selected.title)}</h1>
    <p class="print-disclaimer">${escapeHtml(selected.disclaimer)}</p>
    <p class="print-meta">${escapeHtml(selected.referenceNote)}</p>
    <h2>Before the visit</h2>
    <ul>${selected.generalQuestions.map((question) => `<li>${escapeHtml(question)}</li>`).join("")}</ul>
    ${sections}
    <p class="print-meta">Generated locally by MedRead Clear. No patient identifiers are included unless the user adds them outside this file.</p>`;
}

function printChecklist() {
  if (!state.checklist) {
    announce("Analyze a panel before printing.");
    return;
  }
  elements.printSheet.innerHTML = printableHtml();
  elements.printSheet.setAttribute("aria-hidden", "false");
  window.setTimeout(() => window.print(), 30);
}

function renderGlossary() {
  const query = normalizeMarkerName(state.glossaryQuery);
  const terms = GLOSSARY.filter((term) => {
    if (!query) {
      return true;
    }
    return [term.enTerm, term.esTerm, term.enDefinition, term.esDefinition]
      .some((value) => normalizeMarkerName(value).includes(query));
  });

  if (!terms.length) {
    elements.glossaryGrid.innerHTML = `<div class="empty-state"><strong>No glossary terms found</strong><p>Try a broader English or Spanish search term.</p></div>`;
    return;
  }

  elements.glossaryGrid.innerHTML = terms.map((term) => {
    if (state.glossaryMode === "en") {
      return `<article class="glossary-card"><div class="glossary-card__terms"><strong>${escapeHtml(term.enTerm)}</strong></div><p>${escapeHtml(term.enDefinition)}</p></article>`;
    }
    if (state.glossaryMode === "es") {
      return `<article class="glossary-card"><div class="glossary-card__terms"><strong>${escapeHtml(term.esTerm)}</strong></div><p>${escapeHtml(term.esDefinition)}</p></article>`;
    }
    return `<article class="glossary-card">
      <div class="glossary-card__terms"><strong>${escapeHtml(term.enTerm)}</strong><span>${escapeHtml(term.esTerm)}</span></div>
      <p><strong>EN:</strong> ${escapeHtml(term.enDefinition)}</p>
      <p><strong>ES:</strong> ${escapeHtml(term.esDefinition)}</p>
    </article>`;
  }).join("");
}

function wireEvents() {
  elements.themeToggle.addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
  elements.analyzeBtn.addEventListener("click", analyzeCurrentText);
  elements.clearBtn.addEventListener("click", clearInput);
  elements.formatBtn.addEventListener("click", () => {
    const nextHidden = !elements.formatGuide.hidden;
    elements.formatGuide.hidden = nextHidden;
    elements.formatBtn.textContent = nextHidden ? "Show format guide" : "Hide format guide";
  });
  elements.labInput.addEventListener("input", updateInputCount);
  elements.sampleList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-sample-id]");
    if (button) {
      loadSample(button.dataset.sampleId);
    }
  });
  elements.metricToggle.addEventListener("change", () => {
    state.metricUnits = elements.metricToggle.checked;
    renderResults();
  });
  elements.questionLanguage.addEventListener("change", () => {
    state.questionLanguage = elements.questionLanguage.value;
    renderChecklist();
  });
  elements.copyMarkdownBtn.addEventListener("click", async () => {
    const selected = collectSelectedChecklist();
    if (!selected) {
      announce("Analyze a panel before copying Markdown.");
      return;
    }
    await copyText(checklistToMarkdown(selected));
  });
  elements.downloadMarkdownBtn.addEventListener("click", () => {
    const selected = collectSelectedChecklist();
    if (!selected) {
      announce("Analyze a panel before downloading Markdown.");
      return;
    }
    downloadFile("medread-doctor-visit-checklist.md", checklistToMarkdown(selected), "text/markdown;charset=utf-8");
  });
  elements.downloadJsonBtn.addEventListener("click", () => {
    if (!state.checklist) {
      announce("Analyze a panel before downloading JSON.");
      return;
    }
    downloadFile("medread-doctor-visit-checklist.json", exportJsonPayload(), "application/json;charset=utf-8");
  });
  elements.printBtn.addEventListener("click", printChecklist);
  elements.glossarySearch.addEventListener("input", () => {
    state.glossaryQuery = elements.glossarySearch.value;
    renderGlossary();
  });
  document.querySelectorAll("[data-glossary-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.glossaryMode = button.dataset.glossaryMode;
      document.querySelectorAll("[data-glossary-mode]").forEach((candidate) => {
        candidate.setAttribute("aria-pressed", String(candidate === button));
      });
      renderGlossary();
    });
  });
}

function init() {
  setTheme(initialTheme());
  renderSamples();
  renderSummary();
  renderResults();
  renderChecklist();
  renderGlossary();
  wireEvents();
  const featuredSample = SAMPLE_PANELS.find((sample) => sample.id === "small-red-cells") ?? SAMPLE_PANELS[0];
  elements.labInput.value = formatSampleAsText(featuredSample);
  updateInputCount();
  analyzeCurrentText();
}

init();
