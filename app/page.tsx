import Link from "next/link";
import { daftarParfum } from "./parfum";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-4xl p-10">
      <h1 className="text-emas text-4xl font-bold">Maison Aurum</h1>
      <p className="mt-4 text-lg">
        Toko parfum pilihan untuk pria dan wanita.
      </p>

      <h2 className="mt-12 text-2xl font-semibold">Koleksi Kami</h2>
      <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
        {daftarParfum.map((parfum) => (
          <li key={parfum.id} className="border-emas rounded-lg border p-4">
            <h3 className="font-semibold">
              <Link href={`/produk/${parfum.id}`}>{parfum.nama}</Link>
            </h3>
            <p className="text-sm">{parfum.kategori}</p>
            <p className="text-emas mt-2">Rp {parfum.harga.toLocaleString("id-ID")}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}