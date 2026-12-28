import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowLeft, ArrowUpLeft, Check, ChevronDown, Factory, LayoutGrid, MapPin, Menu, PanelsTopLeft, Ruler, X } from 'lucide-react'
import '@fontsource-variable/vazirmatn'
import './style.css'

const navigation = [
  ['home', 'صفحه اصلی'],
  ['products', 'محصولات'],
  ['services', 'خدمات'],
  ['inspiration', 'نمونه‌کارها'],
  ['contact', 'تماس با ما'],
]

const products = [
  { title: 'کابینت ام‌دی‌اف', description: 'انتخاب رنگ و طرح متناسب با فضای آشپزخانه', image: 'featured', alt: 'کابینت روشن با درهای ساده و طرح چوب' },
  { title: 'کابینت آماده', description: 'کابینت زمینی و دیواری در اندازه‌های مشخص', image: 'light', alt: 'آشپزخانه با کابینت‌های روشن' },
  { title: 'کابینت سفارشی', description: 'طراحی و ساخت بر اساس ابعاد آشپزخانه', image: 'walnut', alt: 'آشپزخانه‌ای با کابینت‌های گردویی' },
  { title: 'کمد دیواری', description: 'ساخت کمد متناسب با فضای اتاق و نیاز شما', image: 'wardrobe', alt: 'کمد دیواری چوبی با قفسه‌های باز' },
  { title: 'سرویس کامل آشپزخانه', description: 'امکان سفارش کابینت همراه با گاز، سینک، هود و آبچکان', image: 'detail', alt: 'جزئیات اتصال صفحه سنگی و کابینت چوبی' },
]

const features = [
  [Factory, 'خرید مستقیم از تولیدی'],
  [Ruler, 'امکان ساخت سفارشی'],
  [LayoutGrid, 'فروش تک و عمده'],
]

const specs = [
  '۳ متر کابینت زمینی',
  '۳ متر کابینت دیواری',
  'ارتفاع کابینت دیواری ۶۰ سانتی‌متر',
  'لولای آرام‌بند',
  'امکان سفارش همراه با گاز، سینک، هود و آبچکان',
]

function Photo({ asset, alt, eager = false, className = '' }) {
  return <img className={className} src={import.meta.env.BASE_URL + 'images/' + asset + '.webp'} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} />
}

function Brand() {
  return <a href="#home" className="brand"><span className="brand-mark"><PanelsTopLeft aria-hidden="true" size={21} strokeWidth={1.5} /></span>تولیدی کابینت</a>
}

function Action({ href = '#contact', children, quiet = false, onClick }) {
  return <a href={href} onClick={onClick} className={'action ' + (quiet ? 'action-quiet' : 'action-fill')}>{children}<ArrowLeft aria-hidden="true" size={17} /></a>
}

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header" onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false) }}>
      <div className="shell header-inner">
        <Brand />
        <nav id="main-navigation" aria-label="منوی اصلی" className={open ? 'nav nav-open' : 'nav'}>
          {navigation.map(([id, title]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{title}</a>)}
        </nav>
        <a className="header-cta" href="#contact" onClick={() => setOpen(false)}>استعلام قیمت <ArrowUpLeft size={15} aria-hidden="true" /></a>
        <button className="menu-toggle" type="button" aria-label={open ? 'بستن منو' : 'باز کردن منو'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  )
}

function Inquiry({ order, setOrder }) {
  const [tested, setTested] = useState(false)

  return (
    <form className="inquiry" onSubmit={(event) => { event.preventDefault(); setTested(true) }} onChange={() => setTested(false)}>
      <p className="form-note">فرم نمایشی است. لطفاً برای آزمایش، اطلاعات فرضی وارد کنید.</p>
      <div className="form-grid">
        <label>نام و نام خانوادگی<input required autoComplete="off" placeholder="نام و نام خانوادگی" /></label>
        <label>شماره تماس<input required type="tel" inputMode="tel" autoComplete="off" placeholder="شماره تماس" /></label>
        <label className="span-full">نوع سفارش
          <span className="select-wrap">
            <select required value={order} onChange={(event) => setOrder(event.target.value)}>
              <option value="">نوع سفارش را انتخاب کنید</option>
              <option>کابینت ام‌دی‌اف شش متری</option>
              {products.map(({ title }) => <option key={title}>{title}</option>)}
              <option>درخواست مشاوره</option>
            </select>
            <ChevronDown aria-hidden="true" size={17} />
          </span>
        </label>
        <label className="span-full">توضیحات<textarea rows={3} placeholder="دربارهٔ ابعاد، طرح یا نیازتان بنویسید." /></label>
      </div>
      <button type="submit" className="action action-fill">آزمایش فرم <ArrowLeft aria-hidden="true" size={17} /></button>
      <p role="status" className="form-status">{tested && 'آزمایش فرم انجام شد. اطلاعاتی ارسال یا ذخیره نشد.'}</p>
    </form>
  )
}

function App() {
  const [order, setOrder] = useState('')
  const chooseConsultation = () => setOrder('درخواست مشاوره')

  return (
    <>
      <a className="skip-link" href="#home">رفتن به محتوای اصلی</a>
      <Header />
      <main id="home">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="eyebrow"><MapPin size={15} aria-hidden="true" /> تهران، یافت‌آباد</span>
            <h1 id="hero-title">آشپزخانه‌ای مطابق<br className="desktop-break" /> با <em>سلیقه شما</em></h1>
            <p>طراحی و تولید انواع کابینت ام‌دی‌اف و کمد دیواری، با امکان ساخت سفارشی و خرید مستقیم از تولیدی.</p>
            <div className="action-row">
              <Action href="#products">مشاهده محصولات</Action>
              <Action quiet onClick={chooseConsultation}>درخواست مشاوره</Action>
            </div>
          </div>
          <figure className="hero-figure">
            <Photo asset="hero" alt="آشپزخانهٔ معاصر با کابینت بلوط، جزیرهٔ سنگی و نور طبیعی" eager />
            <figcaption>تصویر مرجع طراحی</figcaption>
          </figure>
        </section>

        <ul className="advantages shell grid grid-cols-1 sm:grid-cols-3" aria-label="مزایای خرید">
          {features.map(([Icon, title]) => <li key={title}><Icon size={23} strokeWidth={1.45} aria-hidden="true" />{title}</li>)}
        </ul>

        <section className="featured" aria-labelledby="featured-title" id="products">
          <div className="shell feature-grid">
            <figure className="feature-image">
              <Photo asset="featured" alt="تصویر مرجع کابینت زمینی طرح چوب و کابینت دیواری کرم" />
              <figcaption>تصویر مرجع طراحی</figcaption>
            </figure>
            <div className="feature-copy">
              <span className="eyebrow">محصول شاخص</span>
              <h2 id="featured-title">کابینت ام‌دی‌اف<br /> شش متری</h2>
              <ul className="specs">
                {specs.map((spec) => <li key={spec}><Check size={17} aria-hidden="true" />{spec}</li>)}
              </ul>
              <Action onClick={() => setOrder('کابینت ام‌دی‌اف شش متری')}>استعلام قیمت و سفارش</Action>
            </div>
          </div>
        </section>

        <section className="shell section-pad" id="services" aria-labelledby="services-title">
          <div className="section-heading"><h2 id="services-title">محصولات و خدمات</h2></div>
          <div className="products-grid">
            {products.map(({ title, description, image, alt }) => (
              <article className="product" key={title}>
                <Photo asset={image} alt={alt} />
                <a className="product-link" href="#contact" onClick={() => setOrder(title)}>
                  <div><h3>{title}</h3><p>{description}</p></div>
                  <ArrowUpLeft aria-hidden="true" size={19} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="inspiration section-pad" id="inspiration" aria-labelledby="inspiration-title">
          <div className="shell">
            <div className="section-heading split-heading">
              <h2 id="inspiration-title">ایده‌هایی برای فضای خانه شما</h2>
              <p>تصاویر مرجع برای انتخاب سبک، رنگ و متریال</p>
            </div>
            <div className="gallery">
              <figure><Photo asset="walnut" alt="کابینت‌های گردویی در آشپزخانه‌ای معاصر" /><figcaption>چوب تیره و سنگ روشن</figcaption></figure>
              <figure><Photo asset="wardrobe" alt="کمد دیواری روشن با قفسه‌های باز" /><figcaption>کمد دیواری با طرح چوب روشن</figcaption></figure>
              <figure><Photo asset="light" alt="آشپزخانه با کابینت‌های روشن و نور طبیعی" /><figcaption>کابینت روشن برای آشپزخانه</figcaption></figure>
            </div>
          </div>
        </section>

        <section className="custom shell section-pad" aria-labelledby="custom-title">
          <div className="custom-copy">
            <h2 id="custom-title">هر خانه، طراحی<br /> مخصوص خودش را دارد</h2>
            <p>امکان ساخت کابینت و کمد دیواری متناسب با ابعاد، نیاز و سلیقه شما.</p>
            <Action onClick={chooseConsultation}>درخواست مشاوره</Action>
          </div>
          <Photo asset="detail" alt="جزئیات صفحه سنگی روشن و رگه‌های چوب کابینت" />
        </section>

        <section className="contact section-pad" id="contact" aria-labelledby="contact-title">
          <div className="shell contact-grid">
            <div>
              <span className="eyebrow">تماس با ما</span>
              <h2 id="contact-title">آشپزخانه جدیدتان<br /> از اینجا شروع می‌شود</h2>
              <p className="location"><MapPin size={19} aria-hidden="true" /> تهران، یافت‌آباد شمالی</p>
            </div>
            <Inquiry order={order} setOrder={setOrder} />
          </div>
        </section>
      </main>
      <footer>
        <div className="shell footer-inner">
          <div><Brand /><p>تهران، یافت‌آباد شمالی</p></div>
          <nav aria-label="پیوندهای پایین صفحه">{navigation.map(([id, title]) => <a key={id} href={'#' + id}>{title}</a>)}</nav>
          <div className="footer-contact"><p>تلفن و ایمیل پس از تأیید تولیدی درج می‌شوند.</p><a href="#home">بازگشت به بالا <ArrowDown className="rotate-180" size={15} aria-hidden="true" /></a></div>
        </div>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
