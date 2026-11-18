import Link from "next/link";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-32">
      <h1 className="h-display text-5xl">Page not found</h1>
      <p className="mt-4 text-muted">That page does not exist or has moved.</p>
      <Link href="/" className="sheen mt-8 inline-block rounded-full px-7 py-3 font-medium text-ink">Back to home</Link>
    </div>
  );
}
