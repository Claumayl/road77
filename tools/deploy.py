"""Upload dist/ to the hosting account over encrypted FTP.

Run from the repo root, after `node build.mjs`:

    python tools/deploy.py deploy            # upload dist/ into public_html
    python tools/deploy.py backup <folder>   # download public_html into <folder>
    python tools/deploy.py ls [remote/path]  # list a remote folder

Login comes from .env (CPANEL_USER, CPANEL_PASS). Optional overrides in .env:
FTP_HOST, FTP_TLS_NAME, FTP_DIR.

`deploy` only adds and overwrites files. It never deletes anything on the server.
The server's .htaccess is not overwritten: our rules go into a marked block inside
it, and everything else in that file (cPanel's PHP handler, for one) is kept.
"""
import ftplib
import io
import ssl
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

env = {}
for raw in (ROOT / ".env").read_text(encoding="utf-8").splitlines():
    if "=" in raw and not raw.lstrip().startswith("#"):
        key, value = raw.split("=", 1)
        env[key.strip()] = value.strip().strip("\"'")

HOST = env.get("FTP_HOST", "road77.ro")
# The server's certificate is issued to the hosting company's machine name, not to
# road77.ro, so that is the name the certificate is checked against.
TLS_NAME = env.get("FTP_TLS_NAME", "server33.romania-webhosting.com")
REMOTE = env.get("FTP_DIR", "public_html")

CRLF, LF = bytes([13, 10]), bytes([10])
BEGIN, END = b"# BEGIN road77", b"# END road77"


def connect():
    ftp = ftplib.FTP_TLS(context=ssl.create_default_context(), timeout=40)
    ftp.connect(HOST, 21)
    ftp.host = TLS_NAME  # verify the certificate against the machine name
    ftp.auth()
    ftp.login(env["CPANEL_USER"], env["CPANEL_PASS"])
    ftp.prot_p()  # encrypt file transfers too
    return ftp


def listing(ftp, path):
    """[(name, is_dir, size)] for a remote folder, without '.' and '..'."""
    out = []
    for name, facts in ftp.mlsd(path):
        if facts.get("type") in ("cdir", "pdir") or name in (".", ".."):
            continue
        out.append((name, facts.get("type") == "dir", int(facts.get("size", 0))))
    return sorted(out)


def backup(ftp, remote, local):
    local.mkdir(parents=True, exist_ok=True)
    count = 0
    for name, is_dir, _ in listing(ftp, remote):
        if is_dir:
            count += backup(ftp, f"{remote}/{name}", local / name)
        else:
            with open(local / name, "wb") as fh:
                ftp.retrbinary(f"RETR {remote}/{name}", fh.write)
            count += 1
    return count


def ensure_dir(ftp, path, known):
    if path in known:
        return
    try:
        ftp.mkd(path)
    except ftplib.error_perm:
        pass  # already there
    known.add(path)


def merge_htaccess(current, ours):
    """Our rules inside a marked block, plus whatever else the server's file holds."""
    current = current.replace(CRLF, LF)
    block = BEGIN + LF + ours.replace(CRLF, LF).strip() + LF + END + LF
    if BEGIN in current and END in current:
        before, rest = current.split(BEGIN, 1)
        after = rest.split(END, 1)[1].lstrip(LF)
        return before + block + (LF + after if after else b"")
    return block + (LF + current if current.strip() else b"")


def remote_htaccess(ftp):
    buf = io.BytesIO()
    try:
        ftp.retrbinary(f"RETR {REMOTE}/.htaccess", buf.write)
    except ftplib.error_perm:
        pass  # no .htaccess on the server yet
    return buf.getvalue()


def deploy(ftp):
    dist = ROOT / "dist"
    if not (dist / "index.html").exists():
        sys.exit("dist/ is empty. Run `node build.mjs` first.")
    known = {REMOTE}
    files = sorted(p for p in dist.rglob("*") if p.is_file())
    for path in files:
        rel = path.relative_to(dist).as_posix()
        parts = rel.split("/")[:-1]
        for i in range(len(parts)):
            ensure_dir(ftp, f"{REMOTE}/" + "/".join(parts[: i + 1]), known)
        if rel == ".htaccess":
            data = merge_htaccess(remote_htaccess(ftp), path.read_bytes())
            ftp.storbinary(f"STOR {REMOTE}/{rel}", io.BytesIO(data))
            print(f"  up  {rel}  (merged with the server's copy, {len(data)} bytes)")
            continue
        with open(path, "rb") as fh:
            ftp.storbinary(f"STOR {REMOTE}/{rel}", fh)
        print(f"  up  {rel}  ({path.stat().st_size} bytes)")
    print(f"Uploaded {len(files)} files to {REMOTE}/ on {HOST}")


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd not in ("deploy", "backup", "ls") or (cmd == "backup" and len(sys.argv) < 3):
        sys.exit(__doc__)
    ftp = connect()
    try:
        if cmd == "deploy":
            deploy(ftp)
        elif cmd == "backup":
            target = Path(sys.argv[2]).resolve()
            print(f"Saved {backup(ftp, REMOTE, target)} files from {REMOTE}/ to {target}")
        else:
            for name, is_dir, size in listing(ftp, sys.argv[2] if len(sys.argv) > 2 else REMOTE):
                print(f"{'dir ' if is_dir else '    '}{size:>9}  {name}")
    finally:
        try:
            ftp.quit()
        except Exception:
            ftp.close()
