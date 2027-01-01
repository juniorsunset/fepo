import Link from "next/link";

export default function NotFound() {
  return (
    <div className="px-4 py-16 text-center sm:px-5">
      <h1 className="text-xl font-semibold">Sayfa bulunamadı</h1>
      <p className="mt-2 text-sm text-muted">
        Aradığın gönderi veya profil bu örnek akışta yok.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-full bg-navy px-4 py-2 text-sm font-medium text-white"
      >
        Ana Sayfa’ya dön
      </Link>
    </div>
  );
}
