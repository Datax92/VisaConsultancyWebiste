import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero">
      <div className="wrap center">
        <span className="eyebrow">404</span>
        <h1>This page took a different flight.</h1>
        <p className="lead">The page you're looking for doesn't exist. Try the country directory.</p>
        <Link className="btn btn-primary" href="/countries">Browse all countries</Link>
      </div>
    </section>
  );
}
