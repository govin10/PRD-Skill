import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { RichText } from '../components/ui/RichText';
import { Screen } from '../components/layout/Screen';
import { Topbar } from '../components/layout/Topbar';
import { BottomNav } from '../components/layout/BottomNav';
import { useNav } from '../state/navigation';

const FAQS: { q: string; a: string }[] = [
  { q: 'Apa arti status Berhasil, Gagal, dan Sedang Diproses?', a: '**Berhasil**: transfer selesai. **Gagal**: sistem memastikan transfer tidak berhasil. **Sedang Diproses**: hasil akhir belum diterima, jadi status belum pasti. Transaksi tidak dianggap gagal hanya karena respons belum diterima.' },
  { q: 'Transfer saya berstatus Sedang Diproses. Apa yang harus dilakukan?', a: 'Tunggu beberapa saat lalu ketuk **Periksa Status** di Detail Transaksi atau halaman hasil. **Jangan transfer ulang** sebelum status dipastikan. Jika tetap tidak jelas, hubungi layanan pelanggan dengan ID transaksi.' },
  { q: 'Kapan saya boleh mencoba transfer kembali?', a: 'Hanya ketika transaksi sebelumnya telah dipastikan **Gagal** dan sistem menyatakan pengulangan aman. Saat itu tombol **Coba Kembali** akan muncul.' },
  { q: 'Pesan kendala muncul, tetapi internet saya normal.', a: 'Saran memeriksa koneksi hanya ditampilkan bila data sistem mendukungnya. Jika penyebab belum diketahui, aplikasi akan menyatakan bahwa penyebab belum dapat dipastikan.' },
  { q: 'Cara melakukan transfer ke rekening bank', a: 'Beranda → Transfer Bank → isi bank, nomor rekening, dan nominal → periksa di halaman konfirmasi → masukkan PIN → lihat hasil transaksi.' }
];

/** Halaman I – Pusat Bantuan. `txId` bila dibuka dari transaksi tertentu. */
export function HelpPage({ txId }: { txId?: string }) {
  const nav = useNav();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <Topbar title="Pusat Bantuan" showBack={false} />
      <Screen>
        <h2 className="h2-first">Bantuan terkait transfer</h2>
        {FAQS.map((f, i) => (
          <div className="faq" key={f.q}>
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
              {f.q}<Icon name="chevron" />
            </button>
            {open === i && <div className="faq__answer"><RichText text={f.a} /></div>}
          </div>
        ))}
        <h2>Layanan pelanggan</h2>
        <div className="card">
          <p className="card__lead">Butuh bantuan lebih lanjut? Ajukan laporan ke layanan pelanggan (simulasi).</p>
          <Button icon="chat" onClick={() => nav.go({ name: 'support', txId })}>Hubungi Layanan Pelanggan</Button>
        </div>
      </Screen>
      <BottomNav current="help" />
    </>
  );
}
