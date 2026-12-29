import { Link, useParams } from "react-router-dom";
import { apps } from "./catalog";
import NotFound from "../pages/NotFound";

export default function AppWebsites() {
  const { slug } = useParams();
  const app = apps.find(item => item.slug === slug);
  if (slug && !app) return <NotFound />;
  return <main className="min-h-screen bg-background text-foreground">
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-20">
      <Link to={slug ? "/apps" : "/"} className="text-sm text-muted-foreground hover:underline">← {slug ? "All apps" : "Portfolio"}</Link>
      {app ? <article className="mt-12 max-w-3xl">
        <img src={app.image} alt="" className="h-24 w-24 rounded-3xl object-cover" />
        <p className="mt-8 text-sm text-muted-foreground">{app.eyebrow}</p>
        <h1 className="mt-3 text-5xl font-semibold tracking-tight">{app.name}</h1>
        <p className="mt-6 text-xl leading-relaxed text-muted-foreground">{app.description}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={app.href} className="rounded-full bg-foreground px-6 py-3 font-semibold text-background">{app.linkLabel}</a>
          {app.appStoreHref && <a href={app.appStoreHref} className="rounded-full border px-6 py-3 font-semibold">App Store</a>}
        </div>
      </article> : <>
        <h1 className="mt-12 text-5xl font-semibold tracking-tight">Apps & products</h1>
        <p className="mt-4 text-lg text-muted-foreground">Explore the products I build.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{apps.map(item => <Link key={item.slug} to={"/apps/" + item.slug} className="rounded-3xl border border-border bg-card p-6 hover:bg-secondary">
          <img src={item.image} alt="" className="h-16 w-16 rounded-2xl object-cover" />
          <h2 className="mt-5 text-xl font-semibold">{item.name}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
        </Link>)}</div>
      </>}
    </div>
  </main>;
}
