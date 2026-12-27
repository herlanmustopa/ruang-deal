import Link from "next/link";
import { pageHref } from "@/lib/routes";
import { btn } from "@/lib/ui";

/**
 * The public landing page arrives with the CMS. Until then `/` forwards to the
 * investor portal. A static export has no server redirects, so this uses a
 * relative meta refresh, which also works under any basePath and without JS.
 */
export default function Home() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=investor/" />
      <div className="px-4 py-16 text-center">
        <p className="mb-6 text-muted">Membuka portal investor…</p>
        <Link className={btn} href={pageHref.peluang}>
          Lihat peluang
        </Link>
      </div>
    </>
  );
}
