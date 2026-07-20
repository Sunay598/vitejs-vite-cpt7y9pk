const platformModules = [
  {
    number: "01",
    icon: "▥",
    color: "ochre",
    title: "Reporting Hub",
    description:
      "Sürdürülebilirlik raporlama sürecinizi veri toplamadan nihai açıklamaya kadar yönetin.",
    items: [
      "Organization",
      "Double Materiality",
      "Framework Management",
      "Data Collection",
      "Workflow",
      "Evidence Management",
      "Report Generator",
    ],
  },
  {
    number: "02",
    icon: "◎",
    color: "olive",
    title: "Calculation Engine",
    description:
      "Çevresel etkilerinizi güvenilir metodolojilerle hesaplayın ve analiz edin.",
    items: [
      "Carbon — GHG Protocol & ISO 14064-1",
      "Energy",
      "Water",
      "Waste",
      "LCA",
      "Circular Economy",
      "Climate Risk",
      "EU Taxonomy",
    ],
  },
  {
    number: "03",
    icon: "⌁",
    color: "aegean",
    title: "Monitoring & Intelligence",
    description:
      "Verilerinizi performans göstergelerine ve stratejik içgörülere dönüştürün.",
    items: [
      "Dashboard",
      "KPI",
      "Benchmark",
      "AI Assistant",
      "Scenario Analysis",
      "Risk Management",
      "Compliance Tracker",
    ],
  },
  {
    number: "04",
    icon: "◇",
    color: "lavender",
    title: "Academy",
    description:
      "Eğitim, yayın ve uzman içerikleriyle kurumsal sürdürülebilirlik yetkinliğinizi geliştirin.",
    items: [
      "E-Learning",
      "Certification",
      "Webinar",
      "Publications",
      "Best Practices",
      "Community",
    ],
  },
  {
    number: "05",
    icon: "♜",
    color: "terracotta",
    title: "Public Disclosure",
    description:
      "Kurumsal açıklama, güvence ve düzenleyici beyan süreçlerinizi yönetin.",
    items: [
      "Government Integration",
      "XBRL",
      "Assurance",
      "Regulatory Reporting",
    ],
  },
  {
    number: "06",
    icon: "⚙",
    color: "stone",
    title: "Platform Administration",
    description:
      "Kullanıcı, yetki, güvenlik ve sistem ayarlarınızı merkezi olarak yönetin.",
    items: [
      "Users",
      "Roles",
      "Security",
      "Audit Trail",
      "API",
      "System Settings",
    ],
  },
];

const heroFeatures = [
  {
    icon: "◉",
    title: "Insight",
    text: "Veriye dayalı sürdürülebilirlik içgörüleri",
  },
  {
    icon: "❧",
    title: "Strategy",
    text: "Hedeflerle uyumlu stratejik yönetim",
  },
  {
    icon: "▤",
    title: "Execution",
    text: "Ölçülebilir etki için akıllı uygulama",
  },
  {
    icon: "◇",
    title: "Value",
    text: "Kalıcı ve sürdürülebilir kurumsal değer",
  },
  {
    icon: "♧",
    title: "Sustainability",
    text: "Veri, zekâ ve aksiyonla gelecek",
  },
];

const benefits = [
  {
    icon: "◈",
    title: "Karmaşıklıkta Yön Bulun",
    text: "Farklı çerçeveleri, düzenlemeleri ve değer zinciri verilerini tek merkezde yönetin.",
  },
  {
    icon: "▱",
    title: "Verinizi Birleştirin",
    text: "Kurumsal verileri merkezi ve tutarlı bir veri modeli içinde yönetin.",
  },
  {
    icon: "✣",
    title: "Veriden İçgörü Üretin",
    text: "Analitik ve yapay zekâ destekli değerlendirmelerle karar süreçlerinizi güçlendirin.",
  },
  {
    icon: "⊕",
    title: "Performansı İyileştirin",
    text: "Hedef belirleyin, ilerlemeyi izleyin ve aksiyonların etkisini ölçün.",
  },
  {
    icon: "♢",
    title: "Güvenlik Odaklı Mimari",
    text: "Yetkilendirme, işlem geçmişi ve veri kontrolleriyle güvenli çalışın.",
  },
];

const storySymbols = [
  {
    number: "I",
    icon: "◉",
    iconClass: "owl",
    title: "Baykuş",
    subtitle: "Bilgelik ve İçgörü",
    text: "Athena’nın baykuşu, karanlıkta dahi görebilme yeteneğini ve bilgeliği temsil eder. ValenceOS için baykuş; karmaşık sürdürülebilirlik verileri içinde görünmeyeni fark etmek, riskleri ve fırsatları öngörmek ve veriyi karar verilebilir içgörüye dönüştürmektir.",
  },
  {
    number: "II",
    icon: "≋",
    iconClass: "sea",
    title: "Deniz",
    subtitle: "Güç ve Dönüşüm",
    text: "Poseidon’un denizi; gücü, hareketi ve dönüşümü simgeler. Bugünün kuruluşları da enerji, emisyon, su, tedarik zinciri ve iklim verilerinden oluşan büyük bir akışın içindedir. ValenceOS bu gücü reddetmez; onu bilgi ve stratejiyle doğru yöne taşır.",
  },
  {
    number: "III",
    icon: "❧",
    iconClass: "olive",
    title: "Zeytin Dalı",
    subtitle: "Dayanıklılık ve Değer",
    text: "Athena’nın armağanı olan zeytin ağacı, kaynakları tüketmeden nesiller boyunca değer üretmenin sembolüdür. ValenceOS için sürdürülebilirlik, kısa vadeli bir uyum çalışması değil; kök salan, gelişen ve zaman içinde kalıcı değer yaratan bir yönetim anlayışıdır.",
  },
  {
    number: "IV",
    icon: "✦",
    iconClass: "star",
    title: "Yıldız",
    subtitle: "Yön ve Öngörü",
    text: "Yıldızlar yüzyıllar boyunca denizcilere belirsizlik içinde yön gösterdi. ValenceOS’un yıldızı da kuruluşların sürdürülebilirlik yolculuğundaki referans noktasını temsil eder: güvenilir veri, doğru yön ve geleceği görebilen kararlar.",
  },
];

function BrandLogo({ footer = false }) {
  return (
    <a
      className={`brand ${footer ? "brand-footer" : ""}`}
      href="#top"
      aria-label="ValenceOS ana sayfa"
    >
      <img
        src="/valenceos-logo.png"
        alt="ValenceOS — Insight, Strategy, Execution, Value"
        className="brand-logo-image"
      />
    </a>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}

      <h2>{title}</h2>

      {description && (
        <p className="section-description">{description}</p>
      )}

      <div className="section-divider" aria-hidden="true">
        <span />
        <b>◆</b>
        <span />
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="site">
      <header className="header">
        <div className="header-inner">
          <BrandLogo />

          <nav className="navigation" aria-label="Ana menü">
            <a href="#platform">
              Platform <span>⌄</span>
            </a>

            <a href="#solutions">
              Çözümler <span>⌄</span>
            </a>

            <a href="#story">Hikâyemiz</a>
            <a href="#academy">Akademi</a>
            <a href="#about">Hakkımızda</a>
            <a href="#contact">İletişim</a>
          </nav>

          <div className="header-actions">
            <button className="language-button" type="button">
              ◎ TR <span>⌄</span>
            </button>

            <button className="login-button" type="button">
              Giriş Yap
            </button>

            <button className="demo-button demo-button-small" type="button">
              Demo Talep Et
            </button>
          </div>

          <button
            className="mobile-menu-button"
            type="button"
            aria-label="Menüyü aç"
          >
            ☰
          </button>
        </div>
      </header>

      <main>
        <section id="top" className="hero">
          <div className="hero-background" aria-hidden="true" />

          <div className="hero-olive" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>

          <div className="hero-inner">
            <div className="hero-copy">
              <p className="hero-eyebrow">
                SUSTAINABILITY INTELLIGENCE PLATFORM
              </p>

              <h1>
                Transforming Data
                <br />
                into <span>Sustainable Value</span>
              </h1>

              <div className="classical-divider">
                <span />
                <b>◆</b>
                <span />
              </div>

              <p className="hero-description">
                ValenceOS; kuruluşların sürdürülebilirlik verilerini
                toplamasına, hesaplamasına, izlemesine ve raporlamasına
                yardımcı olmak üzere tasarlanan bütünleşik bir
                sürdürülebilirlik zekâ platformudur.
              </p>

              <div className="hero-actions">
                <a className="primary-cta" href="#platform">
                  Platformu Keşfet
                  <span>→</span>
                </a>

                <a className="secondary-cta" href="#story">
                  Hikâyemizi Keşfet
                  <span>→</span>
                </a>
              </div>
            </div>
          </div>

          <div className="hero-feature-strip">
            {heroFeatures.map((feature) => (
              <div className="hero-feature" key={feature.title}>
                <div className="hero-feature-icon">{feature.icon}</div>

                <div>
                  <strong>{feature.title}</strong>
                  <span>{feature.text}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="platform" className="platform-section">
          <div className="greek-border" aria-hidden="true" />

          <div className="section-container">
            <SectionHeading
              eyebrow="PLATFORM MİMARİSİ"
              title="Bütünleşik Sürdürülebilirlik Yönetimi"
              description="Hesaplamadan raporlamaya, performans izlemeden kurumsal beyana kadar sürdürülebilirlik süreçlerinizi tek merkezde yönetin."
            />

            <div className="module-grid">
              {platformModules.map((module) => (
                <article className="module-card" key={module.title}>
                  <div className="module-card-header">
                    <span className="module-number">{module.number}</span>

                    <div className={`module-icon ${module.color}`}>
                      {module.icon}
                    </div>
                  </div>

                  <h3>{module.title}</h3>

                  <p className="module-description">
                    {module.description}
                  </p>

                  <ul>
                    {module.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <a className="module-link" href="#platform">
                    Detayları İncele
                    <span>→</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="story" className="brand-story-section">
          <div className="story-olive story-olive-left" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

          <div className="story-olive story-olive-right" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

          <div className="story-container">
            <div className="story-heading">
              <p className="story-eyebrow">
                THE STORY BEHIND VALENCEOS
              </p>

              <h2>
                Bilgelikten Yöne,
                <br />
                Veriden <span>Kalıcı Değere</span>
              </h2>

              <div className="story-divider" aria-hidden="true">
                <span />
                <b>◆</b>
                <span />
              </div>

              <p className="story-intro">
                Antik anlatıya göre Athena ile Poseidon, yeni kurulacak
                kentin koruyucusu olmak için insanlığa iki farklı armağan
                sundu. Poseidon denizin gücünü, Athena ise zeytin ağacının
                uzun ömürlü değerini armağan etti. İnsanlar, kaynakları
                tüketmeden nesiller boyunca değer üreten zeytin ağacını
                seçti.
              </p>

              <p className="story-intro story-intro-secondary">
                ValenceOS bu seçimin modern dünyadaki karşılığıdır:
                ham gücü bilgelikle yönetmek, veriyi öngörüye dönüştürmek
                ve bugünün kararlarını geleceğin sorumluluğuyla
                buluşturmak.
              </p>
            </div>

            <div className="story-symbols">
              {storySymbols.map((symbol) => (
                <article className="story-symbol" key={symbol.title}>
                  <div className="story-number">{symbol.number}</div>

                  <div
                    className={`story-icon story-icon-${symbol.iconClass}`}
                  >
                    {symbol.icon}
                  </div>

                  <h3>{symbol.title}</h3>

                  <span className="story-subtitle">
                    {symbol.subtitle}
                  </span>

                  <p>{symbol.text}</p>
                </article>
              ))}
            </div>

            <div className="story-manifesto">
              <div className="manifesto-line">
                <span>Baykuş</span>
                <b>görür.</b>
              </div>

              <div className="manifesto-line">
                <span>Yıldız</span>
                <b>yön gösterir.</b>
              </div>

              <div className="manifesto-line">
                <span>Zeytin ağacı</span>
                <b>kalıcı değer üretir.</b>
              </div>

              <div className="manifesto-line">
                <span>Deniz</span>
                <b>dönüşümün gücünü taşır.</b>
              </div>

              <div className="manifesto-divider">◆</div>

              <p>
                ValenceOS, ham gücün bilgelikle yönetildiği ve doğru
                yönün güvenilir veriyle bulunduğu bir gelecek için
                tasarlandı.
              </p>
            </div>

            <div className="story-values">
              <div>
                <strong>INSIGHT</strong>
                <span>Gör</span>
              </div>

              <i>◆</i>

              <div>
                <strong>STRATEGY</strong>
                <span>Yön Belirle</span>
              </div>

              <i>◆</i>

              <div>
                <strong>EXECUTION</strong>
                <span>Harekete Geç</span>
              </div>

              <i>◆</i>

              <div>
                <strong>VALUE</strong>
                <span>Kalıcı Değer Yarat</span>
              </div>
            </div>
          </div>
        </section>

        <section id="solutions" className="benefits-section">
          <div className="section-container">
            <SectionHeading
              eyebrow="NEDEN VALENCEOS?"
              title="Navigate Sustainability with Intelligence"
              description="Sürdürülebilirlik verilerini stratejiye dönüştürün; riskleri yönetin, uyumu güçlendirin ve performansı güvenle geliştirin."
            />

            <div className="benefits-grid">
              {benefits.map((benefit) => (
                <article className="benefit-card" key={benefit.title}>
                  <div className="benefit-icon">{benefit.icon}</div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="cta-content">
            <div>
              <p className="cta-eyebrow">
                INSIGHT · STRATEGY · EXECUTION · VALUE
              </p>

              <h2>Verinizi sürdürülebilir değere dönüştürün.</h2>

              <p>
                ValenceOS platformunun kuruluşunuz için nasıl
                yapılandırılabileceğini birlikte değerlendirelim.
              </p>
            </div>

            <div className="cta-actions">
              <button className="demo-button" type="button">
                Demo Talep Et
                <span>→</span>
              </button>

              <a href="#contact" className="contact-button">
                İletişime Geç
                <span>→</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <BrandLogo footer />

            <p className="footer-values">
              INSIGHT | STRATEGY | EXECUTION | VALUE
            </p>

            <p>
              Kuruluşların sürdürülebilirlik verilerini hesaplamasına,
              yönetmesine, izlemesine ve raporlamasına yardımcı olmak
              üzere geliştirilen bütünleşik dijital platform.
            </p>
          </div>

          <div className="footer-column">
            <h3>Platform</h3>
            <a href="#platform">Reporting Hub</a>
            <a href="#platform">Calculation Engine</a>
            <a href="#platform">Monitoring & Intelligence</a>
            <a href="#platform">Academy</a>
          </div>

          <div className="footer-column">
            <h3>Kurumsal</h3>
            <a href="#story">Hikâyemiz</a>
            <a href="#about">Hakkımızda</a>
            <a href="#contact">İletişim</a>
            <a href="#privacy">Gizlilik Politikası</a>
          </div>

          <div className="footer-column">
            <h3>Kaynaklar</h3>
            <a href="#resources">Rehberler</a>
            <a href="#resources">Mevzuat</a>
            <a href="#resources">Standartlar</a>
            <a href="#resources">Sık Sorulan Sorular</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 ValenceOS. Tüm hakları saklıdır.</span>

          <div>
            <a href="#privacy">Gizlilik</a>
            <a href="#terms">Kullanım Koşulları</a>
            <a href="#cookies">Çerez Politikası</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
import "./App.css";
