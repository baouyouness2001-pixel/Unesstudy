'use strict';
const dict={
ar:{title:'مرحبا بك.',replay:'إعادة حركة الشعار',opening:'جاري فتح مساحة دراستك…',subtitle:'قرا بذكاء، ماشي بجهد.',nameLabel:'اسمك',nameShort:'خاص الاسم يكون فيه 3 حروف على الأقل.',nameInvalid:'استعمل الحروف فقط، بلا أرقام أو رموز.',namePlaceholder:'اكتب اسمك',start:'ابدأ الدراسة',google:'المتابعة باستخدام Google',privacy:'الدخول بالاسم محلي. عند الدخول عبر Google تُحفظ المحادثات.',preview:'مساحة الدراسة',welcomeText:'هكذا سيكون الترحيب بك بعد الدخول. هذه معاينة للتصميم.',back:'العودة',welcome:'أهلاً، ',googleInfo:'تعذر تسجيل الدخول عبر Google. حاول مجدداً.',privacyLink:'الخصوصية',termsLink:'الشروط',contactLink:'اتصل بنا',footerNav:'معلومات',dark:'الوضع الداكن',light:'الوضع الفاتح'},
en:{title:'Welcome.',replay:'Replay logo animation',opening:'Opening your study space…',subtitle:'Study smarter, not harder.',nameLabel:'Your name',nameShort:'Enter at least 3 letters.',nameInvalid:'Use letters only, without numbers or symbols.',namePlaceholder:'Enter your name',start:'Start studying',google:'Continue with Google',privacy:'Name-only sessions stay local. Google chats are saved.',preview:'Study workspace',welcomeText:'This is how you will be welcomed. This is a design preview.',back:'Go back',welcome:'Welcome, ',googleInfo:'Google sign-in failed. Please try again.',privacyLink:'Privacy',termsLink:'Terms',contactLink:'Contact',footerNav:'Information',dark:'Dark mode',light:'Light mode'},
fr:{title:'Bienvenue.',replay:'Rejouer l’animation du logo',opening:'Ouverture de votre espace…',subtitle:'Étudiez mieux, pas plus.',nameLabel:'Votre prénom',nameShort:'Saisissez au moins 3 lettres.',nameInvalid:'Utilisez uniquement des lettres, sans chiffres ni symboles.',namePlaceholder:'Saisissez votre prénom',start:'Commencer à étudier',google:'Continuer avec Google',privacy:'Session locale avec un prénom. Discussions enregistrées avec Google.',preview:'Espace d’étude',welcomeText:'Voici votre futur accueil. Ceci est un aperçu du design.',back:'Retour',welcome:'Bienvenue, ',googleInfo:'Connexion Google impossible. Réessayez.',privacyLink:'Confidentialité',termsLink:'Conditions',contactLink:'Contact',footerNav:'Informations',dark:'Mode sombre',light:'Mode clair'}
};
let lang='ar';
try{const savedLanguage=localStorage.getItem('unesstudy-language');if(['ar','en','fr'].includes(savedLanguage))lang=savedLanguage}catch{}
const $=id=>document.getElementById(id);
let theme='light';
try{const saved=localStorage.getItem('unesstudy-theme');theme=saved==='dark'||saved==='light'?saved:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch{}
function paintTheme(){document.documentElement.dataset.theme=theme;const btn=$('theme-toggle');const label=dict[lang][theme==='dark'?'light':'dark'];btn.setAttribute('aria-pressed',String(theme==='dark'));btn.setAttribute('aria-label',label);btn.title=label;}
$('theme-toggle').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';try{localStorage.setItem('unesstudy-theme',theme)}catch{}paintTheme()});
function setLanguage(l){lang=l;document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';document.querySelector('.languages').dataset.active=l;document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=dict[l][el.dataset.i18n]);document.querySelectorAll('[data-placeholder]').forEach(el=>el.placeholder=dict[l][el.dataset.placeholder]);document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===l)));$('footer-links').setAttribute('aria-label',dict[l].footerNav);$('replay-logo').setAttribute('aria-label',dict[l].replay);$('replay-logo').title=dict[l].replay;$('feedback').hidden=true;if($('name').getAttribute('aria-invalid')==='true')validateName();paintTheme();document.dispatchEvent(new CustomEvent('study-language-change'));}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{const selected=b.dataset.lang;if(selected!==lang){const selector=document.querySelector('.languages');selector.classList.remove('language-switching');void selector.offsetWidth;selector.classList.add('language-switching');}setLanguage(selected);try{localStorage.setItem('unesstudy-language',selected)}catch{}}));
// Validate a display name locally; no name is stored or transmitted.
function nameProblem(value){
  const name=value.normalize('NFC').trim();
  const letters=Array.from(name);
  const validLetter=c=>/^[A-Za-z]$/.test(c)||(/\p{Script=Arabic}/u.test(c)&&/\p{Letter}/u.test(c));
  if(letters.some(c=>c!==' '&&!validLetter(c)))return 'nameInvalid';
  if(letters.filter(validLetter).length<3)return 'nameShort';
  return '';
}
function validateName(){
  const field=$('name'),error=$('name-error'),problem=nameProblem(field.value);
  field.setAttribute('aria-invalid',String(Boolean(problem)));
  error.hidden=!problem;
  error.textContent=problem?dict[lang][problem]:'';
  return !problem;
}
$('name').addEventListener('input',()=>{if($('name').getAttribute('aria-invalid')==='true')validateName()});
$('entry-form').addEventListener('submit',event=>{
  event.preventDefault();
  if($('google').disabled) return;
  if(!validateName()){$('name').focus();return}
  const name=$('name').value.normalize('NFC').trim().replace(/ +/g,' ');
  document.dispatchEvent(new CustomEvent('open-study',{detail:{name}}));
});
// A name-only session never inherits the browser's Firebase identity.
$('google').addEventListener('click', async () => {
  $('google').disabled = true;
  $('feedback').hidden = true;
  try {
    // After the maintenance check, reuse the verified administrator only
    // on explicit Google entry. Never prompt for a different account here.
    const auth = window.UnesstudyAuth;
    const user = CONFIG.MAINTENANCE.enabled
      ? await auth.getCurrentUser()
      : await auth.signInWithGoogle();
    if (CONFIG.MAINTENANCE.enabled && (!user?.emailVerified ||
        user.email?.trim().toLowerCase() !== CONFIG.MAINTENANCE.adminEmail)) {
      location.reload();
      return;
    }
    if (!user?.uid) throw new Error('Sign-in incomplete');
    document.dispatchEvent(new CustomEvent('open-study', {
      detail: {name: user.displayName?.trim() || 'Google', uid: user.uid}
    }));
  } catch {
    $('feedback').textContent = dict[lang].googleInfo;
    $('feedback').hidden = false;
  } finally {
    $('google').disabled = false;
  }
});
function replayAssembly(container){
  container.classList.remove('assembling');
  // Flush layout so a second click restarts the same finite animation.
  void container.offsetWidth;
  container.classList.add('assembling');
}
$('replay-logo').addEventListener('click',()=>replayAssembly($('replay-logo')));
setLanguage(lang);
replayAssembly($('replay-logo'));
