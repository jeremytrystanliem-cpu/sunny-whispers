import { readFile } from "node:fs/promises";
import { testimonials } from "../../content/testimonials";
export function getStaticPaths() {
  if (import.meta.env.BASE_URL.startsWith("/sunny-whispers")) return [];
  return testimonials.map(({ id }) => ({ params: { id }, props: { id } }));
}
export async function GET({ props }: { props: { id: string } }) {
  const bytes = await readFile("src/feedback/" + props.id + ".webp");
  return new Response(new Uint8Array(bytes), {
    headers: { "Content-Type": "image/webp" },
  });
}
