"""Build offline HTML and optional Windows launcher."""
from pathlib import Path
import base64, sys, subprocess
src = Path(__file__).resolve().parent / 'src'
def read(path):
    return (src / path).read_text(encoding='utf8')
font = base64.b64encode((src/'Nunito_700Bold.ttf').read_bytes()).decode()
css = read('style.css').replace('FONTDATA',font)
js = '\n'.join(read(p+'.js') for p in ('park','items','game'))
html = read('page.html').replace('/*STYLE*/',css).replace('/*JS*/',js)
html += '<!-- ' + read('OFL.txt') + ' -->'
data = html.encode()
(src.parent/'index.html').write_bytes(data)
if '--windows' in sys.argv:
    header=src.parent/'game.h'
    header.write_text('static const unsigned char game[]={'+','.join(map(str,data))+'};')
    try:
        subprocess.run([sys.executable,'-m','ziglang','cc','-target','x86_64-windows-gnu','-Os','-s',
                        '-Wl,--subsystem,windows','desktop.c','-lshlwapi','-lshell32','-o','DonguParki.exe'],
                       cwd=src.parent,check=True)
    finally:
        header.unlink()
