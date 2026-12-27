import Link from "next/link";
import { pageHref } from "@/lib/routes";
import { btn } from "@/lib/ui";

export default function NotFound() {
  return (
    <div className="border-b border-line px-4 py-16 text-center">
      <h1>Halaman tidak ditemukan</h1>
      <p className="mx-auto mt-[.6rem] mb-[1.45rem] text-muted">Aset atau halaman ini tidak tersedia di prototipe.</p>
      <Link className={btn} href={pageHref.peluang}>
        Lihat peluang
      </Link>
    </div>
  );
}
