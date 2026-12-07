(() => {
  "use strict";

  document.documentElement.classList.add("uness-maintenance");

  const style = document.createElement("style");
  style.textContent = `
    html.uness-maintenance,
    html.uness-maintenance body {
      min-height: 100%;
      margin: 0;
      background: #071426;
    }
    html.uness-maintenance body > :not(#uness-maintenance-screen) {
      display: none !important;
    }
    #uness-maintenance-screen {
      position: fixed;
      inset: 0;
      z-index: 2147483647;
      display: grid;
      place-items: center;
      box-sizing: border-box;
      padding: 24px;
      overflow: auto;
      color: #f7f9fc;
      text-align: center;
      font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
      background:
        radial-gradient(ellipse at 50% 25%, rgba(30, 82, 132, .32), transparent 58%),
        linear-gradient(145deg, #071426 0%, #0c1d33 55%, #101c2c 100%);
    }
    #uness-maintenance-screen .maintenance-card {
      width: min(100%, 440px);
      box-sizing: border-box;
      padding: 38px 28px;
      border: 1px solid rgba(255,255,255,.12);
      border-radius: 24px;
      background: rgba(255,255,255,.055);
      box-shadow: 0 24px 80px rgba(0,0,0,.28);
      backdrop-filter: blur(12px);
    }
    #uness-maintenance-screen .maintenance-mark {
      display: grid;
      place-items: center;
      width: 68px;
      height: 68px;
      margin: 0 auto 22px;
      border: 1px solid rgba(232,190,105,.38);
      border-radius: 50%;
      color: #edc77e;
      background: rgba(232,190,105,.09);
      font-size: 30px;
    }
    #uness-maintenance-screen h1 {
      margin: 0 0 14px;
      font-size: clamp(25px, 6vw, 34px);
      line-height: 1.4;
      font-weight: 750;
    }
    #uness-maintenance-screen p {
      margin: 0;
      color: #c4ceda;
      font-size: 16px;
      line-height: 1.9;
    }
    #uness-maintenance-screen .maintenance-brand {
      display: block;
      margin-top: 26px;
      color: #edc77e;
      font-size: 13px;
      letter-spacing: .12em;
      font-weight: 700;
    }
  `;
  document.head.appendChild(style);

  const showMaintenanceScreen = () => {
    if (!document.body || document.getElementById("uness-maintenance-screen")) return;
    const screen = document.createElement("main");
    screen.id = "uness-maintenance-screen";
    screen.setAttribute("role", "status");
    screen.setAttribute("aria-live", "polite");
    screen.innerHTML = `
      <section class="maintenance-card" dir="rtl" lang="ar">
        <div class="maintenance-mark" aria-hidden="true">⚙</div>
        <h1>الموقع مغلق للصيانة</h1>
        <p>نعتذر عن الإزعاج، نعمل حالياً على تحسين الموقع وتطوير خدماته.<br>المرجو العودة لاحقاً، وشكراً لتفهمكم.</p>
        <span class="maintenance-brand" dir="ltr">UNESSTUDY</span>
      </section>
    `;
    document.body.appendChild(screen);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showMaintenanceScreen, { once: true });
  } else {
    showMaintenanceScreen();
  }
})();
