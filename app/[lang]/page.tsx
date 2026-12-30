import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageComparison } from "@/components/image-comparison";
import { CopyEmail } from "@/components/copy-email";
import { WorkMarquee } from "@/components/work-marquee";
import { featured, projectLabel, tools } from "@/data/projects";
import { isLocale, ui } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site-metadata";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (isLocale(lang)) return pageMetadata(lang);
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const zh = lang === "zh";
  const t = ui[lang];
  const [width, height] = featured.size ?? [1440, 1080];
  return <>
    <section className="cover shell">
      <div className="masthead">
        <h1 translate="no">Wilson’s Studio</h1>
        <div className="discipline">
          <p>{zh ? "商业视觉与图像精修" : "Design & retouching"}</p>
          <Link className="text-link" href={`/${lang}/about#contact`}>{t.contactMe}</Link>
        </div>
      </div>
      <a className="contact-print" href="#retouch-demo">
        <div className="diptych">
          <div className="proof"><Image src={featured.coverImage} alt="" width={width} height={height} sizes="40vw" loading="eager"/></div>
          <Image src={featured.coverImage} alt="" width={width} height={height} sizes="(max-width: 700px) 100vw, 68vw" loading="eager" fetchPriority="high"/>
        </div>
        <div className="print-caption"><span>{featured.title[lang]}　/　{projectLabel(featured, lang)}</span>
          <span>{zh ? "查看修图对比" : "Compare edits"}</span></div>
      </a>
    </section>
    <WorkMarquee lang={lang}/>
    <section className="section shell" id="retouch-demo">
      <div className="sectionhead"><h2>{zh ? "数字暗房" : "Digital darkroom"}</h2>
        <Link className="text-link" href={`/${lang}/portfolio/${featured.slug}`}>{zh ? "阅读创作说明" : "Studio notes"}</Link>
      </div>
      <ImageComparison lang={lang} project={featured}/>
    </section>
    <section className="section shell" id="creative-tools">
      <div className="aboutband">
        <h2>{zh ? "实验室" : "Studio lab"}</h2>
        <div><p>{zh ? "从一张静物图出发，试试两种配色，看看它们如何改变封面和情绪板。" : "Start with a still life. Try two palettes and see how they change a cover and a moodboard."}</p>
          <div className="lab-links">{tools.map(tool => <Link key={tool.slug} href={`/${lang}/portfolio/${tool.slug}`}>{tool.title[lang]}</Link>)}</div>
          <Link className="text-link" href={`/${lang}/lab`}>{zh ? "进入实验室" : "Explore the lab"}</Link>
        </div>
      </div>
      <div className="about-contact"><h2>{t.contactMe}</h2><CopyEmail lang={lang}/></div>
    </section>
  </>;
}
