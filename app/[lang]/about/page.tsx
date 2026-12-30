import { notFound } from "next/navigation";
import { isLocale, ui } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site-metadata";
import { CopyEmail } from "@/components/copy-email";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (isLocale(lang)) return pageMetadata(lang, "/about", ui[lang].about);
}

const content = {
  zh: {
    intro: "我是 Wilson，做商业视觉设计和图像精修，也为自己的创作流程设计工具。",
    detail: "从展会主视觉到一张产品图，我在意的是同一个问题：第一眼看见什么，放大之后又能看见什么？做合成时，我会检查光从哪里来；处理人像时，我希望保留每个人自己的特征。",
    philosophy: "工具帮助我拓展视觉可能性，但真正决定作品品质的，始终是判断、选择与对细节的坚持。",
    capabilities: "能力与方向",
    process: "我的创作方式",
    processItems: [["理解","梳理项目背景、受众和应用场景，明确真正需要解决的问题。"],["探索","通过情绪板、构图和生成实验，寻找最有潜力的视觉方向。"],["精修","统一光影、色彩与细节，让概念成为稳定、完整的视觉成果。"]],
    contactTitle: "联系 Wilson",
  },
  en: {
    intro: "I’m Wilson. I design commercial visuals, retouch images and build tools for my own studio practice.",
    detail: "From exhibition graphics to a single product shot, I ask the same question: what do you see at first glance, and what do you notice up close? In a composite I look for the source of the light. In a portrait I want to keep the features that make someone recognizable.",
    philosophy: "Tools can extend visual possibility, but the quality of the result still comes down to judgment, selection, and care for detail.",
    capabilities: "Focus & Capabilities",
    process: "How I Work",
    processItems: [["Understand","Clarify context, audience, and application to identify the real problem."],["Explore","Use moodboards, composition studies, and generation tests to find the strongest direction."],["Refine","Unify light, color, and detail until the concept becomes a reliable visual outcome."]],
    contactTitle: "Contact Wilson",
  }
};

const skills = {
  zh: ["商业视觉设计", "Photoshop 修图", "图像合成", "视觉指导", "创意工作流程"],
  en: ["Commercial visual design", "Photoshop retouching", "Image compositing", "Art direction", "Creative workflows"],
};

export default async function About({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = content[lang];
  return <>
    <header className="pagehead shell">
      <h1>{ui[lang].about}</h1>
    </header>

    <section className="section shell about-intro">
      <p className="lead-copy">{c.intro}</p>
      <div className="about-columns"><p>{c.detail}</p><blockquote>{c.philosophy}</blockquote></div>
    </section>

    <section className="section shell">
      <div className="sectionhead"><h2>{c.capabilities}</h2></div>
      <ul className="skill-list">{skills[lang].map((skill) => <li key={skill}>{skill}</li>)}</ul>
    </section>

    <section className="section shell">
      <div className="sectionhead"><h2>{c.process}</h2></div>
      <div className="process-grid">{c.processItems.map((item, i) => <article key={item[0]}><span>0{i + 1}</span><h3>{item[0]}</h3><p>{item[1]}</p></article>)}</div>
    </section>

    <section className="section shell" id="contact">
      <div className="about-contact"><h2>{c.contactTitle}</h2><CopyEmail lang={lang}/></div>
    </section>
  </>;
}
