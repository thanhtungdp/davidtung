import { simplePage } from "@/content/simple";
import { pageMetadata } from "@/lib/seo";
import { SimpleView } from "@/views/SimpleView";

export const metadata = pageMetadata("en", "/simple/", {
  title: "Simple",
  description: simplePage["en"].lede,
  image: "/simple/hero-en.webp",
});

export default function Page() {
  return <SimpleView locale={"en"} />;
}
