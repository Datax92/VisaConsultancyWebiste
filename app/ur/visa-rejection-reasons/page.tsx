import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { GROUNDS } from "@/lib/refusals";
import { SCHENGEN_PK_TOTAL } from "@/lib/europe";
import { ogFor, twFor } from "@/lib/seo";
import { pageLd } from "@/lib/schema";
import { JsonLd, ContactCard } from "@/components/ui";

// Urdu version of /blog/visa-rejection-reasons. The two pages point at each other with hreflang.
// <html lang> stays "en" (one root layout); the content carries lang="ur" dir="rtl".
const PATH = "/ur/visa-rejection-reasons";
const EN = "/blog/visa-rejection-reasons";
const TITLE = "ویزا ریجیکشن کی وجوہات: امریکہ، برطانیہ، شینگن، کینیڈا";
const DESC = "پاکستانیوں کے امریکہ، برطانیہ، شینگن، کینیڈا اور آسٹریلیا کے ویزے کیوں ریجیکٹ ہوتے ہیں، ریفیوزل لیٹر کا مطلب کیا ہے، اور ہر وجہ کو کیسے ٹھیک کریں۔";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH, languages: { "en-PK": EN, "ur-PK": PATH, "x-default": EN } },
  openGraph: { ...ogFor(PATH, TITLE, DESC), locale: "ur_PK" },
  twitter: twFor(TITLE, DESC),
};

const STRICT = [
  "نیا پاسپورٹ جس پر کوئی سفر نہیں: افسر کے پاس کوئی ثبوت نہیں کہ آپ باہر جا کر واپس آئے ہیں",
  "پاکستان سے تعلق کاغذ پر ثابت نہیں: نوکری، کاروبار، جائیداد اور خاندان",
  "بینک بیلنس جو آپ کی تنخواہ یا کاروبار کے ریکارڈ سے میل نہیں کھاتا",
  "رقم، سفر کا مقصد اور پروگرام ایک قابلِ یقین کہانی نہیں بناتے",
  "پرانا ریفیوزل یا اوور اسٹے فارم میں ظاہر نہیں کیا",
];

const ASIAN = [
  "بینک اسٹیٹمنٹ اصلی نہیں، یا ایمبیسی کے اصول (مدت، بیلنس، بینک کی مہر) کے مطابق نہیں",
  "ملازمت پیشہ افراد کی تازہ سیلری سلپس یا ادارے کا NOC موجود نہیں",
  "کاروباری افراد کے پاس NTN نہیں، یا FBR کے ٹیکس ریٹرن جمع نہیں",
  "پاسپورٹ بلیک لسٹ، ڈی پورٹ یا بلاک ہے",
];

const COUNTRY: { key: string; h: string; means: string; fix: string }[] = [
  { key: "united-states", h: "امریکہ: سیکشن 214(b)", means: "انٹرویو کے دو منٹ میں افسر کو یقین نہیں آیا کہ آپ پاکستان واپس آئیں گے۔ یہ آپ کے کاغذات پر فیصلہ نہیں، کیونکہ وہ کم ہی دیکھے جاتے ہیں۔ 221(g) کی پرچی الگ چیز ہے: اس کا مطلب مزید کارروائی یا کوئی کاغذ کم ہے، حتمی انکار نہیں۔", fix: "دوبارہ تب اپلائی کریں جب کچھ حقیقی بدلا ہو: نئی نوکری، ترقی، بڑھتا کاروبار یا دوسرے ملکوں کے سفر۔ جواب مختصر رکھیں اور DS-160 کے عین مطابق۔" },
  { key: "united-kingdom", h: "برطانیہ: پیراگراف V 4.2", means: "افسر مطمئن نہیں کہ آپ حقیقی وزیٹر ہیں جو واپس جائیں گے، یا یہ کہ سفر کی رقم واقعی آپ کی ہے۔ اپلائی سے ہفتہ پہلے چند لاکھ کی ڈپازٹ، جس کے پیچھے سیل ڈیڈ، گفٹ ڈیڈ یا انوائس نہ ہو، اکیلی ہی ریجیکشن کے لیے کافی ہے۔", fix: "ہر بڑی رقم کا ذریعہ کاغذ سے دکھائیں اور چھٹی کی تاریخیں ادارے کے خط سے ملائیں۔ برطانیہ کے وزٹ ویزے پر اپیل نہیں ہوتی، اس لیے درست کی ہوئی نئی درخواست ہی راستہ ہے۔" },
  { key: "schengen", h: "شینگن: ریفیوزل فارم", means: `عموماً ان میں سے کوئی وجہ نشان زد ہوتی ہے: سفر کا مقصد ثابت نہیں، واپسی کا ارادہ ثابت نہیں، رقم ناکافی، یا کاغذات قابلِ اعتبار نہیں۔ 2025 میں پاکستان سے جمع ہونے والی شینگن درخواستوں میں سے ${SCHENGEN_PK_TOTAL.refusal}% ریجیکٹ ہوئیں (یورپی کمیشن کا ڈیٹا)۔`, fix: "اسی ملک میں اپلائی کریں جہاں سب سے زیادہ راتیں گزاریں گے، ہر رات کی بکنگ رکھیں، انشورنس کم از کم €30,000 کی ہو۔ لیٹر پر لکھی مدت کے اندر اپیل کی جا سکتی ہے، یا نئی درخواست دیں۔" },
  { key: "canada", h: "کینیڈا: IRPR 179(b)", means: "افسر مطمئن نہیں کہ آپ مدت ختم ہونے پر کینیڈا چھوڑ دیں گے۔ عموماً خاندانی تعلق، سفر کا مقصد، ٹریول ہسٹری یا مالی حالت کا حوالہ دیا جاتا ہے۔", fix: "GCMS نوٹس آن لائن منگوائیں: ان میں افسر کی اصل وجہ لکھی ہوتی ہے۔ پھر نئی درخواست میں ہر وجہ کا جواب ثبوت کے ساتھ دیں۔" },
  { key: "australia", h: "آسٹریلیا اور نیوزی لینڈ: حقیقی وزیٹر", means: "افسر مطمئن نہیں کہ سفر حقیقی اور عارضی ہے: واپسی کی وجوہات کمزور، یا مقصد رقم اور پروگرام سے میل نہیں کھاتا۔ نیوزی لینڈ کا ریفیوزل بھی یہی کہتا ہے۔", fix: "دکھائیں کہ آپ کو واپس کیا لاتا ہے (نوکری، کاروبار، خاندان)۔ کوئی مشکوک کاغذ کبھی جمع نہ کریں: جعلی کاغذ پر کئی سال کی پابندی لگتی ہے۔" },
  { key: "ireland", h: "آئرلینڈ: دو ماہ میں اپیل", means: "افسر آپ کے پاکستان سے تعلق یا رقم کے ذریعے سے مطمئن نہیں ہوا۔", fix: "آئرلینڈ میں ریفیوزل کے دو ماہ کے اندر اپیل ہو سکتی ہے۔ ہر وجہ کا جواب نئے ثبوت سے دیں، پرانی فائل دوبارہ نہیں۔" },
];

const FAQS = [
  { q: "کیا ریفیوزل ریکارڈ میں رہتا ہے؟", a: "جی ہاں۔ امریکہ، برطانیہ، کینیڈا، آسٹریلیا اور شینگن ممالک معلومات شیئر کرتے ہیں، اور ہر فارم پرانے ریفیوزل کا پوچھتا ہے۔ ہمیشہ ظاہر کریں: چھپانا دھوکہ دہی سمجھا جاتا ہے۔" },
  { q: "کبھی سفر نہیں کیا، کیا امریکہ یا برطانیہ کا ویزا مل سکتا ہے؟", a: "ممکن ہے، لیکن نیا پاسپورٹ ریجیکشن کی سب سے عام وجہ ہے جو ہم دیکھتے ہیں۔ پہلے آسان ممالک کے پانچ چھ سفر درخواست کو کہیں زیادہ مضبوط بنا دیتے ہیں۔" },
  { q: "ملائیشیا یا تھائی لینڈ کا ویزا کیوں ریجیکٹ ہوا؟", a: "ایشیائی ویزے عموماً کاغذات کی وجہ سے ریجیکٹ ہوتے ہیں: بینک اسٹیٹمنٹ ایمبیسی کے اصول کے مطابق نہیں، سیلری سلپس یا NOC نہیں، کاروباری افراد کا NTN یا ٹیکس ریٹرن نہیں، یا پاسپورٹ پر پابندی۔" },
];

export default function Page() {
  return (
    <>
      <section className="hero">
        <div className="wrap" lang="ur" dir="rtl">
          <nav className="crumbs" aria-label="Breadcrumb">
            <span><Link href="/">ہوم</Link><span aria-hidden> / </span></span>
            <span><Link href="/blog">بلاگ</Link><span aria-hidden> / </span></span>
            <span><span>ویزا ریجیکشن کی وجوہات</span></span>
          </nav>
          <span className="eyebrow">گائیڈ · امریکہ، برطانیہ، شینگن، کینیڈا</span>
          <h1 className="is-rtl" style={{ maxWidth: 900 }}>امریکہ، برطانیہ، شینگن، کینیڈا اور آسٹریلیا کے ویزے کیوں ریجیکٹ ہوتے ہیں، اور ہر وجہ کا حل</h1>
          <p className="lead is-rtl" style={{ maxWidth: 760 }}>سخت ممالک کے ریفیوزل ایک ہی طرز پر ہوتے ہیں۔ لیٹر میں قانونی وجہ لکھی ہوتی ہے؛ اس کے پیچھے تقریباً ہمیشہ ٹریول ہسٹری، پاکستان سے تعلق، یا ایسی رقم ہوتی ہے جس کا حساب نہیں ملتا۔</p>
          <div className="btn-row">
            <a className="btn btn-wa" href={SITE.whatsappHref}>واٹس ایپ پر پوچھیں</a>
            <Link className="btn btn-ghost" href={EN} hrefLang="en" lang="en" dir="ltr">Read in English</Link>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 10 }}>
        <div className="wrap layout">
          <article className="prose is-rtl" lang="ur" dir="rtl">
            <div className="block glass">
              <h2 className="mt0">پاکستان کی ریجیکٹ شدہ فائلوں میں ہم کیا دیکھتے ہیں</h2>
              <p>امریکہ، برطانیہ، شینگن، کینیڈا اور آسٹریلیا کی جو ریجیکٹ فائلیں ہم دیکھتے ہیں، ان میں زیادہ تر کوئی کاغذ کم نہیں ہوتا۔ وہ اس لیے ریجیکٹ ہوتی ہیں کہ افسر کو نظر نہیں آتا کہ آپ واپس کیوں آئیں گے، یا رقم کہاں سے آئی۔ یہ پانچ وجوہات بار بار سامنے آتی ہیں:</p>
              <ul>{STRICT.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>

            {COUNTRY.map((c) => (
              <div className="block glass" key={c.key} id={GROUNDS[c.key].anchor}>
                <h2 className="mt0">{c.h}</h2>
                <p><b>مطلب:</b> {c.means}</p>
                <p className="mb0"><b>حل:</b> {c.fix}</p>
              </div>
            ))}

            <div className="block glass" id="travel-history">
              <h2 className="mt0">نیا پاسپورٹ؟ پہلے ٹریول ہسٹری بنائیں</h2>
              <p>سب سے عام کیس: نئے پاسپورٹ پر پہلی ہی درخواست امریکہ، برطانیہ، کینیڈا یا آسٹریلیا کے لیے۔ سخت ملک سے پہلے آسان ممالک کے پانچ یا چھ سفر کریں اور ہر بار وقت پر واپس آئیں۔ پرانے پاسپورٹ اور بورڈنگ پاس سنبھال کر رکھیں۔</p>
              <ol>
                <li>ای ویزا سے شروع کریں: آذربائیجان، ملائیشیا، سری لنکا، ازبکستان</li>
                <li>پھر اسٹیکر ویزا: تھائی لینڈ، ترکی، خلیجی ممالک، چین</li>
                <li>پھر ایک مضبوط ویزا: شینگن، جاپان یا جنوبی کوریا</li>
                <li>پھر لمبا سفر: امریکہ، برطانیہ، کینیڈا، آسٹریلیا</li>
              </ol>
            </div>

            <div className="block glass" id="asian-visas">
              <h2 className="mt0">ایشیائی ویزے: وجوہات مختلف ہیں</h2>
              <p>ملائیشیا، تھائی لینڈ، چین، جاپان اور کوریا کے ویزے تعلق کی بجائے کاغذات پر ریجیکٹ ہوتے ہیں۔ سب سے عام چار وجوہات:</p>
              <ul className="mb0">{ASIAN.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>

            <div className="block glass">
              <h2 className="mt0">مزید پڑھیں</h2>
              <ul className="mb0">
                <li><Link href="/services/visa-refusal-review">ریفیوزل لیٹر کا جائزہ (Visa refusal review)</Link></li>
                <li><Link href="/blog/travel-history-for-visa">ٹریول ہسٹری کیسے بنائیں (Travel history guide)</Link></li>
                <li><Link href="/blog/bank-statement-for-visa-pakistan">ویزا کے لیے بینک اسٹیٹمنٹ (Bank statement guide)</Link></li>
                <li><Link href="/schengen-visa-from-pakistan">شینگن ویزا گائیڈ (Schengen visa)</Link></li>
              </ul>
            </div>

            <section id="faq" className="mt0" style={{ paddingTop: 10 }}>
              <h2>عام سوالات</h2>
              <div className="faq">
                {FAQS.map((f, i) => (
                  <details key={f.q} open={i === 0}><summary>{f.q}</summary><div className="ans">{f.a}</div></details>
                ))}
              </div>
            </section>
          </article>
          <aside className="aside"><ContactCard /></aside>
        </div>
      </section>

      <JsonLd data={[
        { ...pageLd({ path: PATH, name: TITLE, description: DESC, type: "Article", lang: "ur-PK" }) },
        { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "ur-PK", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "ہوم", item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name: "بلاگ", item: `${SITE.url}/blog` },
          { "@type": "ListItem", position: 3, name: "ویزا ریجیکشن کی وجوہات", item: `${SITE.url}${PATH}` },
        ] },
      ]} />
    </>
  );
}
