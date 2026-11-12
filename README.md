# busrasagdic.github.io

Büşra Sağdıç'ın kişisel portfolyo sitesi — GitHub'daki projelerimi tek sayfada listeler.

🌐 **Canlı site:** https://busrasagdic.github.io

## Yapı

| Dosya | Görevi |
|---|---|
| `index.html` | Sayfa iskeleti |
| `style.css` | Tasarım (açık / koyu tema) |
| `projects.js` | Profil bilgileri ve öne çıkan projeler — **güncellemek için yalnızca bunu düzenle** |
| `main.js` | Verileri sayfaya yerleştirir, diğer herkese açık repoları GitHub API'den otomatik çeker |

Derleme adımı yoktur; düz HTML/CSS/JS. GitHub Pages `main` dalının kökünden yayınlar.

## Yeni proje ekleme

1. `projects.js` içindeki `PROJECTS` listesine yeni bir nesne ekle (`repo`, `title`, `description`, `tags`, isteğe bağlı `image` ve `demo`).
2. Commit + push — site birkaç dakika içinde güncellenir.

`PROJECTS` listesine eklenmeyen herkese açık repolar da "Diğer projeler" bölümünde kendiliğinden görünür.

## Yerelde çalıştırma

`index.html` dosyasını tarayıcıda açman yeterli.
