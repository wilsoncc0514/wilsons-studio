import Link from "next/link";
import { redirect } from "next/navigation";

export default function Page() {
  if (process.env.SITES_EXPORT === "1") return <>
    <meta httpEquiv="refresh" content="0;url=/zh/" />
    <Link href="/zh/">Wilson’s Studio · 中文</Link>
  </>;
  redirect("/zh");
}
