/* Uness Tools — all third-party engines are loaded from local vendor files only. */
/* Removed per 2026-12 restructure: PDF.js reader, Mermaid diagrams, Tesseract OCR,
   Highlight.js viewer, chess game. Kept and improved: Fuse.js search, KaTeX/MathJax,
   Chart.js, pdf-lib multi-file ordered merge, JSZip archive.
   New local media/data tools (2026-12): QRCode.js, Papa Parse (CSV), Exifr (EXIF),
   OpenCV.js (image processing), Fabric.js (image drawing), JSXGraph (function curves). */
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

  /* -------------------- pdf-lib: multi-file ordered merge -------------------- */
  const mergeState = { files: [] };

  function renderMergeList() {
    const list = $("ut-merge-list");
    const count = $("ut-merge-count");
    if (!list || !count) return;
    list.replaceChildren();
    mergeState.files.forEach((file, index) => {
      const item = document.createElement("li");
      item.className = "ut-merge-item";
      const label = document.createElement("span");
      label.className = "ut-merge-name";
      label.textContent = (index + 1) + ". " + file.name + " — " + Math.max(1, Math.round(file.size / 1024)) + " كيلوبايت";
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "ut-merge-remove";
      remove.textContent = "إزالة";
      remove.setAttribute("aria-label", "إزالة " + file.name);
      remove.addEventListener("click", () => {
        mergeState.files.splice(index, 1);
        renderMergeList();
        status("ut-merge-status", "");
      });
      item.append(label, remove);
      list.appendChild(item);
    });
    count.textContent = "العدد: " + mergeState.files.length;
  }

  const mergeInput = $("ut-merge-files");
  if (mergeInput) {
    mergeInput.addEventListener("change", () => {
      const picked = Array.from(mergeInput.files || []);
      if (!picked.length) return;
      let rejected = 0;
      for (const file of picked) {
        if (isPdfCandidate(file)) {
          mergeState.files.push(file);
        } else {
          rejected++;
        }
      }
      mergeInput.value = "";
      renderMergeList();
      if (rejected === picked.length) {
        status("ut-merge-status", "الملفات المختارة ليست PDF — اختَر ملفات بصيغة PDF فقط.", "error");
      } else if (rejected) {
        status("ut-merge-status", "أُضيفت الملفات الصالحة بالترتيب، ورُفض " + rejected + " ملف ليس PDF.", "error");
      } else {
        status("ut-merge-status", "");
      }
    });
  }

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
    const files = mergeState.files;
    if (files.length < 2) {
      return status("ut-merge-status", "اختَر ملفين PDF على الأقل بالترتيب المطلوب.", "error");
    }
    const totalSize = files.reduce((sum, file) => sum + file.size, 0);
    if (totalSize > 80 * 1024 * 1024) {
      return status("ut-merge-status", "الحد الأقصى لمجموع الملفات هو 80 ميغابايت.", "error");
    }
    const button = $("ut-merge");
    button.disabled = true;
    try {
      status("ut-merge-status", "جارٍ التحقق من الصيغة والدمج محلياً...");
      for (const file of files) {
        if (!await looksLikePdf(file)) throw new Error("الملف «" + file.name + "» ليس ملف PDF صالحاً (توقيع PDF مفقود).");
      }
      await loadScript("vendor/uness-tools/pdf-lib/pdf-lib.min.js");
      if (!window.PDFLib) throw new Error("pdf-lib غير متاحة.");
      const merged = await window.PDFLib.PDFDocument.create();
      for (const file of files) {
        const source = await window.PDFLib.PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
        const pages = await merged.copyPages(source, source.getPageIndices());
        pages.forEach(page => merged.addPage(page));
      }
      const bytes = await merged.save();
      downloadBlob(new Blob([bytes], { type: "application/pdf" }), "uness-merged.pdf");
      status("ut-merge-status", "تم الدمج محلياً وتنزيل الملف بنجاح — " + files.length + " ملفات بالترتيب المختار.", "good");
    } catch (error) {
      status("ut-merge-status", error.message || "تعذر دمج الملفات.", "error");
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

  /* ==================== أدوات الوسائط والبيانات (محلية بالكامل) ==================== */

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("تعذر فتح الملف."));
      reader.readAsDataURL(file);
    });
  }

  function dataUrlToImage(dataUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("تعذر فتح الصورة."));
      img.src = dataUrl;
    });
  }

  function dataUrlToBlob(dataUrl) {
    const parts = String(dataUrl).split(",");
    const mime = (parts[0].match(/data:([^;]+)/) || [])[1] || "image/png";
    const binary = atob(parts[1] || "");
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  }

  /* -------------------- QRCode.js: local QR generator -------------------- */
  $("ut-qr-make").addEventListener("click", async () => {
    const text = $("ut-qr-text").value.trim();
    if (!text) return status("ut-qr-status", "اكتب النص أو الرابط أولاً.", "error");
    if (text.length > 1000) return status("ut-qr-status", "النص طويل جداً — الحد 1000 حرف.", "error");
    const button = $("ut-qr-make");
    button.disabled = true;
    try {
      await loadScript("vendor/qrcodejs/qrcode.min.js");
      if (!window.QRCode) throw new Error("QRCode غير متاح.");
      const output = $("ut-qr-output");
      output.replaceChildren();
      $("ut-qr-download").hidden = true;
      new window.QRCode(output, { text, width: 200, height: 200, correctLevel: window.QRCode.CorrectLevel.M });
      $("ut-qr-download").hidden = false;
      status("ut-qr-status", "تم إنشاء الرمز محلياً — يمكنك تنزيله صورة PNG.", "good");
    } catch (error) {
      status("ut-qr-status", error.message || "تعذر إنشاء الرمز.", "error");
    } finally {
      button.disabled = false;
    }
  });

  $("ut-qr-download").addEventListener("click", async () => {
    const canvas = $("ut-qr-output").querySelector("canvas");
    if (!canvas) return status("ut-qr-status", "أنشئ الرمز أولاً.", "error");
    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
    if (!blob) return status("ut-qr-status", "تعذر توليد الصورة.", "error");
    downloadBlob(blob, "uness-qr.png");
    status("ut-qr-status", "تم تنزيل الرمز بصيغة PNG.", "good");
  });

  /* -------------------- Papa Parse: local CSV reader -------------------- */
  $("ut-csv-parse").addEventListener("click", async () => {
    const file = selectedFiles("ut-csv-file")[0];
    if (!file) return status("ut-csv-status", "اختَر ملف CSV أولاً.", "error");
    const button = $("ut-csv-parse");
    button.disabled = true;
    status("ut-csv-status", "جارٍ القراءة محلياً...");
    const output = $("ut-csv-output");
    try {
      await loadScript("vendor/papaparse/papaparse.min.js");
      if (!window.Papa) throw new Error("Papa Parse غير متاحة.");
      const text = await file.text();
      const parsed = window.Papa.parse(text, { header: true, skipEmptyLines: true, dynamicTyping: false });
      const rows = parsed.data || [];
      const headers = (parsed.meta && parsed.meta.fields) || [];
      if (!rows.length || !headers.length) {
        output.hidden = true;
        return status("ut-csv-status", "لم أجد صفوفاً في الملف — تأكد أنه ملف CSV سليم.", "error");
      }
      output.hidden = false;
      output.replaceChildren();
      const table = document.createElement("table");
      table.className = "ut-table";
      const thead = document.createElement("thead");
      const headRow = document.createElement("tr");
      headers.forEach(h => {
        const th = document.createElement("th");
        th.textContent = String(h);
        headRow.appendChild(th);
      });
      thead.appendChild(headRow);
      const tbody = document.createElement("tbody");
      rows.slice(0, 12).forEach(row => {
        const tr = document.createElement("tr");
        headers.forEach(h => {
          const td = document.createElement("td");
          td.textContent = row[h] == null ? "" : String(row[h]);
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      table.append(thead, tbody);
      const note = document.createElement("p");
      note.className = "ut-csv-note";
      note.textContent = "الأعمدة: " + headers.length + (rows.length > 12 ? " — تُعرض أول 12 صفاً من أصل " + rows.length : "");
      output.append(table, note);
      status("ut-csv-status", "عدد الصفوف: " + rows.length + " — تمت القراءة محلياً بالكامل.", "good");
    } catch (error) {
      status("ut-csv-status", error.message || "تعذر قراءة الملف.", "error");
    } finally {
      button.disabled = false;
    }
  });

  /* -------------------- Exifr: local EXIF reader -------------------- */
  const EXIF_FIELDS = [
    ["Make", "الشركة المصنعة"], ["Model", "الطراز"], ["DateTimeOriginal", "تاريخ ووقت التصوير"],
    ["ExposureTime", "زمن التعريض (ثا)"], ["FNumber", "فتحة العدسة f/"], ["ISO", "ISO"],
    ["FocalLength", "البعد البؤري (مم)"], ["GPSLatitude", "خط العرض"], ["GPSLongitude", "خط الطول"]
  ];

  $("ut-exif-read").addEventListener("click", async () => {
    const file = selectedFiles("ut-exif-file")[0];
    if (!file) return status("ut-exif-status", "اختَر صورة أولاً.", "error");
    const button = $("ut-exif-read");
    button.disabled = true;
    status("ut-exif-status", "جارٍ القراءة محلياً...");
    const output = $("ut-exif-output");
    try {
      await loadScript("vendor/exifr/exifr.full.umd.js");
      if (!window.exifr) throw new Error("Exifr غير متاحة.");
      const tags = (await window.exifr.parse(file, { tiff: true, exif: true, gps: true, ifd0: true })) || {};
      const found = EXIF_FIELDS.filter(([key]) => tags[key] !== undefined && tags[key] !== null);
      if (!found.length) {
        output.hidden = true;
        return status("ut-exif-status", "لا توجد بيانات EXIF في هذه الصورة — الصورة سليمة لكن بلا بيانات تصوير.", "good");
      }
      output.hidden = false;
      output.replaceChildren();
      const list = document.createElement("ul");
      list.className = "ut-exif-list";
      found.forEach(([key, label]) => {
        const li = document.createElement("li");
        const name = document.createElement("b");
        name.textContent = label + ": ";
        const value = document.createElement("span");
        value.textContent = key === "ExposureTime" ? formatExposure(tags[key]) : String(tags[key]);
        li.append(name, value);
        list.appendChild(li);
      });
      output.appendChild(list);
      status("ut-exif-status", "تمت قراءة " + found.length + " حقل محلياً.", "good");
    } catch (error) {
      status("ut-exif-status", error.message || "تعذر قراءة بيانات الصورة.", "error");
    } finally {
      button.disabled = false;
    }
  });

  function formatExposure(value) {
    const v = Number(value);
    if (!Number.isFinite(v) || v === 0) return String(value);
    return v >= 1 ? String(v) : ("1/" + Math.round(1 / v));
  }

  /* -------------------- OpenCV.js: local image processing -------------------- */
  let cvReadyPromise = null;

  function loadCv() {
    if (!cvReadyPromise) {
      cvReadyPromise = loadScript("vendor/opencv/opencv.js").then(async () => {
        if (!window.cv) throw new Error("OpenCV.js غير متاح.");
        if (!window.cv.Mat) {
          await new Promise(resolve => {
            const timer = setInterval(() => {
              if (window.cv && window.cv.Mat) { clearInterval(timer); resolve(); }
            }, 120);
          });
        }
        return window.cv;
      });
    }
    return cvReadyPromise;
  }

  $("ut-cv-run").addEventListener("click", async () => {
    const file = selectedFiles("ut-cv-file")[0];
    if (!file) return status("ut-cv-status", "اختَر صورة أولاً.", "error");
    const op = $("ut-cv-op").value;
    const button = $("ut-cv-run");
    button.disabled = true;
    status("ut-cv-status", "جارٍ تحميل محرك OpenCV المحلي والمعالجة — أول استخدام قد يستغرق لحظات...");
    try {
      const cv = await loadCv();
      const dataUrl = await fileToDataUrl(file);
      const img = await dataUrlToImage(dataUrl);
      const src = cv.imread(img);
      const dst = new cv.Mat();
      if (op === "gray") {
        /* Two separate Mats: in-place cvtColor would reallocate the buffer while reading it. */
        const gray = new cv.Mat();
        cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY);
        cv.cvtColor(gray, dst, cv.COLOR_GRAY2RGBA);
        gray.delete();
      } else if (op === "blur") {
        cv.GaussianBlur(src, dst, new cv.Size(9, 9), 0, 0, cv.BORDER_DEFAULT);
      } else {
        const gray = new cv.Mat();
        cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY);
        cv.Canny(gray, dst, 60, 150);
        gray.delete();
      }
      cv.imshow($("ut-cv-canvas"), dst);
      src.delete();
      dst.delete();
      status("ut-cv-status", "تمت المعالجة محلياً بنجاح.", "good");
    } catch (error) {
      status("ut-cv-status", error.message || "تعذر معالجة الصورة.", "error");
    } finally {
      button.disabled = false;
    }
  });

  /* -------------------- Fabric.js: local image drawing -------------------- */
  let drawCanvas = null;

  async function ensureDrawCanvas(backgroundImage, backgroundDataUrl) {
    await loadScript("vendor/fabric/fabric.min.js");
    if (!window.fabric) throw new Error("Fabric.js غير متاحة.");
    const el = $("ut-draw-canvas");
    const stage = el.parentElement;
    const maxWidth = Math.max(260, Math.min((stage && stage.clientWidth ? stage.clientWidth : 480) - 4, 560));
    if (drawCanvas) {
      drawCanvas.dispose();
      drawCanvas = null;
    }
    const ratio = backgroundImage && backgroundImage.height ? backgroundImage.width / backgroundImage.height : (4 / 3);
    const width = maxWidth;
    const height = Math.max(200, Math.round(width / ratio));
    el.width = width;
    el.height = height;
    drawCanvas = new window.fabric.Canvas(el, { isDrawingMode: true, selection: false });
    drawCanvas.freeDrawingBrush.color = $("ut-draw-color").value;
    drawCanvas.freeDrawingBrush.width = Number($("ut-draw-size").value) || 6;
    if (backgroundImage && backgroundDataUrl) {
      await new Promise(resolve => {
        window.fabric.Image.fromURL(backgroundDataUrl, img => {
          img.scaleToWidth(width);
          drawCanvas.setBackgroundImage(img, drawCanvas.renderAll.bind(drawCanvas));
          resolve();
        }, { crossOrigin: "anonymous" });
      });
    }
    drawCanvas.renderAll();
    return drawCanvas;
  }

  $("ut-draw-file").addEventListener("change", async () => {
    const file = selectedFiles("ut-draw-file")[0];
    if (!file) return;
    status("ut-draw-status", "جارٍ فتح الصورة محلياً...");
    try {
      const dataUrl = await fileToDataUrl(file);
      const img = await dataUrlToImage(dataUrl);
      await ensureDrawCanvas(img, dataUrl);
      status("ut-draw-status", "الصورة مفتوحة — ارسم بالفرشاة ثم نزّل النتيجة.", "good");
    } catch (error) {
      status("ut-draw-status", error.message || "تعذر فتح الصورة.", "error");
    }
  });

  $("ut-draw-color").addEventListener("input", () => {
    if (drawCanvas) drawCanvas.freeDrawingBrush.color = $("ut-draw-color").value;
  });

  $("ut-draw-size").addEventListener("input", () => {
    if (drawCanvas) drawCanvas.freeDrawingBrush.width = Number($("ut-draw-size").value) || 6;
  });

  $("ut-draw-clear").addEventListener("click", async () => {
    if (!drawCanvas) await ensureDrawCanvas(null, null);
    drawCanvas.getObjects().forEach(obj => drawCanvas.remove(obj));
    drawCanvas.renderAll();
    status("ut-draw-status", "تم تفريغ الرسم — الصورة الخلفية باقية.", "good");
  });

  $("ut-draw-download").addEventListener("click", async () => {
    try {
      if (!drawCanvas) await ensureDrawCanvas(null, null);
      const blob = dataUrlToBlob(drawCanvas.toDataURL({ format: "png" }));
      downloadBlob(blob, "uness-draw.png");
      status("ut-draw-status", "تم تنزيل الصورة بصيغة PNG.", "good");
    } catch (error) {
      status("ut-draw-status", error.message || "تعذر تنزيل الصورة.", "error");
    }
  });

  /* -------------------- JSXGraph: local function curves -------------------- */
  let geoBoard = null;

  $("ut-geo-plot").addEventListener("click", async () => {
    const expr = $("ut-geo-fn").value.trim();
    if (!expr) return status("ut-geo-status", "اكتب الدالة أولاً، مثال: sin(x) أو x*x.", "error");
    const button = $("ut-geo-plot");
    button.disabled = true;
    status("ut-geo-status", "جارٍ تجهيز اللوحة محلياً...");
    try {
      await loadScript("vendor/jsxgraph/jsxgraphcore.js");
      if (!window.JXG || !window.JXG.JSXGraph || typeof window.JXG.JSXGraph.initBoard !== "function") throw new Error("JSXGraph غير متاح.");
      let fn;
      try {
        fn = new Function("x", "const {sin,cos,tan,sqrt,abs,exp,log,pow,atan,asin,acos,floor,ceil,round,min,max,cbrt,sign} = Math; const PI = Math.PI; return (" + expr + ");");
        fn(1);
        fn(0);
      } catch (e) {
        throw new Error("صيغة الدالة غير مفهومة — اكتبها بأسلوب JavaScript مثل sin(x) أو x*x أو pow(x,3).");
      }
      const holder = $("ut-geo-board");
      holder.innerHTML = "";
      geoBoard = window.JXG.JSXGraph.initBoard("ut-geo-board", {
        boundingbox: [-7, 3, 7, -3],
        axis: true,
        showCopyright: false,
        keepaspectratio: false
      });
      geoBoard.create("functiongraph", [fn], { strokeColor: "#2563eb", strokeWidth: 2 });
      status("ut-geo-status", "تم إنشاء المنحنى محلياً — يمكنك التكبير والسحب بالفأرة.", "good");
    } catch (error) {
      status("ut-geo-status", error.message || "تعذر إنشاء الرسم.", "error");
    } finally {
      button.disabled = false;
    }
  });

  renderMergeList();
})();
