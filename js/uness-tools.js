/* Uness Tools — all third-party engines are loaded from local vendor files only.
   أدوات محلية 100%: لا رفع ولا خدمة خارجية. الملفات المختارة تبقى في المتصفح.
   المحركات: KaTeX/MathJax (الصيغ) — Chart.js (الرسوم) — pdf-lib/JSZip/PapaParse (الملفات)
             QRCode.js (رمز QR) — Exifr (معلومات الصورة) — Fuse.js (البحث). */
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

  /* -------------------- Chart.js (مع عناوين وتنزيل PNG) -------------------- */
  let activeChart = null;

  $("ut-chart-render").addEventListener("click", async () => {
    const raw = $("ut-chart-values").value;
    const values = raw.split(/[;,،\s]+/).filter(Boolean).map(Number);
    if (!values.length || values.some(value => !Number.isFinite(value))) {
      return status("ut-chart-status", "أدخل قيماً رقمية مفصولة بفواصل.", "error");
    }
    let labels = [];
    const rawLabels = $("ut-chart-labels").value.trim();
    if (rawLabels) {
      labels = rawLabels.split(/[;,]/).map(s => s.trim()).filter(Boolean);
      if (labels.length !== values.length) {
        return status("ut-chart-status", "عدد العناوين يجب أن يساوي عدد القيم (" + values.length + ").", "error");
      }
    }
    try {
      await loadScript("vendor/uness-tools/chartjs/chart.umd.min.js");
      if (!window.Chart) throw new Error("Chart.js غير متاح.");
      const canvas = $("ut-chart-canvas");
      if (activeChart) activeChart.destroy();
      activeChart = new window.Chart(canvas, {
        type: $("ut-chart-type").value,
        data: {
          labels: labels.length ? labels : values.map((_, index) => String(index + 1)),
          datasets: [{ label: "القيم", data: values, borderWidth: 2, tension: 0.25 }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          plugins: { legend: { display: true } }
        }
      });
      $("ut-chart-download").disabled = false;
      status("ut-chart-status", "تم إنشاء الرسم البياني محلياً.", "good");
    } catch (error) {
      status("ut-chart-status", error.message || "تعذر إنشاء الرسم.", "error");
    }
  });

  $("ut-chart-download").addEventListener("click", () => {
    if (!activeChart) return;
    try {
      const url = $("ut-chart-canvas").toDataURL("image/png");
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "uness-chart.png";
      anchor.hidden = true;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      status("ut-chart-status", "تم تنزيل الرسم كصورة PNG.", "good");
    } catch (error) {
      status("ut-chart-status", error.message || "تعذر تنزيل الرسم.", "error");
    }
  });

  /* -------------------- تصنيف الملفات للدمج (محلي بالكامل) -------------------- */
  function fileKind(file) {
    const name = String(file.name || "").toLowerCase();
    const type = String(file.type || "").toLowerCase();
    if (type === "application/pdf" || name.endsWith(".pdf")) return "pdf";
    if (type === "text/csv" || name.endsWith(".csv")) return "csv";
    if (type.startsWith("text/") || /\.(txt|md|log)$/.test(name)) return "text";
    return "unknown";
  }

  /* دمج ملفين: PDF (pdf-lib) أو CSV (PapaParse) أو نص عادي — بدون أي رفع */
  $("ut-merge-two").addEventListener("click", async () => {
    const fileA = selectedFiles("ut-merge-file-a")[0];
    const fileB = selectedFiles("ut-merge-file-b")[0];
    if (!fileA || !fileB) return status("ut-merge-status", "اختَر الملفين أولاً.", "error");
    if (fileA.size > 40 * 1024 * 1024 || fileB.size > 40 * 1024 * 1024) {
      return status("ut-merge-status", "الحد الأقصى لحجم كل ملف هو 40 ميغابايت.", "error");
    }
    if (fileA.size + fileB.size > 80 * 1024 * 1024) {
      return status("ut-merge-status", "المجموع يتجاوز 80 ميغابايت.", "error");
    }
    const kindA = fileKind(fileA);
    const kindB = fileKind(fileB);
    if (kindA === "unknown" || kindB === "unknown") {
      return status("ut-merge-status", "نوع غير مدعوم. المدعوم: PDF أو CSV أو ملفات نصية (txt/md/log).", "error");
    }
    if (kindA !== kindB) {
      return status("ut-merge-status", "الملفان من نوعين مختلفين (" +
        (kindA === "pdf" ? "PDF" : kindA === "csv" ? "CSV" : "نص") + " و " +
        (kindB === "pdf" ? "PDF" : kindB === "csv" ? "CSV" : "نص") + ") — اختَر ملفين من نفس النوع.", "error");
    }

    const button = $("ut-merge-two");
    button.disabled = true;
    try {
      if (kindA === "pdf") {
        status("ut-merge-status", "جارٍ دمج صفحات PDF محلياً...");
        await loadScript("vendor/uness-tools/pdf-lib/pdf-lib.min.js");
        if (!window.PDFLib) throw new Error("pdf-lib غير متاحة.");
        const merged = await window.PDFLib.PDFDocument.create();
        for (const file of [fileA, fileB]) {
          const source = await window.PDFLib.PDFDocument.load(await file.arrayBuffer());
          const pages = await merged.copyPages(source, source.getPageIndices());
          pages.forEach(page => merged.addPage(page));
        }
        const bytes = await merged.save();
        downloadBlob(new Blob([bytes], { type: "application/pdf" }), "uness-merged.pdf");
        status("ut-merge-status", "تم دمج الملفين وتنزيل PDF بنجاح.", "good");
      } else if (kindA === "csv") {
        status("ut-merge-status", "جارٍ دمج صفحات CSV محلياً...");
        await loadScript("vendor/uness-tools/papaparse/papaparse.min.js");
        if (!window.Papa) throw new Error("PapaParse غير متاحة.");
        const rows = [];
        let header = null;
        for (const file of [fileA, fileB]) {
          const text = await file.text();
          const parsed = window.Papa.parse(text, { skipEmptyLines: true });
          if (parsed.errors && parsed.errors.length) {
            throw new Error("تعذر تحليل " + file.name + " — تحقق من صيغة CSV.");
          }
          parsed.data.forEach((row, rowIndex) => {
            /* تجاهل تكرار سطر العناوين في الملفات الموالية */
            if (header === null) {
              header = JSON.stringify(row);
              rows.push(row);
            } else if (!(rowIndex === 0 && JSON.stringify(row) === header)) {
              rows.push(row);
            }
          });
        }
        const csv = window.Papa.unparse(rows);
        downloadBlob(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }), "uness-merged.csv");
        status("ut-merge-status", "تم دمج " + rows.length + " سطراً وتنزيل CSV بنجاح.", "good");
      } else {
        status("ut-merge-status", "جارٍ دمج النصوص محلياً...");
        const textA = await fileA.text();
        const textB = await fileB.text();
        const joined = textA.replace(/\s+$/, "") + "\n\n" + textB.replace(/^\s+/, "");
        downloadBlob(new Blob([joined], { type: "text/plain;charset=utf-8" }), "uness-merged.txt");
        status("ut-merge-status", "تم دمج النصين وتنزيل الملف بنجاح.", "good");
      }
    } catch (error) {
      status("ut-merge-status", error.message || "تعذر دمج الملفين.", "error");
    } finally {
      button.disabled = false;
    }
  });

  /* -------------------- pdf-lib: merge several PDFs -------------------- */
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

  /* -------------------- QRCode.js: local QR generator -------------------- */
  $("ut-qr-render").addEventListener("click", async () => {
    const value = $("ut-qr-input").value.trim();
    const stage = $("ut-qr-stage");
    if (!value) return status("ut-qr-status", "اكتب النص أو الرابط أولاً.", "error");
    if (value.length > 1024) return status("ut-qr-status", "النص طويل جداً (الحد 1024 حرفاً).", "error");
    try {
      await loadScript("vendor/uness-tools/qrcode/qrcode.min.js");
      if (!window.QRCode) throw new Error("QRCode.js غير متاحة.");
      stage.replaceChildren();
      new window.QRCode(stage, {
        text: value,
        width: 220,
        height: 220,
        colorDark: "#111827",
        colorLight: "#ffffff",
        correctLevel: window.QRCode.CorrectLevel.M
      });
      $("ut-qr-download").disabled = false;
      status("ut-qr-status", "تم إنشاء الرمز محلياً.", "good");
    } catch (error) {
      stage.replaceChildren();
      status("ut-qr-status", error.message || "تعذر إنشاء رمز QR.", "error");
    }
  });

  $("ut-qr-download").addEventListener("click", () => {
    const stage = $("ut-qr-stage");
    const img = stage.querySelector("img");
    const canvas = stage.querySelector("canvas");
    let dataUrl = img && img.src;
    if (!dataUrl && canvas) dataUrl = canvas.toDataURL("image/png");
    if (!dataUrl) return status("ut-qr-status", "أنشئ الرمز أولاً.", "error");
    const anchor = document.createElement("a");
    anchor.href = dataUrl;
    anchor.download = "uness-qr.png";
    anchor.hidden = true;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    status("ut-qr-status", "تم تنزيل الرمز كصورة PNG.", "good");
  });

  /* -------------------- Exifr: local photo metadata -------------------- */
  const EXIF_FIELDS = [
    ["Make", "الصانع"],
    ["Model", "الطراز"],
    ["LensModel", "العدسة"],
    ["DateTimeOriginal", "تاريخ ووقت اللقطة"],
    ["ExposureTime", "زمن التعريض (ثانية)"],
    ["FNumber", "فتحة العدسة f/"],
    ["ISO", "ISO"],
    ["FocalLength", "البعد البؤري (مم)"],
    ["Orientation", "الاتجاه"],
    ["Software", "البرنامج"]
  ];

  function formatExifValue(key, value) {
    if (value === undefined || value === null || value === "") return "";
    if (key === "ExposureTime" && typeof value === "number") {
      return value >= 1 ? String(Math.round(value * 100) / 100) : ("1/" + Math.round(1 / value));
    }
    if (value instanceof Date) return value.toLocaleString();
    return String(value);
  }

  $("ut-exif-file").addEventListener("change", async () => {
    const file = selectedFiles("ut-exif-file")[0];
    const output = $("ut-exif-output");
    if (!file) return;
    if (file.size > 20 * 1024 * 1024) return status("ut-exif-status", "الحد الأقصى لحجم الصورة هو 20 ميغابايت.", "error");
    try {
      status("ut-exif-status", "جارٍ قراءة بيانات الصورة محلياً...");
      await loadScript("vendor/uness-tools/exifr/exifr.min.js");
      if (!window.exifr) throw new Error("Exifr غير متاحة.");
      const data = await window.exifr.parse(file, { tiff: true, exif: true, gps: false, ifd0: true, xmp: false, icc: false });
      output.replaceChildren();
      let shown = 0;
      EXIF_FIELDS.forEach(([key, label]) => {
        const formatted = formatExifValue(key, data ? data[key] : undefined);
        if (!formatted) return;
        shown++;
        const row = document.createElement("div");
        row.className = "ut-exif-row";
        const name = document.createElement("span");
        name.textContent = label;
        const value = document.createElement("b");
        value.dir = "auto";
        value.textContent = formatted;
        row.append(name, value);
        output.appendChild(row);
      });
      if (!shown) {
        output.innerHTML = "<p class=\"ut-status\">لا توجد بيانات EXIF قابلة للعرض في هذه الصورة.</p>";
        status("ut-exif-status", "تمت القراءة محلياً — لا توجد بيانات EXIF في الملف.", "good");
      } else {
        status("ut-exif-status", "تمت القراءة محلياً (" + shown + " حقل).", "good");
      }
    } catch (error) {
      status("ut-exif-status", error.message || "تعذر قراءة بيانات الصورة.", "error");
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
})();