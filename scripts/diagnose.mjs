import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';

console.log('=================== VPS DEPLOY DIAGNOSTIC ===================');

// 1. Read post-receive hook
try {
  const hookPath = '/home/odoo/repos/jivadaya-web.git/hooks/post-receive';
  if (fs.existsSync(hookPath)) {
    console.log('--- POST-RECEIVE HOOK ---');
    console.log(fs.readFileSync(hookPath, 'utf8'));
  } else {
    console.log('post-receive hook NOT found at', hookPath);
  }
} catch (e) {
  console.log('Error reading hook:', e.message);
}

// 2. Check current symlink & releases
try {
  console.log('\n--- CURRENT SYMLINK ---', fs.readlinkSync('/home/odoo/jivadaya-web/current'));
  console.log('Releases:', fs.readdirSync('/home/odoo/jivadaya-web/releases'));
} catch (e) {
  console.log('Error reading releases/current:', e.message);
}

// 3. Find process listening on port 3002 (0BBA in hex)
try {
  console.log('\n--- PORT 3002 LISTENER ---');
  const tcp = fs.readFileSync('/proc/net/tcp', 'utf8');
  let listeningInode = null;
  for (const line of tcp.split('\n')) {
    const parts = line.trim().split(/\s+/);
    // local_address is col 1, st is col 3 (0A = TCP_LISTEN)
    if (parts[1] && parts[1].endsWith(':0BBA') && parts[3] === '0A') {
      console.log('Found listening socket in /proc/net/tcp:', line.trim());
      listeningInode = parts[9];
    }
  }

  if (listeningInode) {
    console.log('Looking for process with socket inode:', listeningInode);
    const pids = fs.readdirSync('/proc').filter(p => /^\d+$/.test(p));
    let foundPid = null;
    for (const pid of pids) {
      try {
        const fdDir = `/proc/${pid}/fd`;
        const fds = fs.readdirSync(fdDir);
        for (const fd of fds) {
          try {
            const target = fs.readlinkSync(`${fdDir}/${fd}`);
            if (target === `socket:[${listeningInode}]`) {
              foundPid = pid;
              break;
            }
          } catch {}
        }
        if (foundPid) {
          const cmd = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').replace(/\0/g, ' ');
          let cwd = 'unknown';
          try { cwd = fs.readlinkSync(`/proc/${pid}/cwd`); } catch {}
          console.log(`FOUND PID ${pid} listening on 3002! cwd: ${cwd}\ncmd: ${cmd}`);
          break;
        }
      } catch {}
    }
    if (!foundPid) {
      console.log('No user-accessible process owns socket inode', listeningInode, '(may belong to root/docker).');
    }
  } else {
    console.log('No socket found listening on port 3002 in /proc/net/tcp.');
  }
} catch (e) {
  console.log('Error checking /proc/net/tcp:', e.message);
}

// 4. Test HTTP request to 127.0.0.1:3002
try {
  console.log('\n--- HTTP 127.0.0.1:3002 TEST ---');
  const req = http.get('http://127.0.0.1:3002', (res) => {
    let body = '';
    res.on('data', chunk => body += chunk);
    res.on('end', () => {
      console.log('Local 127.0.0.1:3002 status:', res.statusCode);
      console.log('Local 127.0.0.1:3002 headers:', res.headers);
      console.log('Has Berry Bottle on 127.0.0.1:3002:', body.includes('Berry Bottle'));
      console.log('Has section-brand on 127.0.0.1:3002:', body.includes('section-brand'));
      console.log('=============================================================');
    });
  });
  req.on('error', (e) => {
    console.log('Local 127.0.0.1:3002 request error:', e.message);
    console.log('=============================================================');
  });
} catch (e) {
  console.log('Error initiating HTTP test:', e.message);
}
