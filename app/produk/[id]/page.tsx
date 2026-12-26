import { notFound } from "next/navigation";
import { daftarParfum } from "../../parfum";
import TombolKeranjang from "../../tombol-keranjang";

export function generateStaticParams() {
  return daftarParfum.map((parfum) => ({ id: String(parfum.id) }));
}

export default async function DetailParfum({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const parfum = daftarParfum.find((p) => p.id === Number(id));
  if (!parfum) notFound();

  return (
    <main className="mx-auto w-full max-w-4xl p-10">
      <h1 className="text-4xl font-bold">{parfum.nama}</h1>
      <p className="mt-4">{parfum.kategori}</p>
      <p className="mt-2">Rp {parfum.harga.toLocaleString("id-ID")}</p>
      <TombolKeranjang id={parfum.id} />
    </main>
  );
}
