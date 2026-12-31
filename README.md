# TRESLE8 website · V5

This standalone Firebase Hosting package contains the complete marketing site. It keeps the V4 laptop and uses the original TRESLE8 screens for the 18 modules, Core Hub and Module Store. There is no build step.

## Explore the laptop

Open [Modules](http://127.0.0.1:5177/#modules) after starting the local server below. The display is a click-through preview. It does not sign into the platform, read business data or run the actions shown inside the captures.

- Select an icon in the original sidebar. The clipboard opens Quality & Compliance. The shield opens Operational Resilience. In Core Hub, select Marketplace to open the Module Store or Open Calendar to see Calendar & Tasks.
- Choose **Browse modules** or use the small expander at the top of the sidebar to search or filter all 18 modules. Core Hub and Module Store are additional system screens.
- Select **Play tour** to see the original pages in sequence. Select another screen or press Escape to stop. Use the previous and next controls, arrow keys or a horizontal swipe to move between screens.
- Scroll within the display for longer pages. **Fit whole screen** fits the complete capture. **Expand workspace** hides the surrounding website. On a phone, tap the screen to zoom, then pan to inspect it. The exit control restores the laptop.
- The product captures live in `public/assets/screenshots/`. The sidebar, colours, logo and wallpaper are part of the original images. The website picker and related module shortcuts use the dashboard PNGs in `public/assets/metallic/`. The calendar keeps the earlier email redaction.
- The transparent navigation targets are in `public/scripts/main.js` in the function `mapScreen`. Recheck the coordinates if a replacement image changes the layout or icon order. The presentation controls and tour live in `public/scripts/workspace.js` and `public/styles/workspace.css`.

## Check the release

Extract the folder and run these commands inside it with Node.js 18 or later.

```sh
node verify.mjs
node preview.mjs
```

Open [the local site](http://127.0.0.1:5177/) and press Ctrl+C when done. The verification script checks all 66 published files against their release hashes, the local links, the module catalogue, the two films and the emblem geometry. It checks the supplied release. After intentional edits, the hash check will report which files changed.

## What to test

- Scroll once, swipe vertically or use Page Down to move between sections. The heading, media window and background change in place. Use the footer controls or keyboard to go back. The Home and End keys go to the first and last section. The main menu also links directly to each view. The site honours reduced motion and keeps taller content scrollable at increased text sizes.
- The eight pieces sit inside a separate rim. Compatible devices support dragging and keyboard rotation. The site provides a transparent video or a still where WebGL is unavailable.
- Play Opening day and Five to nine. Both films have captions and a text alternative. The first film tells its story through on-screen text, animation and original instrumental music. The second uses spoken narration.
- In Platform, choose a question and try the review, cancel and confirm actions. These examples use sample data on the device. They do not contact an AI service, modify any real records or send messages.
- Explore Operations, People and Growth. Each workflow connects to three product screens. Search the 18 modules, try the category filters, open the two system screens and zoom the images.
- The calendar capture now uses a different filename and omits the personal email from the scheduling example. The other 19 images are unchanged. The Live screenshot retains the original first-name greeting. The Field Service and Warehouse & Fleet screenshots retain their original permissions notices. Consider replacing those two captures from a provisioned demo account before launch.

## Deployment

The included Firebase settings retain the original hosting headers and rewrites. Only `public/` is served. Use this as a complete standalone folder, or merge the contents of `public/` into the existing marketing site's public directory on a separate branch. When merging manually, remove the previous calendar screenshot at `assets/screenshots/personal-ops.png` and the superseded claim and signature videos and caption files under `assets/films/`. Confirm that the hosting public directory points at the new assets. Do not copy the old captures or previous patches over this release.

The existing booking destination is [the TRESLE8 demo calendar](https://app.tresle8.com/#/book/agri-pilot-demo). The demo and trial buttons use that same original address. Sign in uses [the existing application](https://app.tresle8.com/). The preview does not test live bookings. Confirm both external destinations and that the calendar is suitable for all industries before a public launch. No email address or email fallback is embedded in the site.

For a Firebase preview, use the marketing site's authorised Firebase project and a preview channel. Replace PROJECT_ID with the verified marketing project ID. Run from this folder with Firebase CLI authenticated.

```sh
firebase hosting:channel:deploy workspace-v5 --project PROJECT_ID
```

No Firebase deployment is included in the preview or verification scripts. Keep the previous Firebase Hosting release available for rollback.
