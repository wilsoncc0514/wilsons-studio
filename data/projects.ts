export type Locale = "zh" | "en";
export type LocalText = { zh: string; en: string };
export type Project = {
  slug: string;
  title: LocalText;
  category: string;
  tools: string[];
  coverImage: string;
  galleryImages: string[];
  placeholder?: boolean;
  study?: boolean;
  size?: [number, number];
  comparison?: { beforeSrc: string; stages?: { label: LocalText; src: string }[] };
  demo?: "moodboard" | "palette";
  year: string;
  content?: { background: LocalText; goal: LocalText; process: LocalText };
};

const categories = ["commercial-cover","photo-retouching","creative-tools"];
const names = [
  ["新消费品牌封面","New Brand Campaign"],["城市文化展主视觉","Urban Culture Key Visual"],
  ["自然光人像精修","Natural Light Portrait"],["产品质感重塑","Product Finish Study"],["灵感情绪板工具","Moodboard Generator"],["智能配色实验室","Smart Color Lab"]
];
export const categoryNames:Record<string,LocalText> = {
  "commercial-cover":{zh:"商业封面",en:"Commercial Cover"},
  "photo-retouching":{zh:"修图案例",en:"Photo Retouching"}, "creative-tools":{zh:"创意工具",en:"Creative Tools"}
};

export const resolveProjectCategory = (category: string | null | undefined) =>
  category && Object.hasOwn(categoryNames, category) ? category : "all";
const originals: Project[] = names.map((n,i)=>({
  slug:["new-brand-campaign","urban-culture-visual","natural-light-portrait","product-finish-study","moodboard-generator","smart-color-lab"][i],
  title:{zh:n[0],en:n[1]}, category:categories[Math.floor(i/2)],
  demo:i===4?"moodboard":i===5?"palette":undefined,
  placeholder:i<4,
  tools:i<2?["Photoshop","Illustrator"]:i<4?["Photoshop","Capture One"]:["Figma","Creative Workflow"],
  coverImage:`/images/projects/placeholder-${i+3}.jpg`, galleryImages:[], year:i<2?"2026":"2025",
  content:i>=4?{
    background:{zh:"这是一项个人创意工具概念，用交互原型探索从参考素材到视觉方向的过程。",en:"A personal creative tool concept, using an interactive prototype to explore the journey from reference material to visual direction."},
    goal:{zh:"让素材、色板与构图之间的关系更直观，帮助观看者理解设计选择。",en:"Make the relationship between reference, palette, and composition easier to understand."},
    process:{zh:"通过步骤切换与预设方向展示视觉变化。当前使用示例素材与固定色板，不提供上传、自动取色或 AI 生成功能。",en:"Step controls and preset directions demonstrate the visual changes. This prototype uses sample imagery and fixed palettes; upload, automatic color extraction, and AI generation are not provided."}
  }:undefined
}));
export const glass: Project = {
  slug: "cobalt-glass", title: { zh: "钴蓝玻璃", en: "Cobalt glass" },
  category: "photo-retouching", study: true, year: "2026", tools: ["AI", "WebP"],
  coverImage: "/images/demos/cobalt-glass.webp", size: [1440, 1080], galleryImages: [],
  comparison: { beforeSrc: "/images/demos/cobalt-glass-before.webp" },
  content: {
    background: { zh: "这是一张 AI 生成的静物图，用来演示色彩与对比度的变化，不是客户委托。", en: "An AI-generated still life for a simulated color comparison, not a client commission." },
    goal: { zh: "看瓶身最暗的蓝色和瓶盖最亮的反光，观察对比度如何改变材质的观感。", en: "Compare the deepest blues with the highlights on the cap to see how contrast changes the materials." },
    process: { zh: "调整前的效果由成图降低饱和度、亮度和对比度模拟。放大瓶底，留意蓝色投影和石纹的交界。", en: "The simulated before view reduces saturation, brightness and contrast. Zoom in where the blue shadow meets the stone." }
  }
};

const prints: Project[] = [
  {
    slug: "refraction", title: { zh: "折射", en: "Refraction" }, size: [900, 1200],
    coverImage: "/images/studies/refraction.svg", galleryImages: [], study: true,
    category: "commercial-cover", year: "2026", tools: ["SVG"],
    content: {
      background: { zh: "以钴蓝玻璃的边缘为起点，做一张只用线条的封面习作。", en: "A cover study drawn from the edge of cobalt glass." },
      goal: { zh: "不用渐变，让一种蓝色印出深浅。", en: "Give a single blue ink a range of tones without gradients." },
      process: { zh: "逐步旋转、收窄椭圆。交叠处形成深蓝，线条散开时露出纸色。", en: "Rotating and narrowing ellipses build up dark seams and open out into paper." }
    }
  },
  {
    slug: "penumbra", title: { zh: "半影", en: "Penumbra" }, size: [1200, 1000],
    coverImage: "/images/studies/penumbra.svg", galleryImages: [], study: true,
    category: "commercial-cover", year: "2026", tools: ["SVG"],
    content: {
      background: { zh: "一张关于明暗交界的横版封面习作。", en: "A landscape cover study of the transition from light to shadow." },
      goal: { zh: "让一个平面的圆看起来有向暗处转去的弧度。", en: "Make a flat disc appear to turn into shadow." },
      process: { zh: "保持斜线间距不变，只增加线宽，让橙红色从实面逐渐退成细线。", en: "Equally spaced strokes grow wider, reducing the solid orange disc to threads of light." }
    }
  },
];

export const projects = [...originals, glass, ...prints];
export const work = projects.filter(p => !p.demo && !p.placeholder);
export const tools = projects.filter(p => p.demo);
export const featured = work.find(p => !p.study && p.comparison) ?? glass;
export const getProject=(slug:string)=>projects.find(p=>p.slug===slug);
export const projectLabel = (project: Project, lang: Locale) => {
  if (project.demo) return lang === "zh" ? "交互原型" : "Prototype";
  if (project.slug === glass.slug) return lang === "zh" ? "AI 素材 · 模拟精修" : "AI sample · Simulated retouch";
  if (project.study) return lang === "zh" ? "封面习作" : "Cover study";
  return categoryNames[project.category][lang];
};
