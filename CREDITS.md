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

## 2-ج) مكتبات Uness Tools — ملفات محلية داخل `vendor/`

جميع المكتبات التالية مثبتة بإصدارات محددة ومخزنة محلياً؛ لا تعتمد واجهة Uness Tools على CDN وقت الاستخدام.

| المكتبة | الاستعمال | النسخة | المصدر | الرخصة المعتمدة |
|---|---|---:|---|---|
| **pdf-lib** | دمج ملفي PDF في أداة الدمج | 1.17.1 | [pdf-lib](https://github.com/Hopding/pdf-lib) | MIT |
| **JSZip** | إنشاء ملفات ZIP محلياً | 3.10.1 | [Stuk/jszip](https://github.com/Stuk/jszip) | MIT (اختيرت من الترخيص المزدوج MIT أو GPL-3.0-or-later) |
| **DOMPurify** | تنظيف HTML/SVG (محفوظة محلياً للاستعمال القادم) | 3.3.1 | [cure53/DOMPurify](https://github.com/cure53/DOMPurify) | Apache-2.0 (من الترخيص المزدوج Apache-2.0 أو MPL-2.0) |
| **Fuse.js** | البحث التقريبي داخل الدروس | 7.5.0 | [krisk/Fuse](https://github.com/krisk/Fuse) | Apache-2.0 |
| **Chart.js** | الرسوم البيانية | 4.5.1 | [chartjs/Chart.js](https://github.com/chartjs/Chart.js) | MIT |
| **MathJax** | محرك بديل اختياري لعرض TeX بصيغة SVG | 3.2.2 | [mathjax/MathJax](https://github.com/mathjax/MathJax) | Apache-2.0 |
| **Papa Parse** (`vendor/papaparse/`) | قراءة ودمج ملفات CSV محلياً | 5.5.3 | [mholt/PapaParse](https://github.com/mholt/PapaParse) | MIT |
| **QRCode.js** (`vendor/qrcodejs/`) | مولّد رمز QR محلي | 1.0.0 | [davidshimjs/qrcodejs](https://github.com/davidshimjs/qrcodejs) | MIT |
| **chess.js** (`vendor/chess/`) | محرك قوانين الشطرنج الكامل في لعبة الشطرنج | 1.4.0 | [lichess-org/chess.js](https://github.com/lichess-org/chess.js) | BSD-2-Clause |

**مكتبات متقاعدة (أُزيلت من الموقع في إعادة الهيكلة 2026-12) مع كل مراجعها في الملفات والصفحات:** Mermaid (المخططات)، PDF.js (قارئ PDF)، Tesseract.js (OCR)، Highlight.js (عارض الأكواد). لا يوجد أي مرجع لها في أي صفحة أو سكربت بعد الإزالة.

**قرار Stockfish:** لم يُضمّن محرك Stockfish أو نسخه WASM لأن رخصته GPL-3.0 لا تتوافق مع الدمج في كود الموقع المرخّص Apache-2.0. خصم الحاسوب في لعبة الشطرنج هو تنفيذ أصلي (Minimax مع تقليم Alpha-Beta) في `js/chess-game.js`، وقانونية النقلات يتحقق منها chess.js محلياً — ولا يُستعمل أي نموذج لغوي أو خدمة خارجية في التحقق.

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
