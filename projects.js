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
      lead: "Veriden tahmine, fikirden çalışan uygulamaya.",
      lang: "en", // teknoloji adları: büyük harfe İngilizce kuralla çevrilsin
      items: ["Python", "pandas", "scikit-learn", "Jupyter", "React", "Vite", "Tailwind CSS", "Gemini API", "Git & GitHub"],
    },
  ],
  education: [
    { school: "Necmettin Erbakan Üniversitesi", field: "Adalet" },
    { school: "Mehmet ve Münevver Kurban Anadolu Lisesi", field: "" },
  ],
};

// Öne çıkan projeler. "id" proje sayfasının adresidir: proje.html?id=...
// "detail" alanı doluysa kart, ayrıntılı proje sayfasına bağlanır.
// Buraya eklenmeyen herkese açık GitHub repoları "Diğer projeler" listesine otomatik eklenir.
const PROJECTS = [
  {
    id: "hazirsan-ataniyoruz",
    repo: "hazirsan-ataniyoruz",
    program: "Web Geliştirme; Yapay Zeka",
    title: "Hazırsan Atanıyoruz",
    subtitle: "Yapay zekâ destekli kamu ilanı eşleştirici",
    description:
      "Kamu ilanlarını eğitim, bölüm, KPSS, yaş ve il tercihine göre değerlendiren web uygulaması. " +
      "Gemini/Ollama ile ilan metninden bilgi çıkarma, ilan bazlı AI yorumu ve sohbet asistanı içerir.",
    categories: ["Web", "Yapay zekâ"],
    tags: ["React", "Vite", "Tailwind CSS", "Gemini API", "Ollama"],
    year: 2026,
    image: "images/hazirsan-ataniyoruz.jpg",
    demo: "https://busrasagdic.github.io/hazirsan-ataniyoruz/",
    demoLabel: "Uygulamayı aç",
    detail: {
      metrics: [["5", "Uygunluk kontrolü"], ["2", "AI sağlayıcısı"], ["0", "Sunucu / üyelik"]],
      sections: [
        ["Problem", "Kamu ilanları uzun ve resmî metinler hâlinde yayımlanır; adaylar eğitim, bölüm, KPSS puan türü, yaş ve tarih şartlarını her ilan için tek tek karşılaştırmak zorunda kalır."],
        ["Çözüm", "Profil bir kez girilir; her ilan için eğitim, bölüm, KPSS, yaş, son başvuru tarihi ve il kontrolü yapılır ve ilan \"Uygun\", \"Kontrol et\" veya \"Uygun değil\" olarak işaretlenir. Kural tabanlı kontrol yapay zekâ olmadan da çalışır."],
        ["Yapay zekâ", "İlan metni yapıştırıldığında Gemini veya yerel Ollama modeli şartları JSON olarak çıkarır; her ilan için sade bir değerlendirme yazar ve profili ile ilanları bilen bir sohbet asistanı sunar."],
        ["Teknik", "React 19 + Vite, Tailwind CSS 4, LocalStorage; GitHub Actions ile GitHub Pages'e otomatik yayın."],
      ],
    },
  },
  {
    id: "icerik-uretimi",
    repo: "busrasagdic.github.io",
    program: "Yapay Zeka ile İçerik Üretimi",
    title: "ContentFlow",
    subtitle: "Hazırsan Atanıyoruz için yapay zekâ destekli içerik sistemi",
    description:
      "Marka analizi, marka sesi rehberi, persona ve 4 içerik sütunu; 7 günlük takvim, SEO'lu blog, " +
      "RTF formülüyle 3 sosyal medya gönderisi, 3 görsel, 18 saniyelik video ve Gemini TTS seslendirme.",
    categories: ["İçerik", "Yapay zekâ"],
    tags: ["Prompt Engineering", "RTF", "CO-STAR", "Gemini TTS", "FFmpeg"],
    year: 2026,
    image: "images/icerik-uretimi.jpg",
    demo: "projeler/icerik-uretimi/sunum.pdf",
    demoLabel: "Sunumu aç",
    detail: {
      metrics: [["7", "Günlük takvim"], ["3", "Görsel + gönderi"], ["18 sn", "Tanıtım videosu"]],
      sections: [
        ["Senaryo", "Gerçek bir marka olan Hazırsan Atanıyoruz için, haftalık içerik üretim yükünü azaltan ve marka sesini tüm kanallarda tutarlı kılan bir içerik sistemi tasarlandı."],
        ["Strateji", "Rakip analizi, marka kimliği kartı (renk, tipografi, görsel dil), Neden–Kime–Ne–Nasıl çerçevesi, iki persona ve tek sayfalık marka sesi rehberi hazırlandı."],
        ["Üretim", "Blog, sosyal medya metinleri, görseller ve video kurgusu yapay zekâ ile üretildi; seslendirme Google AI Studio'da Gemini TTS ile oluşturuldu."],
        ["Sorumlu kullanım", "Tüm içerikler marka sesi, telif ve halüsinasyon açısından kontrol edildi; kurgusal persona ve örnekler açıkça belirtildi; AI kullanım raporu ve prompt kütüphanesi eklendi."],
      ],
      gallery: ["projeler/icerik-uretimi/gorsel-1.jpg", "projeler/icerik-uretimi/gorsel-2.jpg", "projeler/icerik-uretimi/gorsel-3.jpg"],
      video: "projeler/icerik-uretimi/tanitim-videosu.mp4",
    },
  },
  {
    id: "meme-kitlesi",
    program: "Makine ve Derin Öğrenme Uygulamaları",
    title: "Makine Öğrenmesiyle İyi ve Kötü Huylu Kitle Ayrımı",
    subtitle: "Meme kitlesi sınıflandırma · UCI Wisconsin veri seti",
    description:
      "UCI Breast Cancer Wisconsin verisiyle (569 örnek, 30 özellik) Lojistik Regresyon ve Random Forest karşılaştırması. " +
      "En iyi model: Lojistik Regresyon — doğruluk 0.979, kötü huylu sınıfta recall 0.962.",
    categories: ["Makine öğrenmesi", "Sınıflandırma"],
    tags: ["Python", "scikit-learn", "Logistic Regression", "Random Forest", "GridSearchCV"],
    year: 2026,
    image: "images/meme-kitlesi.jpg",
    demo: "https://colab.research.google.com/drive/1ZINUoGfktpmHOCo5Xb3S_AZl3LrxXDpj",
    demoLabel: "Colab'da aç",
    detail: {
      metrics: [["0.979", "Doğruluk (LR)"], ["0.962", "Recall · kötü huylu"], ["569", "Örnek"]],
      sections: [
        ["Problem", "Hücre çekirdeği ölçümlerinden bir kitlenin kötü huylu mu iyi huylu mu olduğu tahmin edildi. Kötü huylu bir kitleyi kaçırmak yanlış alarmdan çok daha maliyetli olduğu için başarı yalnızca doğrulukla değil recall ile de izlendi. Model bir karar destek örneğidir; tıbbi teşhis yerine geçmez."],
        ["Veri", "UCI Breast Cancer Wisconsin (Diagnostic): 569 örnek, 30 sayısal özellik; 357 iyi huylu (%62.7), 212 kötü huylu (%37.3). Eksik değer yok. %75 eğitim / %25 test, sınıf oranı korunarak bölündü; ölçekleme Pipeline içinde yapıldı (veri sızıntısı önlendi)."],
        ["Modeller", "Lojistik Regresyon (C=0.1) ve Random Forest (300 ağaç) GridSearchCV ile 5 katlı çapraz doğrulamada F1 ölçütüyle ayarlandı."],
        ["Sonuç", "Lojistik Regresyon: accuracy 0.979, precision 0.981, recall 0.962, F1 0.971 — 53 kötü huylu vakanın 51'ini yakaladı. Random Forest: 0.958 / 0.961 / 0.925 / 0.942. Küçük ve yüksek korelasyonlu veride sade doğrusal model daha iyi sonuç verdi."],
        ["Geliştirme", "Karar eşiğini düşürerek recall'u artırmak, ROC/PR eğrisi analizi, PCA veya özellik seçimi, SVM ve gradyan artırma denemeleri, dış veri setinde doğrulama."],
      ],
    },
  },
  {
    id: "ogrenci-basari",
    program: "Basitleştirilmiş Python",
    title: "Öğrenci Başarı Tahmini",
    subtitle: "Uçtan uca yapay zekâ projesi: Veriden Tahmine",
    description:
      "Haftalık çalışma saati, uyku, devamsızlık ve ödev ortalamasından öğrencinin dersi geçip geçmeyeceğini " +
      "tahmin eden karar ağacı modeli ve tahmin_et() mini uygulaması. Test doğruluğu 0.80.",
    categories: ["Python", "Sınıflandırma"],
    tags: ["pandas", "Matplotlib", "scikit-learn", "Decision Tree"],
    year: 2026,
    image: "images/ogrenci-basari.jpg",
    demo: "https://colab.research.google.com/drive/1sZGKVgCE4zm97E4J2aRCKevnQ3x9s4Nb",
    demoLabel: "Colab'da aç",
    detail: {
      metrics: [["0.80", "Test doğruluğu"], ["0.867", "Eğitim doğruluğu"], ["80", "Satır veri"]],
      sections: [
        ["Problem", "Risk altındaki öğrencileri erken fark edebilmek için çalışma saati, uyku süresi, devamsızlık ve ödev ortalamasından dersi geçip geçmeyeceği tahmin edildi (ikili sınıflandırma)."],
        ["Veri ve temizlik", "Bu proje için yapay olarak üretilmiş 80 satırlık CSV (46 Geçti / 34 Kaldı). Bilinçli olarak eklenen 9 eksik değer ve 1 hatalı (negatif) devamsızlık değeri medyanla dolduruldu."],
        ["Keşif", "Geçenlerde ortalama çalışma 14.0 saat, kalanlarda 9.5 saat; ödev ortalaması 81.0'a karşı 63.8; devamsızlık 3.8'e karşı 5.4 gün. En belirleyici özellikler ödev ortalaması ve çalışma süresi."],
        ["Model ve sonuç", "DecisionTreeClassifier (max_depth=3), %75/%25 bölünme. Test doğruluğu 0.80, eğitim 0.867. 'Kaldı' sınıfından 4 öğrenci yanlışlıkla 'Geçti' tahmin edildi."],
        ["Sınırlılık", "Küçük ve yapay bir veri setine dayandığı için güvenilirlik sınırlıdır; daha fazla veri ve çapraz doğrulama ile iyileştirilebilir."],
      ],
    },
  },
  {
    id: "ev-tercih",
    repo: "software-persona-veriden-tahmine",
    program: "Ek proje",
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
