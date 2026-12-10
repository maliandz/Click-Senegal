# Click Sénégal website

Every push to `main` is uploaded automatically to cPanel (`public_html`) by `.github/workflows/deploy-cpanel.yml`.

## Maintenance mode
- **On:** the file `.maintenance` exists → visitors see `maintenance.html`.
- **Off:** delete `.maintenance` and commit → the real site is back.

## One-time setup
Add one secret in GitHub (Settings › Secrets and variables › Actions): `FTP_PASSWORD`, the cPanel FTP password.
