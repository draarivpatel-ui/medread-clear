import test from "node:test";
import assert from "node:assert/strict";
import {
  BIOMARKERS,
  EDUCATIONAL_DISCLAIMER,
  GLOSSARY,
  PANEL_ORDER,
  SAMPLE_PANELS,
  analyzeLabInput,
  analysisToJSON,
  checklistToJSON,
  checklistToMarkdown,
  classifyValue,
  convertUnit,
  formatSampleAsText,
  generateQuestionChecklist,
  getBiomarker,
  getExplanation,
  getSamplePanel,
  glossaryLookup,
  hasBiomarker,
  listBiomarkers,
  listGlossary,
  normalizeMarkerName,
  normalizeUnit,
  parseLabText,
  rangeGeometry,
  referenceLabel
} from "../src/lab_engine.js";

const closeTo = (actual, expected, epsilon = 1e-5) => {
  assert.ok(Math.abs(actual - expected) <= epsilon, `expected ${actual} to be within ${epsilon} of ${expected}`);
};

test("exposes exactly 18 biomarkers", () => {
  assert.equal(BIOMARKERS.length, 18);
});

test("biomarker ids are unique", () => {
  assert.equal(new Set(BIOMARKERS.map((marker) => marker.id)).size, 18);
});

test("biomarkers are distributed across CBC, CMP, and lipid panels", () => {
  const counts = BIOMARKERS.reduce((acc, marker) => {
    acc[marker.panel] = (acc[marker.panel] ?? 0) + 1;
    return acc;
  }, {});
  assert.deepEqual(counts, { CBC: 6, CMP: 8, Lipid: 4 });
});

test("every biomarker has complete educational metadata", () => {
  for (const marker of BIOMARKERS) {
    assert.ok(marker.displayName.length > 2, marker.id);
    assert.ok(marker.displayNameEs.length > 2, marker.id);
    assert.ok(marker.shortName.length > 0, marker.id);
    assert.ok(marker.unit.length > 0, marker.id);
    assert.ok(marker.aliases.length > 0, marker.id);
    assert.ok(marker.explanation.en.length > 40, marker.id);
    assert.ok(marker.explanation.es.length > 40, marker.id);
    assert.equal(marker.questions.low.en.length, 2, marker.id);
    assert.equal(marker.questions.high.en.length, 2, marker.id);
    assert.equal(marker.questions.low.es.length, 2, marker.id);
    assert.equal(marker.questions.high.es.length, 2, marker.id);
  }
});

test("all reference bands have low below high", () => {
  for (const marker of BIOMARKERS) {
    assert.ok(marker.reference.low < marker.reference.high, marker.id);
  }
});

test("all mg/dL conversion factors are positive finite numbers", () => {
  const convertible = BIOMARKERS.filter((marker) => marker.conversion);
  assert.ok(convertible.length >= 6);
  for (const marker of convertible) {
    assert.equal(marker.unit, "mg/dL", marker.id);
    assert.equal(marker.conversion.unit, "mmol/L", marker.id);
    assert.ok(Number.isFinite(marker.conversion.perMgDl), marker.id);
    assert.ok(marker.conversion.perMgDl > 0, marker.id);
  }
});

test("educational disclaimer is exact and prominent", () => {
  assert.equal(EDUCATIONAL_DISCLAIMER, "Educational literacy tool only — not medical advice or diagnosis.");
});

test("panel order is deterministic", () => {
  assert.deepEqual([...PANEL_ORDER], ["CBC", "CMP", "Lipid"]);
});

test("listBiomarkers returns defensive copies", () => {
  const copy = listBiomarkers();
  copy[0].displayName = "changed";
  assert.notEqual(BIOMARKERS[0].displayName, "changed");
});

test("biomarker lookup is alias and case insensitive", () => {
  assert.equal(getBiomarker("HGB").id, "hemoglobin");
  assert.equal(getBiomarker("white blood cell count").id, "wbc");
  assert.equal(getBiomarker("LDL").id, "ldl_cholesterol");
});

test("biomarker lookup handles Spanish aliases without accents", () => {
  assert.equal(getBiomarker("hemoglobina").id, "hemoglobin");
  assert.equal(getBiomarker("trigliceridos").id, "triglycerides");
});

test("hasBiomarker is true for aliases and false for unknown names", () => {
  assert.equal(hasBiomarker("platelets"), true);
  assert.equal(hasBiomarker("not a lab marker"), false);
});

test("glucose converts from mg/dL to mmol/L", () => {
  closeTo(convertUnit("glucose", 90, "mg/dL", "mmol/L"), 4.99556, 1e-4);
});

test("glucose converts from mmol/L to mg/dL", () => {
  closeTo(convertUnit("glucose", 5, "mmol/L", "mg/dL"), 90.08, 1e-5);
});

test("total cholesterol converts from mg/dL to mmol/L", () => {
  closeTo(convertUnit("total_cholesterol", 200, "mg/dL", "mmol/L"), 5.17197, 1e-4);
});

test("total cholesterol converts back from mmol/L to mg/dL", () => {
  closeTo(convertUnit("total_cholesterol", 5, "mmol/L", "mg/dL"), 193.35, 1e-5);
});

test("triglycerides use the triglyceride-specific conversion factor", () => {
  closeTo(convertUnit("triglycerides", 150, "mg/dL", "mmol/L"), 1.69358, 1e-4);
});

test("calcium converts from mg/dL to mmol/L", () => {
  closeTo(convertUnit("calcium", 10, "mg/dL", "mmol/L"), 2.495, 1e-6);
});

test("creatinine converts from mg/dL to mmol/L", () => {
  closeTo(convertUnit("creatinine", 1, "mg/dL", "mmol/L"), 0.0884, 1e-6);
});

test("BUN converts from mg/dL to mmol/L", () => {
  closeTo(convertUnit("bun", 20, "mg/dL", "mmol/L"), 7.14, 1e-5);
});

test("same-unit conversion returns the original numeric value", () => {
  assert.equal(convertUnit("glucose", 92, "mg/dL", "mg/dL"), 92);
});

test("conversion rejects markers without a defined conversion", () => {
  assert.throws(() => convertUnit("sodium", 140, "mmol/L", "mg/dL"), /does not have/);
});

test("conversion rejects unsupported unit pairs", () => {
  assert.throws(() => convertUnit("glucose", 92, "g/dL", "mmol/L"), /Cannot convert/);
});

test("conversion rejects non-finite values", () => {
  assert.throws(() => convertUnit("glucose", Number.NaN, "mg/dL", "mmol/L"), /finite number/);
});

test("low reference boundary is inclusive normal", () => {
  assert.equal(classifyValue("hemoglobin", 12.0, "g/dL").status, "normal");
});

test("high reference boundary is inclusive normal", () => {
  assert.equal(classifyValue("hemoglobin", 17.5, "g/dL").status, "normal");
});

test("below-band values classify as low", () => {
  assert.equal(classifyValue("hemoglobin", 11.9, "g/dL").status, "low");
});

test("above-band values classify as high", () => {
  assert.equal(classifyValue("ldl_cholesterol", 100, "mg/dL").status, "high");
});

test("classification accepts mmol/L input by converting to canonical units", () => {
  assert.equal(classifyValue("glucose", 5.8, "mmol/L").status, "high");
});

test("classification rejects unknown biomarkers", () => {
  assert.throws(() => classifyValue("unknown", 1, "unit"), /Unknown biomarker/);
});

test("classification rejects NaN", () => {
  assert.throws(() => classifyValue("glucose", Number.NaN, "mg/dL"), /finite number/);
});

test("low classification reports a negative delta from the lower boundary", () => {
  closeTo(classifyValue("hemoglobin", 10, "g/dL").delta, -2, 1e-6);
});

test("high classification reports a positive delta from the upper boundary", () => {
  closeTo(classifyValue("glucose", 109, "mg/dL").delta, 10, 1e-6);
});

test("normal classification has zero delta", () => {
  assert.equal(classifyValue("glucose", 90, "mg/dL").delta, 0);
});

test("classification result is immutable", () => {
  const result = classifyValue("glucose", 90, "mg/dL");
  assert.equal(Object.isFrozen(result), true);
});

test("parser handles colon-separated lines", () => {
  const parsed = parseLabText("Hemoglobin: 10.4 g/dL");
  assert.equal(parsed.entries[0].id, "hemoglobin");
  assert.equal(parsed.entries[0].value, 10.4);
  assert.equal(parsed.entries[0].unit, "g/dL");
});

test("parser handles whitespace-separated lines", () => {
  const parsed = parseLabText("WBC 7.2 10^3/uL");
  assert.equal(parsed.entries[0].id, "wbc");
  assert.equal(parsed.entries[0].value, 7.2);
});

test("parser handles tab-separated lines", () => {
  const parsed = parseLabText("LDL cholesterol\t168\tmg/dL");
  assert.equal(parsed.entries[0].id, "ldl_cholesterol");
  assert.equal(parsed.entries[0].unit, "mg/dL");
});

test("parser handles comma-separated lines and retains mmol/L", () => {
  const parsed = parseLabText("Glucose, 5.0, mmol/L");
  assert.equal(parsed.entries[0].id, "glucose");
  assert.equal(parsed.entries[0].unit, "mmol/L");
});

test("parser handles dash-separated lines", () => {
  const parsed = parseLabText("Hgb - 10.4 g/dL");
  assert.equal(parsed.entries[0].id, "hemoglobin");
});

test("parser handles common abbreviations", () => {
  assert.equal(parseLabText("PLT: 220 10^3/uL").entries[0].id, "platelets");
  assert.equal(parseLabText("BUN: 18 mg/dL").entries[0].id, "bun");
});

test("parser is case-insensitive", () => {
  assert.equal(parseLabText("hEmOgLoBiN: 14 g/dL").entries[0].id, "hemoglobin");
});

test("parser ignores common panel headings", () => {
  const parsed = parseLabText("CBC\nWBC: 6 10^3/uL\nLipid Panel\nLDL: 90 mg/dL");
  assert.equal(parsed.entries.length, 2);
  assert.equal(parsed.ignoredLines >= 2, true);
});

test("parser ignores parenthetical reference ranges", () => {
  const parsed = parseLabText("Hemoglobin: 13.5 g/dL (12.0-17.5)");
  assert.equal(parsed.entries.length, 1);
  assert.equal(parsed.entries[0].value, 13.5);
});

test("parser ignores bracketed reference ranges", () => {
  const parsed = parseLabText("Glucose: 92 mg/dL [70-99]");
  assert.equal(parsed.entries.length, 1);
  assert.equal(parsed.entries[0].unit, "mg/dL");
});

test("parser captures less-than comparators", () => {
  assert.equal(parseLabText("WBC = <4.2 10^3/uL").entries[0].comparator, "<");
});

test("parser normalizes unicode comparators", () => {
  assert.equal(parseLabText("Glucose: ≥7.0 mmol/L").entries[0].comparator, ">");
});

test("parser keeps first duplicate and emits a deterministic warning", () => {
  const parsed = parseLabText("Glucose: 90 mg/dL\nGlucose: 120 mg/dL");
  assert.equal(parsed.entries.length, 1);
  assert.equal(parsed.entries[0].value, 90);
  assert.equal(parsed.warnings[0].code, "duplicate-marker");
});

test("parser reports unknown biomarker names", () => {
  const parsed = parseLabText("Mystery marker: 42 units");
  assert.equal(parsed.entries.length, 0);
  assert.equal(parsed.warnings[0].code, "unknown-marker");
});

test("parser reports malformed lines containing numbers", () => {
  const parsed = parseLabText("92 glucose");
  assert.equal(parsed.entries.length, 0);
  assert.equal(parsed.warnings[0].code, "malformed-line");
});

test("parser returns empty entries for empty input", () => {
  const parsed = parseLabText("");
  assert.equal(parsed.entries.length, 0);
  assert.equal(parsed.warnings.length, 0);
});

test("parser ignores narrative lines without numbers", () => {
  const parsed = parseLabText("Patient copy\nGlucose: 90 mg/dL");
  assert.equal(parsed.entries.length, 1);
  assert.equal(parsed.warnings.length, 0);
});


test("parser skips common high and low flag columns before units", () => {
  assert.equal(parseLabText("Hemoglobin 10.4 L g/dL").entries[0].unit, "g/dL");
  assert.equal(parseLabText("Glucose 126 H mg/dL").entries[0].unit, "mg/dL");
});

test("parser finds a valid unit later in a pasted table row", () => {
  const parsed = parseLabText("Glucose 126 H 70-99 mg/dL");
  assert.equal(parsed.entries[0].unit, "mg/dL");
});


test("parser accepts accented Spanish biomarker names", () => {
  const parsed = parseLabText("Triglicéridos: 140 mg/dL");
  assert.equal(parsed.entries[0].id, "triglycerides");
});

test("parser accepts unicode micro units", () => {
  assert.equal(parseLabText("WBC: 6.5 10^3/µL").entries[0].unit, "10^3/µL");
});

test("parser accepts x10 notation", () => {
  const parsed = parseLabText("Platelets 245 x10^3/uL");
  assert.equal(parsed.entries[0].unit, "x10^3/uL");
  const analysis = analyzeLabInput("Platelets 245 x10^3/uL");
  assert.equal(analysis.errors.length, 0);
});

test("analysis converts pasted glucose mmol/L into canonical mg/dL", () => {
  const analysis = analyzeLabInput("Glucose, 5.0, mmol/L");
  closeTo(analysis.entries[0].value, 90.08, 1e-5);
  assert.equal(analysis.entries[0].unit, "mg/dL");
});

test("analysis reports unsupported units as entry errors", () => {
  const analysis = analyzeLabInput("Glucose: 95 oz");
  assert.equal(analysis.entries.length, 0);
  assert.equal(analysis.errors.length, 1);
  assert.match(analysis.errors[0].message, /Unsupported unit/);
});


test("analysis rejects negative biomarker values as impossible input", () => {
  const analysis = analyzeLabInput("Glucose: -5 mg/dL");
  assert.equal(analysis.entries.length, 0);
  assert.equal(analysis.errors.length, 1);
  assert.match(analysis.errors[0].message, /must not be negative/);
});

test("unit normalization handles micro sign and x prefixes", () => {
  assert.equal(normalizeUnit("x 10^3/uL"), "10^3/µl");
  assert.equal(normalizeUnit("10^3/μL"), "10^3/µl");
});

test("marker name normalization removes punctuation and accents", () => {
  assert.equal(normalizeMarkerName("Triglicéridos"), "trigliceridos");
  assert.equal(normalizeMarkerName("LDL-C cholesterol"), "ldlccholesterol");
});

test("glossary contains at least twenty terms", () => {
  assert.ok(GLOSSARY.length >= 20);
});

test("glossary ids are unique", () => {
  assert.equal(new Set(GLOSSARY.map((term) => term.id)).size, GLOSSARY.length);
});

test("every glossary term has nonempty English and Spanish fields", () => {
  for (const term of GLOSSARY) {
    assert.ok(term.enTerm.length > 1, term.id);
    assert.ok(term.esTerm.length > 1, term.id);
    assert.ok(term.enDefinition.length > 20, term.id);
    assert.ok(term.esDefinition.length > 20, term.id);
  }
});

test("glossary includes core healthcare literacy terms", () => {
  for (const id of ["reference-range", "cbc", "cmp", "lipid-panel", "anemia", "glucose", "cholesterol", "triglycerides"]) {
    assert.ok(GLOSSARY.some((term) => term.id === id), id);
  }
});

test("glossary lookup finds English terms", () => {
  assert.equal(glossaryLookup("reference range").id, "reference-range");
});

test("glossary lookup finds Spanish terms without requiring accents", () => {
  assert.equal(glossaryLookup("trigliceridos").id, "triglycerides");
});

test("glossary lookup rejects unknown terms", () => {
  assert.throws(() => glossaryLookup("unknown term"), /Unknown glossary term/);
});

test("listGlossary returns defensive copies", () => {
  const copy = listGlossary();
  copy[0].enTerm = "changed";
  assert.notEqual(GLOSSARY[0].enTerm, "changed");
});

test("glossary order is deterministic", () => {
  assert.deepEqual(listGlossary().map((term) => term.id), listGlossary().map((term) => term.id));
});

test("question checklist has no marker sections when every value is normal", () => {
  const analysis = analyzeLabInput("Glucose: 90 mg/dL");
  const checklist = generateQuestionChecklist(analysis);
  assert.equal(checklist.sections.length, 0);
  assert.equal(checklist.flaggedCount, 0);
  assert.equal(checklist.generalQuestions.length, 3);
});

test("question checklist includes only flagged markers", () => {
  const analysis = analyzeLabInput("Glucose: 126 mg/dL\nSodium: 140 mmol/L");
  const checklist = generateQuestionChecklist(analysis);
  const ids = checklist.sections.flatMap((section) => section.items.map((item) => item.id));
  assert.deepEqual(ids, ["glucose"]);
});

test("question checklist uses canonical biomarker order regardless of input order", () => {
  const analysis = analyzeLabInput("Triglycerides: 220 mg/dL\nHemoglobin: 10 g/dL\nGlucose: 126 mg/dL");
  const checklist = generateQuestionChecklist(analysis);
  const ids = checklist.sections.flatMap((section) => section.items.map((item) => item.id));
  assert.deepEqual(ids, ["hemoglobin", "glucose", "triglycerides"]);
});

test("question generation is deterministic across repeated calls", () => {
  const analysis = analyzeLabInput("Glucose: 126 mg/dL\nHemoglobin: 10 g/dL");
  assert.deepEqual(generateQuestionChecklist(analysis), generateQuestionChecklist(analysis));
});

test("markdown checklist includes the educational disclaimer", () => {
  const analysis = analyzeLabInput("Glucose: 126 mg/dL");
  const markdown = checklistToMarkdown(generateQuestionChecklist(analysis));
  assert.match(markdown, /Educational literacy tool only — not medical advice or diagnosis/);
});

test("markdown checklist says when no markers are flagged", () => {
  const markdown = checklistToMarkdown(generateQuestionChecklist(analyzeLabInput("Glucose: 90 mg/dL")));
  assert.match(markdown, /No markers were outside/);
});

test("Spanish checklist uses Spanish title and questions", () => {
  const checklist = generateQuestionChecklist(analyzeLabInput("Glucose: 126 mg/dL"), { language: "es" });
  assert.equal(checklist.title, "Lista de preguntas para la visita médica");
  assert.match(checklist.sections[0].items[0].questions[0], /resultado de glucosa/);
});

test("bilingual checklist includes English and Spanish questions", () => {
  const checklist = generateQuestionChecklist(analyzeLabInput("Glucose: 126 mg/dL"), { bilingual: true });
  const questions = checklist.sections[0].items[0].questions;
  assert.ok(questions.some((question) => question.includes("Does this glucose result")));
  assert.ok(questions.some((question) => question.includes("¿Este resultado de glucosa")));
});

test("checklist JSON is valid and round-trippable", () => {
  const checklist = generateQuestionChecklist(analyzeLabInput("Glucose: 126 mg/dL"));
  const parsed = JSON.parse(checklistToJSON(checklist));
  assert.equal(parsed.flaggedCount, 1);
  assert.equal(parsed.disclaimer, EDUCATIONAL_DISCLAIMER);
});

test("markdown checklist includes lab variability note", () => {
  const markdown = checklistToMarkdown(generateQuestionChecklist(analyzeLabInput("Glucose: 126 mg/dL")));
  assert.match(markdown, /Reference intervals vary by laboratory/);
});

test("each flagged marker contributes two English questions by default", () => {
  const checklist = generateQuestionChecklist(analyzeLabInput("Glucose: 126 mg/dL"));
  assert.equal(checklist.sections[0].items[0].questions.length, 2);
});

test("there are exactly four educational sample panels", () => {
  assert.equal(SAMPLE_PANELS.length, 4);
});

test("sample panel ids are unique", () => {
  assert.equal(new Set(SAMPLE_PANELS.map((sample) => sample.id)).size, SAMPLE_PANELS.length);
});

test("each sample panel contains all 18 biomarker values", () => {
  for (const sample of SAMPLE_PANELS) {
    assert.equal(Object.keys(sample.values).length, 18, sample.id);
  }
});

test("formatted sample panels parse back into all 18 entries without warnings", () => {
  for (const sample of SAMPLE_PANELS) {
    const analysis = analyzeLabInput(formatSampleAsText(sample));
    assert.equal(analysis.entries.length, 18, sample.id);
    assert.equal(analysis.errors.length, 0, sample.id);
    assert.equal(analysis.warnings.length, 0, sample.id);
  }
});

test("baseline sample is entirely within educational reference bands", () => {
  const analysis = analyzeLabInput(formatSampleAsText(SAMPLE_PANELS[0]));
  assert.deepEqual(analysis.counts, { low: 0, normal: 18, high: 0 });
});

test("small red cell sample flags hemoglobin, hematocrit, MCV, and RBC low", () => {
  const analysis = analyzeLabInput(formatSampleAsText(SAMPLE_PANELS[1]));
  const lowIds = analysis.entries.filter((entry) => entry.status === "low").map((entry) => entry.id);
  assert.deepEqual(lowIds, ["rbc", "hemoglobin", "hematocrit", "mcv"]);
});

test("kidney and liver sample flags expected high markers", () => {
  const analysis = analyzeLabInput(formatSampleAsText(SAMPLE_PANELS[2]));
  const highIds = analysis.entries.filter((entry) => entry.status === "high").map((entry) => entry.id);
  for (const id of ["glucose", "potassium", "bun", "creatinine", "alt", "ast"]) {
    assert.ok(highIds.includes(id), id);
  }
});

test("heart-risk sample flags glucose and lipid abnormalities", () => {
  const analysis = analyzeLabInput(formatSampleAsText(SAMPLE_PANELS[3]));
  const byId = Object.fromEntries(analysis.entries.map((entry) => [entry.id, entry.status]));
  assert.equal(byId.glucose, "high");
  assert.equal(byId.total_cholesterol, "high");
  assert.equal(byId.ldl_cholesterol, "high");
  assert.equal(byId.hdl_cholesterol, "low");
  assert.equal(byId.triglycerides, "high");
});

test("analysis accepts a plain object of marker values", () => {
  const analysis = analyzeLabInput({ glucose: 126, sodium: 140 });
  assert.equal(analysis.entries.length, 2);
  assert.equal(analysis.entries[0].id, "glucose");
});

test("analysis accepts array entries with alternate units", () => {
  const analysis = analyzeLabInput([{ id: "glucose", value: 5, unit: "mmol/L" }]);
  assert.equal(analysis.errors.length, 0);
  closeTo(analysis.entries[0].value, 90.08, 1e-5);
});

test("invalid entries do not prevent valid entries from being analyzed", () => {
  const analysis = analyzeLabInput([
    { id: "glucose", value: 95, unit: "oz" },
    { id: "sodium", value: 140, unit: "mmol/L" }
  ]);
  assert.equal(analysis.entries.length, 1);
  assert.equal(analysis.errors.length, 1);
  assert.equal(analysis.entries[0].id, "sodium");
});

test("range geometry marks an in-band value as within band", () => {
  const geometry = rangeGeometry("glucose", 90, "mg/dL");
  assert.equal(geometry.withinBand, true);
  assert.ok(geometry.valuePercent > geometry.lowPercent);
  assert.ok(geometry.valuePercent < geometry.highPercent);
});

test("range geometry marks a low value outside the band", () => {
  const geometry = rangeGeometry("glucose", 50, "mg/dL");
  assert.equal(geometry.withinBand, false);
  assert.ok(geometry.valuePercent < geometry.lowPercent);
});

test("range geometry expands the scale to include a distant outlier", () => {
  const geometry = rangeGeometry("ldl_cholesterol", 300, "mg/dL");
  assert.ok(geometry.scaleMax >= 300);
  assert.ok(geometry.valuePercent > geometry.highPercent);
});

test("range geometry percentages are deterministic", () => {
  assert.deepEqual(rangeGeometry("glucose", 120, "mg/dL"), rangeGeometry("glucose", 120, "mg/dL"));
});

test("analysis JSON is valid and contains no timestamps", () => {
  const analysis = analyzeLabInput("Glucose: 126 mg/dL");
  const parsed = JSON.parse(analysisToJSON(analysis));
  assert.equal(parsed.entries[0].id, "glucose");
  assert.equal(Object.hasOwn(parsed, "generatedAt"), false);
});

test("whole analysis output is deterministic", () => {
  const input = "Hemoglobin: 10 g/dL\nGlucose: 126 mg/dL";
  assert.equal(JSON.stringify(analyzeLabInput(input)), JSON.stringify(analyzeLabInput(input)));
});

test("reference labels use en dash and canonical units", () => {
  assert.equal(referenceLabel(getBiomarker("hemoglobin")), "12–17.5 g/dL");
});

test("sample formatting is deterministic", () => {
  assert.equal(formatSampleAsText(SAMPLE_PANELS[0]), formatSampleAsText(SAMPLE_PANELS[0]));
});

test("getSamplePanel returns a defensive copy", () => {
  const copy = getSamplePanel("steady-baseline");
  copy.values.glucose = 999;
  assert.notEqual(SAMPLE_PANELS[0].values.glucose, 999);
});

test("getSamplePanel rejects unknown sample ids", () => {
  assert.throws(() => getSamplePanel("missing"), /Unknown sample panel/);
});

test("explanations are available in English and Spanish", () => {
  assert.match(getExplanation("glucose", "en"), /main sugar/);
  assert.match(getExplanation("glucose", "es"), /azúcar principal/);
});

test("analysis checklist uses the exact educational disclaimer", () => {
  const analysis = analyzeLabInput("Glucose: 126 mg/dL");
  assert.equal(analysis.checklist.disclaimer, EDUCATIONAL_DISCLAIMER);
});
