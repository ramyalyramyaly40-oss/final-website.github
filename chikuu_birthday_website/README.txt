CHIKUU MULTI-PAGE BIRTHDAY WEBSITE
=================================

WHAT'S INCLUDED
- Separate browser pages: welcome, 7-question friendship challenge, first 3 photos,
  video, remaining 4 photos, final message.
- The challenge begins after the welcome page. Wrong answers show a crying emoji;
  correct answers unlock the next question with a flying heart. The song continues
  between question pages.
- Photo frames shaped like hearts.
- Lily-flower themed background decorations.
- Messages appear one character/step at a time (no seconds counter is displayed).
- Background music continues without stopping while moving between pages in the
  same tab when using the local server launcher.
- Responsive layout sized for laptop screens and smaller screens.

IMPORTANT BROWSER AUDIO NOTE
The welcome page attempts to start the music automatically. Browsers may block
unrequested sound, so if it does not start, click "Start Chikuu's Friendship
Challenge" or the music button once. Music then continues between pages in the same
tab, including while the video plays. Keep the same tab/session open while navigating.

ADD YOUR OWN MEDIA
1. Put your 7 photos in assets and name them exactly:
   photo1.jpg, photo2.jpg, photo3.jpg, photo4.jpeg, photo5.jpg, photo6.jpg, photo7.jpg
2. The video page uses the included file:
   WhatsApp Video 2026-12-05 at 22.12.12.mp4
   Replace that file to use a different video, keeping the same name.
3. Put an MP3 you are allowed to use in assets and name it:
   ennunu _bekagide.mp3.mpeg

If your photos are PNG, either convert them to JPG or change the filenames in
js/site.js. The included site displays friendly placeholders until you add media.

RUN THE WEBSITE
1. Install Python 3 if it is not already installed.
2. Extract this folder.
3. Double-click start_website.bat.
4. Chrome will open automatically at the working local address.
5. Keep the opened command window running while viewing the website.
6. Close the command window or press Ctrl+C to stop the website.

Use the local server launcher for seamless page changes and uninterrupted music.
Opening index.html directly still works, but the browser must reload each page,
so the music may briefly stop during navigation.

PERSONALIZE
- Edit the message text in js/site.js (the MESSAGES object).
- Edit the page headings in the HTML files.
- Replace the sample photos/video/audio with your own files.
