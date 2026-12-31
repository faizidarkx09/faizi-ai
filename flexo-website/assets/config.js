// Flexo site config — APK release yahan set karo, poori site update ho jayegi.
window.FLEXO_CONFIG = {
  APK_DOWNLOAD_URL: "",        // e.g. "https://github.com/OWNER/REPO/releases/download/v1.0/Flexo-Downloader-v1.0.apk"
  APK_VERSION: "1.0",
  APK_SIZE: "",                // e.g. "24 MB" — asal file se bharo
  APK_SHA256: "",
  RELEASE_PAGE_URL: "",
  SUPPORT_EMAIL: ""
};
(function(){
  var c = window.FLEXO_CONFIG;
  document.querySelectorAll('[data-download]').forEach(function(a){
    if(c.APK_DOWNLOAD_URL){ a.href = c.APK_DOWNLOAD_URL; a.setAttribute('download',''); }
  });
  document.querySelectorAll('[data-apk-status]').forEach(function(el){
    if(c.APK_DOWNLOAD_URL){ el.textContent = 'Flexo ' + c.APK_VERSION + ' for Android 7.0 and newer. Tap Download and the APK starts downloading right away — no sign-in, no waiting page.'; }
  });
  var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
  var b=document.getElementById('menuBtn'), n=document.getElementById('mainNav');
  if(b&&n){ b.addEventListener('click',function(){ var o=n.classList.toggle('open'); b.setAttribute('aria-expanded',o); }); }
})();
