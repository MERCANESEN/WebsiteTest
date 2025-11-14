'use client';

import { useState } from 'react';
import Modal from './Modal';

export default function Footer() {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [showCompanyInfo, setShowCompanyInfo] = useState(false);

  return (
    <>
      <footer className="mt-20 border-t border-white/10">
        <div className="container py-10">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h3 className="font-bold text-white mb-4">DailyFitAI</h3>
              <p className="text-sm text-white/60">Yapay zeka destekli sağlık ve kalori takip uygulaması</p>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Hakkımızda</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>
                  <button 
                    onClick={() => setShowCompanyInfo(!showCompanyInfo)}
                    className="hover:text-white transition text-left"
                  >
                    Şirket
                  </button>
                </li>
              </ul>
              {showCompanyInfo && (
                <div className="mt-2 text-xs text-white/50">
                  WIZARDS TECH YAZILIM E-TICARET VE SANAYI TICARET LIMITED SIRKETI
                </div>
              )}
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Destek</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li><a href="#" className="hover:text-white transition">Yardım Merkezi</a></li>
                <li><a href="#" className="hover:text-white transition">SSS</a></li>
                <li><a href="#" className="hover:text-white transition">İletişim</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Yasal</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>
                  <button 
                    onClick={() => setIsPrivacyOpen(true)}
                    className="hover:text-white transition text-left"
                  >
                    Gizlilik Politikası
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setIsTermsOpen(true)}
                    className="hover:text-white transition text-left"
                  >
                    Kullanım Şartları
                  </button>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-white/60">
            © {new Date().getFullYear()} DailyFitAI. Tüm hakları saklıdır.
          </div>
        </div>
      </footer>

      {/* Gizlilik Politikası Modal */}
      <Modal 
        isOpen={isPrivacyOpen} 
        onClose={() => setIsPrivacyOpen(false)}
        title="Daily Fit AI – Gizlilik Politikası"
      >
        <div className="space-y-4">
          <p className="text-sm text-white/60">Son Güncelleme Tarihi: {new Date().toLocaleDateString('tr-TR')}</p>
          
          <p>Daily Fit AI olarak, kullanıcılarımızın gizliliğine büyük önem veriyoruz. Bu politika, topladığımız verileri, nasıl kullandığımızı ve nasıl koruduğumuzu açıklar.</p>

          <div>
            <h3 className="font-semibold text-white mb-2">1. Toplanan Veriler</h3>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Ad, e-posta adresi, yaş, kilo, boy gibi kullanıcı tarafından sağlanan bilgiler.</li>
              <li>Sağlık verileri (beslenme alışkanlıkları, spor aktiviteleri, su tüketimi vb.).</li>
              <li>Uygulama kullanım istatistikleri (hangi özelliklerin kullanıldığı, hata raporları).</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-2">2. Verilerin Kullanımı</h3>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Kullanıcıya kişiselleştirilmiş sağlık ve beslenme önerileri sunmak.</li>
              <li>Uygulamanın performansını iyileştirmek.</li>
              <li>Kullanıcıya bildirimler ve hatırlatmalar göndermek.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-2">3. Verilerin Paylaşımı</h3>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Kullanıcı verileri üçüncü taraflarla izinsiz paylaşılmaz.</li>
              <li>Yalnızca yasal zorunluluklar (mahkeme kararı vb.) çerçevesinde paylaşılabilir.</li>
              <li>Anonimleştirilmiş veriler, yapay zekâ algoritmalarını geliştirmek için kullanılabilir.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-2">4. Veri Güvenliği</h3>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Veriler, güvenli sunucularda saklanır.</li>
              <li>SSL/TLS şifreleme teknolojisi kullanılır.</li>
              <li>Yetkisiz erişim, veri kaybı ve kötüye kullanımın önlenmesi için gerekli teknik önlemler alınır.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-2">5. Kullanıcı Hakları</h3>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Kendi verilerini görüntüleme, düzeltme veya silme talebinde bulunabilir.</li>
              <li>Hesabını dilediği zaman kapatma hakkına sahiptir.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-2">6. Çocukların Gizliliği</h3>
            <p className="text-sm">Daily Fit AI, 13 yaşından küçük çocukların kullanımına yönelik değildir. 13 yaş altı kullanıcıların verileri bilerek toplanmaz.</p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-2">7. Değişiklikler</h3>
            <p className="text-sm">Bu gizlilik politikası zaman zaman güncellenebilir. Güncellemeler uygulama üzerinden duyurulacaktır.</p>
          </div>

          <div className="mt-6 p-4 bg-white/5 rounded-lg">
            <p className="text-sm">
              <strong>📌 İletişim:</strong> Herhangi bir sorunuz olursa bizimle şu adresten iletişime geçebilirsiniz:<br/>
              E-posta: support@dailyfitai.com
            </p>
          </div>
        </div>
      </Modal>

      {/* Kullanım Şartları Modal */}
      <Modal 
        isOpen={isTermsOpen} 
        onClose={() => setIsTermsOpen(false)}
        title="Daily Fit AI – Kullanım Koşulları"
      >
        <div className="space-y-4">
          <p className="text-sm text-white/60">Son Güncelleme Tarihi: {new Date().toLocaleDateString('tr-TR')}</p>
          
          <p>Daily Fit AI uygulamasını kullanarak aşağıdaki koşulları kabul etmiş sayılırsınız. Lütfen uygulamayı indirmeden veya kullanmadan önce bu koşulları dikkatlice okuyun.</p>

          <div>
            <h3 className="font-semibold text-white mb-2">1. Hizmetin Tanımı</h3>
            <p className="text-sm">Daily Fit AI, kullanıcıların beslenme ve sağlık verilerini takip etmelerine, günlük kalori hesaplamalarına, diyet önerilerine ve yapay zekâ destekli analizlere erişmelerine olanak sağlar. Bu uygulama yalnızca bilgilendirme ve destek amaçlıdır. Sağlık profesyoneli tavsiyesi yerine geçmez.</p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-2">2. Kullanım Koşulları</h3>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Kullanıcılar, uygulamayı yalnızca kişisel ve yasal amaçlarla kullanabilir.</li>
              <li>Uygulama, tıbbi teşhis veya tedavi amacıyla kullanılmamalıdır.</li>
              <li>Kullanıcı, kendi sağlık verilerinin doğruluğundan sorumludur.</li>
              <li>Daily Fit AI, yanlış beyan edilen verilerden veya uygulamanın yanlış kullanımından doğabilecek sonuçlardan sorumlu değildir.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-2">3. Abonelikler ve Ödemeler</h3>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Uygulama ücretsiz indirilebilir; bazı özellikler abonelik veya uygulama içi satın alma gerektirir.</li>
              <li>Abonelikler otomatik yenilenebilir. Kullanıcı, yenileme ayarlarını App Store veya Google Play üzerinden yönetebilir.</li>
              <li>Ödemeler iade edilmez, ancak geçerli yasal haklar saklıdır.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-2">4. Kullanıcı Sorumlulukları</h3>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Başkasına ait hesap bilgilerini paylaşmamak.</li>
              <li>Uygulamada yer alan içerikleri izinsiz kopyalamamak veya dağıtmamak.</li>
              <li>Güncel ve doğru bilgi sağlamak.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-2">5. Sorumluluk Reddi</h3>
            <p className="text-sm">Daily Fit AI, kullanıcıların sağlık durumları üzerinde doğrudan bir etkiye sahip değildir. Uygulamada sunulan bilgiler tavsiye niteliğindedir ve profesyonel doktor tavsiyesinin yerine geçmez.</p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-2">6. Değişiklikler</h3>
            <p className="text-sm">Daily Fit AI, bu koşulları güncelleme hakkını saklı tutar. Güncellemeler uygulama üzerinden duyurulacaktır.</p>
          </div>
        </div>
      </Modal>
    </>
  );
}
