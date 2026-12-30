import { simplePage } from "@/content/simple";
import { pageMetadata } from "@/lib/seo";
import { SimpleView } from "@/views/SimpleView";

export const metadata = pageMetadata("vi", "/simple/", {
  title: "Simple",
  description: simplePage["vi"].lede,
  image: "/simple/hero-vi.webp",
});

export default function Page() {
  return <SimpleView locale={"vi"} />;
}
