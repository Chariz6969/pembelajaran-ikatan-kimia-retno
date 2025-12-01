# 🔬 CARA MEMBUKA DAN TEST WEBSITE CHEMISTRY

## Opsi 1: Buka dengan Live Server (Recommended)
1. Di VS Code, buka file `index.html`
2. Klik kanan > "Open with Live Server"
3. Browser akan terbuka otomatis di `http://localhost:5500`

## Opsi 2: Buka Langsung dari Browser
1. Buka File Manager
2. Navigate ke: `C:\Users\HP\OneDrive\Desktop\CODE 1`
3. Double-click pada `index.html`
4. Browser akan membuka file

## Opsi 3: Gunakan Python HTTP Server
1. Buka Command Prompt atau PowerShell
2. Navigate ke folder:
   ```bash
   cd "C:\Users\HP\OneDrive\Desktop\CODE 1"
   ```
3. Run:
   ```bash
   python -m http.server 8000
   ```
4. Buka browser ke: `http://localhost:8000`

## UNTUK DEBUGGING:

1. **Buka Console** di browser: Press `F12` atau `Ctrl+Shift+I`
2. Pilih tab "Console"
3. Cari pesan logging yang dimulai dengan:
   - `========== INITIALIZING THREE.JS ==========`
   - `========== DOCUMENT READY ====================`

## Expected Console Output:

Ketika page load:
```
==================== DOCUMENT READY ====================
Molecule buttons found: 7
✓ Molecule button listeners setup complete

========== INITIALIZING THREE.JS ==========
Canvas container found: true
Canvas dimensions: XXX x XXX
✓ Three.js library loaded
✓ Scene created at z=4
✓ Renderer created and appended
✓ Lights added
✓ Mouse controls setup
✓ Initial molecule loaded
✓ Animation loop started
========== THREE.JS INITIALIZATION COMPLETE ==========
```

## TROUBLESHOOTING:

**Masalah**: "Canvas container found: false"
- **Solusi**: Pastikan Anda sudah navigate ke halaman "Simulasi VSEPR"

**Masalah**: "Molecule buttons found: 0"
- **Solusi**: Halaman belum full load. Refresh browser (F5)

**Masalah**: Canvas berisi gradient tapi tidak ada molecules
- **Solusi**: Check console untuk error messages
- Coba klik tombol molecule (CH₄, H₂O, dll)

**Masalah**: Three.js not loaded
- **Solusi**: Check internet connection, CDN link mungkin down
- Try refresh halaman

## TEST CHECKLIST:

✅ Halaman Home load dengan baik
✅ Tombol "Mulai Belajar" bekerja
✅ Dapat navigate ke 9 halaman berbeda
✅ Navigasi ke "Simulasi VSEPR" 
✅ Canvas area terlihat dengan background gradient
✅ Klik tombol CH₄ - Methane molecule muncul
✅ Klik tombol H₂O - Water molecule muncul  
✅ Molecules dapat di-rotate dengan mouse drag
✅ Checkbox "Auto-rotate" berfungsi
✅ Checkbox "Show Bonds" berfungsi
✅ Checkbox "Show Lone Pairs" berfungsi

---

Jika semua test pass, website sudah berfungsi dengan sempurna! 🎉
