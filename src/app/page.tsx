import FullscreenIframeCarousel from "@/app/components/FullscreenIframeCarousel";

export default function Home() {
  const sources = [
    { title: "Simviz Live Playground", url: "https://simvizlabs-demo.vercel.app/dashboard/c3/md1/playground?id=1.7" },
    { title: "MDN iframe guide", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe" },
    { title: "Next.js", url: "https://nextjs.org" }
  ];

  return (
    <main className="min-h-screen">
      <FullscreenIframeCarousel sources={sources} />
    </main>
  );
}
