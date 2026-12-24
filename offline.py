"""Bundle a standalone copy of Signal Harbor with local art, guides and radio."""
import base64, json, re, sys
from pathlib import Path
root=Path(__file__).resolve().parent/'docs'
def data(path):
    path=Path(path)
    mime={'.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.m4a':'audio/mp4'}[path.suffix]
    return 'data:'+mime+';base64,'+base64.b64encode(path.read_bytes()).decode()
def css(m):
    path=root/m[1]
    return '<style>'+re.sub(r'url\(([^)]+)\)',lambda x:'url('+data(path.parent/x[1])+')',path.read_text())+'</style>'
def js(m):
    src=(root/m[1]).read_text()
    if m[1]=='dispatch.js':
        bank={p.stem:data(p) for p in (root/'radio').glob('*.mp3')}
        # Decode in place. A host page may block fetch, even for data that is already here.
        unpack='const offlineClip=u=>Promise.resolve({ok:true,arrayBuffer:()=>Uint8Array.from(atob(u.split(",")[1]),x=>x.charCodeAt(0)).buffer});\n'
        src='const offlineRadio='+json.dumps(bank)+';\n'+unpack+src.replace("fetch('radio/'+k+'.mp3')","offlineClip(offlineRadio[k])")
    if m[1]=='field/quest.js':
        field={p.stem[1:]:data(p) for p in (root/'field').glob('v*.mp3')}
        src='const offlineSpeech='+json.dumps(field)+';\n'+src.replace("'field/v'+id+'.mp3'","offlineSpeech[id]").replace('field/pip.png',data(root/'field/pip.png'))
    return '<script>'+src+'</script>'
html=(root/'index.html').read_text()
html=re.sub(r'<link rel="stylesheet" href="([^"]+)">',css,html)
html=re.sub(r'(<link rel="icon"[^>]*href=")([^"]+)"',lambda m:m[1]+data(root/m[2])+'"',html)
html=re.sub(r'<script src="([^"]+)"></script>',js,html)
Path(sys.argv[1]).write_text(html)
