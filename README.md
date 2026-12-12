# busrasagdic.github.io

Büşra Sağdıç'ın kişisel portfolyo sitesi — GitHub'daki projelerimi tek sayfada listeler.

🌐 **Canlı site:** https://busrasagdic.github.io

## Yapı

| Dosya | Görevi |
|---|---|
| `index.html` | Sayfa iskeleti |
| `style.css` | Editoryal tasarım: serif başlıklar, ızgara arka plan, kaydırınca beliren kartlar |
| `projects.js` | Profil bilgileri ve öne çıkan projeler — **güncellemek için yalnızca bunu düzenle** |
| `main.js` | Verileri sayfaya yerleştirir, diğer herkese açık repoları GitHub API'den otomatik çeker |

Derleme adımı yoktur; düz HTML/CSS/JS. GitHub Pages `main` dalının kökünden yayınlar.

## Yeni proje ekleme

1. `projects.js` içindeki `PROJECTS` listesine yeni bir nesne ekle:
   - zorunlu: `repo`, `title`, `description`
   - isteğe bağlı: `subtitle` (başlığın yanındaki italik açıklama), `categories` (ör. "Web", "Yapay zekâ"), `tags` (teknolojiler), `year`, `image`, `imageFit: "contain"` (grafik gibi kırpılmaması gereken görseller için), `demo`, `demoLabel`
2. Görseli `images/` klasörüne koyup `image: "images/dosya.jpg"` yazabilirsin.
3. Commit + push — site birkaç dakika içinde güncellenir.

Yetenekler `PROFILE.skillGroups` içinde gruplar halinde tutulur.

`PROJECTS` listesine eklenmeyen herkese açık repolar da "Diğer projeler" bölümünde kendiliğinden görünür.

## Yerelde çalıştırma

`index.html` dosyasını tarayıcıda açman yeterli.
