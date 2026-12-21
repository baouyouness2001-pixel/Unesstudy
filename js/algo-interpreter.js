/* ==========================================================================
   algo-interpreter.js — مفسّر الخوارزميات (Pseudocode) + مولّد المخطط الانسيابي SVG
   يدعم صياغة المقرر بالضبط:
     Algorithme / Constante / Variable(s) / Début / Fin
     ← (أو <-) / Lire(...) / Écrire(...)
     + - * / Div Mod = <> < > <= >= ET OU NON VRAI FAUX
     Si..Alors..Sinon..FinSi / Selon..Faire..Cas..Sinon..FinSelon
     TantQue..Faire..FinTantQue / Répéter..Jusqu'à / Pour..de..à..[pas]..FinPour
   يعمل في المتصفح وفي Node.js للاختبارات الآلية.
   ========================================================================== */

(function(root){
  "use strict";

  const MAX_STEPS = 5000;

  /* إزالة الحركات والنبرات عن الحروف للمقارنة المرنة للكلمات المفتاحية */
  function fold(s){
    return String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  /* حذف التعليقات (* ... *), { ... }, // ... مع الحفاظ على السلاسل النصية */
  function stripComments(line){
    let out = "";
    let i = 0;
    let inQuote = null;
    while(i < line.length){
      const ch = line[i];
      if(inQuote){
        out += ch;
        if(ch === inQuote) inQuote = null;
        i++;
        continue;
      }
      if(ch === "'" || ch === '"' || ch === "‘" || ch === "’" || ch === "“" || ch === "”"){
        inQuote = (ch === "‘") ? "’" : (ch === "“") ? "”" : ch;
        out += ch;
        i++;
        continue;
      }
      if(ch === "/" && line[i + 1] === "/") break;
      if(ch === "{"){
        const end = line.indexOf("}", i + 1);
        if(end === -1) break;
        i = end + 1;
        continue;
      }
      if(ch === "*"){
        const end = line.indexOf("*", i + 1);
        if(end !== -1){
          const prev = i === 0 ? " " : line[i - 1];
          const after = line.slice(end + 1).trim();
          if(i === 0 || ((prev === " " || prev === "\t") && after === "")){
            i = end + 1;
            continue;
          }
        }
      }
      out += ch;
      i++;
    }
    return out;
  }

  /* تقسيم تعبير إلى وحدات (Tokens) */
  function tokenizeExpr(expr, lineNum){
    const tokens = [];
    let i = 0;
    while(i < expr.length){
      const ch = expr[i];
      if(/\s/.test(ch)){ i++; continue; }

      /* سلاسل نصية */
      if(ch === "'" || ch === '"' || ch === "‘" || ch === "“"){
        const closeChars = (ch === "‘") ? ["’", "'"] : (ch === "“") ? ["”", '"'] : [ch];
        let j = i + 1;
        let str = "";
        let closed = false;
        while(j < expr.length){
          if(closeChars.includes(expr[j])){ closed = true; break; }
          str += expr[j];
          j++;
        }
        if(!closed){
          throw new Error("السطر " + lineNum + ": نص غير مغلق بعلامة تنصيص.");
        }
        tokens.push({ type: "STR", val: str });
        i = j + 1;
        continue;
      }

      /* أرقام */
      if(/[0-9]/.test(ch)){
        let j = i;
        let hasDot = false;
        while(j < expr.length && (/[0-9]/.test(expr[j]) || (!hasDot && expr[j] === "."))){
          if(expr[j] === ".") hasDot = true;
          j++;
        }
        tokens.push({ type: "NUM", val: Number(expr.slice(i, j)) });
        i = j;
        continue;
      }

      /* معرفات وكلمات مفتاحية */
      if(/[A-Za-z_\u00C0-\u017F]/.test(ch)){
        let j = i;
        while(j < expr.length && /[A-Za-z0-9_\u00C0-\u017F]/.test(expr[j])) j++;
        const raw = expr.slice(i, j);
        const f = fold(raw);
        if(f === "vrai") tokens.push({ type: "BOOL", val: true });
        else if(f === "faux") tokens.push({ type: "BOOL", val: false });
        else if(f === "div" || f === "mod" || f === "et" || f === "ou" || f === "non"){
          tokens.push({ type: "OP", val: f.toUpperCase() });
        }else{
          tokens.push({ type: "IDENT", val: raw });
        }
        i = j;
        continue;
      }

      /* عوامل مركبة */
      const two = expr.slice(i, i + 2);
      if(two === "<>" || two === "<=" || two === ">=" || two === "!="){
        tokens.push({ type: "OP", val: two === "!=" ? "<>" : two });
        i += 2;
        continue;
      }
      if("+-*/()=,<>%".includes(ch)){
        tokens.push({ type: ch === "(" || ch === ")" || ch === "," ? ch : "OP", val: ch === "%" ? "MOD" : ch });
        i++;
        continue;
      }
      throw new Error("السطر " + lineNum + ": رمز غير معروف '" + ch + "'.");
    }
    return tokens;
  }

  /* محلل التعابير بالأولويات الصحيحة (موافق للمقرر ص 32) */
  function evalExpr(expr, env, lineNum){
    const tokens = tokenizeExpr(expr, lineNum);
    let pos = 0;
    const peek = () => tokens[pos] || null;
    const next = () => tokens[pos++] || null;

    function getVar(name){
      const key = fold(name);
      if(!env.vars[key]) throw new Error("السطر " + lineNum + ": المتغير '" + name + "' غير مصرّح به.");
      if(!env.vars[key].initialized) throw new Error("السطر " + lineNum + ": المتغير '" + name + "' استُعمل قبل إعطائه قيمة.");
      return env.vars[key].value;
    }

    function parseOr(){
      let left = parseAnd();
      while(peek() && peek().type === "OP" && peek().val === "OU"){
        next();
        const right = parseAnd();
        left = Boolean(left) || Boolean(right);
      }
      return left;
    }

    function parseAnd(){
      let left = parseNot();
      while(peek() && peek().type === "OP" && peek().val === "ET"){
        next();
        const right = parseNot();
        left = Boolean(left) && Boolean(right);
      }
      return left;
    }

    function parseNot(){
      if(peek() && peek().type === "OP" && peek().val === "NON"){
        next();
        return !Boolean(parseNot());
      }
      return parseCmp();
    }

    function parseCmp(){
      let left = parseAdd();
      while(peek() && peek().type === "OP" && ["=", "<>", "<", ">", "<=", ">="].includes(peek().val)){
        const op = next().val;
        const right = parseAdd();
        if(op === "=") left = (left === right);
        else if(op === "<>") left = (left !== right);
        else if(op === "<") left = (left < right);
        else if(op === ">") left = (left > right);
        else if(op === "<=") left = (left <= right);
        else if(op === ">=") left = (left >= right);
      }
      return left;
    }

    function parseAdd(){
      let left = parseMul();
      while(peek() && peek().type === "OP" && (peek().val === "+" || peek().val === "-")){
        const op = next().val;
        const right = parseMul();
        left = op === "+" ? (left + right) : (left - right);
      }
      return left;
    }

    function parseMul(){
      let left = parseUnary();
      while(peek() && peek().type === "OP" && ["*", "/", "DIV", "MOD"].includes(peek().val)){
        const op = next().val;
        const right = parseUnary();
        if(op === "*") left = left * right;
        else if(op === "/"){
          if(right === 0) throw new Error("السطر " + lineNum + ": لا يمكن القسمة على صفر.");
          left = left / right;
        }else if(op === "DIV"){
          if(right === 0) throw new Error("السطر " + lineNum + ": لا يمكن القسمة الصحيحة (Div) على صفر.");
          left = Math.trunc(left / right);
        }else if(op === "MOD"){
          if(right === 0) throw new Error("السطر " + lineNum + ": لا يمكن حساب الباقي (Mod) على صفر.");
          left = left % right;
        }
      }
      return left;
    }

    function parseUnary(){
      if(peek() && peek().type === "OP" && peek().val === "-"){
        next();
        return -Number(parseUnary());
      }
      if(peek() && peek().type === "OP" && peek().val === "+"){
        next();
        return +Number(parseUnary());
      }
      return parsePrimary();
    }

    function parsePrimary(){
      const t = next();
      if(!t) throw new Error("السطر " + lineNum + ": تعبير غير مكتمل.");
      if(t.type === "NUM" || t.type === "STR" || t.type === "BOOL") return t.val;
      if(t.type === "IDENT") return getVar(t.val);
      if(t.type === "("){
        const val = parseOr();
        const close = next();
        if(!close || close.type !== ")") throw new Error("السطر " + lineNum + ": قوس ')' مفقود.");
        return val;
      }
      throw new Error("السطر " + lineNum + ": صيغة غير متوقعة في التعبير.");
    }

    const res = parseOr();
    if(pos < tokens.length) throw new Error("السطر " + lineNum + ": رموز زائدة في التعبير.");
    return res;
  }

  /* تقسيم وسائط Ecrire(..., ...) مع احترام الأقواس وعلامات التنصيص */
  function splitArgs(raw, lineNum){
    const args = [];
    let cur = "";
    let depth = 0;
    let inQuote = null;
    for(let i = 0; i < raw.length; i++){
      const ch = raw[i];
      if(inQuote){
        cur += ch;
        if(ch === inQuote) inQuote = null;
        continue;
      }
      if(ch === "'" || ch === '"' || ch === "‘" || ch === "“"){
        inQuote = (ch === "‘") ? "’" : (ch === "“") ? "”" : ch;
        cur += ch;
        continue;
      }
      if(ch === "(") depth++;
      else if(ch === ")"){
        depth--;
        if(depth < 0) throw new Error("السطر " + lineNum + ": قوس إغلاق زائد.");
      }
      if(ch === "," && depth === 0){
        args.push(cur.trim());
        cur = "";
        continue;
      }
      cur += ch;
    }
    if(cur.trim()) args.push(cur.trim());
    return args;
  }

  /* تحويل النص إلى شجرة بنية (AST) */
  function parseProgram(code){
    const rawLines = String(code || "").split(/\r?\n/);
    const lines = [];
    rawLines.forEach((raw, idx) => {
      const cleaned = stripComments(raw).trim();
      if(cleaned) lines.push({ line: idx + 1, text: cleaned });
    });

    let idx = 0;
    let algoName = "Algorithme";
    const consts = [];
    const vars = [];
    let inBody = false;
    let foundDebut = false;
    let foundFin = false;
    let nodeCounter = 1;
    const nextId = () => "n" + (nodeCounter++);

    function parseDeclType(rawType, lineNum){
      const f = fold(rawType.trim());
      if(f.startsWith("entier")) return "Entier";
      if(f.startsWith("reel")) return "Réel";
      if(f.startsWith("caractere")) return "Caractère";
      if(f.startsWith("booleen") || f.startsWith("logique")) return "Booléen";
      throw new Error("السطر " + lineNum + ": نوع غير مدعوم '" + rawType + "' (الأنواع المدعومة: Entier, Réel, Caractère, Booléen).");
    }

    function parseBlock(stopTokens){
      const stmts = [];
      while(idx < lines.length){
        const item = lines[idx];
        const f = fold(item.text);

        for(const st of stopTokens){
          if(st.test(f)) return stmts;
        }

        /* Titre / Algorithme */
        if(f.startsWith("algorithme ") || f.startsWith("titre")){
          if(foundDebut) throw new Error("السطر " + item.line + ": رأس الخوارزمية يجب أن يكون قبل Début.");
          algoName = item.text.replace(/^(Algorithme|Titre\s*:?)\s+/i, "").trim();
          idx++;
          continue;
        }

        /* Constante */
        if(f.startsWith("constante ")){
          if(foundDebut) throw new Error("السطر " + item.line + ": التصريح بالثوابت يكون قبل Début.");
          const rest = item.text.replace(/^Constante\s+/i, "");
          const m = rest.match(/^([A-Za-z_][A-Za-z0-9_\u00C0-\u017F]*)\s*(?:←|<-|=)\s*(.+)$/);
          if(!m) throw new Error("السطر " + item.line + ": صيغة الثابت غير صحيحة (مثال: Constante Pi ← 3.14).");
          consts.push({ name: m[1], expr: m[2].trim(), line: item.line });
          idx++;
          continue;
        }

        /* Variable / Variables */
        if(!foundDebut && (f.startsWith("variable") || /^([a-z_][a-z0-9_,\s]*)\s*:\s*(entier|reel|caractere|booleen|logique)/i.test(f))){
          let rest = item.text.replace(/^Variables?\s*:?\s*/i, "");
          if(!rest){ idx++; continue; }
          const colonIdx = rest.indexOf(":");
          if(colonIdx === -1) throw new Error("السطر " + item.line + ": صيغة التصريح بالمتغير ناقصة ': Type'.");
          const namesPart = rest.slice(0, colonIdx);
          const typePart = parseDeclType(rest.slice(colonIdx + 1), item.line);
          namesPart.split(",").map(s => s.trim()).filter(Boolean).forEach(vName => {
            vars.push({ name: vName, type: typePart, line: item.line });
          });
          idx++;
          continue;
        }

        if(!foundDebut && (f === "declaration" || f === "declaration :" || f === "manipulation" || f === "manipulation :")){
          idx++;
          continue;
        }

        if(f === "debut"){
          foundDebut = true;
          inBody = true;
          idx++;
          continue;
        }

        if(f === "fin"){
          foundFin = true;
          idx++;
          return stmts;
        }

        if(!foundDebut){
          throw new Error("السطر " + item.line + ": تعليمة خارج كتلة Début...Fin (" + item.text + ").");
        }

        /* Si ... Alors */
        if(/^si(?:\s|\()/i.test(f)){
          const m = item.text.match(/^Si(?:\s+|(?=\())(.+?)\s+Alors$/i);
          if(!m) throw new Error("السطر " + item.line + ": صيغة Si يجب أن تنتهي بـ Alors.");
          const cond = m[1].trim();
          const lineNum = item.line;
          idx++;
          const thenBranch = parseBlock([/^sinon\b/, /^finsi$/]);
          let elseBranch = [];
          if(idx < lines.length && /^sinon\b/.test(fold(lines[idx].text))){
            const sinonLine = lines[idx];
            const sf = fold(sinonLine.text);
            if(/^sinon\s+si\b/.test(sf)){
              /* تحويل Sinon Si إلى Si متداخلة */
              lines[idx] = { line: sinonLine.line, text: sinonLine.text.replace(/^Sinon\s+/i, "") };
              elseBranch = parseBlock([/^finsi$/]);
            }else{
              idx++;
              elseBranch = parseBlock([/^finsi$/]);
            }
          }
          if(idx >= lines.length || fold(lines[idx].text) !== "finsi"){
            throw new Error("السطر " + lineNum + ": بنية Si غير مغلقة بـ FinSi.");
          }
          idx++;
          stmts.push({ id: nextId(), type: "IF", cond, thenBranch, elseBranch, line: lineNum });
          continue;
        }

        /* Selon ... Faire */
        if(/^selon\b/.test(f)){
          const m = item.text.match(/^Selon\s+([A-Za-z_][A-Za-z0-9_\u00C0-\u017F]*)\s+Faire$/i);
          if(!m) throw new Error("السطر " + item.line + ": صيغة Selon الصحيحة: Selon variable Faire.");
          const varName = m[1];
          const lineNum = item.line;
          idx++;
          const cases = [];
          let defaultBranch = [];
          while(idx < lines.length){
            const cf = fold(lines[idx].text);
            if(cf === "finselon"){ idx++; break; }
            if(cf.startsWith("cas ")){
              const cm = lines[idx].text.match(/^Cas\s+(.+?)\s*:$/i);
              if(!cm) throw new Error("السطر " + lines[idx].line + ": صيغة Cas يجب أن تنتهي بنقطتين ':'");
              const caseSpec = cm[1].trim();
              idx++;
              const body = parseBlock([/^cas\s+/, /^sinon$/, /^finselon$/]);
              cases.push({ spec: caseSpec, body });
              continue;
            }
            if(cf === "sinon"){
              idx++;
              defaultBranch = parseBlock([/^finselon$/]);
              continue;
            }
            throw new Error("السطر " + lines[idx].line + ": تعليمة غير متوقعة داخل Selon.");
          }
          stmts.push({ id: nextId(), type: "SELON", varName, cases, defaultBranch, line: lineNum });
          continue;
        }

        /* TantQue ... Faire */
        if(/^tantque(?:\s|\()/i.test(f)){
          const m = item.text.match(/^TantQue(?:\s+|(?=\())(.+?)\s+Faire$/i);
          if(!m) throw new Error("السطر " + item.line + ": صيغة TantQue الصحيحة: TantQue condition Faire.");
          const cond = m[1].trim();
          const lineNum = item.line;
          idx++;
          const body = parseBlock([/^fintantque$/]);
          if(idx >= lines.length || fold(lines[idx].text) !== "fintantque"){
            throw new Error("السطر " + lineNum + ": حلقة TantQue غير مغلقة بـ FinTantQue.");
          }
          idx++;
          stmts.push({ id: nextId(), type: "WHILE", cond, body, line: lineNum });
          continue;
        }

        /* Répéter ... Jusqu'à */
        if(f === "repeter"){
          const lineNum = item.line;
          idx++;
          const body = parseBlock([/^jusqu['’]?a\b/]);
          if(idx >= lines.length || !/^jusqu['’]?a\b/.test(fold(lines[idx].text))){
            throw new Error("السطر " + lineNum + ": حلقة Répéter غير مغلقة بـ Jusqu'à.");
          }
          const jm = lines[idx].text.match(/^Jusqu['’]?[aà]\s+(.+)$/i);
          if(!jm) throw new Error("السطر " + lines[idx].line + ": شرط Jusqu'à مفقود.");
          const cond = jm[1].trim();
          idx++;
          stmts.push({ id: nextId(), type: "REPEAT", cond, body, line: lineNum });
          continue;
        }

        /* Pour ... de/← ... à ... [pas ...] [Faire] */
        if(/^pour\b/.test(f)){
          const m = item.text.match(/^Pour\s+([A-Za-z_][A-Za-z0-9_\u00C0-\u017F]*)\s*(?:de|←|<-)\s*(.+?)\s+[aà]\s+(.+?)(?:\s+(?:de\s+)?pas\s+(.+?))?(?:\s+Faire)?$/i);
          if(!m) throw new Error("السطر " + item.line + ": صيغة Pour غير صحيحة (مثال: Pour i de 1 à N).");
          const varName = m[1];
          const startExpr = m[2].trim();
          const endExpr = m[3].trim();
          const stepExpr = m[4] ? m[4].trim() : "1";
          const lineNum = item.line;
          idx++;
          const body = parseBlock([/^fin\s*pour$/]);
          if(idx >= lines.length || !/^fin\s*pour$/.test(fold(lines[idx].text))){
            throw new Error("السطر " + lineNum + ": حلقة Pour غير مغلقة بـ FinPour.");
          }
          idx++;
          stmts.push({ id: nextId(), type: "FOR", varName, startExpr, endExpr, stepExpr, body, line: lineNum });
          continue;
        }

        /* Lire(...) */
        if(/^lire\s*\(/.test(f)){
          const m = item.text.match(/^Lire\s*\((.+)\)$/i);
          if(!m) throw new Error("السطر " + item.line + ": صيغة Lire غير صحيحة.");
          const targets = m[1].split(",").map(s => s.trim()).filter(Boolean);
          stmts.push({ id: nextId(), type: "READ", targets, line: item.line });
          idx++;
          continue;
        }

        /* Écrire(...) */
        if(/^ecrire\s*\(/.test(f)){
          const m = item.text.match(/^[EÉeé]crire\s*\((.*)\)$/i);
          if(!m) throw new Error("السطر " + item.line + ": صيغة Écrire غير صحيحة.");
          const args = splitArgs(m[1], item.line);
          stmts.push({ id: nextId(), type: "WRITE", args, line: item.line });
          idx++;
          continue;
        }

        /* Affectation: X ← expr (أو عدة إسنادات مفصولة بفاصلة مثل puiss ← 1, i ← 1) */
        if(item.text.includes("←") || item.text.includes("<-")){
          const parts = splitArgs(item.text, item.line);
          parts.forEach(part => {
            const am = part.match(/^([A-Za-z_][A-Za-z0-9_\u00C0-\u017F]*)\s*(?:←|<-)\s*(.+)$/);
            if(!am) throw new Error("السطر " + item.line + ": صيغة الإسناد غير صحيحة.");
            stmts.push({ id: nextId(), type: "ASSIGN", target: am[1], expr: am[2].trim(), line: item.line });
          });
          idx++;
          continue;
        }

        throw new Error("السطر " + item.line + ": تعليمة غير مفهومة (" + item.text + ").");
      }
      return stmts;
    }

    const body = parseBlock([]);
    if(!foundDebut) throw new Error("بداية الخوارزمية (Début) مفقودة.");
    if(!foundFin) throw new Error("نهاية الخوارزمية (Fin) مفقودة.");

    return { algoName, consts, vars, body };
  }

  /* مطابقة حالة Selon */
  function matchSelonCase(val, spec, env, lineNum){
    const parts = spec.split(",").map(s => s.trim());
    for(const p of parts){
      const rangeM = p.match(/^(.+?)(?:\.\.|\s+[aà]\s+)(.+)$/);
      if(rangeM){
        const lo = evalExpr(rangeM[1], env, lineNum);
        const hi = evalExpr(rangeM[2], env, lineNum);
        if(val >= lo && val <= hi) return true;
      }else{
        const target = evalExpr(p, env, lineNum);
        if(val === target) return true;
      }
    }
    return false;
  }

  /* جلسة تنفيذ خطوة بخطوة */
  function createSession(code, inputs){
    const ast = parseProgram(code);
    const inputQueue = Array.isArray(inputs) ? inputs.slice() : [];
    const env = { vars: {}, consts: {} };

    ast.consts.forEach(c => {
      const val = evalExpr(c.expr, env, c.line);
      env.vars[fold(c.name)] = { name: c.name, type: "Constante", value: val, initialized: true, isConst: true };
    });
    ast.vars.forEach(v => {
      env.vars[fold(v.name)] = { name: v.name, type: v.type, value: null, initialized: false, isConst: false };
    });

    const outputs = [];
    let steps = 0;
    let currentLine = 1;
    let activeNodeId = null;
    let done = false;
    let error = null;

    function checkLimit(){
      steps++;
      if(steps > MAX_STEPS){
        throw new Error("تم إيقاف التنفيذ: تجاوز الحد الأقصى (" + MAX_STEPS + " خطوة) — تأكد من عدم وجود حلقة لا نهائية.");
      }
    }

    function* execBlock(stmts){
      for(const s of stmts){
        currentLine = s.line;
        activeNodeId = s.id;
        checkLimit();

        if(s.type === "ASSIGN"){
          const k = fold(s.target);
          if(!env.vars[k]) throw new Error("السطر " + s.line + ": المتغير '" + s.target + "' غير مصرّح به.");
          if(env.vars[k].isConst) throw new Error("السطر " + s.line + ": لا يمكن تغيير قيمة الثابت '" + s.target + "'.");
          let val = evalExpr(s.expr, env, s.line);
          if(env.vars[k].type === "Entier" && typeof val === "number") val = Math.trunc(val);
          env.vars[k].value = val;
          env.vars[k].initialized = true;
          yield;
        }else if(s.type === "WRITE"){
          const outParts = s.args.map(a => {
            const v = evalExpr(a, env, s.line);
            if(typeof v === "boolean") return v ? "Vrai" : "Faux";
            return String(v);
          });
          outputs.push(outParts.join(""));
          yield;
        }else if(s.type === "READ"){
          for(const target of s.targets){
            const k = fold(target);
            if(!env.vars[k]) throw new Error("السطر " + s.line + ": المتغير '" + target + "' غير مصرّح به.");
            if(inputQueue.length === 0){
              throw new Error("السطر " + s.line + ": تعليمة Lire(" + target + ") تنتظر قيمة من خانة المدخلات.");
            }
            const rawVal = String(inputQueue.shift()).trim();
            const t = env.vars[k].type;
            let parsedVal = rawVal;
            if(t === "Entier"){
              parsedVal = parseInt(rawVal, 10);
              if(Number.isNaN(parsedVal)) throw new Error("السطر " + s.line + ": القيمة '" + rawVal + "' ليست عدداً صحيحاً (Entier).");
            }else if(t === "Réel"){
              parsedVal = parseFloat(rawVal);
              if(Number.isNaN(parsedVal)) throw new Error("السطر " + s.line + ": القيمة '" + rawVal + "' ليست عدداً حقيقياً (Réel).");
            }else if(t === "Booléen"){
              const rf = fold(rawVal);
              parsedVal = (rf === "vrai" || rf === "true" || rf === "1");
            }else{
              parsedVal = rawVal.charAt(0) || "";
            }
            env.vars[k].value = parsedVal;
            env.vars[k].initialized = true;
          }
          yield;
        }else if(s.type === "IF"){
          const condVal = Boolean(evalExpr(s.cond, env, s.line));
          yield;
          if(condVal) yield* execBlock(s.thenBranch);
          else if(s.elseBranch.length) yield* execBlock(s.elseBranch);
        }else if(s.type === "SELON"){
          const key = fold(s.varName);
          if(!env.vars[key] || !env.vars[key].initialized){
            throw new Error("السطر " + s.line + ": المتغير '" + s.varName + "' غير مهيأ قبل Selon.");
          }
          const val = env.vars[key].value;
          yield;
          let matched = false;
          for(const c of s.cases){
            if(matchSelonCase(val, c.spec, env, s.line)){
              matched = true;
              yield* execBlock(c.body);
              break;
            }
          }
          if(!matched && s.defaultBranch.length) yield* execBlock(s.defaultBranch);
        }else if(s.type === "WHILE"){
          while(true){
            currentLine = s.line;
            activeNodeId = s.id;
            checkLimit();
            const condVal = Boolean(evalExpr(s.cond, env, s.line));
            yield;
            if(!condVal) break;
            yield* execBlock(s.body);
          }
        }else if(s.type === "REPEAT"){
          while(true){
            yield* execBlock(s.body);
            currentLine = s.line;
            activeNodeId = s.id;
            checkLimit();
            const condVal = Boolean(evalExpr(s.cond, env, s.line));
            yield;
            if(condVal) break;
          }
        }else if(s.type === "FOR"){
          const key = fold(s.varName);
          if(!env.vars[key]) throw new Error("السطر " + s.line + ": العداد '" + s.varName + "' غير مصرّح به.");
          const startVal = evalExpr(s.startExpr, env, s.line);
          const endVal = evalExpr(s.endExpr, env, s.line);
          const stepVal = evalExpr(s.stepExpr, env, s.line);
          const isChar = typeof startVal === "string" && typeof endVal === "string";
          if(!isChar && stepVal === 0) throw new Error("السطر " + s.line + ": قيمة Pas لا يمكن أن تساوي 0.");

          let cur = isChar ? startVal.charCodeAt(0) : startVal;
          const endNum = isChar ? endVal.charCodeAt(0) : endVal;
          const stepNum = isChar ? 1 : stepVal;

          while(stepNum > 0 ? (cur <= endNum) : (cur >= endNum)){
            env.vars[key].value = isChar ? String.fromCharCode(cur) : cur;
            env.vars[key].initialized = true;
            currentLine = s.line;
            activeNodeId = s.id;
            checkLimit();
            yield;
            yield* execBlock(s.body);
            cur += stepNum;
          }
        }
      }
    }

    const gen = execBlock(ast.body);

    function step(){
      if(done || error) return getState();
      try{
        const res = gen.next();
        if(res.done) done = true;
      }catch(e){
        error = e.message || String(e);
        done = true;
      }
      return getState();
    }

    function runAll(){
      while(!done && !error) step();
      return getState();
    }

    function getState(){
      const table = Object.values(env.vars).map(v => ({
        name: v.name,
        type: v.type,
        value: v.initialized ? (typeof v.value === "boolean" ? (v.value ? "Vrai" : "Faux") : v.value) : "•"
      }));
      return { ast, currentLine, activeNodeId, vars: table, outputs: outputs.slice(), steps, done, error };
    }

    return { step, runAll, getState };
  }

  /* توليد مخطط انسيابي SVG مبسط يضيء العقدة النشطة */
  function generateFlowchartSVG(ast, activeNodeId){
    const flat = [];
    function collect(stmts, depth){
      stmts.forEach(s => {
        let label = "";
        let kind = "rect";
        if(s.type === "ASSIGN"){ label = s.target + " ← " + s.expr; }
        else if(s.type === "READ"){ label = "Lire(" + s.targets.join(", ") + ")"; }
        else if(s.type === "WRITE"){ label = "Écrire(...)"; }
        else if(s.type === "IF"){ label = "Si " + s.cond + " ?"; kind = "diamond"; }
        else if(s.type === "SELON"){ label = "Selon " + s.varName; kind = "diamond"; }
        else if(s.type === "WHILE"){ label = "TantQue " + s.cond; kind = "diamond"; }
        else if(s.type === "REPEAT"){ label = "Jusqu'à " + s.cond; kind = "diamond"; }
        else if(s.type === "FOR"){ label = "Pour " + s.varName + " de " + s.startExpr + " à " + s.endExpr; kind = "diamond"; }
        flat.push({ id: s.id, label: label.slice(0, 32), kind, depth });
        if(s.thenBranch) collect(s.thenBranch, depth + 1);
        if(s.elseBranch) collect(s.elseBranch, depth + 1);
        if(s.body) collect(s.body, depth + 1);
        if(s.cases) s.cases.forEach(c => collect(c.body, depth + 1));
        if(s.defaultBranch) collect(s.defaultBranch, depth + 1);
      });
    }
    if(ast && ast.body) collect(ast.body, 0);

    const rowH = 54;
    const totalH = (flat.length + 2) * rowH + 20;
    const cx = 170;
    let svg = `<svg viewBox="0 0 340 ${totalH}" width="100%" style="max-width:340px;font-family:Consolas,monospace;font-size:11px" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<g class="fc-svg-node"><rect x="${cx - 55}" y="10" width="110" height="30" rx="15"/><text x="${cx}" y="29" text-anchor="middle" fill="currentColor">Début</text></g>`;
    let y = 10 + rowH;
    svg += `<line x1="${cx}" y1="40" x2="${cx}" y2="${y}" stroke="currentColor" stroke-width="1.5"/>`;

    flat.forEach((n, idx) => {
      const act = (n.id === activeNodeId) ? " is-active" : "";
      const shift = Math.min(n.depth * 14, 36);
      if(n.kind === "diamond"){
        svg += `<g class="fc-svg-node${act}"><polygon points="${cx},${y} ${cx + 125},${y + 18} ${cx},${y + 36} ${cx - 125},${y + 18}"/><text x="${cx}" y="${y + 22}" text-anchor="middle" fill="currentColor">${n.label.replace(/[<>&]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]))}</text></g>`;
      }else{
        svg += `<g class="fc-svg-node${act}"><rect x="${cx - 120 + shift}" y="${y}" width="${240 - shift}" height="34" rx="6"/><text x="${cx + shift/2}" y="${y + 21}" text-anchor="middle" fill="currentColor">${n.label.replace(/[<>&]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]))}</text></g>`;
      }
      const nextY = y + rowH;
      svg += `<line x1="${cx}" y1="${y + 36}" x2="${cx}" y2="${nextY}" stroke="currentColor" stroke-width="1.5"/>`;
      y = nextY;
    });

    svg += `<g class="fc-svg-node"><rect x="${cx - 55}" y="${y}" width="110" height="30" rx="15"/><text x="${cx}" y="${y + 19}" text-anchor="middle" fill="currentColor">Fin</text></g>`;
    svg += `</svg>`;
    return svg;
  }

  const api = { createSession, parseProgram, generateFlowchartSVG, MAX_STEPS };
  if(typeof module !== "undefined" && module.exports) module.exports = api;
  else root.AlgoInterpreter = api;
})(typeof window !== "undefined" ? window : globalThis);
