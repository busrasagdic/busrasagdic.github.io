// Portfolyo verileri — siteyi güncellemek için yalnızca bu dosyayı düzenle.

const PROFILE = {
  name: "Büşra Sağdıç",
  title: "Zabıt Kâtibi · Adalet Mezunu",
  tagline: "Adalet mezunu; yazı işlerinde hızlı ve titiz, boş zamanlarında veri ve yapay zekâ projeleri geliştiriyor.",
  about:
    "Necmettin Erbakan Üniversitesi Adalet bölümü mezunuyum. Yoğun iş temposunda sorumluluk bilinciyle " +
    "çalışmayı, hızlı ve doğru yazı işleri yürütmeyi önemsiyorum. Boş zamanlarımda veri analizi ve " +
    "yazılım üzerine projeler geliştiriyorum; bu sayfada GitHub'daki projelerimi bir arada bulabilirsin.",
  github: "busrasagdic",
  email: "b9sagdic@icloud.com", // telefon numarası bilerek eklenmez
  linkedin: "", // örn. "https://www.linkedin.com/in/kullanici"
  // Yetenekler iki grupta gösterilir.
  skillGroups: [
    {
      title: "Adalet & Büro",
      lead: "Hızlı, doğru ve düzenli yazı işleri.",
      items: ["F Klavye · Net 93 kelime", "Yazı işleri"],
    },
    {
      title: "Veri & Yazılım",
      lang: "en", // teknoloji adları: büyük harfe İngilizce kuralla çevrilsin
      lead: "Veriden tahmine, fikirden çalışan uygulamaya.",
      items: ["Python", "pandas", "scikit-learn", "Jupyter", "React", "Vite", "Tailwind CSS", "Gemini API", "Git & GitHub"],
    },
  ],
  education: [
    { school: "Necmettin Erbakan Üniversitesi", field: "Adalet" },
    { school: "Mehmet ve Münevver Kurban Anadolu Lisesi", field: "" },
  ],
};

// Öne çıkan projeler (büyük görselli kartlar). Buraya eklenmeyen herkese açık
// GitHub repoları sayfa açıldığında otomatik olarak "Diğer projeler" listesine eklenir.
const PROJECTS = [
  {
    repo: "memurol",
    title: "MemurOl",
    subtitle: "Yapay zekâ destekli kamu ilanı eşleştirici",
    description:
      "Kamu ilanlarını eğitim, bölüm, KPSS, yaş ve il tercihine göre değerlendiren web uygulaması. " +
      "Gemini/Ollama ile ilan metninden bilgi çıkarma, ilan bazlı AI yorumu ve sohbet asistanı içerir.",
    categories: ["Web", "Yapay zekâ"],
    tags: ["React", "Vite", "Tailwind CSS", "Gemini API", "Ollama"],
    year: 2026,
    image: "images/memurol.jpg",
    demo: "https://busrasagdic.github.io/memurol/",
    demoLabel: "Canlı demo",
  },
  {
    repo: "software-persona-veriden-tahmine",
    title: "Veriden Tahmine",
    subtitle: "Elektrikli araç tercih analizi",
    description:
      "Yaş, gelir, günlük yol ve şarj imkânlarına bakarak bir kişinin elektrikli araç alıp almayacağını " +
      "tahmin eden uçtan uca yapay zekâ projesi. 10.000 kişilik veri, karar ağacı modeli, %79 test doğruluğu.",
    categories: ["Veri bilimi", "Makine öğrenmesi"],
    tags: ["Python", "pandas", "scikit-learn", "Karar Ağacı", "EDA"],
    year: 2026,
    image:
      "https://raw.githubusercontent.com/busrasagdic/software-persona-veriden-tahmine/main/images/07-ozellik-onemi.png",
    imageFit: "contain", // grafik: kırpılmadan sığdır
    demo: "https://colab.research.google.com/github/busrasagdic/software-persona-veriden-tahmine/blob/main/proje1-veriden-tahmine.ipynb",
    demoLabel: "Colab'da aç",
  },
];
