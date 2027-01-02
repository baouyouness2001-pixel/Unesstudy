const { test, expect } = require('@playwright/test');
const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:4173';
const API = 'https://uness-ai-backend.baouyouness2001.workers.dev';
const mockAuth = `
  const testUser = {uid:'fixture',displayName:'Test User',emailVerified:true,email:'test@example.invalid'};
  let account = null;
  let listener;
  window.UnesstudyAuth = {
    getCurrentUser:async () => account,
    getIdToken:async () => account && 'fixture-only',
    getApiBaseUrl:() => CONFIG.AUTH.API_BASE_URL,
    signInWithGoogle:async () => account = testUser,
    signOut:async () => { account = null; listener?.(account); },
    updateProfile:async name => { if(!account) throw Error('no account'); account = {...account,displayName:name}; listener?.(account); return account; },
    onAuthStateChanged:fn => { listener = fn; fn(account); return () => {listener = null}; }
  }; `;
const script = body => ({status:200,contentType:'application/javascript',body});
const errors = new WeakMap();
test.beforeEach(async ({ page }) => {
  const failures = [];
  errors.set(page,failures);
  page.on('pageerror',error => failures.push(error.message));
  page.on('console',msg => { if(msg.type() === 'error' && !/status of 429/.test(msg.text())) failures.push(msg.text()); });
  page.on('requestfailed',r => {
    if (r.failure()?.errorText !== 'net::ERR_ABORTED') failures.push(r.url());
  });
  page.on('response',r => { if (r.status() >= 400 && r.status() !== 429) failures.push(r.url()); });
  // No remote Firebase or Worker calls in the suite. Specific mocks override this guard.
  await page.route(/^https?:\/\//, route => {
    if (new URL(route.request().url()).origin === new URL(BASE_URL).origin) return route.continue();
    failures.push('Unexpected external request: '+route.request().url());
    return route.abort();
  });
  await page.route('**/js/auth.js',route => route.fulfill(script(mockAuth)));
});
test.afterEach(async ({ page }) => expect(errors.get(page)).toEqual([]));

test.describe('Maintenance gate', () => {
  // Run the site's real auth module, replacing only SDK loading in this
  // isolated browser. No Google account, ID token or network request is used.
  async function localSdk(page,failFirst,blocked = false) {
    await page.unroute('**/js/auth.js');
    await page.addInitScript(({fail,blocked}) => {
      let user = null, notify;
      const service = {
        onAuthStateChanged(fn) { notify = fn; fn(user); },
        async signInWithPopup() {
          if (blocked) throw Object.assign(Error('Blocked'),{code:'auth/popup-blocked'});
          user = {email:CONFIG.MAINTENANCE.adminEmail,emailVerified:true,uid:'local',displayName:'Local Admin'};
          notify?.(user);
          return {user};
        },
        async signOut() { user = null; notify(null); }
      };
      window.firebase = {
        apps:[],initializeApp:()=>({auth:()=>service}),
        auth:{GoogleAuthProvider:class { setCustomParameters() {} }}
      };
      const append = HTMLHeadElement.prototype.appendChild;
      HTMLHeadElement.prototype.appendChild = function(el) {
        if (!el.dataset.unessFirebase) return append.call(this,el);
        el.removeAttribute('src');
        append.call(this,el);
        const event = fail ? 'error' : 'load';
        fail = false;
        queueMicrotask(()=>el.dispatchEvent(new Event(event)));
        return el;
      };
    },{fail:failFirst,blocked});
    await page.goto(BASE_URL+'/');
    await expect(page.locator('.unes-maintenance')).toBeVisible();
    await page.locator('.unes-maintenance-login').click();
    if (!blocked) await expect(page.locator('#entry-form')).toBeVisible();
  }
  test('blocked popup leaves maintenance intact with an actionable retry',async ({page}) => {
    await localSdk(page,false,true);
    await expect(page.locator('.unes-maintenance-status')).toContainText('النوافذ المنبثقة');
    await expect(page.locator('.unes-maintenance-login')).toBeEnabled();
    await expect(page.locator('#entry-form')).toBeHidden();
  });
  test('Google entry recovers from a transient SDK download error',async ({page}) => {
    await localSdk(page,true);
    await page.locator('#google').click();
    await expect(page.locator('#study-heading')).toContainText('Local Admin');
  });
  test('maintenance returns when the verified session ends before workspace entry',async ({page}) => {
    await localSdk(page,false);
    await page.evaluate(()=>window.UnesstudyAuth.signOut());
    await expect(page.locator('.unes-maintenance')).toBeVisible();
    await expect(page.locator('#entry-form')).toBeHidden();
  });
  test('maintenance isolates controls even without the entry stylesheet', async ({page}) => {
    await page.route('**/css/entry.css',route => route.fulfill({contentType:'text/css',body:''}));
    await page.goto(BASE_URL+'/');
    await expect(page.locator('.unes-maintenance')).toBeVisible();
    await expect(page.locator('#entry-form')).toBeHidden();
    await page.keyboard.press('Tab');
    await expect(page.locator('.unes-maintenance-login')).toBeFocused();
  });
  test('checked-in visitor configuration covers all pages, including keyboard access',async ({page}) => {
    for (const path of ['','privacy.html','terms.html','contact.html','about.html']) {
      await page.goto(BASE_URL+'/'+path);
      await expect(page.locator('#unes-maintenance-title')).toHaveText('مغلق للصيانة');
      await expect(page.locator('main:not(.unes-maintenance):visible')).toHaveCount(0);
      await page.keyboard.press('Tab');
      await expect(page.locator('.unes-maintenance-login')).toBeFocused();
    }
    await page.locator('.unes-maintenance-login').click();
    await expect(page.locator('.unes-maintenance-status')).not.toBeEmpty();
    await expect(page.locator('.unes-maintenance')).toBeVisible();
  });
  test('administrator can choose Google without a second sign-in prompt',async ({page}) => {
    await page.route('**/js/auth.js',route => route.fulfill(script(mockAuth+`
      account = {...testUser,email:CONFIG.MAINTENANCE.adminEmail};
      window.UnesstudyAuth.signInWithGoogle = async () => { throw Error('Unexpected prompt'); };
    `)));
    await page.goto(BASE_URL+'/');
    await page.locator('#google').click();
    await expect(page.locator('#study-heading')).toContainText('Test User');
    await page.locator('#study-avatar').click();
    await expect(page.locator('#history')).toBeVisible();
  });
  test('unverified matching email is refused and verified admin can enter', async ({page}) => {
    await page.route('**/js/auth.js',route => route.fulfill(script(mockAuth+`
      account = {...testUser,email:CONFIG.MAINTENANCE.adminEmail,emailVerified:false};
      window.UnesstudyAuth.signInWithGoogle = async () => account = {...account,emailVerified:true};
    `)));
    await page.goto(BASE_URL+'/');
    await expect(page.locator('.unes-maintenance')).toBeVisible();
    await page.locator('.unes-maintenance-login').click();
    await expect(page.locator('#entry-form')).toBeVisible();
    await page.locator('#name').fill('Student');
    await page.locator('#entry-form button').click();
    await expect(page.locator('#study-view')).toBeVisible();
    await expect(page.locator('#history')).toBeHidden();
    await page.locator('#study-prompt').fill('Unauthenticated question');
    await page.locator('#ask-button').click();
    await expect(page.locator('.preview-notice')).toContainText('الجهاز');
  });
});

test.describe('Workspace', () => {
  test.beforeEach(async ({page}) => {
    // Same isolation as the previous UI suite. The dedicated tests above use the real gate.
    await page.route('**/js/maintenance.js',route => route.fulfill(script('CONFIG.MAINTENANCE.enabled = false;')));
  });
  async function login(page,google = false) {
    await page.goto(BASE_URL+'/');
    await page.locator('[data-lang=en]').click();
    if (google) await page.locator('#google').click();
    else {
      await page.locator('#name').fill('Test Student');
      await page.locator('#entry-form button').click();
    }
    await expect(page.locator('#study-view')).toBeVisible();
  }
  test('name validation, privacy links, theme, languages and logout',async ({page}) => {
    await page.goto(BASE_URL+'/');
    for (const name of ['','اب','aab2','a#b']) {
      await page.locator('#name').fill(name);
      await page.locator('#entry-form button').click();
      await expect(page.locator('#name-error')).toBeVisible();
    }
    for (const path of ['privacy','terms','contact']) {
      await expect(page.locator('#footer-links a[href="'+path+'.html"]')).toHaveCount(1);
    }
    await page.locator('#name').fill('يونس');
    await page.locator('#entry-form button').click();
    await expect(page.locator('#study-heading')).toContainText('يونس');
    await expect(page.locator('#mascot')).toBeDisabled();
    await page.locator('[data-lang=fr]').click();
    await expect(page.locator('html')).toHaveAttribute('dir','ltr');
    await expect(page.locator('#study-prompt')).toHaveAttribute('placeholder','Posez votre question…');
    await page.locator('#theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
    await page.locator('#study-avatar').click();
    await page.locator('#exit-study').click();
    await expect(page.locator('#name')).toHaveValue('');
    await expect(page.locator('#study-view')).toBeHidden();
    await expect(page.locator('.topbar #toggle-output')).toHaveCount(0);
    expect(await page.evaluate(()=>JSON.stringify(localStorage))).not.toContain('يونس');
  });
  test('local session handles tools, questions, bookmarks and new chat without external calls',async ({page}) => {
    await login(page);
    await page.locator('#ask-button').click();
    await expect(page.locator('#study-prompt')).toBeFocused();
    await page.locator('#composer-attach').click();
    await page.locator('#web-switch').press('Space');
    await expect(page.locator('#web-switch')).toBeChecked();
    await page.keyboard.press('Escape');
    await expect(page.locator('#composer-attach')).toBeFocused();
    await page.locator('#web-active').click();
    await expect(page.locator('#web-active')).toBeHidden();
    await page.locator('#composer-attach').click();
    const chooser = page.waitForEvent('filechooser');
    await page.locator('#tool-source').click();
    expect((await chooser).isMultiple()).toBe(true);
    await expect(page.locator('#source-view')).toContainText('never read or uploaded');
    await page.locator('#toggle-output').click();
    await page.locator('#toggle-output').click();
    await expect(page.locator('#source-tab')).toHaveAttribute('aria-selected','true');
    await page.locator('#study-prompt').fill('First question');
    await page.locator('#study-prompt').press('Enter');
    await expect(page.locator('.preview-notice')).toContainText('device');
    await page.locator('.question-row button').click();
    await expect(page.locator('#bookmarks')).toHaveText(/First question/);
    await page.locator('#study-prompt').fill('Follow up');
    await page.locator('#ask-button').click();
    await expect(page.locator('#conversation-title')).toHaveText('First question');
    await page.locator('#study-avatar').click();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#question-count')).toHaveText('2');
    await page.locator('#new-chat').click();
    await expect(page.locator('#chat-feed')).toBeEmpty();
    await expect(page.locator('#bookmarks')).toContainText('First question');
  });
  test('normal motion assembles the welcome and retracts the wordmark',async ({page}) => {
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.goto(BASE_URL+'/');
    await page.locator('#name').fill('Student');
    await page.locator('#entry-form button').click();
    await expect(page.locator('#welcome')).toBeVisible();
    await expect(page.locator('#mascot')).toBeEnabled();
    await expect(page.locator('.brand-word')).toHaveCSS('opacity','0');
    await page.locator('#mascot').click();
    await expect(page.locator('.bot-head')).toHaveCSS('animation-play-state','paused');
  });
  for(const width of [320,360,390,768,1018,1440]) {
    test('responsive chat and account controls at '+width+'px',async ({page}) => {
      await page.setViewportSize({width,height:width===1018?701:800});
      await login(page);
      await page.locator('#study-avatar').click();
      await page.locator('[data-dock=settings]').click();
      await page.locator('[data-dock-lang=ar]').click();
      await page.keyboard.press('Escape');
      await expect(page.locator('html')).toHaveAttribute('dir','rtl');
      if(width<=760) await page.locator('#toggle-output').click();
      const rail = await page.locator('#output-rail').boundingBox();
      expect(Math.abs(rail.x+rail.width-width)).toBeLessThan(2);
      await page.locator('#source-tab').click();
      if(width<=760) await page.locator('#close-panel').click();
      await expect(page.locator('#ask-button')).toBeInViewport();
      await expect(page.locator('#study-avatar')).toBeInViewport();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    });
  }
  test('policy and contact pages keep their content, local assets and navigation',async ({page}) => {
    for(const path of ['privacy','terms','contact','about']) {
      await page.setViewportSize({width:360,height:760});
      await page.goto(BASE_URL+'/'+path+'.html');
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('.brand')).toHaveAttribute('href','index.html');
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
      await page.locator('.brand').click();
      await expect(page.locator('#entry-form')).toBeVisible();
    }
  });
  test("Contact page displays the banner and unchanged Instagram reel", async ({ page }) => {
    await page.goto(`${BASE_URL}/contact.html`);
    await expect(page.locator("main .ad-banner")).toBeVisible();
    await expect(page.locator("#wa-display")).toHaveText("0600622694");
    await expect(page.locator("#mail-display")).toHaveText("baouyouness3@gmail.com");
    await expect(page.locator("#site-footer")).not.toContainText("0600622694");
    await expect(page.locator("#site-footer")).not.toContainText("baouyouness3@gmail.com");
    const adWhatsApp = new URL(await page.locator("main .ad-banner-whatsapp").getAttribute("href"));
    expect(adWhatsApp.origin + adWhatsApp.pathname).toBe("https://wa.me/212600622694");
    expect(adWhatsApp.searchParams.get("text")).toContain("Unesstudy");
    expect(adWhatsApp.searchParams.get("text")).toContain("نوع الملف أو المادة");
    expect(adWhatsApp.searchParams.get("text")).toContain("إذا كان عرض الخصم ما زال متاحاً");
    const preparedMessage = new URL(await page.locator("#wa-btn").getAttribute("href")).searchParams.get("text");
    expect(preparedMessage).toContain("Unesstudy");
    expect(preparedMessage).toContain("السلام عليكم، أنا");
    expect(preparedMessage).toContain("[موضوع الرسالة]");
    expect(preparedMessage).not.toContain("أستاذ يونس");
    await expect(page.locator("main .ad-banner-email")).toHaveAttribute("href","mailto:baouyouness3@gmail.com");
    await expect(page.locator("main [data-ad-video-link]")).toHaveAttribute("href","https://www.instagram.com/reel/DgFS92AC_5Y/");
  });

  test('a late profile save cannot restore a signed-out user',async ({page}) => {
    await page.unroute('**/js/auth.js');
    await page.goto(BASE_URL+'/');
    const state = await page.evaluate(async () => {
      const service = {
        onAuthStateChanged(fn) {
          fn({uid:'local',updateProfile:async () => fn(null)});
        }
      };
      window.firebase = {apps:[],initializeApp:()=>({auth:()=>service})};
      const append = document.head.appendChild.bind(document.head);
      document.head.appendChild = el => {
        if (!el.dataset.unessFirebase) return append(el);
        queueMicrotask(()=>el.dispatchEvent(new Event('load')));
        return el;
      };
      const auth = window.UnesstudyAuth;
      const failed = await auth.updateProfile('New Name').then(()=>false,()=>true);
      return {failed,signedIn:Boolean(await auth.getCurrentUser())};
    });
    expect(state).toEqual({failed:true,signedIn:false});
  });
  test('Google cancellation leaves entry available without a simulated login',async ({page}) => {
    await page.route('**/js/auth.js',r => r.fulfill(script(mockAuth+
      'window.UnesstudyAuth.signInWithGoogle = async () => {throw Error("cancelled")};')));
    await page.goto(BASE_URL+'/');
    await page.locator('#google').click();
    await expect(page.locator('#feedback')).toBeVisible();
    await expect(page.locator('#google')).toBeEnabled();
    await expect(page.locator('#study-view')).toBeHidden();
  });
  test('account profile editing validates name and offers a data request route',async ({page}) => {
    await login(page);
    await page.locator('#study-avatar').click();
    await expect(page.locator('#account-controls')).toBeHidden();
    await page.locator('#exit-study').click();
    await page.locator('#google').click();
    await expect(page.locator('#study-view')).toBeVisible();
    await page.locator('#study-avatar').click();
    await expect(page.locator('#account-controls')).toBeVisible();
    await page.locator('#profile-name').fill('A1');
    await page.locator('#profile-form button').click();
    await expect(page.locator('#profile-name')).toHaveAttribute('aria-invalid','true');
    await page.locator('#profile-name').fill('New Name');
    await page.locator('#profile-form button').click();
    await expect(page.locator('#profile-feedback')).toHaveText('Display name updated.');
    await expect(page.locator('#study-user')).toHaveText('New Name');
    await expect(page.locator('#study-heading')).toContainText('New Name');
    await expect(page.locator('.account-data-link')).toHaveAttribute('href','contact.html');
    await page.locator('#exit-study').click();
    await expect(page.locator('#profile-name')).toHaveValue('');
  });
  test('signed-in questions, quota retry, history, confirmed removal and logout',async ({page}) => {
    const requests = [];
    let attempts = 0;
    await page.route(API+'/**',route => {
      const req = route.request();
      const path = new URL(req.url()).pathname;
      const action = req.method()+' '+path;
      requests.push([action,req.headers().authorization,req.postDataJSON()]);
      const send = (json,status=200) => route.fulfill({status,json,headers:{'Access-Control-Allow-Origin':new URL(BASE_URL).origin}});
      const conversation = {id:'7',title:'Question one'};
      if (action === 'POST /conversations') return send({conversation});
      if (action === 'POST /chat') return ++attempts === 1 ? send({},429) : send({answer:'**Worked** $1+1$'});
      if (action === 'GET /conversations') return send({conversations:[conversation]});
      if (action === 'GET /conversations/7/messages') return send({conversation,messages:[
        {role:'user',content:'Question one'},{role:'assistant',content:'Restored answer'}
      ]});
      if (action === 'DELETE /conversations/7') return send({ok:true});
      return route.abort();
    });
    await login(page,true);
    await page.locator('#composer-attach').click();
    await page.locator('#web-switch').click();
    await page.keyboard.press('Escape');
    await page.locator('#study-prompt').fill('Question one');
    await page.locator('#ask-button').click();
    await expect(page.locator('[data-w=quota]')).toBeVisible();
    await page.locator('[data-w=retry]').click();
    await expect(page.locator('.ai-answer strong, .ai-answer b').first()).toHaveText('Worked');
    await expect(page.locator('.ai-answer .katex')).toBeVisible();
    await expect(page.locator('.question-row')).toHaveCount(1);
    const ask = ['POST /chat','Bearer fixture-only',{message:'Question one',conversationId:7,modelPreference:'auto'}];
    expect(requests).toEqual([['POST /conversations','Bearer fixture-only',{title:'Question one'}],ask,ask]);
    await page.locator('#study-avatar').click();
    await page.locator('#new-chat').click();
    await page.locator('#study-avatar').click();
    await page.locator('#history summary').click();
    await page.locator('#history-list button').first().click();
    await expect(page.locator('.ai-answer')).toContainText('Restored answer');
    await page.locator('#study-avatar').click();
    await page.locator('#history summary').click();
    page.once('dialog',dialog => dialog.dismiss());
    await page.locator('#history-list button').last().click();
    expect(requests.some(([key])=>key.startsWith('DELETE'))).toBe(false);
    page.once('dialog',dialog => dialog.accept());
    await page.locator('#history-list button').last().click();
    await expect(page.locator('#chat-feed')).toBeEmpty();
    expect(requests.map(([key])=>key)).toContain('DELETE /conversations/7');
    await page.locator('#exit-study').click();
    await expect(page.locator('#entry-form')).toBeVisible();
    await expect(page.locator('#chat-feed')).toBeEmpty();
  });
  test('starting a fresh chat discards a pending response',async ({page}) => {
    await page.route(API+'/conversations',r=>r.fulfill({json:{conversation:{id:12}}}));
    let pending;
    await page.route(API+'/chat',r=>{pending=r;});
    await login(page,true);
    await page.locator('#study-prompt').fill('A slow question');
    await page.locator('#ask-button').click();
    await expect.poll(()=>Boolean(pending)).toBe(true);
    await page.locator('#study-avatar').click();
    await page.locator('#new-chat').click();
    await pending.fulfill({json:{answer:'Late reply'}});
    await expect(page.locator('#chat-feed')).toBeEmpty();
    await expect(page.locator('#ask-button')).toBeEnabled();
  });
  test('retired lesson routes and chess controls are absent',async ({page,request}) => {
    await login(page);
    await expect(page.locator('[id*=chess], a[href*="qcm.html"], a[href*=".pdf"]')).toHaveCount(0);
    for(const path of ['algo','qcm','section','fiche','flashcards','chess']) {
      expect((await request.get(BASE_URL+'/'+path+'.html')).status()).toBe(404);
    }
  });
});
