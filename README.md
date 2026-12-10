# Unesstudy — Algèbre 1

موقع تعليمي لمادة **Algèbre 1 (M112)** — FST Errachidia، جامعة مولاي إسماعيل، السنة الجامعية 2026/2027.

**الموقع المنشور:** https://baouyouness2001-pixel.github.io/Unesstudy/

## بدء الاستخدام
- افتح `index.html` مباشرة في المتصفح، أو افتح رابط الموقع المنشور.
- لا يحتاج المشروع إلى تثبيت حزم؛ ملفات KaTeX والخطوط موجودة محلياً داخل `vendor/`.

## خريطة المستودع
| المسار | المحتوى |
|---|---|
| `index.html` وباقي ملفات HTML في الجذر | صفحات الموقع |
| `css/` | ملفات التنسيق |
| `js/` | منطق الموقع والبيانات |
| `js/content/` | محتوى الدروس والتمارين وQCM والبطاقات (الجبر 1) |
| `js/algo/` | فضاء « Algorithmique & Programmation » كاملاً (محرك + بيانات) |
| `algo.html` | صفحة فضاء الخوارزميات (دائرتان، مسار، محرّك، تمارين، QCM، بطاقات، فشيت) |
| `tests/algo-interpreter.test.js` | 62 اختباراً لمحرك الخوارزميات (Node) |
| `tests/algo-solutions.test.js` | تحقق آلي من حلول TD (تشغيل كل حل على المحرك) |
| `assets/` | الشعار والأيقونة وملفات PDF |
| `assets/pdf/` | ملخصات الشابتر بصيغة PDF |
| `vendor/` | المكتبات والخطوط المحلية اللازمة للتشغيل |
| `tests/` | اختبارات MathKit وواجهة المستخدم |
| `.github/workflows/` | فحوصات CI ونشر GitHub Pages |
| `docs/` | التوثيق وقوائم التحقق |
| `AGENTS.md` | قواعد العمل والتعديل داخل المستودع |
| `CREDITS.md` و`LICENSE` | المصادر والتراخيص |

## التحقق قبل الدمج
- شغّل اختبارات MathKit الموجودة في `tests/mathkit.test.js`.
- شغّل اختبارات محرك الخوارزميات: `node tests/algo-interpreter.test.js` و `node tests/algo-solutions.test.js`.
- شغّل فحص الواجهة الموجود في `tests/ui-smoke.spec.cjs` عبر GitHub Actions.
- راجع التغييرات وتأكد أن ملفات الموقع لم تتغير إذا كان العمل توثيقياً فقط.

## فضاء « Algorithmique & Programmation » — إضافة محتوى بنسخ ولصق فقط
كل محتوى الفضاء في ملفات بيانات داخل `js/algo/` — **لا حاجة لتعديل أي كود**:

| تريد إضافة | الملف | كيف |
|---|---|---|
| درساً جديداً | `js/algo/lessons-ch1.js` (أو ch2 / ch3) | انسخ كائناً `{ id, chap, num, minutes, titleFr, titleAr, src, blocks:[…], quiz:[…] }` بنفس نمط ما قبله، وعدّل `id` (مثل `l1-10`) و`num`. |
| سؤالاً في QCM الشابتر | `js/algo/qcm.js` | انسخ `{ q, choices:[4], answer, explainAr, src }` داخل الشابتر المناسب — `answer` هو رقم الجواب الصحيح (0 = الأول). |
| تمريناً TD بحل | `js/algo/exercices.js` | انسخ `{ id, chap, src, statementFr, solutionCode, solutionAr, demoInputs, expectedOutput }`. الحل **يجب** أن يُشغَّل على المحرك: أضف نفس المدخلات والناتج المتوقع ثم شغّل `node tests/algo-solutions.test.js` حتى يصير كل السطور OK. |
| بطاقة مراجعة | `js/algo/flashcards.js` | انسخ `{ chap, front, back, ar }`. |
| قاعدة للفشيت | `js/algo/fiche.js` | انسخ `{ code?, fr, ar }` داخل القسم المناسب. |
| ملخص PDF لشابتر | `assets/pdf/Resume_Algo_ChapN_Youness_Baou.pdf` | ارفع الملف بالاسم الصحيح ثم اجعل `pdfReady: true` في `js/algo/course.js` لذلك الشابتر — يظهر زر « تحميل ملخص الشابتر PDF » تلقائياً (فحص وجود الملف، لا زر معطوب). |

قواعد المحتوى:
- كل المحتوى من مقرر « Algo et Prog 1 » فقط — لا تُخترع نظرية.
- لغة C مقفولة وفارغة: **لا تضف أي ملف C** في `js/algo/` أو `assets/` — الرمز في `js/config.js` فقط (`algoC.hash`).
- الأسماء المسموحة للأنواع في المحرك: `Entier, Réel, Caractère, Booléen` — `Tableaux/Chaînes` غير موجودة في المقرر وغير مدعومة عمداً.

تشغيل اختبارات المحرك محلياً:
```
node tests/algo-interpreter.test.js   # 62 اختباراً معروفاً الجواب من المقرر
node tests/algo-solutions.test.js     # كل حلول TD تُشغَّل وتُقارن بناتجها المتوقع
```

## قواعد مهمة
- لا تحذف ملفات من `vendor/` أو `assets/` لمجرد تشابه الامتداد؛ قد تكون مطلوبة للتشغيل.
- لا تعدّل صفحات HTML أو CSS أو JavaScript عند إجراء تنظيف للتوثيق فقط.
- اشتغل في فرع منفصل وافتح Pull Request إلى `main`.
- احتفظ بملفات المحتوى وملخصات PDF والاختبارات؛ لا تحذف أي ملف إلا بعد التأكد أنه غير مستخدم وغير مطلوب.

راجع [دليل المشروع](docs/PROJECT-README.md)، [قائمة التحقق](docs/MANUAL-TEST-CHECKLIST.md)، و[سجل التحقق](docs/VERIFICATION.md).
