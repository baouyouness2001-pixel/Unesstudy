/* ==========================================================================
   algo/interpreter.js — محرّك تنفيذ الخوارزميات بالفرنسية الزائفة (pseudo-code)
   -------------------------------------------------------------------------
   يدعم بالضبط ما ورد في مقرر «Algo et Prog 1» (Prof Y. FARHAOUI):
     - Algorithme Nom ... Variable/Constante ... Début ... Fin
     - الأنواع: Entier, Réel, Caractère, Booléen (et Logique)
     - الإسناد ← (وكذلك <- و :=) — أما = فهي مقارنة فقط (كما في المقرر)
     - Lire / Ecrire
     - + - * /  و  Div  و  Mod  و المقارنات = <> < > <= >=
     - et / ou / non  وجداول الحقيقة (VRAI / FAUX)
     - Si ... Alors ... [Sinon ...] FinSi  (و Sinon Si المتداخلة)
     - Selon ... Faire  Cas v1, v2, a..b: ... Sinon ... FinSelon
     - TantQue ... Faire ... FinTantQue
     - Répéter ... Jusqu'à ...
     - Pour i de a à b [pas p] ... FinPour
   الكلمات المفتاحية تُقبل بالتشكيل وبدونه (Début/Debut، FinSi/Finsi،
   Jusqu'à/Jusqua، Répéter/Repete...) وبأي حالة أحرف.

   قاعدة Div/Mod للأعداد السالبة (مطابقة لـ C كما اتفقنا):
     Div = اقتطاع نحو الصفر (trunc)، Mod يحمل إشارة المقسوم.
       مثال:  7 Div 2 = 3 ،  7 Mod 2 = 1 ،  (-7) Div 2 = -3 ،  (-7) Mod 2 = -1
   القسمة العادية / تُعطي عدداً حقيقياً (كما في أمثلة المقرر: (B+A)/4 = 22.5).

   الاستعمال في المتصفح: window.AlgoEngine
   الاستعمال في Node (الاختبارات): require(...) → نفس الكائن
   ========================================================================== */

"use strict";

(function(root, factory){
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.AlgoEngine = factory();
})(typeof self !== "undefined" ? self : this, function(){

  /* ================= 1) أدوات نصية ================= */

  function stripAccents(s){
    return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function norm(s){
    return stripAccents(String(s)).toLowerCase();
  }
  /* الكلمات المفتاحية — نقارن بالشكل المنزوع من التشكيل وبأحرف صغيرة */
  const KW = {
    algorithme:"algorithme", variable:"variable", variables:"variable",
    constante:"constante", constantes:"constante",
    debut:"debut", fin:"fin",
    entier:"entier", entiers:"entier", reel:"reel", reels:"reel",
    caractere:"caractere", caracteres:"caractere", chaine:"caractere",
    booleen:"booleen", booleens:"booleen", logique:"booleen", logiques:"booleen",
    lire:"lire", ecrire:"ecrire", titre:"titre",
    si:"si", alors:"alors", sinon:"sinon", finsi:"finsi",
    selon:"selon", faire:"faire", cas:"cas", finselon:"finselon",
    tantque:"tantque", fintantque:"fintantque",
    repeter:"repeter", jusqu_a:"jusqua",
    pour:"pour", finpour:"finpour", de:"de", a:"a", pas:"pas",
    vrai:"vrai", faux:"faux",
    div:"div", mod:"mod", et:"et", ou:"ou", non:"non",
  };
  function kwOf(text){
    const n = norm(text).replace(/[''’]/g, "");
    if(/^(jusqu)[''’]?a$/.test(n)) return "jusqua";
    return KW[n] || null;
  }
  const kwOfWithApo = kwOf;

  function isIdentStart(c){ return /[A-Za-zÀ-ÖØ-öø-ÿ_]/.test(c); }
  function isIdentPart(c){ return /[A-Za-zÀ-ÖØ-öø-ÿ0-9_]/.test(c); }

  /* ================= 2) المُقطِّع (Tokenizer) ================= */

  function tokenize(src){
    const tokens = [];
    const srcLines = String(src).replace(/\r\n?/g, "\n").split("\n");
    const lines = srcLines;

    /* نقسم السطر إلى أجزاء داخل/خارج النصوص لمعالجة "jusqu'à" بأمان */
    function splitStrings(line){
      const parts = [];
      let i = 0, buf = "";
      while(i < line.length){
        const c = line[i];
        if(c === "'" || c === '"'){
          if(buf){ parts.push({ s: buf }); buf = ""; }
          let j = i + 1, str = "";
          while(j < line.length){
            if(line[j] === c){
              if(line[j+1] === c){ str += c; j += 2; continue; }
              break;
            }
            str += line[j]; j++;
          }
          if(j >= line.length){
            parts.push({ str: line.slice(i+1) });
            return parts;
          }
          parts.push({ str: str, quoted: c });
          i = j + 1;
        } else { buf += c; i++; }
      }
      if(buf) parts.push({ s: buf });
      return parts;
    }

    for(let ln = 0; ln < lines.length; ln++){
      let raw = lines[ln];
      const lineNo = ln + 1;
      const trimmed = raw.trim();

      if(!trimmed) continue;
      /* سطر تعليق كامل: * ... (كما في المقرر: * Donnée d'entrée*) أو // ... */
      if(trimmed.startsWith("//")) continue;
      if(trimmed.startsWith("*")) continue;
      /* تعليق في نهاية السطر: ... * Donnée d'entrée*  (قبل معالجة النصوص) */
      raw = raw.replace(/\s\*[^*]+\*\s*$/, " ");
      /* jusqu'a / Jusqu'à → كلمة واحدة (خارج النصوص، ولا نلمس نصاً عادياً) */
      raw = raw.replace(/jusqu\s*[''’]\s*a(?![A-Za-zÀ-ÿ0-9])/gi, "jusqua");

      const parts = splitStrings(raw);
      for(const part of parts){
        if(part.str !== undefined){
          tokens.push({ t:"str", v: part.str, q: part.quoted || "'", line: lineNo, raw: part.str });
          continue;
        }
        let seg = part.s.replace(/\{[^}]*\}/g, " ");
        seg = seg.replace(/\/\/.*$/g, " ");
        let i = 0;
        while(i < seg.length){
          const c = seg[i];
          if(/\s/.test(c)){ i++; continue; }
          /* سهم الإسناد */
          if(c === "←"){ tokens.push({ t:"op", v:"←", line:lineNo }); i++; continue; }
          if(c === "<" && seg[i+1] === "-"){ tokens.push({ t:"op", v:"←", line:lineNo }); i+=2; continue; }
          if(c === ":" && seg[i+1] === "="){ tokens.push({ t:"op", v:"←", line:lineNo }); i+=2; continue; }
          /* مقارنات ومدى */
          if(c === "<" && seg[i+1] === "="){ tokens.push({ t:"op", v:"<=", line:lineNo }); i+=2; continue; }
          if(c === ">" && seg[i+1] === "="){ tokens.push({ t:"op", v:">=", line:lineNo }); i+=2; continue; }
          if(c === "<" && seg[i+1] === ">"){ tokens.push({ t:"op", v:"<>", line:lineNo }); i+=2; continue; }
          if(c === "." && seg[i+1] === "."){ tokens.push({ t:"op", v:"..", line:lineNo }); i+=2; continue; }
          if("=<>().,+*/-:;".includes(c)){ tokens.push({ t:"op", v:c, line:lineNo }); i++; continue; }
          if(c === ">"){ tokens.push({ t:"op", v:">", line:lineNo }); i++; continue; }
          if(c === "<"){ tokens.push({ t:"op", v:"<", line:lineNo }); i++; continue; }
          /* عدد */
          if(/[0-9]/.test(c)){
            let j = i, num = "";
            while(j < seg.length && /[0-9]/.test(seg[j])){ num += seg[j]; j++; }
            if(seg[j] === "." && /[0-9]/.test(seg[j+1] || "")){
              num += "."; j++;
              while(j < seg.length && /[0-9]/.test(seg[j])){ num += seg[j]; j++; }
              tokens.push({ t:"num", v:parseFloat(num), line:lineNo, raw:num });
            } else {
              tokens.push({ t:"num", v:parseInt(num,10), line:lineNo, raw:num });
            }
            i = j; continue;
          }
          /* معرّف أو كلمة مفتاحية */
          if(isIdentStart(c)){
            let j = i, id = "";
            while(j < seg.length && isIdentPart(seg[j])){ id += seg[j]; j++; }
            tokens.push({ t:"id", v:id, line:lineNo });
            i = j; continue;
          }
          throw new AlgoError(lineNo, "رمز غير مفهوم « " + c + " » في السطر " + lineNo);
        }
      }
    }
    return { tokens: tokens, lines: srcLines };
  }

  /* ================= 3) الخطأ القياسي ================= */

  function AlgoError(line, msg){
    this.algo = true;
    this.line = line || 0;
    this.msg = msg;
  }
  AlgoError.prototype = Object.create(Error.prototype);

  /* ================= 4) المحلّل (Parser) ================= */

  function Parser(tokens, lines){
    this.toks = tokens;
    this.lines = lines || [];
    this.pos = 0;
    this.stmtId = 0;
  }
  Parser.prototype = {
    peek(o){ return this.toks[this.pos + (o||0)]; },
    next(){ return this.toks[this.pos++]; },
    isKw(tok, kw){ return !!tok && tok.t === "id" && kwOfWithApo(tok.v) === kw; },
    isOp(tok, v){ return !!tok && tok.t === "op" && tok.v === v; },

    err(line, msg){ throw new AlgoError(line, msg); },

    expectKw(kw, whatAr){
      const t = this.peek();
      if(this.isKw(t, kw)){ return this.next(); }
      /* صيغة الكلمتين: Fin Pour / Fin TantQue / Fin Si / Fin Selon (المقرر) */
      const suffixMap = { finpour:"pour", fintantque:"tantque", finsi:"si", finselon:"selon" };
      const suffix = suffixMap[kw];
      if(suffix && this.isKw(t, "fin")){
        const nt = this.toks[this.pos + 1];
        if(nt && this.isKw(nt, suffix)){ this.next(); return this.next(); }
      }
      this.err(t ? t.line : 0, "نتظر الكلمة « " + kw + " » " + (whatAr || "") + (t ? " لكن وجدنا « " + t.v + " » في السطر " + t.line : ""));
    },
    expectOp(v, whatAr){
      const t = this.peek();
      if(this.isOp(t, v)){ return this.next(); }
      this.err(t ? t.line : 0, "نتظر الرمز « " + v + " » " + (whatAr || "") + (t ? " لكن وجدنا « " + t.v + " » في السطر " + t.line : ""));
    },

    /* ---- البرنامج الكامل ---- */
    skipToNextLine(lineNo){
      while(this.peek() && this.peek().line === lineNo) this.next();
    },
    parseProgram(){
      const errors = [];
      const t0 = this.peek();
      if(!t0){ throw new AlgoError(0, "البرنامج فارغ"); }
      let name = "";
      if(this.isKw(t0, "titre")){
        /* المقرر يقبل سطر « Titre : Maximum » بدل Algorithme */
        this.skipToNextLine(t0.line);
      } else if(this.isKw(t0, "algorithme")){
        /* اسم الخوارزمية = باقي السطر كما هو (مثل: Algorithme Surface d'un cercle) */
        const lineText = (this.lines && this.lines[t0.line - 1]) || "";
        name = lineText.replace(/^\s*algorithme\s+/i, "").replace(/\s+$/, "");
        this.skipToNextLine(t0.line);
      } else {
        errors.push({ line: t0.line, msg: "نتظر « Algorithme Nom » في بداية البرنامج — نكمل رغم ذلك" });
      }
      const decls = { vars: [], consts: [] };
      while(true){
        const t = this.peek();
        if(!t) break;
        if(this.isKw(t, "debut")){ this.next(); break; }
        if(this.isKw(t, "variable") || this.isKw(t, "constante")){
          const kind = kwOfWithApo(t.v) === "constante" ? "constante" : "variable";
          this.next();
          this.parseDeclGroup(kind, decls);
        } else if(t.t === "id" && this.looksLikeDeclLine()){
          this.parseDeclGroup("variable", decls);
        } else if(this.isKw(t, "fin")){
          this.err(t.line, "الخوارزمية لا تحتوي على « Début »");
        } else {
          this.err(t.line, "في جزء التصريحات ننتظر Variable أو Constante أو Début، لكن وجدنا « " + t.v + " » في السطر " + t.line);
        }
      }
      const body = this.parseStmts(["fin"]);
      const tEnd = this.peek();
      if(tEnd && this.isKw(tEnd, "fin")){ this.next(); }
      else if(tEnd){ errors.push({ line: tEnd.line, msg: "وجدنا أوامر بعد « Fin » — تم تجاهلها" }); }
      return { name: name, decls: decls, body: body, errors: errors };
    },

    looksLikeDeclLine(){
      let i = this.pos, seenId = 0;
      while(i < this.toks.length){
        const t = this.toks[i];
        if(t.t === "id" && !kwOfWithApo(t.v)){ seenId++; i++; if(this.isOp(this.toks[i], ",")){ i++; continue; } break; }
        break;
      }
      return seenId > 0 && this.toks[i] && this.isOp(this.toks[i], ":");
    },

    parseDeclGroup(kind, decls){
      const first = this.peek();
      if(!first) this.err(0, "تصريح ناقص");
      if(kind === "constante"){
        if(first.t !== "id") this.err(first.line, "بعد Constante ننتظر اسم الثابت");
        const cname = this.next().v;
        if(this.isOp(this.peek(), "←")) this.next();
        else if(this.isOp(this.peek(), "=")) this.next();
        else this.err(this.peek().line, "بعد اسم الثابت ننتظر ← ثم قيمة (مثال: Constante Pi ← 3.14)");
        const v = this.parseExpr();
        decls.consts.push({ name: cname, expr: v, line: first.line });
        if(this.isOp(this.peek(), ",")) this.err(this.peek().line, "صرّح كل ثابت في سطر مستقل");
        return;
      }
      /* المقرر يكتب أيضاً « Variables : Som, Nombre : Entier » بنقطتين بعد الكلمة */
      if(this.isOp(this.peek(), ":")) this.next();
      const names = [];
      let t = this.peek();
      if(!t || t.t !== "id") this.err(t ? t.line : 0, "بعد Variable ننتظر اسم المتغير");
      while(true){
        t = this.peek();
        if(!t || t.t !== "id") this.err(t ? t.line : 0, "نتظر اسم متغير");
        names.push({ name: this.next().v, line: t.line });
        if(this.isOp(this.peek(), ",")){ this.next(); continue; }
        break;
      }
      if(!this.isOp(this.peek(), ":")){
        this.err(this.peek() ? this.peek().line : 0, "نتظر « : » ثم النوع (Entier / Réel / Caractère / Booléen)");
      }
      this.next();
      const tt = this.peek();
      const typeKw = tt && tt.t === "id" ? kwOfWithApo(tt.v) : null;
      if(!typeKw || ["entier","reel","caractere","booleen"].indexOf(typeKw) < 0){
        this.err(tt ? tt.line : 0, "النوع غير معروف: المقرر يعتمد Entier / Réel / Caractère / Booléen");
      }
      this.next();
      for(const nm of names) decls.vars.push({ name: nm.name, type: typeKw, line: nm.line });
    },

    /* ---- قائمة أوامر حتى كلمة توقف ---- */
    parseStmts(stopKws){
      const out = [];
      while(true){
        const t = this.peek();
        if(!t) return out;
        if(t.t === "id"){
          let kw = kwOfWithApo(t.v);
          /* المقرر يكتب أحياناً « Fin Pour » على كلمتين (وكذلك Fin Si ...) */
          if(kw === "fin"){
            const nt = this.toks[this.pos + 1];
            const nk = nt && nt.t === "id" ? kwOfWithApo(nt.v) : null;
            if(nk === "pour" || nk === "tantque" || nk === "si" || nk === "selon"){
              /* نكتفي بالتوقف هنا — expectKw سيستهلك الكلمتين معاً */
              const combined = "fin" + nk;
              if(stopKws.indexOf(combined) >= 0) return out;
            }
          }
          if(kw && stopKws.indexOf(kw) >= 0) return out;
        }
        out.push(this.parseStmt());
      }
    },

    newId(){ return ++this.stmtId; },

    parseStmt(){
      const t = this.peek();
      if(!t) this.err(0, "أمر ناقص");
      if(t.t === "id"){
        const kw = kwOfWithApo(t.v);
        switch(kw){
          case "ecrire": return this.parseEcrire();
          case "lire":   return this.parseLire();
          case "si":     return this.parseSi();
          case "tantque":return this.parseTantQue();
          case "repeter":return this.parseRepeter();
          case "pour":   return this.parsePour();
          case "selon":  return this.parseSelon();
          case "fin":    this.err(t.line, "« Fin » تُنهي الخوارزمية — تحقق من فتح/إغلاق الكتل (FinSi، FinTantQue...)"); break;
          case "alors": case "faire": case "sinon": case "finsi": case "jusqua": case "fintantque":
          case "finpour": case "finselon": case "cas":
            this.err(t.line, "الكلمة « " + t.v + " » في مكان خاطئ — تحقق من ترتيب الكتل"); break;
        }
        const nt = this.toks[this.pos + 1];
        if(nt && this.isOp(nt, "←")){
          const name = this.next().v; this.next();
          const e = this.parseExpr();
          return { id:this.newId(), kind:"assign", name:name, expr:e, line:t.line };
        }
        if(nt && this.isOp(nt, "=")){
          this.err(t.line, "استعمل سهم الإسناد ← بدل = لإعطاء قيمة لمتغير (المقرر: A ← 30). علامة = للمقارنة فقط");
        }
        this.err(t.line, "أمر غير مفهوم « " + t.v + " » — ننتظر إسناداً (X ← ...) أو Lire أو Ecrire أو بنية تحكم");
      }
      this.err(t.line, "أمر غير مفهوم عند « " + t.v + " »");
    },

    parseArgsParen(){
      this.expectOp("(", "");
      const args = [];
      if(!this.isOp(this.peek(), ")")){
        args.push(this.parseExpr());
        while(this.isOp(this.peek(), ",")){ this.next(); args.push(this.parseExpr()); }
      }
      this.expectOp(")", "");
      return args;
    },

    parseEcrire(){
      const t = this.next();
      let args = [];
      if(this.isOp(this.peek(), "(")){ args = this.parseArgsParen(); }
      else args = [this.parseExpr()];
      return { id:this.newId(), kind:"ecrire", args:args, line:t.line };
    },

    parseLire(){
      const t = this.next();
      const args = this.isOp(this.peek(), "(") ? this.parseArgsParen() : [this.parseExpr()];
      for(const a of args){
        if(a.kind !== "var") this.err(t.line, "Lire تقرأ في متغير: اكتب Lire(Nom) وليس تعبيراً");
      }
      return { id:this.newId(), kind:"lire", args:args, line:t.line };
    },

    parseSi(){
      const t = this.next();
      const cond = this.parseExpr();
      this.expectKw("alors", "بعد الشرط");
      const then = this.parseStmts(["sinon","finsi"]);
      let els = [];
      if(this.isKw(this.peek(), "sinon")){
        const sinTok = this.next();
        /* « Sinon Si » على نفس السطر = سلسلة حالات (المقرر: Commission) */
        if(this.isKw(this.peek(), "si") && this.peek().line === sinTok.line){
          const inner = this.parseSi();
          /* المقرر يغلق السلسلة بـ FinSi إضافي — نقبله إن وُجد */
          if(this.isKw(this.peek(), "finsi")) this.next();
          return { id:this.newId(), kind:"si", cond:cond, then:then, els:[inner], line:t.line };
        }
        els = this.parseStmts(["finsi"]);
      }
      this.expectKw("finsi", "لإغلاق Si");
      return { id:this.newId(), kind:"si", cond:cond, then:then, els:els, line:t.line };
    },

    parseTantQue(){
      const t = this.next();
      const cond = this.parseExpr();
      if(this.isKw(this.peek(), "faire")) this.next();
      const body = this.parseStmts(["fintantque"]);
      this.expectKw("fintantque", "لإغلاق TantQue");
      return { id:this.newId(), kind:"tantque", cond:cond, body:body, line:t.line };
    },

    parseRepeter(){
      const t = this.next();
      const body = this.parseStmts(["jusqua"]);
      this.expectKw("jusqua", "لإغلاق Répéter");
      const cond = this.parseExpr();
      return { id:this.newId(), kind:"repeter", body:body, cond:cond, line:t.line };
    },

    parsePour(){
      const t = this.next();
      const tv = this.peek();
      if(!tv || tv.t !== "id") this.err(t.line, "بعد Pour ننتظر اسم عدّاد (مثال: Pour i de 1 à N)");
      const counter = this.next().v;
      this.expectKw("de", "بعد اسم العدّاد");
      const from = this.parseExpr();
      this.expectKw("a", "في حدود Pour (من … إلى …)");
      const to = this.parseExpr();
      let pas = null;
      const save = this.pos;
      if(this.isKw(this.peek(), "pas")){ this.next(); pas = this.parseExpr(); }
      else if(this.isKw(this.peek(), "de") && this.isKw(this.toks[this.pos+1], "pas")){
        this.next(); this.next(); pas = this.parseExpr();
      } else { this.pos = save; }
      const body = this.parseStmts(["finpour"]);
      this.expectKw("finpour", "لإغلاق Pour");
      return { id:this.newId(), kind:"pour", counter:counter, from:from, to:to, pas:pas, body:body, line:t.line };
    },

    parseSelon(){
      const t = this.next();
      const subject = this.parseExpr();
      if(this.isKw(this.peek(), "faire")) this.next();
      const cases = [];
      let els = [];
      while(true){
        const ct = this.peek();
        if(!ct) this.err(t.line, "Selon بدون FinSelon — أضف FinSelon");
        if(this.isKw(ct, "cas")){
          this.next();
          const values = [];
          while(true){
            const v = this.parseCaseValue();
            values.push(v);
            if(this.isOp(this.peek(), ",")){ this.next(); continue; }
            break;
          }
          this.expectOp(":", "بعد قيم Cas");
          const body = this.parseStmts(["cas","sinon","finselon"]);
          cases.push({ values: values, body: body });
        } else if(this.isKw(ct, "sinon")){
          this.next();
          els = this.parseStmts(["finselon"]);
          this.expectKw("finselon", "لإغلاق Selon");
          break;
        } else if(this.isKw(ct, "finselon")){
          this.next();
          break;
        } else {
          this.err(ct.line, "داخل Selon ننتظر Cas أو Sinon أو FinSelon — وجدنا « " + ct.v + " »");
        }
      }
      return { id:this.newId(), kind:"selon", subject:subject, cases:cases, els:els, line:t.line };
    },

    parseCaseValue(){
      const t = this.peek();
      const first = this.parseAtomValue();
      if(this.isOp(this.peek(), "..")){
        this.next();
        const second = this.parseAtomValue();
        return { range: [first, second], line: t.line };
      }
      if(this.isKw(this.peek(), "a")){
        this.next();
        const second = this.parseAtomValue();
        return { range: [first, second], line: t.line };
      }
      return first;
    },
    parseAtomValue(){
      const t = this.peek();
      if(t.t === "num"){ this.next(); return { lit: t.v, line:t.line }; }
      if(t.t === "str"){ this.next(); return { lit: t.v, line:t.line }; }
      if(t.t === "id"){
        const kw = kwOfWithApo(t.v);
        if(kw === "vrai"){ this.next(); return { lit: true, line:t.line }; }
        if(kw === "faux"){ this.next(); return { lit: false, line:t.line }; }
      }
      if(this.isOp(this.peek(), "-")){
        this.next(); const v = this.parseAtomValue();
        return { lit: -v.lit, line:t.line };
      }
      this.err(t ? t.line : 0, "قيمة Cas يجب أن تكون ثابتة (عدد أو حرف) مثل Cas 3..5:");
    },

    /* ---- التعبيرات ---- */
    parseExpr(){ return this.parseOu(); },
    parseOu(){
      let l = this.parseEt();
      while(this.peek() && this.peek().t === "id" && kwOfWithApo(this.peek().v) === "ou"){
        const t = this.next(); const r = this.parseEt();
        l = { kind:"bin", op:"ou", l:l, r:r, line:t.line };
      }
      return l;
    },
    parseEt(){
      let l = this.parseComp();
      while(this.peek() && this.peek().t === "id" && kwOfWithApo(this.peek().v) === "et"){
        const t = this.next(); const r = this.parseComp();
        l = { kind:"bin", op:"et", l:l, r:r, line:t.line };
      }
      return l;
    },
    parseComp(){
      let l = this.parseAdd();
      while(this.peek() && this.peek().t === "op" && ["=","<>","<",">","<=",">="].indexOf(this.peek().v) >= 0){
        const t = this.next(); const r = this.parseAdd();
        l = { kind:"bin", op:t.v, l:l, r:r, line:t.line };
      }
      return l;
    },
    parseAdd(){
      let l = this.parseMul();
      while(this.peek() && this.peek().t === "op" && (this.peek().v === "+" || this.peek().v === "-")){
        const t = this.next(); const r = this.parseMul();
        l = { kind:"bin", op:t.v, l:l, r:r, line:t.line };
      }
      return l;
    },
    parseMul(){
      let l = this.parseUnary();
      while(this.peek() && (this.peek().t === "op" && (this.peek().v === "*" || this.peek().v === "/")
            || (this.peek().t === "id" && (kwOfWithApo(this.peek().v) === "div" || kwOfWithApo(this.peek().v) === "mod")))){
        const t = this.next();
        const op = (t.t === "op") ? t.v : kwOfWithApo(t.v);
        const r = this.parseUnary();
        l = { kind:"bin", op:op, l:l, r:r, line:t.line };
      }
      return l;
    },
    parseUnary(){
      const t = this.peek();
      if(t && t.t === "op" && t.v === "-"){ this.next(); return { kind:"neg", e:this.parseUnary(), line:t.line }; }
      if(t && t.t === "op" && t.v === "+"){ this.next(); return this.parseUnary(); }
      if(t && t.t === "id" && kwOfWithApo(t.v) === "non"){ this.next(); return { kind:"non", e:this.parseUnary(), line:t.line }; }
      return this.parseAtom();
    },
    parseAtom(){
      const t = this.peek();
      if(!t) this.err(0, "تعبير ناقص");
      if(t.t === "num"){ this.next(); return { kind:"lit", v:t.v, line:t.line }; }
      if(t.t === "str"){ this.next(); return { kind:"lit", v:t.v, line:t.line }; }
      if(t.t === "op" && t.v === "("){
        this.next(); const e = this.parseExpr();
        this.expectOp(")", "لإغلاق القوس");
        return e;
      }
      if(t.t === "id"){
        const kw = kwOfWithApo(t.v);
        if(kw === "vrai"){ this.next(); return { kind:"lit", v:true, line:t.line }; }
        if(kw === "faux"){ this.next(); return { kind:"lit", v:false, line:t.line }; }
        const name = this.next().v;
        return { kind:"var", name:name, line:t.line };
      }
      this.err(t.line, "تعبير غير مفهوم عند « " + t.v + " »");
    },
  };

  function parse(src){
    const toks = tokenize(src);
    const p = new Parser(toks.tokens, toks.lines);
    const prog = p.parseProgram();
    return { ok: true, program: prog, tokens: toks.tokens };
  }

  /* ================= 5) المُنفِّذ (Generator — للخطوة بخطوة) ================= */

  const MAX_STEPS_DEFAULT = 200000;

  function Interpreter(program, options){
    this.p = program;
    this.opts = options || {};
    this.maxSteps = this.opts.maxSteps || MAX_STEPS_DEFAULT;
    this.inputs = (this.opts.inputs || []).slice();
    this.output = [];
    this.vars = {};
    this.consts = {};
    this.steps = 0;
    this.finished = false;
    this.waiting = null;
    this.pendingValue = null;
    for(const v of program.decls.vars){
      this.vars[norm(v.name)] = { name:v.name, type:v.type, value: undefined, line:v.line };
    }
    for(const c of program.decls.consts){
      this.consts[norm(c.name)] = { name:c.name, value: undefined, type:"const", expr:c.expr, line:c.line };
    }
    for(const k of Object.keys(this.consts)){
      const c = this.consts[k];
      c.value = this.evalNode(c.expr, c.line);
    }
    this.gen = this.execBlockGen(this.p.body);
  }

  Interpreter.prototype.resolve = function(name, line){
    const n = norm(name);
    if(this.consts[n] !== undefined) return this.consts[n];
    if(this.vars[n] !== undefined) return this.vars[n];
    throw new AlgoError(line, "المتغير « " + name + " » غير مُصرَّح به — أضفه في جزء Variable");
  };

  Interpreter.prototype.getValue = function(name, line){
    const r = this.resolve(name, line);
    if(r.type === "const") return r.value;
    if(r.value === undefined){
      throw new AlgoError(line, "المتغير « " + r.name + " » مستعمل قبل أن يُعطى قيمة (متغير غير مهيأ)");
    }
    return r.value;
  };

  Interpreter.prototype.evalNode = function(node, lineHint){
    const line = node.line || lineHint || 0;
    switch(node.kind){
      case "lit": return node.v;
      case "var": return this.getValue(node.name, line);
      case "neg": {
        const v = this.evalNode(node.e, line);
        if(typeof v !== "number") throw new AlgoError(line, "الإشارة السالبة تُطبق على عدد فقط");
        return -v;
      }
      case "non": {
        const v = this.evalNode(node.e, line);
        return !truthy(v, line);
      }
      case "bin": return this.evalBin(node, line);
    }
    throw new AlgoError(line, "تعبير غير مدعوم");
  };

  function truthy(v, line){
    if(typeof v === "boolean") return v;
    throw new AlgoError(line, "الشرط يجب أن يكون قيمة منطقية (Booléen): VRAI أو FAUX");
  }

  Interpreter.prototype.evalBin = function(node, line){
    const op = node.op;
    if(op === "et" || op === "ou"){
      const l = truthy(this.evalNode(node.l, line), line);
      const r = truthy(this.evalNode(node.r, line), line);
      return op === "et" ? (l && r) : (l || r);
    }
    const l = this.evalNode(node.l, line);
    const r = this.evalNode(node.r, line);
    switch(op){
      case "+": case "-": case "*": {
        num2(l, r, line, op);
        return op === "+" ? l + r : op === "-" ? l - r : l * r;
      }
      case "/": {
        num2(l, r, line, op);
        if(r === 0) throw new AlgoError(line, "القسمة على صفر مستحيلة — تحقق من المقسوم عليه في السطر " + line);
        return l / r;
      }
      case "div": {
        if(!Number.isInteger(l) || !Number.isInteger(r)) throw new AlgoError(line, "Div تعمل على الأعداد الصحيحة (Entier) فقط — استعمل / للقسمة العادية");
        if(r === 0) throw new AlgoError(line, "القسمة على صفر مستحيلة (Div) — السطر " + line);
        return Math.trunc(l / r);
      }
      case "mod": {
        if(!Number.isInteger(l) || !Number.isInteger(r)) throw new AlgoError(line, "Mod تعمل على الأعداد الصحيحة (Entier) فقط");
        if(r === 0) throw new AlgoError(line, "القسمة على صفر مستحيلة (Mod) — السطر " + line);
        const q = Math.trunc(l / r);
        return l - q * r;
      }
      case "=":  return eq(l, r, line);
      case "<>": return !eq(l, r, line);
      case "<": case ">": case "<=": case ">=": {
        num2(l, r, line, op);
        switch(op){ case "<": return l < r; case ">": return l > r; case "<=": return l <= r; case ">=": return l >= r; }
      }
    }
    throw new AlgoError(line, "عملية غير مدعومة « " + op + " »");
  };

  function num2(l, r, line, op){
    if(typeof l !== "number" || typeof r !== "number"){
      throw new AlgoError(line, "العملية « " + op + " » تحتاج عددين — وجدنا قيماً غير عددية");
    }
  }
  function eq(l, r, line){
    if(typeof l === "boolean" || typeof r === "boolean"){
      if(typeof l !== typeof r) throw new AlgoError(line, "لا نقارن قيمة منطقية بعدد");
      return l === r;
    }
    if(typeof l === "string" || typeof r === "string"){
      if(typeof l !== typeof r) throw new AlgoError(line, "لا نقارن نصاً بعدد");
      return l === r;
    }
    return l === r;
  }

  Interpreter.prototype.coerceInput = function(raw, slot){
    const s = String(raw).trim();
    const t = slot.type;
    if(t === "entier"){
      if(/^[+-]?[0-9]+$/.test(s)) return parseInt(s, 10);
      throw new AlgoError(0, "قيمة « " + s + " » ليست عدداً صحيحاً (Entier) للمتغير " + slot.name);
    }
    if(t === "reel"){
      if(/^[+-]?([0-9]+(\.[0-9]+)?|\.[0-9]+)$/.test(s)) return parseFloat(s);
      throw new AlgoError(0, "قيمة « " + s + " » ليست عدداً حقيقياً (Réel) للمتغير " + slot.name);
    }
    return s;
  };

  /* دمج ذكي: فضاء واحد بين العناصر، دون مضاعفة الفضاءات الموجودة في الرسائل */
  function smartJoin(parts){
    let out = "";
    for(const p of parts){
      if(!out){ out = p; continue; }
      if(/\s$/.test(out) || /^\s/.test(p)) out += p;
      else out += " " + p;
    }
    return out;
  }

  function fmt(v){
    if(typeof v === "boolean") return v ? "VRAI" : "FAUX";
    if(typeof v === "number"){
      if(Number.isInteger(v)) return String(v);
      return String(Math.round(v * 1e9) / 1e9);
    }
    return String(v);
  }

  function nextChar(c){
    const last = c.charAt(c.length - 1);
    const code = c.charCodeAt(c.length - 1) + 1;
    return c.slice(0, c.length - 1) + String.fromCharCode(code);
  }

  Interpreter.prototype.assign = function(name, value, line){
    const slot = this.resolve(name, line);
    if(slot.type === "const"){
      throw new AlgoError(line, "« " + slot.name + " » ثابت (Constante): لا يمكن تغيير قيمته أثناء التنفيذ");
    }
    const t = slot.type;
    if(t === "entier"){
      if(typeof value !== "number"){
        throw new AlgoError(line, "المتغير " + slot.name + " من نوع Entier لكن القيمة المعطاة ليست عدداً");
      }
      if(!Number.isInteger(value)){
        throw new AlgoError(line, "المتغير " + slot.name + " من نوع Entier لكن القيمة " + fmt(value) + " عدد حقيقي — استعمل Div أو غيّر النوع إلى Réel");
      }
    }
    if(t === "reel" && typeof value !== "number"){
      throw new AlgoError(line, "المتغير " + slot.name + " من نوع Réel لكن القيمة ليست عدداً");
    }
    if(t === "booleen" && typeof value !== "boolean"){
      throw new AlgoError(line, "المتغير " + slot.name + " من نوع Booléen لكن القيمة ليست VRAI/FAUX");
    }
    slot.value = value;
  };

  Interpreter.prototype.yieldStep = function*(evt){
    this.steps++;
    if(this.steps > this.maxSteps){
      throw new AlgoError(evt.line || 0, "توقف التنفيذ: تم تجاوز " + this.maxSteps + " خطوة — على الأرجح حلقة لا نهائية (TantQue بشرط لا يتغير، أو عدّاد لا يتزايد). تحقق من تحديث شرط الحلقة");
    }
    evt.vars = this.snapshotVars();
    evt.outputLen = this.output.length;
    yield evt;
  };

  Interpreter.prototype.snapshotVars = function(){
    const consts = {}, vars = {};
    for(const k of Object.keys(this.consts)){ const c = this.consts[k]; consts[k] = { name:c.name, value:c.value }; }
    for(const k of Object.keys(this.vars)){ const v = this.vars[k]; vars[k] = { name:v.name, type:v.type, value: v.value }; }
    return { consts: consts, vars: vars };
  };

  Interpreter.prototype.execBlockGen = function*(stmts){
    for(const st of stmts) yield* this.execGen(st);
  };

  Interpreter.prototype.execGen = function*(st){
    switch(st.kind){
      case "assign": {
        const v = this.evalNode(st.expr, st.line);
        this.assign(st.name, v, st.line);
        yield* this.yieldStep({ type:"stmt", id:st.id, line:st.line, text: st.name + " ← " + textExpr(st.expr) });
        return;
      }
      case "ecrire": {
        const parts = [];
        for(const a of st.args) parts.push(fmt(this.evalNode(a, st.line)));
        this.output.push(smartJoin(parts));
        yield* this.yieldStep({ type:"stmt", id:st.id, line:st.line, text: "Ecrire(...)" });
        return;
      }
      case "lire": {
        for(const a of st.args){
          const slot = this.resolve(a.name, st.line);
          let raw;
          if(this.pendingValue !== null){ raw = this.pendingValue; this.pendingValue = null; }
          else if(this.inputs.length){ raw = this.inputs.shift(); }
          else {
            /* ننتظر قيمة من الزائر: الحدث يوقف التنفيذ حتى provide(value) */
            this.waiting = { name: a.name, line: st.line, id: st.id };
            yield* this.yieldStep({ type:"wait", id:st.id, line:st.line, text: "Lire(" + slot.name + ") — في انتظار قيمة" });
            raw = this.pendingValue;
            this.pendingValue = null;
            this.waiting = null;
          }
          try{
            this.assign(a.name, this.coerceInput(raw, slot), st.line);
          }catch(e){
            if(e && e.algo && e.line === 0){ e.line = st.line; e.msg = "Lire(" + slot.name + "): " + e.msg; }
            throw e;
          }
          yield* this.yieldStep({ type:"io", id:st.id, line:st.line, text: "Lire(" + slot.name + ")" });
        }
        return;
      }
      case "si": {
        const c = truthy(this.evalNode(st.cond, st.line), st.line);
        yield* this.yieldStep({ type:"cond", id:st.id, line:st.line, text: "Si " + textExpr(st.cond), taken: c });
        yield* this.execBlockGen(c ? st.then : st.els);
        return;
      }
      case "tantque": {
        while(true){
          const c = truthy(this.evalNode(st.cond, st.line), st.line);
          yield* this.yieldStep({ type:"cond", id:st.id, line:st.line, text: "TantQue " + textExpr(st.cond), taken: c });
          if(!c) return;
          yield* this.execBlockGen(st.body);
        }
      }
      case "repeter": {
        while(true){
          yield* this.execBlockGen(st.body);
          const c = truthy(this.evalNode(st.cond, st.line), st.line);
          yield* this.yieldStep({ type:"cond", id:st.id, line:st.line, text: "Jusqu'à " + textExpr(st.cond), taken: c });
          if(c) return;
        }
      }
      case "pour": {
        const from = this.evalNode(st.from, st.line);
        const to = this.evalNode(st.to, st.line);
        const pas = st.pas ? this.evalNode(st.pas, st.line) : 1;
        if(typeof pas !== "number" || pas === 0) throw new AlgoError(st.line, "قيمة pas يجب أن تكون عدداً غير صفري");
        if(typeof from !== "number" || typeof to !== "number"){
          if(typeof from === "string" && typeof to === "string"){
            /* Pour lettre de 'a' à 'z' — مثل مثال المقرر alphabet */
            for(let c = from; c <= to; c = nextChar(c)){
              this.assign(st.counter, c, st.line);
              yield* this.yieldStep({ type:"loop", id:st.id, line:st.line, text: "Pour " + st.counter + " = '" + c + "'", taken: true });
              yield* this.execBlockGen(st.body);
            }
            yield* this.yieldStep({ type:"cond", id:st.id, line:st.line, text: "FinPour", taken: false });
            return;
          }
          throw new AlgoError(st.line, "حدود Pour يجب أن تكون أعداداً (أو حرفين مثل 'a' à 'z' كما في المقرر)");
        }
        if(pas > 0){
          for(let i = from; i <= to; i += pas){
            this.assign(st.counter, i, st.line);
            yield* this.yieldStep({ type:"loop", id:st.id, line:st.line, text: "Pour " + st.counter + " = " + i, taken: true });
            yield* this.execBlockGen(st.body);
          }
        } else {
          for(let i = from; i >= to; i += pas){
            this.assign(st.counter, i, st.line);
            yield* this.yieldStep({ type:"loop", id:st.id, line:st.line, text: "Pour " + st.counter + " = " + i, taken: true });
            yield* this.execBlockGen(st.body);
          }
        }
        yield* this.yieldStep({ type:"cond", id:st.id, line:st.line, text: "FinPour", taken: false });
        return;
      }
      case "selon": {
        const v = this.evalNode(st.subject, st.line);
        let done = false;
        for(const c of st.cases){
          for(const cv of c.values){
            let hit = false;
            if(cv.range){
              const a = cv.range[0].lit, b = cv.range[1].lit;
              hit = (typeof a === "number" && typeof b === "number" && typeof v === "number") ? (v >= a && v <= b) : (String(v) >= String(a) && String(v) <= String(b));
            } else {
              hit = eq(v, cv.lit, st.line);
            }
            if(hit){ yield* this.execBlockGen(c.body); done = true; break; }
          }
          if(done) break;
        }
        if(!done && st.els.length) yield* this.execBlockGen(st.els);
        yield* this.yieldStep({ type:"cond", id:st.id, line:st.line, text: "Selon " + textExpr(st.subject), taken: done });
        return;
      }
    }
    throw new AlgoError(st.line || 0, "أمر غير مدعوم");
  };

  /* ---- واجهات التشغيل ---- */

  function run(src, options){
    const opts = options || {};
    let ast;
    try{ ast = parse(src); }
    catch(e){
      return { ok:false, parseError: errOf(e), output: [] };
    }
    const it = new Interpreter(ast.program, opts);
    try{
      let r = it.gen.next();
      while(!r.done){
        if(it.waiting){
          return { ok:true, paused:true, waiting: it.waiting, output: it.output.slice(),
                   steps: it.steps, vars: it.snapshotVars(), interpreter: it, ast: ast };
        }
        r = it.gen.next();
      }
      return { ok:true, output: it.output.slice(), steps: it.steps, vars: it.snapshotVars(), ast: ast };
    }catch(e){
      return { ok:false, runError: errOf(e), output: it.output.slice(), steps: it.steps, vars: it.snapshotVars(), ast: ast };
    }
  }

  function errOf(e){
    if(e && e.algo) return { line: e.line, msg: e.msg, algo: true };
    return { line: 0, msg: "خطأ غير متوقع: " + (e && e.message ? e.message : String(e)), algo: false };
  }

  /* Stepper: خطوة بخطوة مع تسجيل جدول المتغيرات بعد كل خطوة */
  function Stepper(src, options){
    const opts = options || {};
    const res = parse(src);
    this.ast = res;
    this.it = new Interpreter(res.program, opts);
    this.history = [];
    this.done = false;
    this.error = null;
  }
  Stepper.prototype.step = function(){
    if(this.done || this.error) return null;
    try{
      const r = this.it.gen.next();
      if(r.done){ this.done = true; return null; }
      this.history.push(r.value);
      if(this.it.waiting){
        return { waiting: this.it.waiting, evt: r.value };
      }
      return { evt: r.value };
    }catch(e){
      this.error = errOf(e);
      return null;
    }
  };
  Stepper.prototype.provide = function(value){
    if(!this.it.waiting) return;
    this.it.pendingValue = value;
    this.it.waiting = null;
  };

  /* نص التعبير (للعرض) */
  function textExpr(node){
    switch(node.kind){
      case "lit": return typeof node.v === "string" ? "'" + node.v + "'" : fmt(node.v);
      case "var": return node.name;
      case "neg": return "-" + textExpr(node.e);
      case "non": return "NON " + textExpr(node.e);
      case "bin": {
        const opMap = { et:" ET ", ou:" OU ", div:" Div ", mod:" Mod ", "=":" = ", "<>":" <> ", "<":" < ", ">":" > ", "<=":" <= ", ">=":" >= ", "+":" + ", "-":" - ", "*":" * ", "/":" / " };
        return textExpr(node.l) + (opMap[node.op] || node.op) + textExpr(node.r);
      }
    }
    return "?";
  }

  /* ================= 6) مخطط التدفق (organigramme) ================= */

  function flowchart(src){
    let res;
    try{ res = parse(src); }catch(e){ return { ok:false, error: errOf(e) }; }
    const nodes = [], edges = [];
    let nid = 0;
    function add(kind, txt, line, stmtId){
      const n = { id: "n" + (++nid), kind: kind, text: txt || "", line: line || 0, stmtId: (stmtId === undefined ? null : stmtId) };
      nodes.push(n); return n;
    }
    function edge(a, b, label){ edges.push({ from: a.id, to: b.id, label: label || "" }); }

    function buildList(stmts){
      let first = null, last = null;
      for(const st of stmts){
        const r = buildStmt(st);
        if(!first) first = r.first;
        if(last) edge(last, r.first);
        last = r.last;
      }
      return { first: first, last: last };
    }

    function buildStmt(st){
      switch(st.kind){
        case "assign": {
          const n = add("process", st.name + " ← " + textExpr(st.expr), st.line, st.id);
          return { first: n, last: n };
        }
        case "ecrire": {
          const n = add("io", "Écrire " + st.args.map(textExpr).join(" , "), st.line, st.id);
          return { first: n, last: n };
        }
        case "lire": {
          const n = add("io", "Lire " + st.args.map(a => a.name).join(" , "), st.line, st.id);
          return { first: n, last: n };
        }
        case "si": {
          const d = add("cond", "Si " + textExpr(st.cond), st.line, st.id);
          const merge = add("merge", "", st.line, null);
          if(st.then.length){
            const r = buildList(st.then);
            edge(d, r.first, "VRAI"); edge(r.last, merge);
          } else edge(d, merge, "VRAI");
          if(st.els.length){
            const r = buildList(st.els);
            edge(d, r.first, "FAUX"); edge(r.last, merge);
          } else edge(d, merge, "FAUX");
          return { first: d, last: merge };
        }
        case "tantque": {
          const d = add("cond", "TantQue " + textExpr(st.cond), st.line, st.id);
          const r = buildList(st.body);
          edge(d, r.first, "VRAI");
          edge(r.last, d, "retour");
          return { first: d, last: d, exitFalse: true };
        }
        case "repeter": {
          const r = buildList(st.body);
          const d = add("cond", "Jusqu'à " + textExpr(st.cond), st.line, st.id);
          edge(r.last, d);
          edge(d, r.first, "FAUX");
          return { first: r.first, last: d, exitTrue: true };
        }
        case "pour": {
          const init = add("process", st.counter + " ← " + textExpr(st.from), st.line, st.id);
          const d = add("cond", st.counter + " ≤ " + textExpr(st.to) + " ?", st.line, null);
          const inc = add("process", st.counter + " ← " + st.counter + " + " + textExpr(st.pas || { kind:"lit", v:1 }), st.line, null);
          const r = buildList(st.body);
          edge(init, d);
          edge(d, r.first, "VRAI");
          edge(r.last, inc);
          edge(inc, d, "retour");
          return { first: init, last: d, exitFalse: true };
        }
        case "selon": {
          const d = add("case", "Selon " + textExpr(st.subject), st.line, st.id);
          const merge = add("merge", "", st.line, null);
          for(const c of st.cases){
            const lab = c.values.map(v => v.range ? (fmt(v.range[0].lit) + ".." + fmt(v.range[1].lit)) : fmt(v.lit)).join(", ");
            const r = buildList(c.body);
            edge(d, r.first, lab);
            edge(r.last, merge);
          }
          if(st.els.length){
            const r = buildList(st.els);
            edge(d, r.first, "Sinon");
            edge(r.last, merge);
          } else edge(d, merge, "Sinon");
          return { first: d, last: merge };
        }
      }
      const n = add("process", "?", st.line, st.id);
      return { first: n, last: n };
    }

    const start = add("start", "Début", 0, null);
    const bodyR = buildList(res.program.body);
    const end = add("end", "Fin", 0, null);
    if(bodyR.first){ edge(start, bodyR.first); edge(bodyR.last, end); }
    else edge(start, end);

    return layoutFlow({ ok:true, nodes:nodes, edges:edges, program: res.program });
  }

  /* ترتيب بسيط: عمود رئيسي، الفروع على الجوانب، وعقد الحلقات في العمود الرئيسي */
  function layoutFlow(fc){
    const byId = {}; fc.nodes.forEach(n => byId[n.id] = n);
    const outs = {};
    fc.edges.forEach(e => (outs[e.from] = outs[e.from] || []).push(e));
    const visited = {};
    let y = 0;
    const BRANCH = 1;
    function place(id, x, depth){
      const n = byId[id];
      if(!n || visited[id] || depth > 80) return;
      visited[id] = true;
      n.x = x; n.y = y; y += 1;
      (outs[id] || []).forEach(e => {
        const lbl = e.label;
        let dx = 0;
        if(lbl === "FAUX" || lbl === "Sinon") dx = BRANCH;
        else if(lbl && lbl !== "VRAI" && lbl !== "retour") dx = -BRANCH;
        place(e.to, x + dx, depth + 1);
      });
    }
    const startN = fc.nodes.find(n => n.kind === "start");
    if(startN) place(startN.id, 0, 0);
    for(const n of fc.nodes){ if(!visited[n.id]) place(n.id, 0, 0); }
    fc.W = 230; fc.H = 58; fc.BRANCH = BRANCH;
    return fc;
  }

  /* ================= 7) الواجهة العامة ================= */

  return {
    parse: parse,
    run: run,
    Stepper: Stepper,
    flowchart: flowchart,
    AlgoError: AlgoError,
    norm: norm,
    fmt: fmt,
    textExpr: textExpr,
    MAX_STEPS_DEFAULT: MAX_STEPS_DEFAULT,
  };
});
