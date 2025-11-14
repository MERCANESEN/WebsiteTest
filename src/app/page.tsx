"use client";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

export default function HomePage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setFormSubmitted(true);
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  return (
    <>
      {/* HERO */}
      <section className="pt-16 pb-10">
        <div className="container grid gap-10 lg:grid-cols-3 items-center min-h-[600px] pl-8 pr-4">
          <div className="lg:col-span-2">

            <h1 className="h1 mt-4">DailyFitAI – Yapay Zeka Destekli Sağlık ve Kalori Takip Uygulaması</h1>
            <p className="muted mt-4 max-w-2xl">
              Kullanıcıların sağlıklı yaşam hedeflerine ulaşmasını kolaylaştıran, yapay zeka destekli bir mobil uygulamadır. 
              Günlük beslenme analizleri, hedef bazlı kişiselleştirme, su/vitamin hatırlatmaları ve antrenör entegrasyonu ile tam ekosistem.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#screens" className="btn-primary">Uygulama Görselleri <ArrowRight className="h-5 w-5"/></a>
              <a href="#about" className="btn-ghost">Proje Hakkında</a>
            </div>
          </div>

          {/* Hero görsel */}
          <div className="card p-2 h-full flex items-center justify-center">
            <img 
              src="/images/hero-image.png" 
              alt="DailyFitAI Hero Görseli" 
              className="max-h-full max-w-full object-contain rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* UYGULAMA GÖRSELLERİ */}
      <section id="screens" className="py-12">
        <div className="container pl-8 pr-4">
          <h2 className="h2">Uygulama Görselleri</h2>
          <p className="muted mt-2">Aşağıdaki placeholder alanlara ekran görüntülerinizi ekleyin.</p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1,2,3,4,5,6].map((i) => (
              <figure key={i} className="card overflow-hidden p-2">
                <img 
                  src={`/images/app-screen-${i}.png`} 
                  alt={`Uygulama Ekranı ${i}`} 
                  className="aspect-[9/16] w-full object-contain rounded-lg"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* PROJE METNİ (ÖZET) */}
      <section id="about" className="py-12">
        <div className="container grid gap-6 lg:grid-cols-2 pl-8 pr-4">
          <div className="card p-6">
            <h3 className="text-lg font-semibold">1) Kalori ve Besin Analizi</h3>
            <p className="muted mt-2">Kullanıcılar yiyecek fotoğrafı yükler; görsel tanıma ile kalori ve makrolar hesaplanır, hedeflerle karşılaştırılır.</p>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold">2) Hedef Bazlı Kişiselleştirme</h3>
            <p className="muted mt-2">Zayıflama, kilo alma, kas artışı hedeflerine göre plan/öneriler, BMI hesabı ve gelişim raporları.</p>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold">3) Zorunlu & Bölgesel Öneriler</h3>
            <p className="muted mt-2">Hedefe ve bölgeye özel haftalık besin önerileri; alerji/tercihlere göre özelleştirme.</p>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold">4) Su, Vitamin, Takviye</h3>
            <p className="muted mt-2">Kişiselleştirilebilir hatırlatmalarla su/vitamin/ilaç takibinde kal.</p>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold">5) Salon & Antrenör</h3>
            <p className="muted mt-2">Salon paneli, üyelik/ödemeler, antrenör ile iletişim ve takip; düşük maliyetle gelişim.</p>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold">6) Bildirim & Gelişim</h3>
            <p className="muted mt-2">Öğün/su/aktivite yönlendirmeleri ve eksik veri uyarıları; grafiklerle gelişimi izle.</p>
          </div>
        </div>
      </section>



      {/* KULLANICI YORUMLARI */}
      <section id="testimonials" className="py-12">
        <div className="container pl-8 pr-4">
          <h2 className="h2 text-center mb-12">Kullanıcı Deneyimleri</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="card p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-ink font-bold">A</div>
                <div className="ml-3">
                  <h4 className="font-semibold">Ahmet Y.</h4>
                  <p className="text-sm text-white/60">3 ay kullanıcı</p>
                </div>
              </div>
              <p className="text-sm text-white/80">"DailyFitAI sayesinde 8 kilo verdim. Fotoğraf çekip kalori hesaplama özelliği hayat kurtarıcı!"</p>
            </div>
            
            <div className="card p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-ink font-bold">E</div>
                <div className="ml-3">
                  <h4 className="font-semibold">Elif K.</h4>
                  <p className="text-sm text-white/60">6 ay kullanıcı</p>
                </div>
              </div>
              <p className="text-sm text-white/80">"Antrenörümle uygulama üzerinden iletişim kurmak çok pratik. Hedeflerime daha hızlı ulaşıyorum."</p>
            </div>
            
            <div className="card p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-ink font-bold">M</div>
                <div className="ml-3">
                  <h4 className="font-semibold">Mehmet S.</h4>
                  <p className="text-sm text-white/60">1 yıl kullanıcı</p>
                </div>
              </div>
              <p className="text-sm text-white/80">"Su hatırlatmaları ve vitamin takibi özellikleri gerçekten işe yarıyor. Sağlıklı alışkanlıklar kazandım."</p>
            </div>
          </div>
        </div>
      </section>

      {/* TEKNOLOJİ & GÜVENLİK */}
      <section id="technology" className="py-12">
        <div className="container pl-8 pr-4">
          <h2 className="h2 text-center mb-12">Teknoloji & Güvenlik</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">🤖 Yapay Zeka Teknolojisi</h3>
              <p className="text-sm text-white/80">Gelişmiş görsel tanıma algoritmaları ile yiyecekleri %95 doğrulukla tanıyor ve besin değerlerini hesaplıyor.</p>
            </div>
            
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">🔒 Veri Güvenliği</h3>
              <p className="text-sm text-white/80">Tüm verileriniz SSL/TLS şifreleme ile korunur. Kişisel bilgileriniz üçüncü taraflarla paylaşılmaz.</p>
            </div>
            
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">📊 Gelişmiş Analiz</h3>
              <p className="text-sm text-white/80">Makine öğrenmesi algoritmaları ile kişiselleştirilmiş öneriler ve gelişim takibi sunuyoruz.</p>
            </div>
            
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">☁️ Bulut Altyapısı</h3>
              <p className="text-sm text-white/80">Güvenilir bulut sunucularında saklanan verileriniz 7/24 erişilebilir ve yedeklenir.</p>
            </div>
          </div>
        </div>
      </section>

      {/* İNDİRME BÖLÜMÜ */}
      <section id="download" className="py-12">
        <div className="container pl-8 pr-4">
          <div className="card p-8 text-center">
            <h2 className="h2 mb-4">Hemen İndirin</h2>
            <p className="muted mb-8 max-w-2xl mx-auto">DailyFitAI'yi indirin ve sağlıklı yaşam yolculuğunuza bugün başlayın!</p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="#" className="btn-primary flex items-center gap-2">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                App Store'dan İndir
              </a>
              
              <a href="#" className="btn-ghost flex items-center gap-2">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                </svg>
                Google Play'den İndir
              </a>
            </div>
            

          </div>
        </div>
      </section>

      {/* SSS */}
      <section id="faq" className="py-12">
        <div className="container pl-8 pr-4">
          <h2 className="h2 text-center mb-12">Sık Sorulan Sorular</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="card p-6">
              <h3 className="font-semibold mb-2">Uygulama ücretsiz mi?</h3>
              <p className="text-sm text-white/80">Evet, temel özellikler ücretsizdir. Premium özellikler için aylık abonelik gereklidir.</p>
            </div>
            
            <div className="card p-6">
              <h3 className="font-semibold mb-2">Fotoğraf analizi ne kadar doğru?</h3>
              <p className="text-sm text-white/80">Yapay zeka algoritmamız %95 doğrulukla yiyecekleri tanır ve besin değerlerini hesaplar.</p>
            </div>
            
            <div className="card p-6">
              <h3 className="font-semibold mb-2">Verilerim güvende mi?</h3>
              <p className="text-sm text-white/80">Tüm verileriniz SSL şifreleme ile korunur ve üçüncü taraflarla paylaşılmaz.</p>
            </div>
            
            <div className="card p-6">
              <h3 className="font-semibold mb-2">Spor salonu entegrasyonu nasıl çalışır?</h3>
              <p className="text-sm text-white/80">Spor salonları özel panel ile üyelerini yönetebilir ve antrenörlerle iletişim kurabilir.</p>
            </div>
            
            <div className="card p-6">
              <h3 className="font-semibold mb-2">Aboneliği nasıl iptal edebilirim?</h3>
              <p className="text-sm text-white/80">App Store veya Google Play üzerinden aboneliğinizi kolayca iptal edebilirsiniz.</p>
            </div>
          </div>
        </div>
      </section>

      {/* İLETİŞİM */}
      <section id="contact" className="py-12">
        <div className="container pl-8 pr-4">
          <div className="card p-8 max-w-2xl mx-auto">
            <h2 className="h2 text-center mb-6">İletişime Geçin</h2>
            <p className="muted text-center mb-8">Sorularınız için bizimle iletişime geçin</p>
            
            {formSubmitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Mesajınız Başarıyla Gönderildi!</h3>
                <p className="text-white/80">Formunuz bize ulaştı. En kısa sürede size dönüş yapacağız.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Adınız" 
                    required
                    className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none placeholder:text-white/40 text-white"
                  />
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="E-posta" 
                    required
                    className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none placeholder:text-white/40 text-white"
                  />
                </div>
                
                <select 
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none text-white"
                >
                  <option value="">Konu seçin</option>
                  <option value="demo">Demo Talep</option>
                  <option value="partnership">İş Ortaklığı</option>
                  <option value="support">Teknik Destek</option>
                  <option value="other">Diğer</option>
                </select>
                
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4} 
                  placeholder="Mesajınız" 
                  required
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none placeholder:text-white/40 text-white"
                />
                
                <button type="submit" className="btn-primary w-full">Gönder</button>
              </form>
            )}
            
            <div className="mt-8 text-center">
              <p className="text-sm text-white/60 mb-2">Veya doğrudan iletişim:</p>
              <p className="text-sm text-white/80">📧 support@dailyfitai.com</p>
            </div>
          </div>
    </div>
      </section>

    </>
  );
}
