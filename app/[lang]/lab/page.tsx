import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/project-card";
import { tools } from "@/data/projects";
import { isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site-metadata";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (isLocale(lang)) return pageMetadata(lang, "/lab", lang === "zh" ? "实验室" : "Studio lab");
}

export default async function Lab({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const zh = lang === "zh";
  return <>
    <header className="pagehead shell">
      <h1>{zh ? "实验室" : "Studio lab"}</h1>
      <p>{zh ? "用同一张静物图试验色彩和构图。这两个交互原型使用预设色板，无需上传图片。" : "Two interactive prototypes for exploring color and composition with a still life and preset palettes. No uploads."}</p>
    </header>
    <section className="shell grid section portfolio-section">
      {tools.map(tool => <ProjectCard key={tool.slug} project={tool} lang={lang} headingLevel={2}/>)}
    </section>
  </>;
}
