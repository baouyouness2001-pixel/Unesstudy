# Firebase Web API key security

The Firebase Web API key in `js/config.js` is a browser configuration identifier, not a server secret. Firebase documents that Firebase-provisioned web keys are public by design. Do not replace it with a fake value or move it into a frontend environment variable: static GitHub Pages code cannot keep browser configuration secret.

## Required owner-side check

This setting must be verified in Google Cloud Console; it cannot be safely enforced by changing this repository alone.

1. Open the Google Cloud project **unesstudy** and go to **APIs & Services → Credentials**.
2. Open the API key used by the Firebase web app (the key shown as `apiKey` in `js/config.js`).
3. Under **Application restrictions**, choose **Websites** and allow only the production site:
   - `https://baouyouness2001-pixel.github.io/*`
   - Add localhost only if local development is actually required.
4. Under **API restrictions**, keep only the Firebase APIs required by the Firebase products in use. Firebase Authentication requires the **Identity Toolkit API** (`identitytoolkit.googleapis.com`) and **Token Service API** (`securetoken.googleapis.com`). Do not remove Firebase-managed required APIs without testing sign-in first.
5. Confirm that **Generative Language API / Gemini Developer API is NOT allowed** on this public Firebase browser key. Gemini credentials must remain server-side in Cloudflare Worker secrets.
6. Save, then test Google sign-in and returning-user authentication on the production site.

Firebase's guidance: Firebase web API keys identify the project/app and are public by design; authorization is enforced separately. Use Firebase-only API restrictions and never expose a Gemini Developer API key in client code.

## Important

- Do not rotate or delete the current Firebase key as a first step; doing so can break Google sign-in.
- Do not paste any secret key, Firebase ID token, or Cloudflare secret into GitHub issues or this repository.
- This repository cannot verify the live Google Cloud key restrictions. Record the Console check separately after it is completed.
