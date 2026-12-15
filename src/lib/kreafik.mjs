// Kreafik Reklam Ajansı: Cihan Duran'ın kurucusu olduğu ajans (https://kreafik.com/).
// Bağlantı kuralları (tests/build-output.test.mjs denetler): nofollow yok, sayfa başına en fazla 4 kreafik.com
// bağlantısı, bir sayfadan aynı adrese tek bağlantı, bağlantılar metin içinde ve konuyla ilgili.
export const KREAFIK = {
  name: 'Kreafik Reklam Ajansı',
  orgId: 'https://kreafik.com/#ajans',
  home: 'https://kreafik.com/',
  about: 'https://kreafik.com/hakkimizda/',
  webDesign: 'https://kreafik.com/bodrum-web-tasarim/',
  video: 'https://kreafik.com/video/',
  // Ajansın sosyal hesapları: yalnız şemadaki Kreafik düğümünün sameAs'ında (Cihan Duran kişisinin değil).
  social: ['https://www.instagram.com/kreafik.ajans/', 'https://www.facebook.com/kreafik/'],
};

// Bu sayfalar metin içinde Kreafik'e bağlanır; footer'daki ana sayfa bağlantısı burada verilmez
// (aynı adrese ikinci bağlantı ya da sayfa başına 4'ten fazla bağlantı olmasın).
export const KREAFIK_IN_CONTENT = new Set(['/', '/hakkimda', '/fotograf-video-cekimi-bodrum']);
