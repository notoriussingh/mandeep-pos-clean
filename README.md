# Mandeep Glass & Ply — POS & Stock Suite (v21 — Web + Windows EXE + Linux DEB/RPM)

One all-in-one repository package for:
- **Android / iOS / Web PWA** (via GitHub Pages)
- **Windows `.exe` Installer & Portable** (via GitHub Actions or `BUILD-EXE-ON-PC.bat`)
- **Linux `.deb` & `.rpm` Installers** (via GitHub Actions or `./build-linux.sh`)

## 1. GitHub Upload (Builds Windows `.exe` + Linux `.deb` & `.rpm` Automatically)
1. Extract this ZIP and upload all files (including `.github/workflows/`) to your GitHub repository root.
2. Open the **Actions** tab on GitHub — two workflows will run automatically:
   - **Build Windows EXE** → download **`Mandeep-POS-v21-Windows-EXE`** (`Setup .exe` & portable `.exe`)
   - **Build Linux DEB and RPM** → download **`Mandeep-POS-v21-Linux-DEB-RPM`** (`.deb` & `.rpm`)
3. For Phone/Browser PWA, go to **Settings → Pages → Branch** → select `main` and `/ (root)` → **Save**.

## 2. Installing on Linux
- **Ubuntu / Debian / Mint / Pop!_OS (`.deb`):**
  ```bash
  sudo apt install ./mandeep-glass-ply-pos_21.0.0_amd64.deb
  ```
- **Fedora / RHEL / Rocky / AlmaLinux (`.rpm`):**
  ```bash
  sudo dnf install ./mandeep-glass-ply-pos-21.0.0.x86_64.rpm
  ```
- **openSUSE (`.rpm`):**
  ```bash
  sudo zypper install ./mandeep-glass-ply-pos-21.0.0.x86_64.rpm
  ```

## 3. Building Locally on Linux
```bash
chmod +x build-linux.sh
./build-linux.sh
```
