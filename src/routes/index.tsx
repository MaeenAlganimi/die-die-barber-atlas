import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowDownLeft, ArrowUpLeft, Plus, Menu, X, MoveUpRight } from 'lucide-react';
import studio from '../assets/studio.jpeg.asset.json';
import shears from '../assets/shears.png.asset.json';
import razor from '../assets/razor.webp.asset.json';
import paper from '../assets/paper.webp.asset.json';
import carton from '../assets/carton.webp.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'DIE DIE — عدّتك تفرق. شغلك يبان.' },
    { name: 'description', content: 'DIE DIE — لوازم الحلاقة بالجملة في ليبيا. اكتشف عالم الشفرات والمقصات وأساسيات الصالون.' },
    { property: 'og:title', content: 'DIE DIE — Professional Barber Supplies' },
    { property: 'og:description', content: 'عدّتك تفرق. شغلك يبان. لوازم الحلاقة بالجملة في ليبيا.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

function BladeMark() {
  return <svg viewBox="0 0 100 56" aria-hidden="true"><path d="M11 2h78v7h7v38h-7v7H11v-7H4V9h7z" fill="currentColor"/><path d="M12 13h76M12 43h76" className="blade-rule"/><text x="50" y="36" textAnchor="middle" className="blade-text">DIE DIE</text></svg>;
}
const products = [
  { id: 'razors', name: 'الموس الكلاسيكي', english: 'THE STRAIGHT RAZOR', image: razor.url, description: 'تفصيلة أساسية في عدّة الحلاق.', code: '01 / RAZORS' },
  { id: 'scissors', name: 'مقصات الحلاقة', english: 'PRECISION SHEARS', image: shears.url, description: 'للقص، للتحديد، وللتفاصيل.', code: '02 / TOOLS' },
  { id: 'neck-paper', name: 'شرايط الرقبة', english: 'NECK STRIPS', image: paper.url, description: 'من أساسيات كل كرسي حلاقة.', code: '03 / ESSENTIALS' },
  { id: 'packs', name: 'عدّة الصالون', english: 'THE DAILY KIT', image: carton.url, description: 'أساسيات شغلك، في تشكيلة واحدة.', code: '04 / THE KIT' },
];
function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  return (
    <div className="storefront" dir="rtl" lang="ar">
      <div className="announcement"><span>لوازم الحلاقة بالجملة · ليبيا</span><span dir="ltr">FOR THE CRAFT. FOR THE BARBER.</span></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="DIE DIE الرئيسية"><BladeMark/><span><b dir="ltr">DIE DIE</b><small>لوازم الحلاقة الاحترافية</small></span></a>
        <nav className="desktop-nav" aria-label="القائمة الرئيسية"><a href="#collection">التشكيلة</a><a href="#essentials">أساسياتك</a><a href="#story">عالم داي داي</a></nav>
        <div className="header-actions"><span className="language-label">العربية <span> / LY</span></span><button className="contact-button" onClick={() => setContactOpen(true)}>خلّينا نتواصل <ArrowUpLeft size={17}/></button><button className="mobile-toggle" aria-label={menuOpen ? 'سكر القائمة' : 'افتح القائمة'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></div>
      </header>
      {menuOpen && <nav className="mobile-nav" aria-label="قائمة الهاتف">{[['التشكيلة','collection'],['أساسياتك','essentials'],['عالم داي داي','story']].map(([name,id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{name}<ArrowUpLeft size={18}/></a>)}</nav>}
      <main>
        <section className="hero" id="home">
          <div className="hero-topline"><span><i/> للي يعرف قيمة عدّته</span><span dir="ltr">DIE DIE / PROFESSIONAL SUPPLIES</span></div>
          <div className="hero-layout">
            <div className="hero-copy"><div className="eyebrow">عدّة الحلاق. بطابع مختلف.</div><h1>عدّتك تفرق.<br/><span>شغلك يبان.</span></h1><p>شفرات، مقصات، وشرايط رقبة.<br/>أساسيات شغلك، بروح <b dir="ltr">DIE DIE</b>.</p><a className="primary-cta" href="#collection">شوف التشكيلة <ArrowDownLeft size={22}/></a><div className="hero-signature" dir="ltr">STOCK IT.<br/><span>SHAVE IT.</span></div></div>
            <div className="hero-art"><div className="image-coordinate" dir="ltr">THE EVERYDAY ESSENTIALS — 01</div><div className="blade-frame"><img src={studio.url} alt="تصوّر لعدّة DIE DIE: علبة، موس، شفرات وشرايط رقبة" width={1920} height={1920} fetchPriority="high"/></div><span className="image-sticker" dir="ltr">BUILT AROUND<br/><b>YOUR CRAFT.</b><MoveUpRight size={20}/></span><div className="image-caption"><span>العدّة اللي تكمل شغلك.</span><small>صورة تصوّرية للعلامة</small></div></div>
          </div>
          <div className="hero-bottom"><span dir="ltr">BLADES / SHEARS / DAILY ESSENTIALS</span><a href="#essentials">اكتشف التفاصيل <ArrowDownLeft size={16}/></a><span dir="ltr">SCROLL TO EXPLORE ↓</span></div>
        </section>
        <div className="brand-strip" aria-hidden="true" dir="ltr"><span>TOOLS OF THE TRADE</span><Plus/><span>عدة تفرق</span><Plus/><span>DIE DIE</span><Plus/><span>شغل يبان</span><Plus/><span>TOOLS OF THE TRADE</span></div>
        <section className="essentials section-wrap" id="essentials">
          <div className="section-heading"><div><span className="section-label" dir="ltr">01 — THE ESSENTIALS</span><h2>كل شغل حلو،<br/>يبدأ بعدّة صح.</h2></div><p>من أول تمريرة لآخر تفصيلة.<br/>اكتشف أساسيات كرسيك.</p></div>
          <div className="category-grid">
            <a className="category category-dark" href="#scissors"><img src={shears.url} alt="مقص حلاقة على سطح داكن" width={1472} height={1104} loading="lazy"/><div className="category-top"><span dir="ltr">01 / THE TOOLS</span><ArrowUpLeft/></div><div className="category-bottom"><h3>المقصات والأدوات</h3><span>للتفاصيل اللي تفرق</span></div></a>
            <a className="category category-light" href="#razors"><img src={razor.url} alt="موس كلاسيكي بمقبض فاتح" width={1228} height={825} loading="lazy"/><div className="category-top"><span dir="ltr">02 / THE EDGE</span><ArrowUpLeft/></div><div className="category-bottom"><h3>الشفرات والموس</h3><span>أساس عدّة الحلاق</span></div></a>
            <a className="category category-light" href="#neck-paper"><img src={paper.url} alt="لفة شرايط رقبة بيضاء" width={787} height={787} loading="lazy"/><div className="category-top"><span dir="ltr">03 / THE DAILY</span><ArrowUpLeft/></div><div className="category-bottom"><h3>شرايط الرقبة</h3><span>تفاصيل يومك، تهمّنا</span></div></a>
          </div>
        </section>
        <section className="collection section-wrap" id="collection"><div className="section-heading"><div><span className="section-label" dir="ltr">02 — THE COLLECTION</span><h2>عدّة تستاهل مكانها.</h2></div><span className="collection-note">تشكيلة تصوّرية · بدون أسعار أو طلبات</span></div><div className="product-grid">{products.map(product => <article className="product" id={product.id} key={product.id}><div className="product-image"><img src={product.image} alt={product.name} width={1000} height={900} loading="lazy"/><span dir="ltr">{product.code}</span></div><div className="product-info"><h3>{product.name}</h3><ArrowUpLeft size={20}/></div><span className="product-english" dir="ltr">{product.english}</span><p>{product.description}</p></article>)}</div><div className="collection-foot"><span>الصور للتصوّر البصري، مش تأكيد لتوفّر المنتجات.</span><span dir="ltr">LESS NOISE. MORE CRAFT.</span></div></section>
        <section className="story" id="story"><div className="story-image"><img src={shears.url} alt="تفاصيل مقص حلاقة بإضاءة نحاسية" width={1472} height={1104} loading="lazy"/><span dir="ltr">THE ART IS IN THE DETAILS.</span></div><div className="story-copy"><span className="section-label" dir="ltr">03 — THE DIE DIE WAY</span><h2>تفاصيل صغيرة.<br/><span>شغل يبان.</span></h2><p>الحلاقة صنعة. وكل صنعة ليها عدّتها.<br/>داي داي، عالم لوازم الحلاقة للي يهتم<br className="desktop-break"/> بكل تفصيلة في شغله.</p><a href="#collection" className="story-link">اكتشف عالم عدّتك <ArrowUpLeft size={20}/></a><div className="story-seal"><BladeMark/><span>FOR THE CRAFT.<br/>FOR THE BARBER.</span></div></div></section>
        <section className="closing section-wrap"><span className="section-label" dir="ltr">YOUR CHAIR. YOUR CRAFT. YOUR TOOLS.</span><h2>كرسيك. صنْعتك. <span>عدّتك.</span></h2><div className="closing-bottom"><p>عندك صالون ولا تاجر جملة؟<br/>خلّينا نكون جزء من عالمك.</p><button className="primary-cta" onClick={() => setContactOpen(true)}>خلّينا نتواصل <ArrowUpLeft size={22}/></button></div></section>
      </main>
      <footer className="footer"><div className="footer-top"><a href="#home" aria-label="ارجع للأعلى"><BladeMark/></a><span>لوازم الحلاقة بالجملة · ليبيا</span><a href="#home">للأعلى <ArrowUpLeft size={16}/></a></div><div className="footer-wordmark" dir="ltr">DIE DIE<span>®</span></div><div className="footer-bottom"><span dir="ltr">© 2026 DIE DIE. FOR THE CRAFT.</span><span>نسخة تصوّرية · لا تستقبل طلبات</span><span dir="ltr">PROFESSIONAL BARBER SUPPLIES</span></div></footer>
      <Dialog.Root open={contactOpen} onOpenChange={setContactOpen}><Dialog.Portal><Dialog.Overlay className="modal-backdrop"><Dialog.Content className="contact-modal"><button className="modal-close" aria-label="سكر النافذة" autoFocus onClick={() => setContactOpen(false)}><X/></button><BladeMark/><span className="section-label" dir="ltr">LET’S TALK CRAFT.</span><Dialog.Title asChild><h2>خلّينا نتواصل.</h2></Dialog.Title><Dialog.Description asChild><p>هذه نسخة تصوّرية للموقع. تفاصيل التواصل الرسمية بتنضاف قريب، ومش متاح إرسال طلبات توا.</p></Dialog.Description><button className="primary-cta" onClick={() => setContactOpen(false)}>تمام، نرجع للتشكيلة <ArrowUpLeft size={18}/></button></Dialog.Content></Dialog.Overlay></Dialog.Portal></Dialog.Root>
    </div>
  );
}
