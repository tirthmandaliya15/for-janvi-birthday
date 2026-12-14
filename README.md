# For Janvi — Birthday Surprise Website 💗

A mobile-friendly React + Vite birthday experience with an animated gift, birthday cake, 30-photo memory gallery, secret messages, personal letter, music control and final reveal.

## 1) Requirements
- Node.js LTS installed
- VS Code (recommended)
- Internet connection for Google Fonts (the site still works without them)

Check Node and npm:
```bash
node -v
npm -v
```

## 2) Run locally
Open this folder in VS Code, then run:
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## 3) Add Janvi's photos
Put your own photos in `public/photos/` and name them exactly:
- photo-01.jpg
- photo-02.jpg
- ...
- photo-30.jpg

JPG is expected by default. If your photos are PNG or WEBP, either convert them to JPG or update the `src` extension in `src/App.jsx`.

Tips:
- Use photos you have permission to share.
- Crop/resize very large photos before uploading so the site loads quickly.
- Keep the original private photos backed up.
- Captions are in `src/config.js`, in the `memories` array.

## 4) Add background music
Add a music file you own or are licensed to use at:
`public/music/our-song.mp3`

The music starts only after the visitor taps the welcome button because browsers block autoplay with sound. The visitor can toggle music using the top-right control.

## 5) Personalize the page
Edit `src/config.js`:
- `recipientName`: Janvi
- `senderName`: replace with your name or preferred sign-off
- `welcomeLine`: change the welcome sentence
- `letterParagraphs`: rewrite the letter in your own words
- `memories`: replace captions to match the photos
- `hiddenMessages`: add your own secret notes

The page intentionally avoids assuming your exact relationship story. Make the words genuinely yours.

## 6) Test the production build
```bash
npm run build
npm run preview
```
Vite creates the production site in `dist/`.

## 7) Deploy free on Vercel
1. Create a GitHub repository and push this project.
2. Sign in at https://vercel.com/ with GitHub.
3. Choose **Add New → Project**, import the repository.
4. Framework preset: **Vite** (usually detected automatically).
5. Build command: `npm run build`
6. Output directory: `dist`
7. Click **Deploy**.

After deployment, Vercel gives you a shareable HTTPS URL. Every push to the connected branch triggers a new deployment.

## 8) Important privacy note
A private GitHub repository does not make files on a public website private. Anyone who can access the published website may be able to view/download its photo assets. Only upload photos that Janvi would be comfortable having on a shareable webpage. Avoid intimate, sensitive, or confidential images. Do not put passwords or secret API keys in frontend code.

## Project structure
```text
for-janvi-birthday/
├── public/
│   ├── photos/       # Add photo-01.jpg ... photo-30.jpg
│   └── music/        # Add our-song.mp3
├── src/
│   ├── App.jsx
│   ├── config.js     # Personalize names, letter and captions
│   ├── main.jsx
│   └── style.css
├── index.html
├── package.json
└── vite.config.js
```
