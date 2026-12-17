/* Uness Tools — all third-party engines are loaded from local vendor files only.
   المحركات المتاحة محلياً: KaTeX، MathJax، Chart.js، pdf-lib، JSZip، Fuse.js، Papa Parse، QRCode.js.
   الأدوات المحذوفة (قارئ PDF، المخططات، OCR، عارض الأكواد) لم تعد موجودة ولا تُحمّل من أي مكان. */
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
  $("ut-chart-render").addEventListener("click", async () => {
    const raw = $("ut-chart-values").value;
    const values = raw.split(/[;,،\s]+/).filter(Boolean).map(Number);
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

  /* -------------------- دمج الملفين (اختياران فقط — محلي 100%) -------------------- */
  const MERGE_TEXT_EXT = /\.(txt|md|markdown)$/i;

  function fileFamily(file) {
    const name = (file.name || "").toLowerCase();
    const type = (file.type || "").toLowerCase();
    if (type === "application/pdf" || name.endsWith(".pdf")) return "pdf";
    if (type === "text/csv" || name.endsWith(".csv")) return "csv";
    if (type.startsWith("text/") || MERGE_TEXT_EXT.test(name)) return "text";
    return "other";
  }

  function syncMergeNames() {
    const a = selectedFiles("ut-merge-file-a")[0];
    const b = selectedFiles("ut-merge-file-b")[0];
    $("ut-merge-name-a").textContent = a ? a.name : "لم يتم الاختيار";
    $("ut-merge-name-b").textContent = b ? b.name : "لم يتم الاختيار";
  }
  $("ut-merge-file-a").addEventListener("change", syncMergeNames);
  $("ut-merge-file-b").addEventListener("change", syncMergeNames);

  $("ut-merge-run").addEventListener("click", async () => {
    const a = selectedFiles("ut-merge-file-a")[0];
    const b = selectedFiles("ut-merge-file-b")[0];
    if (!a || !b) return status("ut-merge-status", "اختَر الملفين الأول والثاني أولاً.", "error");
    if (a.size + b.size > 80 * 1024 * 1024) {
      return status("ut-merge-status", "المجموع كبير: الحد الأقصى 80 ميغابايت.", "error");
    }
    const familyA = fileFamily(a);
    const familyB = fileFamily(b);
    let mode = $("ut-merge-mode").value;
    if (mode === "auto") {
      if (familyA !== familyB) {
        return status("ut-merge-status",
          "النوعان مختلفان ولا يمكن دمجهما: «" + a.name + "» (" + familyA + ") و«" + b.name + "» (" + familyB +
          "). ادمج PDF مع PDF، أو CSV مع CSV، أو نصاً مع نص.", "error");
      }
      mode = familyA;
    }
    if (familyA !== mode || familyB !== mode) {
      return status("ut-merge-status", "الملفان ليسا من النوع المختار (" + mode + "). تأكد من نوع الملفين أو اترك الوضع تلقائياً.", "error");
    }

    const button = $("ut-merge-run");
    button.disabled = true;
    try {
      if (mode === "pdf") {
        status("ut-merge-status", "جارٍ دمج صفحات PDF محلياً...");
        await loadScript("vendor/uness-tools/pdf-lib/pdf-lib.min.js");
        if (!window.PDFLib) throw new Error("pdf-lib غير متاحة.");
        const merged = await window.PDFLib.PDFDocument.create();
        for (const file of [a, b]) {
          const source = await window.PDFLib.PDFDocument.load(await file.arrayBuffer());
          const pages = await merged.copyPages(source, source.getPageIndices());
          pages.forEach(page => merged.addPage(page));
        }
        const bytes = await merged.save();
        downloadBlob(new Blob([bytes], { type: "application/pdf" }), "uness-merged.pdf");
      } else if (mode === "csv") {
        status("ut-merge-status", "جارٍ دمج صفوف CSV محلياً...");
        await loadScript("vendor/papaparse/papaparse.min.js");
        if (!window.Papa) throw new Error("Papa Parse غير متاحة.");
        const parseOne = (file) => new Promise((resolve, reject) => {
          window.Papa.parse(file, {
            skipEmptyLines: true,
            complete: (result) => resolve(result.data),
            error: (error) => reject(new Error("تعذر قراءة " + file.name + ": " + error.message))
          });
        });
        const rowsA = await parseOne(a);
        const rowsB = await parseOne(b);
        const sameHeader = JSON.stringify(rowsA[0] || []) === JSON.stringify(rowsB[0] || []);
        const rows = sameHeader ? rowsA.concat(rowsB.slice(1)) : rowsA.concat(rowsB);
        const csv = window.Papa.unparse(rows);
        downloadBlob(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }), "uness-merged.csv");
      } else {
        status("ut-merge-status", "جارٍ دمج النصوص محلياً...");
        const textA = await a.text();
        const textB = await b.text();
        const sep = "\n\n----- (من الملف التالي) -----\n\n";
        const ext = (MERGE_TEXT_EXT.test(a.name) && /\.md|markdown$/i.test(a.name)) ? "md" : "txt";
        downloadBlob(new Blob([textA + sep + textB], { type: "text/plain;charset=utf-8" }), "uness-merged." + ext);
      }
      status("ut-merge-status", "تم الدمج وتنزيل الملف بنجاح — المعالجة تمت داخل متصفحك فقط.", "good");
    } catch (error) {
      status("ut-merge-status", error.message || "تعذر دمج الملفين.", "error");
    } finally {
      button.disabled = false;
    }
  });

  /* -------------------- Papa Parse: CSV → JSON -------------------- */
  let csvRows = null;
  $("ut-csv-file").addEventListener("change", async () => {
    const file = selectedFiles("ut-csv-file")[0];
    csvRows = null;
    $("ut-csv-download").disabled = true;
    const output = $("ut-csv-output");
    output.replaceChildren();
    if (!file) return;
    try {
      await loadScript("vendor/papaparse/papaparse.min.js");
      if (!window.Papa) throw new Error("Papa Parse غير متاحة.");
      const result = await new Promise((resolve, reject) => {
        window.Papa.parse(file, {
          skipEmptyLines: true,
          complete: resolve,
          error: (error) => reject(new Error(error.message || "تعذر قراءة الملف."))
        });
      });
      csvRows = result.data;
      const shown = csvRows.slice(0, 6);
      const table = document.createElement("table");
      table.className = "ut-csv-table";
      shown.forEach((row, index) => {
        const tr = document.createElement("tr");
        row.slice(0, 6).forEach(cell => {
          const cellNode = document.createElement(index === 0 ? "th" : "td");
          cellNode.textContent = String(cell);
          tr.appendChild(cellNode);
        });
        table.appendChild(tr);
      });
      output.appendChild(table);
      $("ut-csv-download").disabled = false;
      status("ut-csv-status", "عدد الصفوف: " + csvRows.length + " — القراءة تمت محلياً.", "good");
    } catch (error) {
      status("ut-csv-status", error.message || "تعذر قراءة ملف CSV.", "error");
    }
  });

  $("ut-csv-download").addEventListener("click", () => {
    if (!csvRows) return;
    const json = JSON.stringify(csvRows, null, 2);
    downloadBlob(new Blob([json], { type: "application/json" }), "uness-csv.json");
    status("ut-csv-status", "تم تنزيل ملف JSON محلياً.", "good");
  });

  /* -------------------- QRCode.js -------------------- */
  let qrCanvas = null;
  $("ut-qr-render").addEventListener("click", async () => {
    const text = $("ut-qr-input").value.trim();
    if (!text) return status("ut-qr-status", "اكتب نصاً أو رابطاً أولاً.", "error");
    try {
      await loadScript("vendor/qrcodejs/qrcode.min.js");
      if (!window.QRCode) throw new Error("QRCode.js غير متاحة.");
      const stage = $("ut-qr-output");
      stage.replaceChildren();
      new window.QRCode(stage, {
        text: text,
        width: 220,
        height: 220,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: window.QRCode.CorrectLevel.M
      });
      qrCanvas = stage.querySelector("canvas");
      $("ut-qr-download").disabled = !qrCanvas;
      status("ut-qr-status", "تم إنشاء الرمز محلياً.", "good");
    } catch (error) {
      status("ut-qr-status", error.message || "تعذر إنشاء رمز QR.", "error");
    }
  });

  $("ut-qr-download").addEventListener("click", () => {
    if (!qrCanvas) return;
    qrCanvas.toBlob((blob) => {
      if (blob) downloadBlob(blob, "uness-qr.png");
      status("ut-qr-status", "تم تنزيل الرمز بصيغة PNG.", "good");
    }, "image/png");
  });

  /* -------------------- مختبر الصور (Canvas محلي) -------------------- */
  let imageSource = null;
  $("ut-image-file").addEventListener("change", async () => {
    const file = selectedFiles("ut-image-file")[0];
    if (!file) return;
    if (file.size > 20 * 1024 * 1024) return status("ut-image-status", "الحد الأقصى لحجم الصورة 20 ميغابايت.", "error");
    try {
      imageSource = await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error("ملف الصورة غير صالح."));
        img.src = URL.createObjectURL(file);
      });
      const canvas = $("ut-image-canvas");
      canvas.width = imageSource.width;
      canvas.height = imageSource.height;
      canvas.getContext("2d").drawImage(imageSource, 0, 0);
      $("ut-image-download").disabled = false;
      status("ut-image-status", "تم تحميل الصورة محلياً — اختر عملية ثم اضغط تطبيق.", "good");
    } catch (error) {
      status("ut-image-status", error.message || "تعذر تحميل الصورة.", "error");
    }
  });

  $("ut-image-apply").addEventListener("click", () => {
    if (!imageSource) return status("ut-image-status", "اختَر صورة أولاً.", "error");
    const canvas = $("ut-image-canvas");
    const op = $("ut-image-op").value;
    const context = canvas.getContext("2d");
    if (op === "rotate") {
      const temp = document.createElement("canvas");
      temp.width = imageSource.height;
      temp.height = imageSource.width;
      const tempCtx = temp.getContext("2d");
      tempCtx.translate(temp.width / 2, temp.height / 2);
      tempCtx.rotate(Math.PI / 2);
      tempCtx.drawImage(imageSource, -imageSource.width / 2, -imageSource.height / 2);
      canvas.width = temp.width;
      canvas.height = temp.height;
      context.drawImage(temp, 0, 0);
    } else if (op === "flip") {
      const temp = document.createElement("canvas");
      temp.width = imageSource.width;
      temp.height = imageSource.height;
      const tempCtx = temp.getContext("2d");
      tempCtx.translate(temp.width, 0);
      tempCtx.scale(-1, 1);
      tempCtx.drawImage(imageSource, 0, 0);
      context.drawImage(temp, 0, 0);
    } else if (op === "gray") {
      context.drawImage(imageSource, 0, 0);
      const data = context.getImageData(0, 0, canvas.width, canvas.height);
      const px = data.data;
      for (let i = 0; i < px.length; i += 4) {
        const g = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
        px[i] = px[i + 1] = px[i + 2] = g;
      }
      context.putImageData(data, 0, 0);
    } else if (op === "half") {
      const w = Math.max(1, Math.round(imageSource.width / 2));
      const h = Math.max(1, Math.round(imageSource.height / 2));
      canvas.width = w;
      canvas.height = h;
      context.drawImage(imageSource, 0, 0, w, h);
    }
    status("ut-image-status", "تم تطبيق العملية محلياً.", "good");
  });

  $("ut-image-download").addEventListener("click", () => {
    $("ut-image-canvas").toBlob((blob) => {
      if (blob) downloadBlob(blob, "uness-image.png");
      status("ut-image-status", "تم تنزيل الصورة المعدلة.", "good");
    }, "image/png");
  });

  /* -------------------- رسم الدوال (Canvas محلي — بلا eval) -------------------- */
  /* محلل تعبيرات آمن (Shunting-yard + RPN): يدعم x، الأرقام، + - * / ^،
     الأقواس، والدوال sin cos tan abs sqrt exp log، والثوابت pi وe.
     لا يُستعمل new Function أو eval إطلاقاً (احترام CSP). */
  function compilePlotExpression(raw) {
    const src = String(raw || "").trim().toLowerCase().replace(/\s+/g, "");
    if (!src) throw new Error("اكتب دالة أولاً، مثال: x^2");
    if (src.length > 120) throw new Error("الصيغة طويلة جداً.");
    if (/[^0-9x+\-*/^().a-z]/.test(src)) throw new Error("الصيغة تحتوي رموزاً غير مسموحة.");
    if (/x{2,}/.test(src)) throw new Error("صيغة غير مفهومة.");

    const FUNCS = { sin: Math.sin, cos: Math.cos, tan: Math.tan, abs: Math.abs, sqrt: Math.sqrt, exp: Math.exp, log: Math.log };
    const PREC = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3, "u-": 1 };

    /* 1) تقسيم إلى رموز */
    const tokens = [];
    let i = 0;
    while (i < src.length) {
      const ch = src[i];
      if (/[0-9.]/.test(ch)) {
        let j = i;
        while (j < src.length && /[0-9.]/.test(src[j])) j++;
        const num = src.slice(i, j);
        if (!/^\d+(\.\d+)?$|^\.\d+$/.test(num)) throw new Error("رقم غير صحيح في الصيغة.");
        tokens.push({ t: "num", v: Number(num) });
        i = j;
      } else if (/[a-z]/.test(ch)) {
        let j = i;
        while (j < src.length && /[a-z]/.test(src[j])) j++;
        const word = src.slice(i, j);
        if (word === "x") tokens.push({ t: "x" });
        else if (word === "pi") tokens.push({ t: "num", v: Math.PI });
        else if (word === "e") tokens.push({ t: "num", v: Math.E });
        else if (FUNCS[word]) tokens.push({ t: "func", v: word });
        else throw new Error("دالة غير مدعومة: " + word);
        i = j;
      } else if ("+-*/^()".includes(ch)) {
        tokens.push({ t: ch });
        i++;
      } else {
        throw new Error("رمز غير مسموح: " + ch);
      }
    }
    if (!tokens.length) throw new Error("اكتب دالة أولاً، مثال: x^2");

    /* 2) Shunting-yard إلى RPN (مع دعم السالب الأحادي) */
    const output = [];
    const stack = [];
    let prev = null;
    for (const tk of tokens) {
      if (tk.t === "num" || tk.t === "x") {
        output.push(tk);
      } else if (tk.t === "func") {
        stack.push(tk);
      } else if (tk.t === "(") {
        stack.push(tk);
      } else if (tk.t === ")") {
        while (stack.length && stack[stack.length - 1].t !== "(") output.push(stack.pop());
        if (!stack.length) throw new Error("أقواس غير متطابقة.");
        stack.pop();
        if (stack.length && stack[stack.length - 1].t === "func") output.push(stack.pop());
      } else { /* عملية */
        const op = (tk.t === "-" && (prev === null || prev === "(" || (prev && PREC[prev.t] !== undefined))) ? "u-" : tk.t;
        while (stack.length) {
          const top = stack[stack.length - 1];
          if (top.t === "(") break;
          const topP = PREC[top.t] !== undefined ? PREC[top.t] : 0;
          const opP = PREC[op];
          if (topP > opP || (topP === opP && op !== "^")) output.push(stack.pop());
          else break;
        }
        stack.push({ t: op });
      }
      prev = tk.t;
    }
    while (stack.length) {
      const top = stack.pop();
      if (top.t === "(") throw new Error("أقواس غير متطابقة.");
      output.push(top);
    }
    if (!output.some(tk => tk.t === "x")) throw new Error("الدالة يجب أن تضم x، مثال: x^2");

    /* 3) تقييم RPN */
    function evalAt(x) {
      const st = [];
      for (const tk of output) {
        if (tk.t === "num") st.push(tk.v);
        else if (tk.t === "x") st.push(x);
        else if (tk.t === "func") {
          const a = st.pop();
          if (a === undefined) throw new Error("صيغة غير مكتملة.");
          st.push(FUNCS[tk.v](a));
        } else if (tk.t === "u-") {
          const a = st.pop();
          if (a === undefined) throw new Error("صيغة غير مكتملة.");
          st.push(-a);
        } else {
          const b = st.pop(), a = st.pop();
          if (a === undefined || b === undefined) throw new Error("صيغة غير مكتملة.");
          if (tk.t === "+") st.push(a + b);
          else if (tk.t === "-") st.push(a - b);
          else if (tk.t === "*") st.push(a * b);
          else if (tk.t === "/") st.push(a / b);
          else if (tk.t === "^") st.push(Math.pow(a, b));
        }
      }
      const r = st.pop();
      if (st.length || r === undefined || typeof r !== "number") throw new Error("صيغة غير صحيحة.");
      return r;
    }
    evalAt(1);
    return evalAt;
  }

  $("ut-plot-render").addEventListener("click", () => {
    const canvas = $("ut-plot-canvas");
    try {
      const fn = compilePlotExpression($("ut-plot-input").value);
      const stage = canvas.parentElement;
      const width = Math.max(280, stage.clientWidth - 12);
      const height = 300;
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      const bg = getComputedStyle(document.documentElement).getPropertyValue("--card").trim() || "#fff";
      const fg = getComputedStyle(document.documentElement).getPropertyValue("--muted").trim() || "#888";
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
      const xMin = -10, xMax = 10;
      let yMin = -6, yMax = 6;
      const samples = [];
      for (let px = 0; px <= width; px++) {
        const x = xMin + (px / width) * (xMax - xMin);
        let y;
        try { y = fn(x); } catch (e) { y = NaN; }
        samples.push(y);
      }
      const finite = samples.filter(v => Number.isFinite(v));
      if (finite.length) {
        const lo = Math.min(...finite), hi = Math.max(...finite);
        if (hi > yMax) yMax = Math.min(hi, 1000);
        if (lo < yMin) yMin = Math.max(lo, -1000);
      }
      const toPy = (y) => height - ((y - yMin) / (yMax - yMin)) * height;
      ctx.strokeStyle = fg;
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (0 >= yMin && 0 <= yMax) { ctx.moveTo(0, toPy(0)); ctx.lineTo(width, toPy(0)); }
      if (0 >= xMin && 0 <= xMax) { ctx.moveTo(((0 - xMin) / (xMax - xMin)) * width, 0); ctx.lineTo(((0 - xMin) / (xMax - xMin)) * width, height); }
      ctx.stroke();
      ctx.strokeStyle = "#e05561";
      ctx.lineWidth = 2;
      ctx.beginPath();
      let pen = false;
      for (let px = 0; px <= width; px++) {
        const y = samples[px];
        if (!Number.isFinite(y) || y < yMin - 20 || y > yMax + 20) { pen = false; continue; }
        const py = toPy(y);
        if (!pen) { ctx.moveTo(px, py); pen = true; } else ctx.lineTo(px, py);
      }
      ctx.stroke();
      status("ut-plot-status", "تم الرسم محلياً على المجال [" + xMin + ", " + xMax + "].", "good");
    } catch (error) {
      status("ut-plot-status", error.message || "تعذر رسم الدالة.", "error");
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
        const safeName = file.name.replace(/[\\/\\]/g, "_") || ("file-" + (index + 1));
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
              href: "algo.html?view=chapter&chap=" + encodeURIComponent(chapter.id),
              source: chapter.titleFr || "Algorithmique"
            });
          });
          (chapter.exercices || []).forEach(exercise => {
            records.push({
              title: exercise.titleFr || exercise.tag || "Exercice",
              subtitle: "تمرين في الخوارزميات",
              content: collectText(exercise, []).join(" "),
              href: "algo.html?view=chapter&chap=" + encodeURIComponent(chapter.id),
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
