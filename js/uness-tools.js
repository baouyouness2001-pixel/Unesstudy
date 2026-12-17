/* Uness Tools — all third-party engines are loaded from local vendor files only. */
/* Removed per 2026-12 restructure: PDF.js reader, Mermaid diagrams, Tesseract OCR,
   Highlight.js viewer. Kept and improved: Fuse.js search, KaTeX/MathJax, Chart.js,
   pdf-lib two-file merge, JSZip archive. */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const scriptPromises = new Map();
  const modulePromises = new Map();

  function status(id, message, kind) {
    const node = $(id);
    if (!node) return;
    node.textContent = message || "";
    node.classList.toggle("is-error", kind === "error");
    node.classList.toggle("is-good", kind === "good");
  }

  function loadScript(path) {
    if (scriptPromises.has(path)) return scriptPromises.get(path);
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = path;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("تعذر تحميل الملف المحلي: " + path));
      document.head.appendChild(script);
    });
    scriptPromises.set(path, promise);
    return promise;
  }

  function loadModule(path) {
    if (modulePromises.has(path)) return modulePromises.get(path);
    const promise = import(path);
    modulePromises.set(path, promise);
    return promise;
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.hidden = true;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function selectedFiles(inputId) {
    const input = $(inputId);
    return input && input.files ? Array.from(input.files) : [];
  }

  /* -------------------- KaTeX / MathJax -------------------- */
  $("ut-math-katex").addEventListener("click", () => {
    const source = $("ut-math-input").value.trim();
    const output = $("ut-math-output");
    if (!source) return status("ut-math-status", "اكتب صيغة رياضية أولاً.", "error");
    if (!window.katex) return status("ut-math-status", "KaTeX غير متاح.", "error");
    try {
      window.katex.render(source, output, { throwOnError: false, displayMode: true, strict: "ignore" });
      status("ut-math-status", "تم العرض محلياً بواسطة KaTeX.", "good");
    } catch (error) {
      status("ut-math-status", error.message || "تعذر عرض الصيغة.", "error");
    }
  });

  $("ut-math-mathjax").addEventListener("click", async () => {
    const source = $("ut-math-input").value.trim();
    const output = $("ut-math-output");
    if (!source) return status("ut-math-status", "اكتب صيغة رياضية أولاً.", "error");
    try {
      if (!window.MathJax) {
        window.MathJax = {
          tex: { inlineMath: [["\\(", "\\)"]], displayMath: [["\\[", "\\]"]] },
          svg: { fontCache: "global" },
          startup: { typeset: false }
        };
        await loadScript("vendor/uness-tools/mathjax/tex-svg.js");
        if (window.MathJax.startup && window.MathJax.startup.promise) {
          await window.MathJax.startup.promise;
        }
      }
      if (window.MathJax.typesetClear) window.MathJax.typesetClear([output]);
      output.textContent = "\\[" + source + "\\]";
      await window.MathJax.typesetPromise([output]);
      status("ut-math-status", "تم العرض محلياً بواسطة MathJax.", "good");
    } catch (error) {
      status("ut-math-status", error.message || "تعذر تشغيل MathJax المحلي.", "error");
    }
  });

  /* -------------------- Chart.js -------------------- */
  let activeChart = null;

  function parseChartValues(raw) {
    return raw.split(/[;,،\s]+/).filter(Boolean).map(Number);
  }

  $("ut-chart-render").addEventListener("click", async () => {
    const values = parseChartValues($("ut-chart-values").value);
    if (!values.length || values.some(value => !Number.isFinite(value))) {
      return status("ut-chart-status", "أدخل قيماً رقمية مفصولة بفواصل.", "error");
    }
    const rawLabels = $("ut-chart-labels").value.trim();
    let labels = null;
    if (rawLabels) {
      labels = rawLabels.split(/[;,]+/).map(s => s.trim()).filter(Boolean);
      if (labels.length !== values.length) {
        return status("ut-chart-status", "عدد العناوين يجب أن يساوي عدد القيم (" + values.length + ").", "error");
      }
    }
    const type = $("ut-chart-type").value;
    try {
      await loadScript("vendor/uness-tools/chartjs/chart.umd.min.js");
      if (!window.Chart) throw new Error("Chart.js غير متاح.");
      const canvas = $("ut-chart-canvas");
      if (activeChart) activeChart.destroy();
      const styles = getComputedStyle(document.documentElement);
      const primary = styles.getPropertyValue("--primary").trim() || "#2563eb";
      const isCircular = type === "pie" || type === "doughnut";
      const palette = ["#2563eb", "#16a34a", "#d97706", "#dc2626", "#7c3aed", "#0891b2", "#be185d", "#65a30d"];
      activeChart = new window.Chart(canvas, {
        type,
        data: {
          labels: labels || values.map((_, index) => String(index + 1)),
          datasets: [{
            label: "القيم",
            data: values,
            backgroundColor: isCircular ? palette : (primary + "cc"),
            borderColor: isCircular ? "#ffffff" : primary,
            borderWidth: 2,
            tension: 0.25
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: true } }
        }
      });
      status("ut-chart-status", "تم إنشاء الرسم البياني محلياً.", "good");
    } catch (error) {
      status("ut-chart-status", error.message || "تعذر إنشاء الرسم.", "error");
    }
  });

  /* -------------------- pdf-lib: strict two-file merge -------------------- */
  const MERGE_INPUTS = ["ut-merge-file-a", "ut-merge-file-b"];

  function updateMergeCount() {
    const count = MERGE_INPUTS.filter(id => selectedFiles(id).length > 0).length;
    const node = $("ut-merge-count");
    if (node) node.textContent = count + " / 2";
  }

  MERGE_INPUTS.forEach(id => {
    const input = $(id);
    if (!input) return;
    input.addEventListener("change", () => {
      updateMergeCount();
      const file = selectedFiles(id)[0];
      if (!file) return;
      /* Type validation happens on selection too, for early feedback. */
      if (!isPdfCandidate(file)) {
        input.value = "";
        updateMergeCount();
        status("ut-merge-status", "الملف المختار في «" + (id.endsWith("a") ? "الأول" : "الثاني") + "» ليس PDF — اختَر ملفاً بصيغة PDF فقط.", "error");
      } else {
        status("ut-merge-status", "");
      }
    });
  });

  function isPdfCandidate(file) {
    if (!file) return false;
    const nameOk = file.name.toLowerCase().endsWith(".pdf");
    const typeOk = !file.type || file.type === "application/pdf";
    return nameOk && typeOk;
  }

  async function looksLikePdf(file) {
    /* Magic-bytes check: a real PDF starts with "%PDF-". */
    try {
      const head = new Uint8Array(await file.slice(0, 5).arrayBuffer());
      return String.fromCharCode.apply(null, head) === "%PDF-";
    } catch (error) {
      return false;
    }
  }

  $("ut-merge").addEventListener("click", async () => {
    const fileA = selectedFiles("ut-merge-file-a")[0];
    const fileB = selectedFiles("ut-merge-file-b")[0];
    if (!fileA || !fileB) {
      return status("ut-merge-status", "اختَر الملفين: ملف PDF في المربع الأول وملف PDF في المربع الثاني.", "error");
    }
    if (!isPdfCandidate(fileA)) return status("ut-merge-status", "الملف الأول ليس PDF.", "error");
    if (!isPdfCandidate(fileB)) return status("ut-merge-status", "الملف الثاني ليس PDF.", "error");
    if (fileA.size + fileB.size > 80 * 1024 * 1024) {
      return status("ut-merge-status", "الحد الأقصى لمجموع الملفين هو 80 ميغابايت.", "error");
    }
    const button = $("ut-merge");
    button.disabled = true;
    try {
      status("ut-merge-status", "جارٍ التحقق من الصيغة والدمج محلياً...");
      if (!await looksLikePdf(fileA)) throw new Error("الملف الأول ليس ملف PDF صالحاً (توقيع PDF مفقود).");
      if (!await looksLikePdf(fileB)) throw new Error("الملف الثاني ليس ملف PDF صالحاً (توقيع PDF مفقود).");
      await loadScript("vendor/uness-tools/pdf-lib/pdf-lib.min.js");
      if (!window.PDFLib) throw new Error("pdf-lib غير متاحة.");
      const merged = await window.PDFLib.PDFDocument.create();
      for (const file of [fileA, fileB]) {
        const source = await window.PDFLib.PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
        const pages = await merged.copyPages(source, source.getPageIndices());
        pages.forEach(page => merged.addPage(page));
      }
      const bytes = await merged.save();
      downloadBlob(new Blob([bytes], { type: "application/pdf" }), "uness-merged.pdf");
      status("ut-merge-status", "تم الدمج محلياً وتنزيل الملف بنجاح.", "good");
    } catch (error) {
      status("ut-merge-status", error.message || "تعذر دمج الملفين.", "error");
    } finally {
      button.disabled = false;
    }
  });

  /* -------------------- JSZip: create local archive -------------------- */
  $("ut-zip-create").addEventListener("click", async () => {
    const files = selectedFiles("ut-zip-files");
    if (!files.length) return status("ut-zip-status", "اختَر ملفاً واحداً على الأقل.", "error");
    if (files.length > 80 || files.reduce((sum, file) => sum + file.size, 0) > 100 * 1024 * 1024) {
      return status("ut-zip-status", "الحد الأقصى 80 ملفاً ومجموع 100 ميغابايت.", "error");
    }
    const button = $("ut-zip-create");
    button.disabled = true;
    try {
      status("ut-zip-status", "جارٍ ضغط الملفات محلياً...");
      await loadScript("vendor/uness-tools/jszip/jszip.min.js");
      if (!window.JSZip) throw new Error("JSZip غير متاحة.");
      const zip = new window.JSZip();
      files.forEach((file, index) => {
        const safeName = file.name.replace(/[\/\\]/g, "_") || ("file-" + (index + 1));
        zip.file(safeName, file);
      });
      const blob = await zip.generateAsync({ type: "blob", compression: "DEFLATE", compressionOptions: { level: 6 } });
      downloadBlob(blob, "uness-files.zip");
      status("ut-zip-status", "تم إنشاء ملف ZIP وتنزيله.", "good");
    } catch (error) {
      status("ut-zip-status", error.message || "تعذر ضغط الملفات.", "error");
    } finally {
      button.disabled = false;
    }
  });

  /* -------------------- Fuse.js: search course content -------------------- */
  let searchPromise = null;

  function collectText(value, result) {
    if (typeof value === "string") {
      result.push(value);
    } else if (Array.isArray(value)) {
      value.forEach(item => collectText(item, result));
    } else if (value && typeof value === "object") {
      Object.keys(value).forEach(key => {
        if (key !== "id" && key !== "source") collectText(value[key], result);
      });
    }
    return result;
  }

  function sectionHref(key) {
    const parts = key.split("/");
    const chap = parts[0] || "chap1";
    const sec = parts[1] || "";
    if (sec === "qcm") return "qcm.html?chap=" + encodeURIComponent(chap);
    if (sec === "flashcards") return "flashcards.html?chap=" + encodeURIComponent(chap);
    if (sec === "fiche") return "fiche.html?chap=" + encodeURIComponent(chap);
    return "section.html?chap=" + encodeURIComponent(chap) + "&sec=" + encodeURIComponent(sec);
  }

  async function buildSearchIndex() {
    if (searchPromise) return searchPromise;
    searchPromise = (async () => {
      const records = [];
      if (typeof SECTION_FILES !== "undefined") {
        const entries = Object.entries(SECTION_FILES).flatMap(([key, paths]) =>
          (Array.isArray(paths) ? paths : [paths]).map((path, index) => ({ key, path, index }))
        );
        for (const entry of entries) {
          window.SECTION_CONTENT = null;
          try {
            await loadScript(entry.path);
            const data = window.SECTION_CONTENT;
            if (!data || !Array.isArray(data.slides)) continue;
            const chapter = typeof getChapter === "function" ? getChapter(data.chap) : null;
            const section = typeof getSection === "function" ? getSection(data.chap, data.sec) : null;
            data.slides.forEach((slide, index) => {
              const textParts = collectText(slide, []);
              records.push({
                title: slide.title || (section && section.fr) || "Cours",
                subtitle: (section && section.ar) || (chapter && chapter.titleAr) || data.chap,
                content: textParts.join(" "),
                href: sectionHref(entry.key),
                source: data.chap + " / " + data.sec + " — " + (index + 1)
              });
            });
          } catch (error) {
            /* A single unavailable lesson file must not block the remaining index. */
          }
        }
      }

      if (typeof ALGO_COURSE !== "undefined" && Array.isArray(ALGO_COURSE.chapters)) {
        ALGO_COURSE.chapters.forEach(chapter => {
          (chapter.lessons || []).forEach(lesson => {
            records.push({
              title: lesson.titleFr || "Algorithmique",
              subtitle: lesson.titleAr || chapter.titleAr || "",
              content: collectText(lesson, []).join(" "),
              href: "algo.html",
              source: chapter.titleFr || "Algorithmique"
            });
          });
          (chapter.exercices || []).forEach(exercise => {
            records.push({
              title: exercise.titleFr || exercise.tag || "Exercice",
              subtitle: "تمرين في الخوارزميات",
              content: collectText(exercise, []).join(" "),
              href: "algo.html",
              source: chapter.titleFr || "Algorithmique"
            });
          });
        });
      }

      if (!records.length) throw new Error("لم أتمكن من تحميل محتوى الدروس المتاح.");
      const module = await loadModule("../vendor/uness-tools/fuse/fuse.min.mjs");
      const Fuse = module.default || module.Fuse;
      return { records, fuse: new Fuse(records, {
        keys: [
          { name: "title", weight: 0.25 },
          { name: "subtitle", weight: 0.2 },
          { name: "content", weight: 0.55 }
        ],
        threshold: 0.36,
        ignoreLocation: true,
        minMatchCharLength: 2
      }) };
    })();
    return searchPromise;
  }

  async function runSearch() {
    const query = $("ut-search-query").value.trim();
    if (query.length < 2) return status("ut-search-status", "اكتب حرفين على الأقل للبحث.", "error");
    const button = $("ut-search-button");
    button.disabled = true;
    status("ut-search-status", "جارٍ تجهيز فهرس الدروس محلياً...");
    $("ut-search-results").replaceChildren();
    try {
      const index = await buildSearchIndex();
      const results = index.fuse.search(query, { limit: 30 });
      status("ut-search-status", "عدد النتائج: " + results.length + " — تمت المعالجة محلياً.", "good");
      if (!results.length) {
        $("ut-search-results").textContent = "لا توجد نتائج مطابقة.";
        return;
      }
      results.forEach(result => {
        const item = result.item;
        const link = document.createElement("a");
        link.className = "ut-result";
        link.href = item.href;
        const title = document.createElement("strong");
        title.textContent = item.title;
        const snippet = document.createElement("span");
        const text = String(item.content || "").replace(/\s+/g, " ").trim();
        snippet.textContent = (item.source ? item.source + " — " : "") + text.slice(0, 190) + (text.length > 190 ? "…" : "");
        link.append(title, snippet);
        $("ut-search-results").appendChild(link);
      });
    } catch (error) {
      status("ut-search-status", error.message || "تعذر البحث داخل الدروس.", "error");
    } finally {
      button.disabled = false;
    }
  }

  $("ut-search-button").addEventListener("click", runSearch);
  $("ut-search-query").addEventListener("keydown", event => {
    if (event.key === "Enter") runSearch();
  });

  updateMergeCount();
})();
