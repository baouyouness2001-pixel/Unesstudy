# CREDITS — مصادر المواد ورخصها

يسجل هذا الملف مصادر المواد والمكتبات المستعملة في **Unesstudy**.
الكود الأصلي المشمول في نطاق LICENSE يخضع لرخصة Apache-2.0. أما المواد التعليمية والهوية البصرية فتخضع للاستثناءات الموضحة في CONTENT-LICENSE.md وTRADEMARKS.md. المواد الخارجية تحتفظ برخصها الأصلية.

---

## 1) الخطوط (Fonts) — رخصة SIL Open Font License 1.1

| الخط | الاستعمال | المصدر | الرخصة |
|---|---|---|---|
| **Cairo** (400/600/700/800) | الخط الأساسي للموقع (عربي + لاتيني) | Google Fonts / Fontsource | SIL OFL 1.1 — مجاني للاستعمال التجاري وغير التجاري |
| **Caveat** (600/700) | الخط اليدوي للعناوين والأسماء | Google Fonts / Fontsource | SIL OFL 1.1 — مجاني |

الملفات محفوظة محلياً في `vendor/fonts/files/` حتى يعمل الموقع **بدون إنترنت**.
نص رخصة OFL 1.1 مرفق في `vendor/fonts/OFL.txt`، وتبقى ملفات الخطوط خاضعة لشروطها.

## 2) مكتبة الرياضيات (KaTeX) — رخصة MIT

| المكتبة | الاستعمال | المصدر | الرخصة |
|---|---|---|---|
| **KaTeX** (نسخة محفوظة في `vendor/katex/`) | رسم الصيغ الرياضية | [katex.org](https://katex.org) — GitHub `KaTeX/KaTeX` | MIT — وفق شروط رخصة MIT |

نص رخصة MIT مرفق في `vendor/katex/LICENSE`، ورخصة خطوط KaTeX من نوع SIL OFL 1.1 مرفقة في `vendor/katex/fonts/OFL.txt`.

## 2-ب) مكتبة الحساب (MathKit) — كُتبت خصيصاً للموقع

| المكتبة | الاستعمال | المصدر | الرخصة |
|---|---|---|---|
| **MathKit** (`vendor/mathkit/mathkit.js`) | حاسبة «الأدوات»: كسور دقيقة، أعداد عقدية، متعددات حدود، وضع علمي | مكتوبة خصيصاً لموقع Unesstudy — لا تعتمد على أي مصدر خارجي ولا CDN | كود أصلي مشمول في نطاق LICENSE ويخضع لرخصة Apache-2.0 |

## 2-ج) مكتبات Uness Tools — ملفات محلية داخل `vendor/uness-tools/`

جميع المكتبات التالية مثبتة بإصدارات محددة ومخزنة محلياً؛ لا تعتمد واجهة Uness Tools على CDN وقت الاستخدام.

| المكتبة | الاستعمال | النسخة | المصدر | الرخصة المعتمدة |
|---|---|---:|---|---|
| **Mermaid** | إنشاء المخططات الانسيابية والتوضيحية | 11.12.3 | [mermaid-js/mermaid](https://github.com/mermaid-js/mermaid) | MIT |
| **PDF.js** | عرض ملفات PDF داخل المتصفح | 4.10.38 | [mozilla/pdf.js](https://github.com/mozilla/pdf.js) | Apache-2.0 |
| **pdf-lib** | دمج ملفات PDF ومعالجة صفحاتها | 1.17.1 | [pdf-lib](https://github.com/Hopding/pdf-lib) | MIT |
| **JSZip** | إنشاء ملفات ZIP محلياً | 3.10.1 | [Stuk/jszip](https://github.com/Stuk/jszip) | MIT (اختيرت من الترخيص المزدوج MIT أو GPL-3.0-or-later) |
| **DOMPurify** | تنظيف SVG وHTML الناتج قبل عرضه | 3.3.1 | [cure53/DOMPurify](https://github.com/cure53/DOMPurify) | Apache-2.0 (من الترخيص المزدوج Apache-2.0 أو MPL-2.0) |
| **Fuse.js** | البحث التقريبي داخل الدروس | 7.5.0 | [krisk/Fuse](https://github.com/krisk/Fuse) | Apache-2.0 |
| **Highlight.js** | تلوين الأكواد البرمجية | 11.11.1 | [highlightjs/highlight.js](https://github.com/highlightjs/highlight.js) و[حزمة CDN Assets الرسمية](https://www.npmjs.com/package/@highlightjs/cdn-assets) | BSD-3-Clause |
| **Chart.js** | الرسوم البيانية | 4.5.1 | [chartjs/Chart.js](https://github.com/chartjs/Chart.js) | MIT |
| **Tesseract.js + Core** | OCR واستخراج النص من الصور | 6.0.1 | [naptha/tesseract.js](https://github.com/naptha/tesseract.js) | Apache-2.0 |
| **Tesseract language data** | نماذج OCR للعربية والفرنسية والإنجليزية | 1.0.0 | [naptha/tessdata](https://github.com/naptha/tessdata) — حزم `@tesseract.js-data/ara`, `fra`, `eng` | MIT |
| **MathJax** | محرك بديل اختياري لعرض TeX بصيغة SVG | 3.2.2 | [mathjax/MathJax](https://github.com/mathjax/MathJax) | Apache-2.0 |

توجد إشعارات التراخيص الأصلية داخل `vendor/uness-tools/licenses/`، وتوجد قائمة الإصدارات داخل `vendor/uness-tools/VERSIONS.txt`. يحتفظ كل مشروع خارجي بحقوقه وإشعاراته؛ ولا تدخل هذه المكتبات ضمن رخصة كود Unesstudy.

**ملاحظة الحجم والتحميل:** ملفات المحركات الكبيرة لا تُحمّل كلها عند فتح الصفحة؛ تُحمّل كل مكتبة محلياً عند تشغيل الأداة التي تحتاج إليها. بيانات OCR المضمنة هي العربية والفرنسية والإنجليزية فقط لتقليل الحجم.

## 3) الأيقونات (Icons)

الأيقونات الأصلية المستعملة في الموقع (القائمة، الأزرار، واتساب، القفل، العين...) هي
أشكال SVG بسيطة كُتبت يدوياً داخل كود الموقع نفسه (`main.js` و`slides.js` وغيره)، وتخضع لرخصة Apache-2.0 عندما تكون جزءاً من Software Materials المشمولة في LICENSE. أما الشعارات والعناصر التي تمثل الهوية التجارية فتظل مستثناة ومحمية بموجب TRADEMARKS.md.

## 4) اللوغو والملفات الشخصية والمواد المحمية

| العنصر | المالك / المصدر | ملاحظة |
|---|---|---|
| `assets/logo.jpg` و`assets/logo.svg` | **Youness Baou**، إلى الحد الذي يملك فيه الحقوق | شعار وهوية بصرية خاصة بالمشروع؛ مستثنى من Apache-2.0، راجع `TRADEMARKS.md` |
| `assets/favicon.svg` | مُنشأ لأجل الموقع | جزء من هوية Unesstudy، مستثنى من Apache-2.0 |
| `assets/uness-services-banner.png` | Unesstudy project | تصميم ترويجي وهوية بصرية؛ مستثنى من Apache-2.0 |
| ملخصات PDF في `assets/pdf/` | **Youness Baou**، مع مراعاة حقوق المصادر التعليمية | مواد تعليمية مستثناة؛ راجع `CONTENT-LICENSE.md` |

## 5) المحتوى العلمي

- النصوص النظرية (تعريفات، نظريات، براهين) منقولة من الدروس الرسمية للمقياس:
  **«MSD-14 GP-14 GI-14 GC-14» — Algèbre 1 (M112) — FST Errachidia**
  (أسماء مدرّسي كل شابتر معروضة في بطاقة الشابتر داخل الموقع وحدها).
- سلاسل التمارين من سلاسل TD الرسمية المعتمدة في التخصص.
- الشروح العربية المبسطة والمواد التعليمية الأصلية تخضع لـ `CONTENT-LICENSE.md`.
- الكود البرمجي الأصلي المشمول في نطاق LICENSE يخضع لرخصة Apache-2.0.

---

## ملاحظات

- المكتبات والخطوط والمواد الخارجية تحتفظ برخصها وشروطها الأصلية؛ لا يشملها ترخيص Apache-2.0 الخاص بكود Unesstudy.
- رخصة Apache-2.0 لا تمنح حق استعمال اسم Unesstudy أو Uness أو الشعارات أو الهوية البصرية.
- المواد التعليمية والبيانات العلمية ليست مفتوحة بموجب LICENSE؛ راجع `CONTENT-LICENSE.md`.
- للمزيد من التفاصيل: راجع `LICENSE` و`CONTENT-LICENSE.md` و`TRADEMARKS.md`.
