import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found page-width">
      <div>
        <p className="not-found-code caption-3 eyebrow mono">404</p>
        <h1 className="heading-2 gradient-text">This page took a side quest</h1>
        <p className="body-3">The link may be old, or the page never shipped. Everything I have built is on the home page.</p>
        <Link href="/" className="btn btn-primary button-md">
          Back to the home page
        </Link>
      </div>
    </section>
  );
}
