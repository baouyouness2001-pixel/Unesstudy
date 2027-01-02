'use strict';

// Use the existing Firebase session and Worker contract. Nothing in the source
// picker, bookmarks or web-preview switch is included in a request.
function createChatSession(uid) {
  const auth = window.UnesstudyAuth;
  const controller = new AbortController();
  let conversationId = null;

  function chatId(value) {
    const id = Number(value);
    if (!Number.isSafeInteger(id) || id <= 0) throw new Error('Invalid conversation');
    return id;
  }

  async function request(path, body, method = body ? 'POST' : 'GET') {
    const token = await auth.getIdToken(false);
    const user = await auth.getCurrentUser();
    if (!uid || user?.uid !== uid || !token) throw new Error('Session changed');
    const base = auth.getApiBaseUrl();
    if (!base) throw new Error('Missing API configuration');
    const response = await fetch(base.replace(/\/+$/, '') + path, {
      method, redirect: 'error', signal: controller.signal,
      headers: {'Content-Type':'application/json', Authorization:'Bearer ' + token},
      body: body ? JSON.stringify(body) : undefined
    });
    if (!response.ok) throw Object.assign(new Error('Request failed'), {status:response.status});
    return response.status === 204 ? {} : response.json();
  }
  return {
    close() { controller.abort(); },
    async ask(message) {
      if (!conversationId) {
        const title = Array.from(message.replace(/\s+/g,' ')).slice(0,55).join('');
        const data = await request('/conversations',{title});
        conversationId = chatId(data.conversation?.id);
      }
      const result = await request('/chat',{message,conversationId,modelPreference:'auto'});
      if (typeof result.answer !== 'string' || !result.answer.trim()) throw new Error('No answer');
      if (result.conversationId) conversationId = chatId(result.conversationId);
      return result.answer;
    },
    async history() {
      const data = await request('/conversations');
      if (!Array.isArray(data.conversations)) throw new Error('Invalid history');
      return data.conversations.map(item => ({id:chatId(item.id),title:item.title}));
    },
    async restore(id) {
      const data = await request('/conversations/'+encodeURIComponent(id)+'/messages');
      if (!Array.isArray(data.messages) || chatId(data.conversation?.id) !== id) throw new Error('Invalid messages');
      conversationId = id;
      return data.messages;
    },
    async remove(id) {
      await request('/conversations/'+encodeURIComponent(id), undefined, 'DELETE');
      return id === conversationId;
    }
  };
}

function ybSanitizeHTML(value){
  const template = document.createElement("template");
  template.innerHTML = String(value == null ? "" : value);
  const allowed = new Set([
    "B","STRONG","I","EM","U","BR","UL","OL","LI","P","DIV","SPAN",
    "H3","H4","H5","H6","SUB","SUP","CODE","PRE","BLOCKQUOTE","TABLE","THEAD","TBODY","TR","TH","TD"
  ]);
  const blocked = new Set([
    "SCRIPT","STYLE","IFRAME","OBJECT","EMBED","SVG","MATH","TEMPLATE",
    "IMG","VIDEO","AUDIO","SOURCE","FORM","INPUT","BUTTON","LINK","META"
  ]);
  function clean(parent){
    Array.from(parent.childNodes).forEach(node=>{
      if(node.nodeType === 3) return;
      if(node.nodeType !== 1){ node.remove(); return; }
      const tag = node.tagName;
      if(blocked.has(tag)){ node.remove(); return; }
      if(!allowed.has(tag)){
        clean(node);
        while(node.firstChild) node.parentNode.insertBefore(node.firstChild,node);
        node.remove();
        return;
      }
      Array.from(node.attributes).forEach(attr=>node.removeAttribute(attr.name));
      clean(node);
    });
  }
  clean(template.content);
  return template.innerHTML;
}

function renderAnswer(target, text) {
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function isolateBidiRuns(html) {
    var mathParts = [];
    html = String(html).replace(/\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$[^$\n]+\$/g, function (match) {
      var token = String.fromCharCode(0xE000 + mathParts.length);
      mathParts.push(match);
      return token;
    });

    var inCode = 0;
    var result = html.split(/(<[^>]+>)/g).map(function (part) {
      if (/^<code\b/i.test(part)) { inCode++; return part; }
      if (/^<\/code\b/i.test(part)) { inCode = Math.max(0, inCode - 1); return part; }
      if (inCode || part.charAt(0) === "<") return part;
      return part.replace(/(?=[\p{Script=Latin}\p{N}])[\p{Script=Latin}\p{M}\p{N}\p{S}\t .,!?;:()[\]{}'"’/&%$#@=+–—…«»‹›-]+/gu,
        '<span class="ai-ltr" dir="ltr">$&</span>');
    }).join("");

    return result.replace(/[\uE000-\uF8FF]/g, function (token) {
      return mathParts[token.charCodeAt(0) - 0xE000] || token;
    });
  }

  function inlineMd(text) {
    var s = escapeHtml(text);
    s = s.replace(/`([^`\n]+)`/g, '<code class="ai-icode">$1</code>');
    s = s.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?،؛]|$)/g, "$1<em>$2</em>");
    return isolateBidiRuns(s);
  }

  function renderMarkdown(raw) {
    var text = String(raw || "").replace(/\r\n?/g, "\n");
    var blocks = [];
    var lines = text.split("\n");
    var i = 0;

    /* كتل الشيفرة ```lang أولاً */
    while (i < lines.length) {
      var fence = lines[i].match(/^\s*```(\w*)\s*$/);
      if (fence) {
        var lang = fence[1] || "code";
        var buf = [];
        i++;
        while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) { buf.push(lines[i]); i++; }
        i++; /* تخطّي إغلاق ``` */
        blocks.push({
          type: "code", lang: lang, text: buf.join("\n"),
          html: '<div class="ai-code" dir="ltr">' +
                  '<div class="ai-code-head"><span class="ai-code-lang">' + escapeHtml(lang) + "</span>" +
                  "</div>" +
                  "<pre><code>" + escapeHtml(buf.join("\n")) + "</code></pre></div>"
        });
        continue;
      }
      /* جدول */
      if (/^\s*\|.+\|\s*$/.test(lines[i]) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
        var head = splitRow(lines[i]);
        i += 2;
        var rows = [];
        while (i < lines.length && /^\s*\|.+\|\s*$/.test(lines[i])) { rows.push(splitRow(lines[i])); i++; }
        var tHtml = '<div class="ai-table" dir="auto"><table><thead><tr>';
        head.forEach(function (h) { tHtml += '<th dir="auto">' + inlineMd(h) + "</th>"; });
        tHtml += "</tr></thead><tbody>";
        rows.forEach(function (r) {
          tHtml += "<tr>";
          head.forEach(function (h, c) { tHtml += '<td dir="auto">' + inlineMd(r[c] || "") + "</td>"; });
          tHtml += "</tr>";
        });
        tHtml += "</tbody></table></div>";
        blocks.push({ type: "rich", html: tHtml });
        continue;
      }
      /* عنوان */
      var h = lines[i].match(/^\s*(#{1,4})\s+(.*)$/);
      if (h) {
        var lvl = Math.min(h[1].length + 2, 6);
        blocks.push({ type: "rich", html: "<h" + lvl + ' dir="auto">' + inlineMd(h[2]) + "</h" + lvl + ">" });
        i++;
        continue;
      }
      /* قائمة */
      if (/^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
        var ordered = /^\s*\d+\./.test(lines[i]);
        var items = [];
        while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ""));
          i++;
        }
        var lHtml = "<" + (ordered ? "ol" : "ul") + ' dir="auto">';
        items.forEach(function (it) { lHtml += '<li dir="auto">' + inlineMd(it) + "</li>"; });
        lHtml += "</" + (ordered ? "ol" : "ul") + ">";
        blocks.push({ type: "rich", html: lHtml });
        continue;
      }
      /* اقتباس */
      if (/^\s*>\s?/.test(lines[i])) {
        var q = [];
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) { q.push(lines[i].replace(/^\s*>\s?/, "")); i++; }
        blocks.push({ type: "rich", html: '<blockquote dir="auto">' + inlineMd(q.join(" ")) + "</blockquote>" });
        continue;
      }
      /* سطر فارغ */
      if (!lines[i].trim()) { i++; continue; }
      /* فقرة عادية */
      var p = [];
      while (i < lines.length && lines[i].trim() &&
             !/^\s*```/.test(lines[i]) && !/^\s*(#{1,4})\s+/.test(lines[i]) &&
             !/^\s*([-*]|\d+\.)\s+/.test(lines[i]) && !/^\s*>\s?/.test(lines[i]) &&
             !/^\s*\|.+\|\s*$/.test(lines[i])) {
        p.push(lines[i].trim());
        i++;
      }
      // A lone pipe row or unrecognised fence is ordinary text.
      if (!p.length) p.push(lines[i++]);
      var pText = p.join("\n");
      var hasSyntax = /\*\*|`|\\\(|\\\[|\$\$|^\s*[-*#>|]|\|/.test(pText);
      blocks.push({
        type: hasSyntax ? "rich" : "text",
        text: pText,
        html: '<p dir="auto">' + inlineMd(pText).replace(/\n/g, "<br>") + "</p>"
      });
    }
    return blocks;
  }

  function splitRow(line) {
    return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (c) { return c.trim(); });
  }

  target.innerHTML = ybSanitizeHTML(renderMarkdown(text).map(block => block.html).join(''));
  target.querySelectorAll('p,li,td,th,blockquote,h3,h4,h5,h6').forEach(el => el.dir = 'auto');
  target.querySelectorAll('pre,code').forEach(el => el.dir = 'ltr');
  target.querySelectorAll('span').forEach(el => el.dir = 'ltr');
  if (window.renderMathInElement) {
    try {
      window.renderMathInElement(target, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false, trust: false
      });
    } catch { /* Preserve readable text if a formula cannot be typeset. */ }
  }
}
