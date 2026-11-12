// Portfolyo verileri — siteyi güncellemek için yalnızca bu dosyayı düzenle.

const PROFILE = {
  name: "Büşra Sağdıç",
  title: "Yazılım ve Veri Bilimi Öğrencisi",
  about:
    "Veriden anlam çıkarmayı, küçük ama işe yarayan yazılımlar geliştirmeyi seviyorum. " +
    "Bu sayfada GitHub'daki projelerimi bir arada bulabilirsin.",
  github: "busrasagdic",
  email: "",      // örn. "ad@ornek.com" — boş bırakılırsa gösterilmez
  linkedin: "",   // örn. "https://www.linkedin.com/in/kullanici"
  skills: ["Python", "pandas", "scikit-learn", "Matplotlib", "Jupyter", "Git & GitHub"],
};

// Öne çıkan projeler. Buraya eklenmeyen herkese açık GitHub repoları
// sayfa açıldığında otomatik olarak "Diğer projeler" altında listelenir.
const PROJECTS = [
  {
    repo: "software-persona-veriden-tahmine",
    title: "Veriden Tahmine: EV Araç Tercih Analizi",
    description:
      "Yaş, gelir, günlük yol ve şarj imkânlarına bakarak bir kişinin elektrikli araç alıp almayacağını " +
      "tahmin eden uçtan uca yapay zekâ projesi. 10.000 kişilik veri, karar ağacı modeli, %79 test doğruluğu.",
    tags: ["Python", "pandas", "scikit-learn", "Karar Ağacı", "EDA"],
    image:
      "https://raw.githubusercontent.com/busrasagdic/software-persona-veriden-tahmine/main/images/07-ozellik-onemi.png",
    demo: "https://colab.research.google.com/github/busrasagdic/software-persona-veriden-tahmine/blob/main/proje1-veriden-tahmine.ipynb",
    demoLabel: "Colab'da aç",
  },
];
