import { redirect } from "next/navigation";
import { isLocale } from "@/lib/i18n";

export default async function Contact({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (process.env.SITES_EXPORT === "1" && isLocale(lang)) {
    const href = `/${lang}/about/#contact`;
    return <><meta httpEquiv="refresh" content={`0;url=${href}`} /><a href={href}>{lang === "zh" ? "联系 Wilson" : "Contact Wilson"}</a></>;
  }
  redirect(`/${isLocale(lang) ? lang : "zh"}/about#contact`);
}
