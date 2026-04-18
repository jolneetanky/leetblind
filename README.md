# LeetBlind Safari Extension

LeetBlind is a Safari-compatible Web Extension that hides LeetCode difficulty tags (`Easy`, `Medium`, `Hard`) behind a simple on/off toggle.

## What this project includes

- A Safari-compatible Web Extension source bundle in [`extension/`](/Users/jolene/repos/leetblind/extension)
- A popup toggle that turns hiding on or off
- A content script that removes difficulty badges on `leetcode.com` and `leetcode.cn`
- Setup steps for converting the extension into a Safari app extension with Xcode
- GitHub push steps for this currently blank project

## Project structure

```text
extension/
  background.js
  content.js
  manifest.json
  popup.css
  popup.html
  popup.js
```

## How it works

- The popup writes a boolean flag to `chrome.storage.local`
- The content script reads that flag and hides difficulty badges when enabled
- A `MutationObserver` keeps the page clean as LeetCode updates the DOM dynamically

## Local setup

### 1. Requirements

- macOS
- Safari
- Xcode
- Command line tools enabled for Xcode

### 2. Convert the web extension into a Safari project

From the repo root, run:

```bash
xcrun safari-web-extension-converter extension --project-location safari --app-name LeetBlind --bundle-identifier com.example.leetblind
```

This creates an Xcode project in `safari/`.

If the converter asks whether to overwrite files, answer based on your local state. In a blank project, accepting the defaults is usually fine.

### 3. Open the generated Xcode project

Open the generated project:

```bash
open safari/LeetBlind.xcodeproj
```

### 4. Configure signing

In Xcode:

1. Select the app target.
2. Open `Signing & Capabilities`.
3. Choose your Apple Team.
4. Let Xcode manage signing automatically.

You may need to adjust the bundle identifier to something unique under your Apple account.

### 5. Run the extension

In Xcode:

1. Choose the macOS app target.
2. Press `Run`.
3. The helper app will install the Safari extension.

Then in Safari:

1. Open `Safari > Settings > Extensions`.
2. Enable `LeetBlind`.
3. If Safari warns that developer extensions are disabled, enable them first:
   - Open `Safari > Settings > Advanced`
   - Turn on `Show features for web developers`
   - Open the `Develop` menu
   - Turn on `Allow Unsigned Extensions`

### 6. Test it on LeetCode

1. Open any LeetCode problem list or problem page.
2. Click the extension toolbar icon.
3. Turn `Hide difficulty tags` on.
4. Reload the tab if the page was already open before the extension was enabled.

## Development notes

- Safari uses the same source files from `extension/`
- If you change files under `extension/`, rebuild and rerun the Xcode app target
- The extension also works as a standard Web Extension structure, so it is portable to Chromium/Firefox with minor review

## Push this project to GitHub

This folder is not a Git repository yet, so initialize it first.

### 1. Initialize Git

```bash
git init
git branch -M main
```

### 2. Add files and commit

```bash
git add .
git commit -m "Add LeetBlind Safari extension scaffold"
```

### 3. Create an empty GitHub repository

Create a new repository on GitHub, for example `leetblind`.

Do not add a README on GitHub, because this repo already contains one.

### 4. Connect your local repo to GitHub

Replace `YOUR_USERNAME` with your GitHub username:

```bash
git remote add origin git@github.com:YOUR_USERNAME/leetblind.git
```

If you prefer HTTPS instead of SSH:

```bash
git remote add origin https://github.com/YOUR_USERNAME/leetblind.git
```

### 5. Push

```bash
git push -u origin main
```

## Files to edit later

- [`extension/content.js`](/Users/jolene/repos/leetblind/extension/content.js): DOM matching and hiding behavior
- [`extension/popup.js`](/Users/jolene/repos/leetblind/extension/popup.js): popup toggle behavior
- [`extension/manifest.json`](/Users/jolene/repos/leetblind/extension/manifest.json): extension metadata and permissions
