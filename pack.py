from pathlib import Path
import json,verify
data=verify.run()
page=Path('shell.html').read_text().replace('/*GAME*/',Path('game.js').read_text()).replace('/*LEVELS*/',json.dumps(data,ensure_ascii=False,separators=(',',':')))
Path('Shizi-1.10.html').write_text(page)
Path('docs').mkdir(exist_ok=True)
web=page.replace("default-src 'none';","default-src 'none'; worker-src 'self';").replace("</script>", """if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
</script>""")
Path('docs/index.html').write_text(web)
Path('docs/v1.10.html').write_text(web)
