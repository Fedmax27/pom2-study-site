/* Qbank v2 kit (2026-12-12): typed questions for MSK + Neuro. How to write them: qbank/WRITING.md.
   Each Q2.<type>({...}) call adds one entry to window.QB. `src` is a list of class-qbank ids
   (e.g. ["workbook-neuro-Q5", "new-neuro-Q51"]) or omitted for a POM2 original. */
window.QB = window.QB || [];
window.Q2 = (function () {
  const URL = "https://schulichmed.github.io/preclerkship/pom2/qbank.html#q-";
  const SETS = [["workbook-", "Workbook"], ["hippo-", "HippoNotes"], ["module-", "Module case"], ["new-", "CBL case"], ["reviews-", "Review slides"]];
  function label(id) {
    const set = SETS.find(([p]) => id.startsWith(p));
    const unit = /-msk-/.test(id) ? "MSK" : /-neuro-/.test(id) ? "Neuro" : "";
    const num = (id.match(/Q\d+[a-z]?$/i) || [id])[0];
    return [set ? set[1] : "Class qbank", unit, num].filter(Boolean).join(" ");
  }
  function source(list) {
    if (!list || !list.length) return { t: "POM2 original" };
    return { t: "Adapted from the class qbank", list: list.map((id) => ({ label: label(id), u: URL + id })) };
  }
  function add(type) {
    return function (o) {
      const e = Object.assign({}, o, { type, srcIds: o.src || [] });
      e.src = source(o.src);
      window.QB.push(e);
      return e;
    };
  }
  return { sba: add("sba"), sata: add("sata"), pick: add("pick"), order: add("order"), match: add("match"), case: add("case") };
})();
