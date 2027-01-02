'use strict';
const w = {
  ar: {
    account: "سجّلت الدخول عبر Google.",
    signout: "تسجيل الخروج",
    saved: "تُحفظ المحادثات في حسابك · تحقّق من الإجابات",
    usageSigned: "عدد الأسئلة والمصادر في هذه الجلسة فقط.",
    history: "المحادثات المحفوظة",
    noHistory: "لا توجد محادثات محفوظة.",
    loading: "جارٍ التحميل…",
    failed: "تعذّر إكمال الطلب. حاول مجدداً.",
    quota: "بلغت حدّ الاستخدام. حاول لاحقاً.",
    answering: "جارٍ إعداد الإجابة…",
    removeChat: "حذف المحادثة",
    confirmRemove: "هل تريد حذف هذه المحادثة ورسائلها نهائياً؟",
    copy: "نسخ",
    copied: "تم النسخ",
    retry: "إعادة المحاولة",
    guest: "وضع محلي · ادخل عبر Google لاستخدام الذكاء الاصطناعي",
    guestNotice: "سؤالك على هذا الجهاز فقط. ارجع إلى صفحة الدخول واختر Google للحصول على إجابة.",
    connectedDescription: "اكتب سؤالك لبدء المحادثة.",

    tools:'أدوات المحادثة', web:'البحث في الويب', webNote:'للمعاينة فقط. لن يتم إجراء أي بحث.', webChip:'الويب · معاينة', disableWeb:'إيقاف معاينة البحث في الويب', fileNote:'اسم الملف فقط، دون رفعه', pause:'إيقاف حركة الحمامة مؤقتاً', resume:'تشغيل حركة الحمامة',
    greeting:'شنو بغيتي تفهم اليوم، ', description:'اطرح سؤالك أو أضف مصدراً من جهازك.',
    untitled:'محادثة جديدة', placeholder:'اكتب سؤالك هنا…', promptLabel:'سؤالك', attach:'أضف مصدراً', ask:'إرسال السؤال',
    workspaceFoot:'معاينة محلية فقط · الذكاء الاصطناعي غير متصل', notice:'بقي سؤالك هنا فقط. لا تتوفر إجابات بالذكاء الاصطناعي في هذه المعاينة.',
    output:'مخرجاتك', sources:'مصادرك', closePanel:'طي اللوحة', openPanel:'فتح اللوحة', outputEmpty:'لا توجد مخرجات بعد',
    outputDetail:'احفظ أي سؤال بعلامة الإشارة المرجعية ليظهر هنا خلال هذه الجلسة.',
    pin:'حفظ السؤال في المخرجات', unpin:'إزالة السؤال من المخرجات',
    add:'أضف مصدراً', remove:'إزالة الملف', localNotice:'تظهر أسماء الملفات فقط. لا تتم قراءة محتواها أو رفعها.',
    profile:'قائمة الحساب', profileShort:'الحساب', usage:'الاستخدام', settings:'الإعدادات', newChat:'محادثة جديدة', closeMenu:'إغلاق القائمة',
    localProfile:'اسمك للعرض فقط خلال هذه الجلسة.', exit:'العودة إلى صفحة الدخول',
    questions:'الأسئلة', attachedSources:'المصادر', usageNotice:'إحصائيات هذه الجلسة فقط. لا توجد رسوم.',
    appearance:'المظهر', language:'اللغة'
  },
  en: {
    account: "Signed in with Google.",
    signout: "Sign out",
    saved: "Chats are saved to your account · Check important answers",
    usageSigned: "Questions and sources in this session only.",
    history: "Saved conversations",
    noHistory: "No saved conversations yet.",
    loading: "Loading…",
    failed: "Request failed. Please try again.",
    quota: "Usage limit reached. Try again later.",
    answering: "Waiting for a reply…",
    removeChat: "Delete conversation",
    confirmRemove: "Permanently delete this conversation and its messages?",
    copy: "Copy",
    copied: "Copied",
    retry: "Retry",
    guest: "Local mode · Sign in with Google for AI replies",
    guestNotice: "This question stays on your device. Return to sign-in and choose Google to get a reply.",
    connectedDescription: "Ask a question to start a conversation.",

    tools:'Chat tools', web:'Web search', webNote:'Preview only. No searches are run.', webChip:'Web · Preview', disableWeb:'Turn off web search preview', fileNote:'File name only. Nothing is uploaded.', pause:'Pause dove animation', resume:'Play dove animation',
    greeting:'What are we studying today, ', description:'Start with a question or add a source from your device.',
    untitled:'New conversation', placeholder:'Ask a question…', promptLabel:'Your question', attach:'Add source', ask:'Send question',
    workspaceFoot:'Local preview only · AI is offline', notice:'Your question stays here. AI replies are unavailable in this preview.',
    output:'Your output', sources:'Sources', closePanel:'Collapse panel', openPanel:'Open panel', outputEmpty:'No output yet',
    outputDetail:'Bookmark a question in the chat to keep it here for this session.',
    pin:'Bookmark in Your output', unpin:'Remove bookmark',
    add:'Add a source', remove:'Remove file', localNotice:'Only file names appear here. File contents are never read or uploaded.',
    profile:'Account menu', profileShort:'Profile', usage:'Usage', settings:'Settings', newChat:'New chat', closeMenu:'Close menu',
    localProfile:'Your display name is only used in this session.', exit:'Back to sign-in',
    questions:'Questions', attachedSources:'Sources', usageNotice:'This session only. No AI usage or charges.',
    appearance:'Appearance', language:'Language'
  },
  fr: {
    account: "Connexion avec Google.",
    signout: "Se déconnecter",
    saved: "Discussions enregistrées dans votre compte · Vérifiez les réponses",
    usageSigned: "Questions et sources de cette session uniquement.",
    history: "Discussions enregistrées",
    noHistory: "Aucune discussion enregistrée.",
    loading: "Chargement…",
    failed: "Échec de la demande. Réessayez.",
    quota: "Limite atteinte. Réessayez plus tard.",
    answering: "En attente d’une réponse…",
    removeChat: "Supprimer la discussion",
    confirmRemove: "Supprimer définitivement cette discussion et ses messages ?",
    copy: "Copier",
    copied: "Copié",
    retry: "Réessayer",
    guest: "Mode local · Connectez-vous avec Google pour utiliser l’IA",
    guestNotice: "Votre question reste sur cet appareil. Revenez à la connexion et choisissez Google pour obtenir une réponse.",
    connectedDescription: "Posez une question pour démarrer la discussion.",

    tools:'Outils de discussion', web:'Recherche web', webNote:'Aperçu uniquement. Aucune recherche lancée.', webChip:'Web · Aperçu', disableWeb:'Désactiver l’aperçu de la recherche web', fileNote:'Nom du fichier uniquement, sans envoi.', pause:'Mettre la colombe en pause', resume:'Animer la colombe',
    greeting:'Qu’étudions-nous aujourd’hui, ', description:'Posez une question ou ajoutez une source depuis votre appareil.',
    untitled:'Nouveau chat', placeholder:'Posez votre question…', promptLabel:'Votre question', attach:'Ajouter une source', ask:'Envoyer la question',
    workspaceFoot:'Aperçu local · IA hors ligne', notice:'Votre question reste ici. Les réponses de l’IA sont indisponibles dans cet aperçu.',
    output:'Vos résultats', sources:'Sources', closePanel:'Replier le panneau', openPanel:'Ouvrir le panneau', outputEmpty:'Aucun résultat',
    outputDetail:'Ajoutez une question aux favoris pour la retrouver ici pendant cette session.',
    pin:'Ajouter aux favoris', unpin:'Retirer des favoris',
    add:'Ajouter une source', remove:'Retirer le fichier', localNotice:'Seuls les noms des fichiers apparaissent ici. Leur contenu n’est ni lu ni envoyé.',
    profile:'Menu du compte', profileShort:'Profil', usage:'Utilisation', settings:'Paramètres', newChat:'Nouveau chat', closeMenu:'Fermer le menu',
    localProfile:'Votre nom reste visible uniquement pendant cette session.', exit:'Retour à la connexion',
    questions:'Questions', attachedSources:'Sources', usageNotice:'Cette session uniquement. Aucuns frais.',
    appearance:'Apparence', language:'Langue'
  }
};
Object.assign(w.ar,{editName:'اسم العرض',saveName:'حفظ',nameSaved:'تم تحديث اسم العرض.',nameProblem:'أدخل اسماً من 3 حروف على الأقل دون أرقام أو رموز.',manageData:'طلب إدارة أو حذف بيانات الحساب'});
Object.assign(w.en,{editName:'Display name',saveName:'Save',nameSaved:'Display name updated.',nameProblem:'Enter at least 3 letters without numbers or symbols.',manageData:'Request account data management or deletion'});
Object.assign(w.fr,{editName:'Nom affiché',saveName:'Enregistrer',nameSaved:'Nom affiché mis à jour.',nameProblem:'Saisissez au moins 3 lettres, sans chiffres ni symboles.',manageData:'Demander la gestion ou la suppression des données'});
function wt() {
  const t = w[lang];
  if (!signedUid) return {...t,workspaceFoot:t.guest};
  return {...t,workspaceFoot:t.saved,exit:t.signout,localProfile:t.account,
    description:t.connectedDescription,usageNotice:t.usageSigned};
}
const narrow = matchMedia('(max-width: 760px)');
const header = document.querySelector('.topbar');
const main = document.querySelector('.study-main');
const field = $('study-prompt');
const tabs = ['output','source'];
const choices = [...document.querySelectorAll('.radial-choice')];
let displayName = '', pending = false, panel = 'output', panelOpen = true, dockSection = 'profile';
let conversationTitle = '', questionCount = 0, sources = [], questions = [];
// Bookmarks and file names exist only until the user exits or reloads.
const bookmarks = new Set();
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const mascot = $('mascot');
function refreshMotion() {
  mascot.disabled = reduceMotion.matches;
  mascot.setAttribute('aria-label',mascot.getAttribute('aria-pressed') === 'true' ? wt().resume : wt().pause);
}
mascot.addEventListener('click',() => {
  mascot.setAttribute('aria-pressed',String(mascot.getAttribute('aria-pressed') !== 'true'));
  refreshMotion();
});
reduceMotion.addEventListener('change',refreshMotion);

function label(el, value) {
  el.setAttribute('aria-label',value);
  el.title = value;
}
function refreshTitle() {
  const title = $('conversation-title');
  title.textContent = conversationTitle || wt().untitled;
  title.title = title.textContent;
}
function refreshWorkspace() {
  if (!displayName) return;
  const t = wt();
  document.querySelectorAll('[data-w]').forEach(el => el.textContent = t[el.dataset.w]);
  field.placeholder = t.placeholder;
  const name = document.createElement('bdi');
  name.textContent = displayName;
  $('study-heading').replaceChildren(t.greeting,name,lang === 'ar' ? '؟' : lang === 'fr' ? ' ?' : '?');
  $('study-user').textContent = displayName;
  $('profile-menu').setAttribute('aria-label',t.profile);
  document.querySelector('.dock-wheel').setAttribute('aria-label',t.profile);
  label($('ask-button'),t.ask);
  label($('composer-attach'),t.tools);
  label($('web-active'),t.disableWeb);
  refreshMotion();
  label($('close-panel'),t.closePanel);
  label($('dock-close'),t.closeMenu);
  label($('study-avatar'),t.profile);
  document.querySelectorAll('[data-dock-lang]').forEach(b => {
    label(b,{ar:'العربية',en:'English',fr:'Français'}[b.dataset.dockLang]);
    b.setAttribute('aria-pressed',String(b.dataset.dockLang === lang));
  });
  renderSources();
  refreshTitle();
  refreshDock();
  renderBookmarks();
  setPanel(panel,panelOpen);
}
document.addEventListener('study-language-change',refreshWorkspace);

document.addEventListener('open-study',event => {
  if (pending) return;
  pending = true;
  signedUid = event.detail.uid || null;
  resetSession();
  $('history').hidden = !signedUid;
  $('account-controls').hidden = !signedUid;
  $('profile-feedback').hidden = true;
  $('profile-name').value = signedUid ? event.detail.name : '';
  $('session-error').hidden = true;
  displayName = event.detail.name;
  $('welcome-title').textContent = dict[lang].welcome + displayName + '!';
  $('welcome').showModal();
  replayAssembly($('welcome-motion'));
  setTimeout(() => {
    $('login-view').hidden = $('login-footer').hidden = true;
    $('study-view').hidden = false;
    header.insertBefore($('conversation-title'),header.lastElementChild);
    header.querySelector('.brand').removeAttribute('href');
    header.querySelector('.header-controls').append($('toggle-output'));
    document.body.classList.add('in-study');
    $('welcome').close();
    panel = 'output';
    panelOpen = !narrow.matches;
    refreshWorkspace();
    $('study-heading').focus({preventScroll:true});
    pending = false;
    if (signedUid) {
      unsubscribe = window.UnesstudyAuth.onAuthStateChanged(user => {
        if (signedUid && user?.uid !== signedUid) leaveWorkspace();
      });
    }
  },matchMedia('(prefers-reduced-motion: reduce)').matches ? 50 : 820);
});
$('welcome').addEventListener('cancel',event => event.preventDefault());
$('profile-form').addEventListener('submit',async event => {
  event.preventDefault();
  if (!signedUid) return;
  const field = $('profile-name'), notice = $('profile-feedback');
  const button = event.currentTarget.querySelector('button');
  const name = field.value.normalize('NFC').trim().replace(/ +/g,' ');
  const uid = signedUid;
  notice.hidden = false;
  if (nameProblem(name)) {
    notice.textContent = wt().nameProblem;
    field.setAttribute('aria-invalid','true');
    field.focus();return;
  }
  field.removeAttribute('aria-invalid');button.disabled = true;
  notice.textContent = wt().loading;
  try {
    const current = await window.UnesstudyAuth.getCurrentUser();
    if (current?.uid !== uid || signedUid !== uid) return;
    const user = await window.UnesstudyAuth.updateProfile(name);
    if (user?.uid !== uid || signedUid !== uid) return;
    displayName = user.displayName || name;
    field.value = displayName;
    refreshWorkspace();
    notice.textContent = wt().nameSaved;
  } catch {
    if (signedUid === uid) notice.textContent = wt().failed;
  } finally {
    button.disabled = false;
  }
});

$('exit-study').addEventListener('click',async () => {
  if (!signedUid) return leaveWorkspace();
  $('exit-study').disabled = true;
  try {
    await window.UnesstudyAuth.signOut();
    if (signedUid) leaveWorkspace();
  } catch {
    $('session-error').textContent = wt().failed;
    $('session-error').hidden = false;
  } finally {
    $('exit-study').disabled = false;
  }
});
function leaveWorkspace() {
  unsubscribe?.();
  unsubscribe = null;
  signedUid = null;
  $('account-controls').hidden = true;
  $('profile-name').value = '';
  $('profile-feedback').hidden = true;
  resetSession();
  setDock(false);
  selectDock('profile');
  bookmarks.clear();
  clearChat();
  displayName = '';
  questionCount = 0;
  sources = [];
  renderSources();
  renderBookmarks();
  refreshDock();
  for (const id of ['study-user','study-heading','welcome-title']) $(id).textContent = '';
  main.prepend($('conversation-title'));
  main.after($('toggle-output'));
  setWeb(false);
  header.querySelector('.brand').setAttribute('href','#');
  document.body.classList.remove('in-study');
  $('name').value = '';
  $('study-view').hidden = true;
  $('login-view').hidden = $('login-footer').hidden = false;
  if (CONFIG.MAINTENANCE.enabled) location.reload();
  else $('name').focus();
}

function syncFocusRegions() {
  const drawer = panelOpen && narrow.matches;
  const menu = !$('profile-menu').hidden;
  main.inert = drawer;
  header.inert = drawer || menu;
  $('output-rail').inert = !panelOpen || menu;
  $('output-rail').setAttribute('aria-hidden',String(!panelOpen || menu));

  $('chat-scroll').inert = menu;
  field.form.parentElement.inert = menu;
  $('study-avatar').inert = menu;
  if (drawer) {
    $('output-rail').setAttribute('role','dialog');
    $('output-rail').setAttribute('aria-modal','true');
  } else {
    $('output-rail').removeAttribute('role');
    $('output-rail').removeAttribute('aria-modal');
  }
}
function setPanel(view,open=true) {
  panel = view;
  panelOpen = open;
  $('study-view').classList.toggle('panel-closed',!open);
  $('toggle-output').setAttribute('aria-expanded',String(open));
  label($('toggle-output'), open ? wt().closePanel : wt().openPanel);
  $('panel-title').textContent = wt()[view === 'output' ? 'output' : 'sources'];
  for (const key of tabs) {
    $(key+'-view').hidden = view !== key;
    $(key+'-tab').setAttribute('aria-selected',String(view === key));
    $(key+'-tab').tabIndex = view === key ? 0 : -1;
  }
  syncFocusRegions();
}
function openPanel(view) {
  setPanel(view);
  $(view+'-tab').focus({preventScroll:true});
}
function closePanel() {
  setPanel(panel,false);
  $('toggle-output').focus({preventScroll:true});
}
narrow.addEventListener('change',() => {
  if (!document.body.classList.contains('in-study')) return;
  const wasFocused = $('output-rail').contains(document.activeElement);
  setPanel(panel,!narrow.matches);
  if (wasFocused && !panelOpen) $('toggle-output').focus();
});
$('toggle-output').addEventListener('click',() => panelOpen ? closePanel() : openPanel(panel));
$('close-panel').addEventListener('click',closePanel);
document.querySelector('.scrim').addEventListener('click',closePanel);
tabs.forEach(key => $(key+'-tab').addEventListener('click',() => setPanel(key)));
document.querySelector('.panel-tabs').addEventListener('keydown',e => {
  if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
  e.preventDefault();
  openPanel(e.key === 'Home' ? 'output' : e.key === 'End' ? 'source' : tabs.find(k => k !== panel));
});

function refreshDock() {
  $('dock-title').textContent = wt()[dockSection === 'profile' ? 'profileShort' : dockSection];
  $('question-count').textContent = String(questionCount);
  $('dock-theme').textContent = dict[lang][theme === 'dark' ? 'light' : 'dark'];
}
function selectDock(view) {
  dockSection = view;
  for (const name of ['profile','usage','settings']) $('dock-'+name).hidden = name !== view;
  choices.slice(0,3).forEach(b => b.setAttribute('aria-pressed',String(b.dataset.dock === view)));
  $('profile-menu').style.setProperty('--turn',({profile:-66,usage:-22,settings:22})[view]+'deg');
  refreshDock();
}
function setDock(open) {
  if (!open) $('history').open = false;
  $('profile-menu').hidden = !open;
  $('study-avatar').setAttribute('aria-expanded',String(open));
  syncFocusRegions();
  if (open) {
    selectDock(dockSection);
    choices.find(b => b.dataset.dock === dockSection).focus({preventScroll:true});
    $('profile-menu').scrollTop = 0;
  } else $('study-avatar').focus({preventScroll:true});
}
$('study-avatar').addEventListener('click',() => setDock(true));
$('dock-close').addEventListener('click',() => setDock(false));
choices.slice(0,3).forEach(b => b.addEventListener('click',() => selectDock(b.dataset.dock)));
document.querySelector('.dock-wheel').addEventListener('keydown',e => {
  if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return;
  e.preventDefault();
  const step = ['ArrowLeft','ArrowUp'].includes(e.key) ? -1 : 1;
  const next = choices[(choices.indexOf(e.target)+step+choices.length)%choices.length];
  next.focus();
  if (next.id !== 'new-chat') selectDock(next.dataset.dock);
});
$('dock-theme').addEventListener('click',() => $('theme-toggle').click());
$('theme-toggle').addEventListener('click',refreshDock);
document.querySelectorAll('[data-dock-lang]').forEach(b => b.addEventListener('click',() => {
  document.querySelector('[data-lang="'+b.dataset.dockLang+'"]').click();
}));
document.addEventListener('pointerdown',e => {
  if (!$('profile-menu').hidden && !$('profile-menu').contains(e.target)) {
    e.preventDefault();
    setDock(false);
  }
});
document.addEventListener('keydown',e => {
  if (!$('profile-menu').hidden) {
    if (e.key === 'Escape') setDock(false);
  } else if (e.key === 'Escape' && panelOpen && (narrow.matches || $('output-rail').contains(e.target)) && !pending && displayName) closePanel();
});

function renderSources() {
  const list = $('source-list');
  list.replaceChildren();
  for (const id of ['source-count','usage-sources','attach-count']) $(id).textContent = String(sources.length);
  list.hidden = $('attach-count').hidden = !sources.length;
  label($('attach-count'),wt().sources+' ('+sources.length+')');
  $('source-empty').hidden = !!sources.length;
  sources.forEach((file,i) => {
    const li = document.createElement('li');
    const badge = document.createElement('span');
    const name = document.createElement('bdi');
    const remove = document.createElement('button');
    badge.className = 'file-badge';
    badge.textContent = file.split('.').pop().slice(0,5);
    name.textContent = name.title = file;
    remove.type = 'button';
    remove.textContent = '×';
    label(remove,wt().remove+' '+file);
    remove.addEventListener('click',() => {
      sources.splice(i,1);
      renderSources();
      (list.children[Math.min(i,sources.length-1)]?.lastElementChild || $('source-add')).focus();
    });
    li.append(badge,name,remove);
    list.append(li);
  });
}
$('source-add').addEventListener('click',() => $('source-files').click());
// These controls only change this tab's presentation. No requests are made.
const toolButton = $('composer-attach');
const toolList = $('tool-list');
const toolsArea = toolButton.parentElement;
const webSwitch = $('web-switch');
function setWeb(enabled) {
  webSwitch.setAttribute('aria-checked',String(enabled));
  $('web-active').hidden = !enabled;
}
function setTools(open,restoreFocus=false) {
  toolList.hidden = !open;
  toolButton.setAttribute('aria-expanded',String(open));
  if (open) webSwitch.focus({preventScroll:true});
  else if (restoreFocus) toolButton.focus({preventScroll:true});
}
toolButton.addEventListener('click',() => setTools(toolList.hidden));
toolsArea.addEventListener('keydown',e => {
  if (e.key === 'Escape' && !toolList.hidden) {
    e.stopPropagation();
    setTools(false,true);
  } else if (['ArrowUp','ArrowDown','Home','End'].includes(e.key)) {
    e.preventDefault();
    if (toolList.hidden) setTools(true);
    else if (e.key === 'Home' || (e.key !== 'End' && e.target !== webSwitch)) webSwitch.focus();
    else $('tool-source').focus();
  }
});
document.addEventListener('pointerdown',e => {
  if (!toolList.hidden && !toolsArea.contains(e.target)) setTools(false);
});
document.addEventListener('focusin',e => {
  if (!toolList.hidden && !toolsArea.contains(e.target)) setTools(false);
});
webSwitch.addEventListener('click',() => setWeb($('web-active').hidden));
$('web-active').addEventListener('click',() => {
  setWeb(false);
  field.focus();
});
$('attach-count').addEventListener('click',() => openPanel('source'));
$('tool-source').addEventListener('click',() => {
  setTools(false);
  openPanel('source');
  $('source-add').focus();
  $('source-files').click();
});
$('source-files').addEventListener('change',e => {
  sources = [...new Set([...sources,...Array.from(e.target.files,f => f.name)])];
  e.target.value = '';
  renderSources();
});

function renderBookmarks() {
  for (const {text,button} of questions) {
    const saved = bookmarks.has(text);
    button.setAttribute('aria-pressed',String(saved));
    label(button,wt()[saved ? 'unpin' : 'pin']);
  }
  const list = $('bookmarks');
  list.replaceChildren();
  list.hidden = bookmarks.size === 0;
  $('output-empty').hidden = !list.hidden;
  for (const text of bookmarks) {
    const item = document.createElement('li');
    const copy = document.createElement('p');
    copy.dir = 'auto';
    copy.textContent = text;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = '×';
    label(remove,wt().unpin);
    remove.addEventListener('click',() => {
      const index = [...list.children].indexOf(item);
      bookmarks.delete(text);
      renderBookmarks();
      (list.children[Math.min(index,bookmarks.size-1)]?.lastElementChild || $('output-tab')).focus();
    });
    item.append(copy,remove);
    list.append(item);
  }
}
// Some mobile keyboards resize only the visual viewport.
function fitKeyboard() {
  const viewport = window.visualViewport;
  if (!viewport || viewport.scale !== 1 || !document.body.classList.contains('in-study')) return;
  const keyboard = document.activeElement === field && innerHeight - viewport.height > 100;
  document.body.style.height = keyboard ? Math.round(viewport.height)+'px' : '';
}
window.visualViewport?.addEventListener('resize',fitKeyboard);
field.addEventListener('focus',fitKeyboard);
field.addEventListener('blur',() => { document.body.style.height = ''; });
function sizeField() {
  field.style.height = 'auto';
  field.style.height = field.scrollHeight+'px';
}
field.addEventListener('input',sizeField);
field.addEventListener('keydown',e => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && !matchMedia('(pointer: coarse)').matches) {
    e.preventDefault();
    if (field.value.trim()) field.form.requestSubmit();
  }
});
function clearChat() {
  questions = [];
  $('chat-feed').replaceChildren();
  $('desk-intro').hidden = false;
  field.value = '';
  sizeField();
  conversationTitle = '';
  refreshTitle();
}
$('new-chat').addEventListener('click',() => {
  resetSession();
  clearChat();
  setDock(false);
  field.focus();
});
$('ask-form').addEventListener('submit',event => {
  event.preventDefault();
  const text = field.value.trim();
  if (!text) { field.focus(); return; }
  submitQuestion(text);
});
function appendQuestion(text) {
  $('desk-intro').hidden = true;
  if (!conversationTitle) {
    const chars = Array.from(text.replace(/\s+/g,' '));
    conversationTitle = chars.slice(0,72).join('')+(chars.length > 72 ? '…' : '');
    refreshTitle();
  }
  refreshDock();
  const row = document.createElement('div');
  row.className = 'question-row';
  const bubble = document.createElement('div');
  bubble.className = 'user-bubble';
  bubble.dir = 'auto';
  bubble.textContent = text;
  const button = document.createElement('button');
  button.type = 'button';
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4Z"/></svg>';
  questions.push({text,button});
  button.addEventListener('click',() => {
    if (bookmarks.has(text)) bookmarks.delete(text);
    else {
      bookmarks.add(text);
      setPanel('output');
      if (narrow.matches) $('output-tab').focus();
    }
    renderBookmarks();
    $('output-view').scrollTop = $('output-view').scrollHeight;
  });
  row.append(button,bubble);
  $('chat-feed').append(row);
  renderBookmarks();
}

// Session changes cancel outstanding requests. Stale results never re-enter
// the feed after a new conversation, sign-out or Firebase account change.
let signedUid = null;
let chat = null;
let unsubscribe = null;
let sending = false;

function resetSession() {
  chat?.close();
  chat = signedUid ? createChatSession(signedUid) : null;
  sending = false;
  $('ask-button').disabled = false;
  $('history').open = false;
  $('history-list').replaceChildren();
}
function showAnswer(text) {
  const reply = document.createElement('article');
  reply.className = 'ai-answer';
  $('chat-feed').append(reply);
  renderAnswer(reply,text);
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.dataset.w = 'copy';
  copy.textContent = wt().copy;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      copy.textContent = wt().copied;
    } catch {
      copy.textContent = wt().failed;
    }
  });
  reply.append(copy);
}
async function submitQuestion(text,retry = false) {
  if (sending || !text) return;
  const feed = $('chat-feed');
  const session = chat;
  feed.querySelector('.preview-notice')?.remove();
  if (!retry) {
    questionCount++;
    appendQuestion(text);
    field.value = '';
    sizeField();
  }
  const notice = document.createElement('p');
  notice.className = 'preview-notice';
  notice.dataset.w = session ? 'answering' : 'guestNotice';
  notice.textContent = wt()[notice.dataset.w];
  feed.append(notice);
  field.focus({preventScroll:true});
  $('chat-scroll').scrollTop = $('chat-scroll').scrollHeight;
  if (!session) return;

  sending = true;
  $('ask-button').disabled = true;
  try {
    const answer = await session.ask(text);
    if (session !== chat) return;
    notice.remove();
    showAnswer(answer);
  } catch (error) {
    if (session !== chat) return;
    delete notice.dataset.w;
    const detail = document.createElement('span');
    detail.dataset.w = error.status === 429 ? 'quota' : 'failed';
    detail.textContent = wt()[detail.dataset.w];
    const again = document.createElement('button');
    again.type = 'button';
    again.dataset.w = 'retry';
    again.textContent = wt().retry;
    again.addEventListener('click',() => submitQuestion(text,true));
    notice.replaceChildren(detail,' ',again);
  } finally {
    if (session === chat) {
      sending = false;
      $('ask-button').disabled = false;
      if ($('history').open) loadHistory();
      $('chat-scroll').scrollTop = $('chat-scroll').scrollHeight;
    }
  }
}

let historyRequest = 0;
async function loadHistory() {
  const session = chat;
  if (!session || !$('history').open) return;
  const request = ++historyRequest;
  const list = $('history-list');
  list.textContent = wt().loading;
  try {
    const items = await session.history();
    if (session !== chat || request !== historyRequest) return;
    list.textContent = items.length ? '' : wt().noHistory;
    for (const item of items) {
      const row = document.createElement('div');
      const open = document.createElement('button');
      const remove = document.createElement('button');
      open.type = remove.type = 'button';
      open.dir = 'auto';
      open.textContent = item.title || wt().untitled;
      remove.textContent = '×';
      label(remove,wt().removeChat+' '+open.textContent);
      open.disabled = remove.disabled = sending;
      open.addEventListener('click',async () => {
        if (sending || session !== chat) return;
        const restored = createChatSession(signedUid);
        const attempt = ++historyRequest;
        list.textContent = wt().loading;
        try {
          const messages = await restored.restore(item.id);
          if (chat !== session || attempt !== historyRequest || !$('history').open || sending) return;
          clearChat();
          session.close();
          chat = restored;
          for (const message of messages) {
            if (typeof message.content !== 'string') continue;
            $('desk-intro').hidden = true;
            if (message.role === 'user') appendQuestion(message.content);
            if (message.role === 'assistant') showAnswer(message.content);
          }
          if (!conversationTitle) { conversationTitle = open.textContent; refreshTitle(); }
          $('history').open = false;
          setDock(false);
          field.focus();
          $('chat-scroll').scrollTop = $('chat-scroll').scrollHeight;
        } catch {
          if (session === chat && attempt === historyRequest) list.textContent = wt().failed;
        } finally {
          if (chat !== restored) restored.close();
        }
      });
      remove.addEventListener('click',async () => {
        if (session !== chat || sending || !window.confirm(wt().confirmRemove)) return;
        open.disabled = remove.disabled = true;
        try {
          const active = await session.remove(item.id);
          if (session !== chat) return;
          row.remove();
          if (active) { resetSession(); clearChat(); }
          else if (!list.children.length) list.textContent = wt().noHistory;
        } catch {
          if (session === chat) list.textContent = wt().failed;
        }
      });
      row.append(open,remove);
      list.append(row);
    }
  } catch {
    if (session === chat && request === historyRequest) list.textContent = wt().failed;
  }
}
$('history').addEventListener('toggle',loadHistory);
