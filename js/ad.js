/* ==========================================================================
   ad.js — صورة إعلان Unesstudy الثابتة + فيديو Instagram الأصلي
   - الصورة ثابتة كما هي من assets/uness-services-banner.png.
   - منطقتا تواصل شفافيتان فوق الرقم والبريد فقط.
   - بطاقة Instagram تحتفظ بنفس HTML والرابط وطريقة الفتح المباشر.
   ========================================================================== */
"use strict";
(function(){
  if(typeof CONFIG==="undefined"||!CONFIG.AD_ENABLED) return;

  var IC_PLAY='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>';
  var IC_DOC2SITE='<svg class="ad-ico" viewBox="0 0 64 44" fill="none" aria-hidden="true"><g><path d="M8 4h16l6 6v22a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" fill="var(--card)" stroke="var(--red)" stroke-width="2"/><path d="M24 4l6 6h-6z" fill="var(--red)" opacity=".85"/><text x="19" y="22" text-anchor="middle" fill="var(--red)" font-size="8.5" font-weight="800" font-family="Cairo, sans-serif">PDF</text><path d="M11 28h16M11 32h11" stroke="var(--border)" stroke-width="2" stroke-linecap="round"/></g><g stroke="var(--gold)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M33 22h9"/><path d="M39 17l5 5-5 5"/></g><g><rect x="46" y="8" width="16" height="26" rx="3" fill="var(--navy)"/><circle cx="49.5" cy="11.5" r="1.2" fill="var(--red)"/><circle cx="52.5" cy="11.5" r="1.2" fill="var(--gold)"/><circle cx="55.5" cy="11.5" r="1.2" fill="var(--ex)"/><rect x="48" y="15" width="12" height="4" rx="1.5" fill="#ffffff" opacity=".85"/><rect x="48" y="21" width="12" height="2.4" rx="1.2" fill="#ffffff" opacity=".45"/><rect x="48" y="25" width="8" height="2.4" rx="1.2" fill="#ffffff" opacity=".45"/><rect x="49" y="29.5" width="10" height="3" rx="1.5" fill="#25d366"/></g></svg>';

  function buildAdWhatsAppMessage(){
    var name=(typeof visitorName==="function"&&visitorName())||"زائر";
    return [
      "السلام عليكم، أنا "+name+".",
      "أتواصل معك عبر موقع "+CONFIG.siteName+" بخصوص خدمة تحويل ملف إلى ملخص.",
      CONFIG.AD_MSG_INTRO||"أرغب في الاستفسار عن خدمة الملخص.",
      CONFIG.AD_MSG_FIELDS||"نوع الملف أو المادة: [اكتب هنا]",
      Number(CONFIG.AD_SPOTS_LEFT)>0&&CONFIG.AD_MSG_DISCOUNT?CONFIG.AD_MSG_DISCOUNT:"",
      "شكراً لك."
    ].filter(Boolean).join("\n");
  }

  function bannerHTML(){
    var phone=String(CONFIG.phoneIntl||"").replace(/[^+0-9]/g,"");
    var email=String(CONFIG.email||"");
    var whatsapp=String(CONFIG.whatsappNumber||"").replace(/[^0-9]/g,"");
    var message=buildAdWhatsAppMessage();
    var whatsappHref="https://wa.me/"+whatsapp+"?text="+encodeURIComponent(message);
    return `
      <section class="ad-banner" aria-label="إعلان خدمات Unesstudy">
        <div class="ad-banner-frame">
          <img class="ad-banner-image" src="${u("assets/uness-services-banner.png")}"
               alt="Unesstudy — خدمات دراسية: ملخصات PDF، اختبارات QCM، مواقع دراسية خاصة، وعروض تقديمية أكاديمية"
               width="2048" height="1152" loading="eager" fetchpriority="high" decoding="async">
          <a class="ad-banner-hotspot ad-banner-whatsapp" href="${whatsappHref}"
             target="_blank" rel="noopener" aria-label="تواصل عبر واتساب على الرقم ${phone}"></a>
          <a class="ad-banner-hotspot ad-banner-email" href="mailto:${email}"
             aria-label="إرسال بريد إلكتروني إلى ${email}"></a>
        </div>
      </section>`;
  }

  /* Instagram: markup الأصلي، مستقل عن صورة الإعلان. */
  function videoHTML(){
    if(!CONFIG.AD_VIDEO_URL) return "";
    return `
    <div class="ad-video" data-ad-video>
      <div class="ad-video-head">${IC_DOC2SITE}<span>${CONFIG.AD_VIDEO_HINT}</span></div>
      <a class="ad-video-ph" data-ad-video-link
         href="${CONFIG.AD_VIDEO_URL}" target="_blank" rel="noopener"
         aria-label="شاهد الفيديو مباشرة على Instagram">
        <span class="ad-video-phone" aria-hidden="true">
          <span class="ad-video-notch"></span>
          <span class="ad-video-screen">
            <span class="ad-video-line w1"></span>
            <span class="ad-video-line w2"></span>
            <span class="ad-video-dot"></span>
          </span>
        </span>
        <span class="ad-video-play">${IC_PLAY}</span>
        <span class="ad-video-txt">شاهد الفيديو مباشرة على Instagram — نقرة واحدة</span>
      </a>
    </div>`;
  }

  function adHTML(){return bannerHTML()+videoHTML();}
  function mount(){
    var home=document.getElementById("home");
    var soon=home&&home.querySelector(".soon");
    if(home&&soon&&!home.querySelector(".ad-banner")) soon.insertAdjacentHTML("afterend",adHTML());
    var note=document.querySelector("main .contact-note");
    if(note&&!document.querySelector("main .ad-banner")) note.insertAdjacentHTML("beforebegin",adHTML());
    document.querySelectorAll(".ad-banner-whatsapp").forEach(function(link){
      if(link.dataset.personalizedNameBound==="true") return;
      link.dataset.personalizedNameBound="true";
      link.addEventListener("click",function(){
        var number=String(CONFIG.whatsappNumber||"").replace(/[^0-9]/g,"");
        link.href="https://wa.me/"+number+"?text="+encodeURIComponent(buildAdWhatsAppMessage());
      });
    });
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount,{once:true});
  else mount();
})();
