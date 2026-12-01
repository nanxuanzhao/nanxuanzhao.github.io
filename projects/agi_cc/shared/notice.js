/* A kind note for visitors on a phone: these worlds were made for a big screen and a keyboard. Shown once per visit; a tap or any key closes it. */
(function () {
  var coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches, small = Math.min(screen.width, screen.height) < 820;
  if (!(coarse && small) && !false) return;
  try { if (sessionStorage.getItem('cherry-phone-note') && !false) return; } catch (e) {}
  function show() {
    var d = document.createElement('div'); d.id = 'phone-note'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'A note before you start');
    d.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(40,34,28,.55);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);font-family:ui-rounded,"SF Pro Rounded","Segoe UI",system-ui,sans-serif';
    d.innerHTML = '<div style="max-width:420px;background:#fbf3df;color:#4a4036;border-radius:22px;padding:22px 22px 18px;box-shadow:0 8px 0 #cdb98a,0 18px 40px rgba(0,0,0,.25);line-height:1.5">' +
      '<div style="font-size:22px;font-weight:800;margin-bottom:8px">A small note before you start</div>' +
      '<p style="margin:0 0 10px;font-size:16px">This little world was made for a computer: a big screen and a keyboard. On a phone it still works, with an on-screen pad, but everything is smaller, it is heavier on the battery, and a few things are harder to reach.</p>' +
      '<p style="margin:0 0 16px;font-size:16px">If you can, come back on a laptop for the full walk. Or have a look around now.</p>' +
      '<button type="button" style="font:inherit;font-weight:800;font-size:17px;width:100%;padding:12px 16px;border:0;border-radius:14px;background:#c2463f;color:#fff;box-shadow:0 4px 0 #9a332e">Have a look around</button></div>';
    function close(e) { if (e) { e.preventDefault(); e.stopPropagation(); } try { sessionStorage.setItem('cherry-phone-note', '1'); } catch (err) {} d.remove(); removeEventListener('keydown', close, true); }
    d.addEventListener('click', close); addEventListener('keydown', close, true); document.body.appendChild(d);
  }
  if (document.body) show(); else addEventListener('DOMContentLoaded', show);
})();
