import itertools, math
def rgb(h): h=h.lstrip('#'); return [int(h[i:i+2],16) for i in (0,2,4)]
def lin(c): c/=255; return c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4
def L(h): r,g,b=[lin(x) for x in rgb(h)]; return 0.2126*r+0.7152*g+0.0722*b
def cr(a,b): x,y=sorted([L(a),L(b)],reverse=True); return (x+.05)/(y+.05)
def lab(h):
    r,g,b=[lin(x) for x in rgb(h)]
    X=(r*.4124+g*.3576+b*.1805)/.95047;Y=(r*.2126+g*.7152+b*.0722);Z=(r*.0193+g*.1192+b*.9505)/1.08883
    f=lambda t:t**(1/3) if t>.008856 else 7.787*t+16/116
    return (116*f(Y)-16,500*(f(X)-f(Y)),200*(f(Y)-f(Z)))
def dE(a,b): return math.dist(lab(a),lab(b))
import re,sys,pathlib
css=pathlib.Path(__file__).resolve().parents[2].joinpath('site/css/style.css').read_text()
def grab(prefix): return {m.group(1):m.group(2) for m in re.finditer(r'--'+prefix+r'-(\w+):\s*(#[0-9A-Fa-f]{6})',css)}
sets={'dark (on #0B0708)':('#0B0708',grab('c')),'parchment (on #E9DDBF)':('#E9DDBF',grab('p'))}
bad=0
for n,(bg,d) in sets.items():
    d={k:v for k,v in d.items() if k in ('prompter','stranger','astronomer','alchemist','fool','player')}
    m=min((round(dE(a,b),1),x,y) for (x,a),(y,b) in itertools.combinations(d.items(),2))
    print(n,'min dE76',m)
    for k,v in d.items():
        c=round(cr(v,bg),2); print(' ',k,v,c); bad+=c<4.5
print('ink on parchment',round(cr('#231812','#E9DDBF'),2),'ivory on stage',round(cr('#EDE3C8','#0B0708'),2),'gold on stage',round(cr('#D4A94A','#0B0708'),2))
sys.exit(1 if bad else 0)
