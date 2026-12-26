"use client";

import { useState } from "react";

export default function TombolKeranjang({ id }: { id: number }) {
  const [jumlah, setJumlah] = useState(0);

  function tambah() {
    // 1. ambil isi keranjang yang lama
    const isi = JSON.parse(localStorage.getItem("keranjang") ?? "[]");
    // 2. masukkan id parfum ini
    isi.push(id);
    // 3. simpan lagi ke browser
    localStorage.setItem("keranjang", JSON.stringify(isi));
    // 4. naikkan angka di tombol
    setJumlah(jumlah + 1);
  }

  return (
    <button onClick={tambah} className="mt-6 rounded border px-4 py-2">
      Tambah ke Keranjang ({jumlah})
    </button>
  );
}
