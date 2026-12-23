#!/usr/bin/env python3
"""Draw the image a shared link shows: the ten layers as a stack, robot on top.

The slabs and the humanoid come from assets/iso.js and the colours from
style.css, so the card matches the site. Headless Chrome (or Playwright's
Chromium) takes the 1200x630 picture that chats and social networks show.

    python3 scripts/build-social-card.py     → assets/images/social-card.png
"""
import pathlib, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'assets' / 'images' / 'social-card.png'
HOME = pathlib.Path.home()
BROWSERS = [*pathlib.Path('/Applications').glob('Google Chrome.app/Contents/MacOS/Google Chrome'),
            *sorted(HOME.glob('Library/Caches/ms-playwright/chromium-*/*/Chromium.app/Contents/MacOS/Chromium'))]

# the drawing kit is private to iso.js: open it for this page only
ISO = (ROOT / 'assets' / 'iso.js').read_text()
HOOK = 'window.ISO={'
if ISO.count(HOOK) != 1:
    sys.exit('assets/iso.js no longer has one "%s"; update this script' % HOOK)
ISO = ISO.replace(HOOK, 'window.KIT={kit,humanoid};\n' + HOOK)

PAGE = '''<!doctype html><html lang="en" data-theme="dark"><meta charset="utf-8"><style>%s
html,body{margin:0;padding:0;overflow:hidden}
.share{position:relative;width:1200px;height:630px;overflow:hidden;font-family:var(--f);--surface:#0a1724;
  background:radial-gradient(900px 600px at 70%% 45%%,#0d2236,#05101B 75%%)}
.share div{position:absolute;left:60px;top:190px;color:var(--ink2);font-size:35px;line-height:1.25;text-align:left}
.share b{display:block;margin-bottom:20px;font-size:80px;line-height:1;font-weight:700;letter-spacing:-.035em;white-space:nowrap;color:var(--ink)}
.share span{display:block;margin-top:30px;font-size:27px;font-weight:600;color:var(--accent)}
.share svg{position:absolute;right:24px;top:24px;width:auto;height:582px}
.share text{font:600 18.5px var(--f);fill:var(--c)}
</style><body><div class="share"><div><b>Stack to AGI</b>Following AI from energy<br>to intelligence<span>stacktoagi.com</span></div></div>
<script>%s</script><script>(function(){
  const names=['Energy','Materials','Semiconductors','Compute','Data centres','Data','Models','Agents','Connectivity','Embodied AI'];
  const k=KIT.kit(), W=7.6, step=1.75; let o='';
  names.forEach((name,i)=>{const z=i*step, slab=k.box(0,0,z,W,W,.6), p=k.pt(W,0,z+.3);
    o+=`<g style="--c:var(--l${i+1})">${slab}<path d="M${p[0]+6} ${p[1]} h24"/><text x="${p[0]+38}" y="${p[1]}" dy=".35em">${name}</text></g>`;});
  const top=9*step+.6;
  o+=`<g style="--c:var(--l10)">${KIT.humanoid(k,W/2,W/2,top,1.7)}</g>`; k.pt(W/2,W/2,top+4.2);
  /* the names run past the frame the kit measured */
  document.querySelector('.share').insertAdjacentHTML('beforeend',
    k.svg(o,'',4).replace(/(viewBox="\\S+ \\S+ )(\\S+)/,(m,a,w)=>a+(+w+178)));
})()</script>''' % ((ROOT / 'style.css').read_text(), ISO)

if not BROWSERS:
    sys.exit('needs Google Chrome, or Playwright\'s Chromium')
with tempfile.TemporaryDirectory() as tmp:
    page = pathlib.Path(tmp) / 'card.html'
    page.write_text(PAGE)
    shot = pathlib.Path(tmp) / 'card.png'
    subprocess.run([str(BROWSERS[0]), '--headless', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
                    '--user-data-dir=' + tmp + '/profile', '--window-size=1200,630', '--virtual-time-budget=3000',
                    '--screenshot=' + str(shot), page.as_uri()], check=True, capture_output=True, timeout=60)
    data = shot.read_bytes()
if (int.from_bytes(data[16:20], 'big'), int.from_bytes(data[20:24], 'big')) != (1200, 630):
    sys.exit('the browser did not return a 1200x630 image')
OUT.write_bytes(data)
print('%s  1200x630  %.0f KB' % (OUT.relative_to(ROOT), len(data) / 1024))
