# Chetan V — Portfolio Website (with a built-in editor)

A fast static portfolio site (plain HTML, CSS, JavaScript) with an **admin page at `/admin`** where you edit text, upload videos and photos, and add more videos using simple forms. Every time you press **Publish**, the live site updates by itself in about a minute.

```
chetan-portfolio/
├── index.html            Page
├── css/style.css         Styling
├── js/main.js            Builds the page from content/site.json
├── content/site.json     Your content (the admin page edits this for you)
├── admin/
│   ├── index.html        The editor (Decap CMS)
│   └── config.yml        ✏️ Change ONE line here (your GitHub repo)
├── assets/uploads/       Videos and images you upload in the editor
└── favicon.svg, robots.txt, .nojekyll, .gitignore
```

Dependencies: none to install. The site loads Google Fonts, and the admin page loads Decap CMS from unpkg.com, both over the internet.

---

## One-time setup (about 20–30 minutes)

You need two free accounts: **GitHub** and **Netlify**.

### Step 1: Put the project on GitHub
1. Unzip this project.
2. On github.com click **New repository**. Name it, for example, `chetan-portfolio`. Keep it Public or Private, either works.
3. Click **uploading an existing file**, drag in everything from the unzipped folder (including the `admin`, `css`, `js`, `content`, `assets` folders), and click **Commit changes**.
   Tip: if folders don't upload by drag-and-drop, use GitHub Desktop.

### Step 2: Tell the editor which repository to use
On GitHub open `admin/config.yml`, click the pencil icon and change this line to your own details:
```
repo: YOUR-GITHUB-USERNAME/YOUR-REPOSITORY-NAME
```
Example: `repo: chetanv/chetan-portfolio`. Commit the change.

### Step 3: Publish the site on Netlify
1. On app.netlify.com choose **Add new project → Import an existing project → GitHub** and pick your repository.
2. Leave the build settings empty (no build command, publish directory `.` or blank) and click **Deploy**.
3. Netlify gives you a link like `https://something.netlify.app`. Your site is live.

### Step 4: Allow yourself to log in to the editor
1. On GitHub go to **Settings → Developer settings → OAuth Apps → New OAuth App**.
   - Homepage URL: your Netlify link (for example `https://something.netlify.app`)
   - Authorization callback URL: `https://api.netlify.com/auth/done`
   Click **Register application**, then **Generate a new client secret**. Keep the Client ID and secret open.
2. In Netlify open your project → **Project configuration → Access & security → OAuth → Authentication providers → Install provider → GitHub**. Paste the Client ID and the secret, then **Install**.
   (Netlify sometimes renames menus. If you can't find it, search Netlify's docs for "authentication providers".)

### Step 5: Use the editor
1. Go to `https://your-site.netlify.app/admin` and click **Login with GitHub**.
2. Open **Website → All website content**. Edit text, upload your portrait, videos and thumbnails, use **Add Video** to add more videos in any section, then click **Publish → Publish now**.
3. Wait about a minute and refresh your site. The changes are live.

Only GitHub accounts with write access to the repository can log in, so visitors cannot edit your site.

---

## Tips

- **Video size:** upload short previews (10–30 seconds) as H.264 MP4, ideally under 50 MB each (GitHub allows up to 100 MB per file). For long films, paste a YouTube / Vimeo / Drive link in **Full video link**. Compress with:
  `ffmpeg -i input.mov -vf "scale=-2:1080" -c:v libx264 -crf 24 -preset slow -an -movflags +faststart output.mp4`
- **Thumbnails:** use 16:10 images for wide cards, 9:16 for Short-form. The editor has no "pick a frame" tool, so take a screenshot of the frame you want and upload it.
- **Short-form row:** extra shorts appear to the right, with an arrow to scroll.
- **Your own domain:** in Netlify go to **Domain management → Add a domain** and follow the DNS steps. Then update the Homepage URL in your GitHub OAuth app to the new domain.
- **Preview on your computer:** run `python3 -m http.server 8000` inside the folder and open http://localhost:8000. (Opening index.html by double-click will not load the content.)
- **Other hosts:** the site is plain static files, so it also runs on Cloudflare Pages, GitHub Pages or any web host. The `/admin` login with GitHub needs Netlify's login helper, or your own OAuth proxy, so Netlify is the simplest choice.
