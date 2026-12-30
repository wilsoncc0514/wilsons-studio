import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects, projectLabel, work } from "@/data/projects";
import { isLocale, ui } from "@/lib/i18n";
import { ImageComparison } from "@/components/image-comparison";
import { CreativeToolDemo } from "@/components/creative-tool-demo";
import { pageMetadata } from "@/lib/site-metadata";

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (project?.placeholder) return { robots: { index: false } };
  if (project && isLocale(lang)) return pageMetadata(lang, `/portfolio/${slug}`, project.title[lang]);
}

export function generateStaticParams() {
  return ["zh", "en"].flatMap(lang => projects.map(project => ({ lang, slug: project.slug })));
}

export default async function Detail({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const project = getProject(slug);
  if (!project) notFound();
  const t = ui[lang];
  if (project.placeholder) return <section className="pagehead shell">
    <h1>{project.title[lang]}</h1>
    <p>{lang === "zh" ? "这个项目尚未公开。" : "This project has not been published."}</p>
    <Link className="text-link" href={`/${lang}/portfolio`}>{t.back}</Link>
  </section>;
  const [width, height] = project.size ?? [1600, 900];
  const next = work[(work.indexOf(project) + 1) % work.length];
  const stories = project.content ? [
    [t.background, project.content.background[lang]],
    [t.goal, project.content.goal[lang]],
    [t.process, project.content.process[lang]],
  ] : [];
  const gallery = project.galleryImages.filter((image) => image !== project.coverImage);

  return (
    <div className="shell detailhero">
      {!project.demo && <Image data-project-cover src={project.coverImage} alt={project.title[lang]} width={width} height={height} sizes="100vw" loading="eager" fetchPriority="high"/>}
      <div className="detailtop">
        <h1>{project.title[lang]}</h1>
        <div className="facts">
          <div className="fact"><small>{t.category}</small><span>{projectLabel(project, lang)}</span></div>
          <div className="fact"><small>{t.year}</small><span>{project.year}</span></div>
          <div className="fact fact-tools"><small>{t.tools}</small><span>{project.tools.join(" · ")}</span></div>
        </div>
      </div>
      {project.comparison && <section className="detail-comparison" aria-label={lang === "zh" ? "修图对比" : "Retouching comparison"}><ImageComparison lang={lang} project={project}/></section>}
      {project.category === "photo-retouching" && !project.comparison && <Link className="text-link" href={`/${lang}#retouch-demo`}>{lang === "zh" ? "试用独立修图对比演示" : "Try the separate retouching demo"}</Link>}
      {project.demo && <section className="detail-tool-demo" aria-label={lang === "zh" ? "创意工具交互原型" : "Creative tool prototype"}><CreativeToolDemo lang={lang} kind={project.demo}/></section>}
      {stories.map(([title, copy]) => (
        <section className="story" key={title}>
          <h2>{title}</h2>
          <p>{copy}</p>
        </section>
      ))}
      {gallery.length > 0 && <div className="gallery">
        {gallery.map((image, index) => (
          <Image key={image} src={image} alt={`${project.title[lang]} ${index + 1}`} width={1400} height={1000} sizes={gallery.length === 1 ? "(max-width: 1240px) 100vw, 1176px" : "(max-width: 800px) 100vw, (max-width: 1240px) 50vw, 578px"}/>
        ))}
      </div>}
      <nav className="back">
        {project.demo ? <Link className="text-link" href={`/${lang}/lab`}>{lang === "zh" ? "返回实验室" : "Back to lab"}</Link>
          : <><Link className="text-link" href={`/${lang}/portfolio`}>{t.back}</Link>
            <Link className="text-link" href={`/${lang}/portfolio/${next.slug}`}>{lang === "zh" ? "下一件：" : "Next: "}{next.title[lang]}</Link></>}
      </nav>
    </div>
  );
}
