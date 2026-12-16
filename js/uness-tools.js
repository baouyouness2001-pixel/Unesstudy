/* Uness Tools — all third-party engines are loaded from local vendor files only.
   Gadgets removed per 2026-12 restructuring: PDF reader (PDF.js), Mermaid
   diagrams, OCR (Tesseract.js) and the Highlight.js code viewer.
   Kept and improved: math rendering, charts, local file tools (two-file PDF
   merge with strict type validation + ZIP), and course search. */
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

  function selectedFile(inputId) {
    const input = $(inputId);
    return input && input.files && input.files[0] ? input.files[0] : null;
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
  $("ut-chart-render").addEventListener("click", async () => {
    const raw = $("ut-chart-values").value;
    const values = raw.split(/[;,،\\s]+/).filter(Boolean).map(Number);
    if (!values.length || values.some(value => !Number.isFinite(value))) {
      return status("ut-chart-status", "أدخل قيماً رقمية مفصولة بفواصل.", "error");
    }
    try {
      await loadScript("vendor/uness-tools/chartjs/chart.umd.min.js");
      if (!window.Chart) throw new Error("Chart.js غير متاحة.");
      const canvas = $("ut-chart-canvas");
      if (activeChart) activeChart.destroy();
      activeChart = new window.Chart(canvas, {
        type: $("ut-chart-type").value,
        data: {
          labels: values.map((_, index) => String(index + 1)),
          datasets: [{ label: "القيم", data: values, borderWidth: 2, tension: 0.25 }]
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

  /* -------------------- pdf-lib: merge exactly two PDF files -------------------- */
  function isPdfFile(file) {
    if (!file) return false;
    const typeOk = !file.type || file.type === "application/pdf";
    const nameOk = file.name.toLowerCase().endsWith(".pdf");
    return typeOk && nameOk;
  }

  function checkMergePicker(inputId, statusId) {
    const file = selectedFile(inputId);
    if (!file) {
      status(statusId, "لم يتم اختيار ملف.", "error");
      return null;
    }
    if (!isPdfFile(file)) {
      status(statusId, "نوع الملف غير صالح: اختَر ملف PDF فقط.", "error");
      return null;
    }
    if (file.size > 40 * 1024 * 1024) {
      status(statusId, "الحد الأقصى لحجم الملف الواحد هو 40 ميغابايت.", "error");
      return null;
    }
    status(statusId, file.name + " (" + Math.round(file.size / 1024) + " كيلوبايت) — جاهز.", "good");
    return file;
  }

  $("ut-pdf-merge").addEventListener("click", async () => {
    const fileA = checkMergePicker("ut-pdf-merge-a", "ut-pdf-merge-a-status");
    const fileB = checkMergePicker("ut-pdf-merge-b", "ut-pdf-merge-b-status");
    if (!fileA || !fileB) {
      return status("ut-pdf-merge-status", "اختَر ملفي PDF (الأول ثم الثاني) قبل الدمج.", "error");
    }
    const button = $("ut-pdf-merge");
    button.disabled = true;
    try {
      status("ut-pdf-merge-status", "جارٍ دمج الملفين محلياً في المتصفح...");
      await loadScript("vendor/uness-tools/pdf-lib/pdf-lib.min.js");
      if (!window.PDFLib) throw new Error("pdf-lib غير متاحة.");
      const merged = await window.PDFLib.PDFDocument.create();
      for (const file of [fileA, fileB]) {
        const source = await window.PDFLib.PDFDocument.load(await file.arrayBuffer());
        const pages = await merged.copyPages(source, source.getPageIndices());
        pages.forEach(page => merged.addPage(page));
      }
      const bytes = await merged.save();
      /* النتيجة قابلة للتنزيل مباشرة — ولا شيء يغادر المتصفح */
      downloadBlob(new Blob([bytes], { type: "application/pdf" }), "uness-merged.pdf");
      status("ut-pdf-merge-status", "تم دمج الملفين وتنزيل النتيجة بنجاح (" + bytes.length + " بايت).", "good");
    } catch (error) {
      status("ut-pdf-merge-status", error.message || "تعذر دمج الملفين.", "error");
    } finally {
      button.disabled = false;
    }
  });

  /* تحقق فوري من النوع عند اختيار كل ملف (قبل الضغط على دمج) */
  $("ut-pdf-merge-a").addEventListener("change", () => {
    checkMergePicker("ut-pdf-merge-a", "ut-pdf-merge-a-status");
  });
  $("ut-pdf-merge-b").addEventListener("change", () => {
    checkMergePicker("ut-pdf-merge-b", "ut-pdf-merge-b-status");
  });

  /* -------------------- JSZip: create local archive -------------------- */
  $("ut-zip-create").addEventListener("click", async () => {
    const input = $("ut-zip-files");
    const files = input && input.files ? Array.from(input.files) : [];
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
        const safeName = file.name.replace(/[\\\\/]/g, "_") || ("file-" + (index + 1));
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
        const text = String(item.content || "").replace(/\\s+/g, " ").trim();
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
})();
