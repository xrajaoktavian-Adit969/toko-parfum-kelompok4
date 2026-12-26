"use client";

import { useState } from "react";

export default function TombolKeranjang() {
  const [jumlah, setJumlah] = useState(0);

  return (
    <button
      onClick={() => setJumlah(jumlah + 1)}
      className="mt-6 rounded border px-4 py-2"
    >
      Tambah ke Keranjang ({jumlah})
    </button>
  );
}