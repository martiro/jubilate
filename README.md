<img src="logo.svg" alt="" width="96" align="right">

# Jubilate

*Your song list, ready to play.*

Jubilate is an app to organise the songs for celebrations, or for any event where you need a list of tracks to start at the right moment: a Mass, a wedding, a vigil, a school play, a group party.

All you need is a smartphone (or a tablet) and a speaker, Bluetooth is fine. You prepare the sequence calmly at home, choosing a song for each moment. During the event you get a grid of big buttons, one per moment. One tap starts the song, another stops it with a fade-out. No last-minute searching, no playlists to scroll through.

> These instructions are available in English (this file) and Italian ([LEGGIMI.md](LEGGIMI.md)).

## What it does

**Prepare**
- One running order per celebration, with the moments you want (Entrance, Offertory, Communion, Recessional… rename, move or add them).
- Duplicate a setlist to reuse it next time; favourites ⭐ and recent ones always at hand.
- Hymn number from the parish songbook, so whoever leads can announce it to the congregation.

**Play**
- Big buttons designed for use in church; songs already played stand apart from those still to come.
- Instant start, stop with fade-out, a large master volume at the bottom and per-song volume.
- Simple or advanced player (pause, skip back and forward a few seconds, restart).
- Full-screen church mode and screen kept on.
- Works offline too: the songs are stored on the phone.

**Manage songs**
- Load them from the phone, or with "Share → Jubilate" from other apps.
- Shared library on Google Drive or on the parish NAS: one tap on Sync and every device has the same songs.
- Subfolders named after the moments (e.g. "Communion") to suggest the right songs straight away.

**Share and back up**
- Send the running order to whoever will play: the sequence only, or with the songs inside.
- Configuration backup (light) or full backup (with audio), to move to a new phone.

**For everyone**
- In Italian 🇮🇹, English 🇬🇧, Spanish 🇪🇸, German 🇩🇪 and French 🇫🇷: on first launch it uses the phone's language, then you can change it in **Settings → Language**.
- No cookies, no account, no data on servers: everything stays on the device.

## How to install it

1. Open **https://jubilate.pages.dev/** in **Chrome** on your Android phone or tablet.
2. Go to **Settings** and, at the top, press **📲 Install the app on this device**: Jubilate will appear among your apps, like the others.
   If the button isn't there, the app tells you what to do: usually choose **Install app** (or "Add to Home screen") from Chrome's ⋮ menu; on iPhone and iPad, in Safari, Share → "Add to Home Screen".
3. Open the app from its icon, go to **Settings** and press "Request persistent storage". From then on it also works **offline**.

There is nothing to install on a server. It also works on iPhone and computers, but it is designed and tested mainly on Android.
If you want a copy of your own (for example on the parish website or NAS, or locally on your computer), see "Installing your own copy" further down. The source code is on GitHub: https://github.com/martiro/jubilate

> **Did you install the app from https://jubilate.netlify.app/?** That address no longer receives updates. Make a **full backup** with "Save" (Settings → Backup), install the app from the new address and import the backup: for the phone they are two different apps, and songs and setlists don't move over by themselves.

### First launch

On first opening, an **introduction** to the app appears together with the **notice on the use of songs** (see "Disclaimer"):
to continue you must tick "I have read and accept these terms".
Right after that the app offers a **step-by-step guide**: an animated cursor shows where to tap while a box explains each step
(loading songs, preparing a setlist, using it in church, making a backup). In a couple of minutes you load your first songs and prepare your first setlist.
You can restart the guide at any time with the **? Guide** button at the top, or from **Settings → About**,
where you can also reread the introduction and the notice.

## Using it

- **Songs**: add audio files (MP3/M4A) by hand or sync them from the NAS (see below). Until you have songs of your own you can create 3 test songs; the button disappears once you add your first real song. For each one, enter the **hymn number from the church hymnal**, which appears on the button and in the song picker, and note the source and licence.
- **Setlists**: choose or create the setlist and assign a song to each moment you want to accompany with music. Each setlist has a free **name or description** (add the date there if needed, e.g. "Sunday 21 December, 4th of Advent").
  Tapping a moment's song opens the same pop-up list used for setlists, with search. If the library has **subfolders named after the moments**, the songs from the matching folder come first, then unclassified ones, then those from other folders (see "Subfolders per moment").
  Use the **star ☆** next to the list to mark the setlists you reuse often as **favourites**: they appear at the top, with ★, both in Setlists and in Play.
  The list of setlists is split into three groups: **★ Favourites**, **Recent** (the last 3 modified) and **Other setlists** (alphabetical).
  **New setlist** and **Duplicate** (creates a copy to edit) are always at hand. The **⋯** button opens the other actions on the open setlist:
  **Export** and **Import** (see "Passing the running order to whoever plays") and **Delete**, which asks for confirmation and removes the setlist (the songs stay). If it was the only one, a new empty one is created.
- **Play**: one button per song. One tap starts it, another tap stops it with a fade-out.
  If you tap another button while a song is playing, the current one fades out and the new one starts. STOP stops everything.
  Songs already played turn dark, with a dashed border; the next song to play has a gold border.
  The ↺ button ("Start over"), right after the setlist picker, marks them all as not yet played. While a song is playing (or paused) it is disabled: it is enabled again after STOP or when the song ends.
- **Simple or advanced player**: the **simple** player shows only volume and STOP at the bottom. The **advanced** one adds a row with restart song ⏮, back and forward a few seconds (5, 10, 15 or 30, set in Settings) and pause/resume. While paused, tapping the song's card resumes it.
  Switch between them with the arrow button at the bottom left; in **Settings → Player on the Play screen** choose which one opens by default.
- **Volume**: at the bottom of the Play screen, next to STOP, there is a big volume slider for the songs (100% matches the volume set on the phone). It can be hidden in **Settings**.
- **Language**: in Settings choose Italian, English, Spanish, German or French. On first launch the app uses the phone's language. Switching language also translates the names of the moments of the Mass, except those you renamed yourself.
- **Screen always on**: on the Play screen the phone doesn't go to sleep (in Settings you can extend this to the whole app or turn it off).
- **Church mode**: the four-arrow button ⛶ next to ↺ hides the header and menus, leaving only the setlist, the buttons, volume and STOP. To exit, tap the same button (now with arrows pointing inwards) or the phone's Back button.
  It doesn't use the browser's full screen, so Chrome shows no notice; in the installed app there is no browser bar anyway.

## Adding songs with "Share"

With the app **installed** on the home screen, Jubilate appears in Android's **Share** menu.
- From WhatsApp (an audio sent by the choir director), Downloads, Drive or the file manager: **Share → Jubilate**.
  The song goes straight into **Songs**; if the file is named e.g. `128 - Holy God We Praise Thy Name.mp3`, number and title are read from the name.
- If you share a **link** (for example from YouTube), Jubilate does not download the audio: YouTube's terms don't allow it.
  Instead it offers to save it as the **reference link** of one of your songs.
- Each song has a **Reference link** field where you can paste a video or the publisher's page; the ↗ button opens it with one tap (handy for the choir to learn the song).
- It only works with the app installed, on Android with Chrome. If you installed it before this feature and Jubilate doesn't appear in the Share menu, uninstall and reinstall it.

## Main library on the NAS

You can keep the songs in a NAS folder and use it as the main library.
In **Songs → Main library**, **NAS** tab, enter the folder address and press **Sync** (a bar shows the download progress):
the app copies new or changed songs to the phone. In church it always plays the copy on the phone,
so no network is needed during Mass.

**File names** (for NAS, Google Drive and "Share"): first the hymn number (digits, optionally followed by a letter: `128`, `128b`), then a separator (` - `, ` – `, `.`, `)` or just a space), then the title. Underscores become spaces. Extensions: mp3, m4a, aac, ogg, opus, wav, flac.

| File name | Number | Title |
|---|---|---|
| `128 - Holy God We Praise Thy Name.mp3` | 128 | Holy God We Praise Thy Name |
| `45. Amazing Grace.m4a` | 45 | Amazing Grace |
| `212b) Sanctus.mp3` | 212b | Sanctus |
| `Ave Maria.mp3` | (empty) | Ave Maria |

**Subfolders per moment** (NAS and Google Drive): you can pre-classify songs by putting them in subfolders named after the moments, e.g. `Ingresso/`, `Comunione/`, `Canto finale/` (or `Entrance/`, `Communion/`…). Matching ignores case and accents and also accepts parts of the name: `Entrance songs` matches "Entrance". Moment names in any app language and the names you renamed are all accepted. Only one level of subfolders is read. When you choose the song for a moment, the app offers:
1. songs from the folder matching the moment;
2. unclassified songs (directly in the main folder);
3. songs from other folders, with the folder name next to them.

In **Songs**, each song card shows the folder it came from (📁).

**What happens when you sync**
- New songs are downloaded.
- A file replaced on the NAS with the same name is downloaded again. The song stays assigned to its setlists.
- Titles and numbers edited by hand on the phone are kept, until you also change them on the NAS.
- Songs removed from the NAS are flagged and you remove them with one button. Nothing disappears on its own.

### The file list

The app finds the songs in two ways:
- **folder listing** generated by the server (directory listing / autoindex). On Apache you need `Options +Indexes`,
  on nginx `autoindex on;`;
- a **`canti.json` file** in the folder, if the server doesn't show the listing. Create it with the included script:
  `python3 crea-canti-json.py /volume1/web/jubilate/canti`. Run it again whenever you add songs.
  You can also write the licence of each song into the file by hand. The script also includes first-level subfolders
  (`"file": "Comunione/45 - Pane di vita.mp3"`, `"cartella": "Comunione"`).

### Using the published app with songs on the NAS

This works, but the NAS must allow the app to read the files with CORS headers, e.g. on nginx:

```
add_header Access-Control-Allow-Origin "https://jubilate.pages.dev";
add_header Access-Control-Expose-Headers "ETag, Last-Modified, Content-Length";
```

In this case avoid a password on the NAS and use a folder address that is hard to guess.
In any case the address must be **https**: from an https app, Chrome doesn't download files from `http://` addresses.
If you'd rather not touch the CORS configuration, install a copy of the app on the same NAS (see below).

## Main library on Google Drive

Instead of a NAS you can keep the songs in a **Google Drive** folder. It works like the NAS: **Sync** copies the songs to the phone, and no network is needed in church.
The app uses the official Google Drive API, which requires a free **API key** (a web page can't read Drive folders directly).

**1. Share the folder**: in Drive, right-click the folder → Share → General access: **Anyone with the link**, role **Viewer**.

**2. Create the API key** (once, from a PC):
1. Go to https://console.cloud.google.com and create a project, e.g. "Jubilate".
2. Menu ☰ → **APIs & Services → Library** → search **Google Drive API** → **Enable**.
3. **APIs & Services → Credentials → Create credentials → API key**. Copy the key (it starts with `AIza…`).
4. Open the new key and restrict it:
   - *Application restrictions*: **Websites**, add `https://jubilate.pages.dev/*` (and your own copy's address, if you have one);
   - *API restrictions*: **Restrict key** → select only **Google Drive API**. Save.

**3. In the app**: in **Songs → Main library**, **Google Drive** tab, paste the folder link and the API key, then press **Sync**. A bar shows the download progress.
The two tabs (Google Drive and NAS) each have their own fields and explanation; syncing uses the library of the open tab.

**Protected settings**: after the first successful Sync (or after "Save") link and key are **locked**; if the sync fails they stay editable so you can fix them: the fields turn dashed, can't be changed by mistake and the key is shown masked. To change them tap **🔒 Edit**, then **Save** or **Cancel** to go back to the previous values. These buttons sit on the same row as **Sync**. Link and key can be included in the **backups** if you choose so when exporting: importing one on a phone that doesn't have them recovers them (see "Backup").

Notes:
- Files in the folder and in its first-level subfolders are read (see "Subfolders per moment"). Names follow the "File names" rules; you can also put a `canti.json` in the same folder.
- With the restrictions in step 4 the key only works from the app and only reads public files: it gives no access to the rest of your Drive.
- If something goes wrong, the app shows Google's message (e.g. invalid key, API not enabled, folder not shared).

## Passing the running order to whoever plays

If the celebrant prepares and someone else plays: in **Setlists** → **⋯** → **Export**. The app asks what to put in the file:
- **Running order only**: a small file with the moments and the song details (number, title, licence, volume) but no audio.
  Fine if the recipient already has the same songs, e.g. because they sync from the same Drive or NAS library.
- **Running order with songs**: also contains the audio of the chosen songs and works on any phone.

Then **Send…** shares it via WhatsApp, email or other apps, **Save** puts it in Downloads. The recipient opens it with **⋯ → Import**.
Chrome on Android only lets apps share some file types, so with **Send…** the file goes out with an extra `.txt` (e.g. `Domenica.jubilate.txt`); when saved it is called `Domenica.jubilate`: that's expected, the app still recognises it.
The file keeps name or description, favourite star, moments and, for each song, hymn number, source/licence, reference link, volume and library link.
The imported setlist appears under **Recent**. With "Running order only", songs the phone doesn't have yet are marked **(to download)** and arrive with the next **Sync**; songs that can't be found are reported.
Files created with earlier versions (with a date) can still be imported: the date is added to the name.
Only setlists are imported here: backups are imported from Settings.

## Where the data is kept

Songs and running orders are stored **only on the device**, in the browser's database.
They are not uploaded to any server, not even when using the published app. If you uninstall the app or clear Chrome's data, they are lost:
that's what the backups are for.

**Privacy and cookies.** The app uses no cookies and no profiling, so it shows no banner. To count visits anonymously and in aggregate, the published site uses Cloudflare Web Analytics, which stores nothing on the device (no cookies, no localStorage) and does not identify users. The same notice is in **Settings → About**.

## Backup

**Settings → Backup** offers two kinds of backup. For each one choose **Send…** (Drive, email, other apps) or **Save** (to Downloads).
- **Configuration backup** (`jubilate-configurazione-YYYY-MM-DD.jubilate`, a few KB): setlists with favourites, settings and song details
  (number, title, licence, volume, reference link, library link), **without audio**. After importing it, the songs are downloaded again from the library with **Sync** and go back to their place in the setlists.
  Songs added by hand, not from a library, can't be recovered this way: for those you need the full backup.
- **Full backup** (`jubilate-backup-YYYY-MM-DD.jubilate`): the same plus the audio of every song. Use it for a new phone or if you have no library.

All Jubilate files use the `.jubilate` extension. With **Send…** they go out with an extra `.txt` (e.g. `jubilate-backup-YYYY-MM-DD.jubilate.txt`), because Chrome on Android only shares some file types: importing still recognises them, as well as files from earlier versions (`.canti.json`, `.cantibackup`).

**Library links and API key.** If you set up Google Drive or the NAS, the app asks whether to include them in the backup (the box starts unticked).
The links and the key open your library: whoever receives the file can download every song in the folder and use your Google key.
Include them if the backup is for you or for someone in your parish using the same library; if you send it to another parish, leave the box unticked and they will connect their own library.

**Import backup** recognises the file type, shows what it contains and asks how to proceed:
- **Merge** (default): adds what is missing and updates the setlists already there. The phone keeps its settings; links and key are taken from the backup only if missing on the phone.
- **Replace everything**: with a full backup it deletes songs and setlists and also restores the settings; with a configuration backup it deletes the setlists and restores the settings, but the songs already on the phone stay.
  If the backup has no links or key, the phone keeps its own.

The page shows the date of the last backup and how many songs are still to download: make one whenever you change something important.

## Installing your own copy (optional)

The app is just a few static files and doesn't need any special server: to install it on Android all you need is an **https** address.
Download the files from the GitHub repository ("Code → Download ZIP") and choose one of these options.

**On a free website**
- **Cloudflare Pages** (used for https://jubilate.pages.dev/): connect the GitHub repository, with no build command and the root folder as output folder. It updates itself on every change.
- **GitHub Pages**: in the repository, Settings → Pages → "Deploy from a branch", branch `main`, root folder.
- **Netlify Drop**: go to https://app.netlify.com/drop and drag the folder in. Mind the free plan's limits.

**On the parish NAS** (recommended if you keep the songs there too)
1. Enable the NAS web server with **https**. On Synology: Web Station, then DDNS and a Let's Encrypt certificate from the Control Panel.
   On QNAP: Web Server, then myQNAPcloud and a certificate.
2. Copy the app files into a folder of the website, e.g. `jubilate/`, and the songs into a subfolder `jubilate/canti/`.
3. On the phone open `https://your-nas.address/jubilate/`, install the app and in **Songs → Main library → NAS** simply enter `canti/`.

With the app and the songs on the same address no further configuration is needed. If the NAS website is password-protected,
Chrome asks for the password when the app opens.

**Locally on your computer** (to try it or modify it)
From the files folder start a small server, e.g. `python3 -m http.server 8000`, and open `http://localhost:8000` in the browser.
On `localhost` the app works fully, including installing it as an app. To use it from a phone, however, you need an https address.

### Updating your own copy

Replace the files on the website. The next time the app is opened with a connection, it updates itself.
To force the update, increase the version number: `VER` and `VDATE` in `index.html` and the same number in `V` in `sw.js` (e.g. `jubilate-1.12` → `jubilate-1.13`).

**Which version do I have?** **Settings → About**, at the top of the page, shows the installed version and its date. The app checks by itself whether the website has a newer one and, if so, shows an **Update** button.

## Copyright

Playing recorded music in public may require licences, even for older hymns (the recording has its own rights).
Use the "source / licence" field for each song and check the rules that apply in your country and diocese.

## Disclaimer

The app is only a tool for playing audio files loaded by the user: it contains and distributes no music.
Users alone are responsible for holding the rights needed to play the loaded songs in public,
both the copyright on the songs and the rights on the recordings.
The author of the app is not liable for any use of the app to play songs without the necessary rights.
The app is provided "as is", without warranty (see also the MIT licence in the `LICENSE` file).
Users must accept the same notice on the app's first launch, and it is repeated in the Songs section.
