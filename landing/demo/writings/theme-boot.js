// Runs in <head> before first paint. A file, not inline <script>s, so
// production's Content-Security-Policy (public/_headers: script-src 'self'
// plus hashes for the main app's own) allows it without new hashes.

// iOS Safari zooms in when a field under 16px takes focus (a margin note's
// text, a caption) and stays zoomed. On iOS, maximum-scale only stops that
// automatic zoom: pinch-zoom still works there. Android honours maximum-scale
// as a pinch lock and never auto-zooms, so it keeps the plain tag.
;(function () {
  try {
    var ua = navigator.userAgent || ''
    var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
    if (!ios) return
    var meta = document.querySelector('meta[name="viewport"]')
    if (meta) meta.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1, viewport-fit=cover')
  } catch (e) {
    /* leave the viewport as it is */
  }
})();

// Dark mode before first paint, so a dark-mode reader never sees a light
// flash. Same key and system fallback as lib/theme.tsx and the main app.
;(function () {
  try {
    var stored = localStorage.getItem('burrow-theme')
    var dark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
    if (dark) {
      document.documentElement.classList.add('dark')
      var meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', '#1A1210')
    }
  } catch (e) {
    /* storage unavailable: light */
  }
})();

// Which key the nav's search hint names (components/BurrowNav.tsx): the main
// app's rule (SearchOverlay), as classes so the hint is right before React runs.
;(function () {
  try {
    var ua = navigator.userAgent || ''
    if (/Mobi|Android|iPhone|iPad/i.test(ua)) document.documentElement.classList.add('wr-touch')
    else if (/Mac|iPhone|iPad|iPod/i.test(ua)) document.documentElement.classList.add('wr-mac')
  } catch (e) {
    /* the hint says Ctrl */
  }
})();

// A member opening the Writings list from the app sees the list's frame
// (index.html's #wr-boot: Burrow's bar and the heading) from the first paint,
// instead of a blank page until the script has loaded. Only on the list
// itself, and only where someone is signed in on this device: a reader of a
// public piece, or anyone on their way to sign in, gets the page as before.
;(function () {
  try {
    var base = new URL('.', document.currentScript.src).pathname
    var path = location.pathname
    if (path !== base && path + '/' !== base) return
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i) || ''
      // supabase-js's session key, shared with the main app (lib/offline/authPeek.ts).
      if (/^sb-.+-auth-token$/.test(key) && /"refresh_token"/.test(localStorage.getItem(key) || '')) {
        document.documentElement.classList.add('wr-boot-index')
        return
      }
    }
  } catch (e) {
    /* storage unavailable: no frame, the page loads as before */
  }
})();
