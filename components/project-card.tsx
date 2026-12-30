import Image from "next/image";
import { ProjectLink } from "./project-transition";
import { projectLabel, type Locale, type Project } from "@/data/projects";
import { ToolComposition } from "./tool-composition";

type Props = {
  project: Project; lang: Locale; eager?: boolean; headingLevel?: 2 | 3; duplicate?: boolean;
};

export function ProjectCard({ project, lang, eager = false, headingLevel = 3, duplicate }: Props) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const [width, height] = project.size ?? [1200, 900];
  return <ProjectLink className="project" data-transition={project.demo ? "none" : undefined}
    tabIndex={duplicate ? -1 : undefined} draggable={false} href={`/${lang}/portfolio/${project.slug}`}>
    {project.demo ? <ToolComposition lang={lang} kind={project.demo} compact/> :
      <Image src={project.coverImage} alt="" width={width} height={height} draggable={false}
        sizes="(max-width: 800px) 100vw, 52vw" loading={eager ? "eager" : "lazy"}/>}
    <div className="meta">
      <Heading>{project.title[lang]}</Heading>
      <p>{projectLabel(project, lang)}</p>
    </div>
  </ProjectLink>;
}
