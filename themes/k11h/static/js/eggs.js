/* k11h easter eggs: a greeting for people with DevTools open, and a tiny
   fake root shell behind the Konami code. Pure client side, no requests,
   no storage. */
(function () {
  var de = (document.documentElement.lang || 'de').indexOf('de') === 0;
  var origin = location.origin && location.origin !== 'null' ? location.origin : 'https://k11h.de';

  /* 1. console greeting */
  try {
    console.log(
      '%c k11h %c ' + (de ? 'Du liest Quelltext? Dann sollten wir reden.' : 'Reading the source? We should talk.'),
      'background:#cd5252;color:#fff;font-weight:bold;padding:2px 6px;border-radius:3px',
      'color:inherit;font-weight:bold'
    );
    console.log(
      (de ? 'Lücke gefunden? Bitte vertraulich melden: ' : 'Found a bug? Please report it confidentially: ') +
      origin + '/.well-known/security.txt\n' +
      (de ? 'Wie ich selbst melde: ' : 'How I report myself: ') + origin + (de ? '/disclosure.html' : '/disclosure-en.html') + '\n' +
      (de ? 'Und für Spieler: ↑ ↑ ↓ ↓ ← → ← → B A' : 'And for gamers: ↑ ↑ ↓ ↓ ← → ← → B A') + '\n\n' +
      'Surprises are for birthdays.'
    );
  } catch (e) {}

  /* 2. Konami code -> fake root shell */
  var CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  var pos = 0, box = null;

  document.addEventListener('keydown', function (ev) {
    if (box) return;
    var k = ev.key && ev.key.length === 1 ? ev.key.toLowerCase() : ev.key;
    pos = k === CODE[pos] ? pos + 1 : (k === CODE[0] ? 1 : 0);
    if (pos === CODE.length) { pos = 0; ev.preventDefault(); open(); }
  });

  var T = de ? {
    hello: 'Konami-Code akzeptiert. Willkommen, root.\nTippe "help" für eine Übersicht. Schließen mit "exit" oder Esc.',
    help: 'Befehle: help, whoami, id, ls, cat <datei>, contact, sudo, rm -rf /, clear, exit',
    nf: 'Befehl nicht gefunden: ',
    nofile: 'cat: Datei nicht gefunden: ',
    readme: 'Ich bin Karsten, Security Engineer aus Berlin.\nIch teste Web-Anwendungen, baue Bug-Bounty- und VDP-Programme auf\nund automatisiere Recon. Mehr unter /business.html',
    hint: 'Ein Hinweis: Manche Pfade stehen in der robots.txt, damit niemand sie findet.',
    motd: 'Surprises are for birthdays.\nAlles andere steht vorher im Bericht.',
    contact: 'mail@k11h.de · Lücken bitte vertraulich, siehe /.well-known/security.txt',
    sudo: 'root braucht kein sudo. Aber nett, dass du fragst.',
    rm: 'Netter Versuch. Diese Shell ist nur Kulisse, hier wird nichts gelöscht.\nIn echten Systemen bitte nicht ausprobieren.'
  } : {
    hello: 'Konami code accepted. Welcome, root.\nType "help" for a list. Close with "exit" or Esc.',
    help: 'Commands: help, whoami, id, ls, cat <file>, contact, sudo, rm -rf /, clear, exit',
    nf: 'command not found: ',
    nofile: 'cat: no such file: ',
    readme: 'I am Karsten, a security engineer from Berlin.\nI test web applications, set up bug bounty and VDP programmes\nand automate recon. More at /business-en.html',
    hint: 'A hint: some paths are listed in robots.txt so that nobody finds them.',
    motd: 'Surprises are for birthdays.\nEverything else is in the report first.',
    contact: 'mail@k11h.de · please report vulnerabilities confidentially, see /.well-known/security.txt',
    sudo: 'root does not need sudo. But thanks for asking.',
    rm: 'Nice try. This shell is just a stage prop, nothing gets deleted here.\nPlease do not try this on real systems.'
  };

  var FILES = { 'README.txt': T.readme, 'hint.txt': T.hint, 'motd': T.motd };

  function run(cmd) {
    var c = cmd.trim().replace(/\s+/g, ' ');
    if (!c) return '';
    if (c === 'help') return T.help;
    if (c === 'whoami') return 'root';
    if (c === 'id') return 'uid=0(root) gid=0(root) groups=0(root),1337(k11h)';
    if (c === 'ls' || c === 'ls -la' || c === 'ls -l') return Object.keys(FILES).join('  ');
    if (c.indexOf('cat ') === 0) { var f = c.slice(4); return FILES[f === '/etc/motd' ? 'motd' : f] || T.nofile + f; }
    if (c === 'contact') return T.contact;
    if (c.indexOf('sudo') === 0) return T.sudo;
    if (/^rm -[a-z]*r[a-z]*f?[a-z]* \/\*?$/.test(c) || c === 'rm -rf / --no-preserve-root') return T.rm;
    if (c === 'pwd') return '/root';
    if (c === 'hostname') return 'k11h';
    if (c === 'uname -a') return 'Linux k11h 6.6.6-k11h #1 SMP x86_64 GNU/Linux';
    if (c === 'clear') return null;
    if (c === 'exit' || c === 'logout') { close(); return ''; }
    return T.nf + c.split(' ')[0];
  }

  function open() {
    var css = document.createElement('style');
    css.id = 'k11h-egg-css';
    css.textContent =
      '#k11h-egg{position:fixed;inset:0;z-index:9999;background:rgb(0 0 0/.55);display:flex;align-items:center;justify-content:center;padding:1rem}' +
      '#k11h-egg .win{width:min(46rem,100%);height:min(28rem,85vh);background:#0b0e12;color:#d7e0e8;border:1px solid #2a323c;border-radius:10px;box-shadow:0 20px 60px rgb(0 0 0/.5);display:flex;flex-direction:column;font:14px/1.5 ui-monospace,"SF Mono",Menlo,Consolas,monospace}' +
      '#k11h-egg .bar{display:flex;gap:.4rem;align-items:center;padding:.5rem .75rem;border-bottom:1px solid #1d242c;color:#6d7884;font-size:12px}' +
      '#k11h-egg .dot{width:.7rem;height:.7rem;border-radius:50%;background:#cd5252}#k11h-egg .dot+.dot{background:#eaa258}#k11h-egg .dot+.dot+.dot{background:#72aec0}' +
      '#k11h-egg .bar span:last-child{margin-left:.5rem}' +
      '#k11h-egg .out{flex:1;overflow:auto;padding:.75rem;white-space:pre-wrap;word-break:break-word}' +
      '#k11h-egg .line{display:flex;padding:0 .75rem .75rem}#k11h-egg .ps{color:#cd5252;white-space:pre}' +
      '#k11h-egg input{flex:1;background:transparent;border:0;outline:0;color:inherit;font:inherit;caret-color:#72aec0}';
    document.head.appendChild(css);

    box = document.createElement('div');
    box.id = 'k11h-egg';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'root shell');
    box.innerHTML =
      '<div class="win"><div class="bar"><i class="dot"></i><i class="dot"></i><i class="dot"></i><span>root@k11h: ~</span></div>' +
      '<div class="out" aria-live="polite"></div>' +
      '<label class="line"><span class="ps">root@k11h:~# </span><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="command"></label></div>';
    document.body.appendChild(box);

    var out = box.querySelector('.out'), inp = box.querySelector('input');
    function print(t) { out.appendChild(document.createTextNode(t + '\n')); out.scrollTop = out.scrollHeight; }
    print(T.hello + '\n\n' + T.motd + '\n');
    inp.focus();

    box.addEventListener('click', function (ev) { if (ev.target === box) close(); else inp.focus(); });
    inp.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { close(); return; }
      if (ev.key !== 'Enter') return;
      var cmd = inp.value; inp.value = '';
      print('root@k11h:~# ' + cmd);
      var r = run(cmd);
      if (r === null) out.textContent = '';
      else if (r && box) print(r);
    });
  }

  function close() {
    if (!box) return;
    box.remove(); box = null;
    var css = document.getElementById('k11h-egg-css');
    if (css) css.remove();
  }
})();
