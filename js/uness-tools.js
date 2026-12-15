/* Uness Tools — all third-party engines are loaded from local vendor files only. */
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

  /* -------------------- Mermaid diagrams -------------------- */
  $("ut-diagram-render").addEventListener("click", async () => {
    const source = $("ut-diagram-source").value.trim();
    const output = $("ut-diagram-output");
    if (!source) return status("ut-diagram-status", "اكتب وصف المخطط أولاً.", "error");
    try {
      await Promise.all([
        loadScript("vendor/uness-tools/mermaid/mermaid.min.js"),
        loadScript("vendor/uness-tools/dompurify/purify.min.js")
      ]);
      if (!window.mermaid || !window.DOMPurify) throw new Error("مكتبة المخططات أو التنظيف غير متاحة.");
      window.mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: "neutral" });
      const rendered = await window.mermaid.render("uness-diagram-" + Date.now(), source);
      output.innerHTML = window.DOMPurify.sanitize(rendered.svg, { USE_PROFILES: { svg: true, svgFilters: true } });
      if (typeof rendered.bindFunctions === "function") rendered.bindFunctions(output);
      status("ut-diagram-status", "تم إنشاء المخطط محلياً.", "good");
    } catch (error) {
      output.replaceChildren();
      status("ut-diagram-status", error.message || "تعذر إنشاء المخطط؛ راجع صياغة Mermaid.", "error");
    }
  });

  /* -------------------- Highlight.js -------------------- */
  $("ut-code-render").addEventListener("click", async () => {
    const source = $("ut-code-input").value;
    const language = $("ut-code-language").value;
    const output = $("ut-code-output");
    try {
      await Promise.all([
        loadScript("vendor/uness-tools/highlight/highlight.min.js"),
        loadScript("vendor/uness-tools/dompurify/purify.min.js")
      ]);
      if (!window.hljs) throw new Error("Highlight.js غير متاحة.");
      const highlighted = window.hljs.highlight(source, { language, ignoreIllegals: true }).value;
      output.innerHTML = "<pre><code class=\"hljs\">" +
        window.DOMPurify.sanitize(highlighted, { USE_PROFILES: { html: true } }) +
        "</code></pre>";
      status("ut-code-status", "تم تلوين الكود محلياً.", "good");
    } catch (error) {
      status("ut-code-status", error.message || "تعذر تلوين الكود.", "error");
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
      if (!window.Chart) throw new Error("Chart.js غير متاح.");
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

  /* -------------------- PDF.js local reader -------------------- */
  let pdfDocument = null;
  let pdfPageNumber = 1;

  async function renderPdfPage() {
    if (!pdfDocument) return;
    const page = await pdfDocument.getPage(pdfPageNumber);
    const canvas = $("ut-pdf-canvas");
    const context = canvas.getContext("2d");
    const base = page.getViewport({ scale: 1 });
    const availableWidth = Math.max(280, canvas.parentElement.clientWidth - 24);
    const scale = Math.min(1.8, availableWidth / base.width);
    const viewport = page.getViewport({ scale });
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    await page.render({ canvasContext: context, viewport }).promise;
    $("ut-pdf-page").textContent = pdfPageNumber + " / " + pdfDocument.numPages;
    $("ut-pdf-prev").disabled = pdfPageNumber <= 1;
    $("ut-pdf-next").disabled = pdfPageNumber >= pdfDocument.numPages;
  }

  $("ut-pdf-file").addEventListener("change", async () => {
    const file = selectedFiles("ut-pdf-file")[0];
    if (!file) return;
    if (file.size > 40 * 1024 * 1024) return status("ut-pdf-status", "الحد الأقصى لحجم PDF هو 40 ميغابايت.", "error");
    try {
      status("ut-pdf-status", "جارٍ فتح الملف محلياً...");
      const pdfjs = await loadModule("../vendor/uness-tools/pdfjs/pdf.min.mjs");
      pdfjs.GlobalWorkerOptions.workerSrc = "vendor/uness-tools/pdfjs/pdf.worker.min.mjs";
      if (pdfDocument) {
        try { await pdfDocument.destroy(); } catch (error) {}
      }
      pdfDocument = await pdfjs.getDocument({
        data: await file.arrayBuffer(),
        cMapUrl: "vendor/uness-tools/pdfjs/cmaps/",
        cMapPacked: true,
        standardFontDataUrl: "vendor/uness-tools/pdfjs/standard_fonts/"
      }).promise;
      pdfPageNumber = 1;
      await renderPdfPage();
      status("ut-pdf-status", "تم فتح الملف دون رفعه إلى أي خادم.", "good");
    } catch (error) {
      pdfDocument = null;
      status("ut-pdf-status", error.message || "تعذر فتح ملف PDF.", "error");
    }
  });

  $("ut-pdf-prev").addEventListener("click", async () => {
    if (!pdfDocument || pdfPageNumber <= 1) return;
    pdfPageNumber -= 1;
    try { await renderPdfPage(); } catch (error) { status("ut-pdf-status", error.message, "error"); }
  });

  $("ut-pdf-next").addEventListener("click", async () => {
    if (!pdfDocument || pdfPageNumber >= pdfDocument.numPages) return;
    pdfPageNumber += 1;
    try { await renderPdfPage(); } catch (error) { status("ut-pdf-status", error.message, "error"); }
  });

  /* -------------------- Tesseract.js local OCR -------------------- */
  $("ut-ocr-run").addEventListener("click", async () => {
    const file = selectedFiles("ut-ocr-file")[0];
    if (!file) return status("ut-ocr-status", "اختَر صورة أولاً.", "error");
    if (file.size > 12 * 1024 * 1024) return status("ut-ocr-status", "الحد الأقصى لحجم الصورة هو 12 ميغابايت.", "error");
    const button = $("ut-ocr-run");
    const progress = $("ut-ocr-progress");
    button.disabled = true;
    progress.value = 0;
    $("ut-ocr-output").value = "";
    let worker = null;
    try {
      status("ut-ocr-status", "جارٍ تهيئة محرك OCR واللغات المحلية...");
      await loadScript("vendor/uness-tools/tesseract/tesseract.min.js");
      if (!window.Tesseract) throw new Error("Tesseract.js غير متاح.");
      const language = $("ut-ocr-language").value;
      worker = await window.Tesseract.createWorker(language, 1, {
        workerPath: "vendor/uness-tools/tesseract/worker.min.js",
        corePath: "vendor/uness-tools/tesseract/core/",
        langPath: "vendor/uness-tools/tesseract/lang",
        gzip: true,
        /* Avoid blob-worker CSP inheritance; run the bundled same-origin worker directly. */
        workerBlobURL: false,
        errorHandler: (error) => { console.error("[Uness Tools OCR worker]", error); },
        logger: (message) => {
          if (message && typeof message.progress === "number") {
            progress.value = Math.max(0, Math.min(1, message.progress));
          }
          if (message && message.status) status("ut-ocr-status", message.status);
        }
      });
      const result = await worker.recognize(file);
      $("ut-ocr-output").value = result && result.data ? result.data.text : "";
      $("ut-ocr-copy").disabled = !$("ut-ocr-output").value;
      progress.value = 1;
      status("ut-ocr-status", "اكتمل استخراج النص محلياً.", "good");
    } catch (error) {
      console.error("[Uness Tools OCR]", error);
      const detail = error && (error.message || error.reason || error.error);
      status("ut-ocr-status", detail ? "تعذر استخراج النص: " + String(detail).slice(0, 180) : "تعذر استخراج النص من الصورة. راجع سجل المتصفح للتفاصيل.", "error");
    } finally {
      if (worker) {
        try { await worker.terminate(); } catch (error) {}
      }
      button.disabled = false;
    }
  });

  $("ut-ocr-copy").addEventListener("click", async () => {
    const value = $("ut-ocr-output").value;
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      status("ut-ocr-status", "تم نسخ النص.", "good");
    } catch (error) {
      $("ut-ocr-output").focus();
      $("ut-ocr-output").select();
      status("ut-ocr-status", "حدّد النص ثم انسخه يدوياً.", "error");
    }
  });

  /* -------------------- pdf-lib: merge PDFs -------------------- */
  $("ut-pdf-merge").addEventListener("click", async () => {
    const files = selectedFiles("ut-pdf-merge-files");
    if (files.length < 2) return status("ut-pdf-merge-status", "اختَر ملفي PDF على الأقل.", "error");
    if (files.length > 12 || files.reduce((sum, file) => sum + file.size, 0) > 80 * 1024 * 1024) {
      return status("ut-pdf-merge-status", "الحد الأقصى 12 ملفاً ومجموع 80 ميغابايت.", "error");
    }
    const button = $("ut-pdf-merge");
    button.disabled = true;
    try {
      status("ut-pdf-merge-status", "جارٍ دمج الصفحات محلياً...");
      await loadScript("vendor/uness-tools/pdf-lib/pdf-lib.min.js");
      if (!window.PDFLib) throw new Error("pdf-lib غير متاحة.");
      const merged = await window.PDFLib.PDFDocument.create();
      for (const file of files) {
        if (file.type && file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
          throw new Error("الملف " + file.name + " ليس PDF.");
        }
        const source = await window.PDFLib.PDFDocument.load(await file.arrayBuffer());
        const pages = await merged.copyPages(source, source.getPageIndices());
        pages.forEach(page => merged.addPage(page));
      }
      const bytes = await merged.save();
      downloadBlob(new Blob([bytes], { type: "application/pdf" }), "uness-merged.pdf");
      status("ut-pdf-merge-status", "تم الدمج وتنزيل الملف بنجاح.", "good");
    } catch (error) {
      status("ut-pdf-merge-status", error.message || "تعذر دمج الملفات.", "error");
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
        const safeName = file.name.replace(/[\\/\\\\]/g, "_") || ("file-" + (index + 1));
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
