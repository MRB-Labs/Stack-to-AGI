#!/usr/bin/env python3
"""Draw the image a shared link shows: the ten layers as a stack, robot on top,
and the bitmap copies of the tab icon.

The slabs and the humanoid come from assets/iso.js and the colours from
style.css, so the card matches the site. Headless Chrome (or Playwright's
Chromium) takes the 1200x630 picture that chats and social networks show.

favicon.svg is the drawing of the icon. Phones, chat apps and older browsers
ask for a bitmap instead: apple-touch-icon.png and favicon.ico, made from it.

    python3 scripts/build-social-card.py     → social-card.png, apple-touch-icon.png, favicon.ico
"""
import io, pathlib, subprocess, sys, tempfile
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
IMAGES = ROOT / 'assets' / 'images'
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


def shoot(html, w, h):
    with tempfile.TemporaryDirectory() as tmp:
        page, shot = pathlib.Path(tmp) / 'page.html', pathlib.Path(tmp) / 'shot.png'
        page.write_text(html)
        subprocess.run([str(BROWSERS[0]), '--headless', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
                        '--default-background-color=00000000', '--user-data-dir=' + tmp + '/profile', '--window-size=%d,%d' % (w, h),
                        '--virtual-time-budget=3000', '--screenshot=' + str(shot), page.as_uri()],
                       check=True, capture_output=True, timeout=60)
        data = shot.read_bytes()
    if Image.open(io.BytesIO(data)).size != (w, h):
        sys.exit('the browser did not return a %dx%d image' % (w, h))
    return data


(IMAGES / 'social-card.png').write_bytes(shoot(PAGE, 1200, 630))
svg = (IMAGES / 'favicon.svg').read_text()
icon = lambda markup: Image.open(io.BytesIO(shoot(
    '<!doctype html><style>*{margin:0}svg{display:block;width:720px;height:720px}</style>' + markup, 720, 720)))
icon(svg).convert('RGBA').save(ROOT / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
# iOS rounds the corners itself and paints transparent ones black: send a full square
icon(svg.replace(' rx="14"', '')).convert('RGB').resize((180, 180), Image.LANCZOS).save(IMAGES / 'apple-touch-icon.png', optimize=True)
for f in (IMAGES / 'social-card.png', IMAGES / 'apple-touch-icon.png', ROOT / 'favicon.ico'):
    print('%s  %.0f KB' % (f.relative_to(ROOT), f.stat().st_size / 1024))
