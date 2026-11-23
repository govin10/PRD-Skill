import { useState } from 'react';
import { Icon } from '../components/ui/Icon';
import { Screen } from '../components/layout/Screen';
import { Topbar } from '../components/layout/Topbar';
import { useFlow } from '../state/flow';

const PIN_LENGTH = 6;

/** Halaman D – PIN simulasi. Tidak menyimpan atau mengirim PIN. */
export function PinPage() {
  const { submitTransfer, busy } = useFlow();
  const [pin, setPin] = useState('');

  const press = (digit: string) => {
    if (busy || pin.length >= PIN_LENGTH) return;
    const next = pin + digit;
    setPin(next);
    if (next.length === PIN_LENGTH) void submitTransfer();
  };

  return (
    <>
      <Topbar title="Verifikasi PIN" />
      <Screen className="pin">
        <p className="pin__title">Masukkan PIN DANA</p>
        <p className="small muted pin__hint">Simulasi: ketik 6 angka apa saja. PIN tidak disimpan atau dikirim ke mana pun.</p>
        <div className="dots" role="img" aria-label={`${pin.length} dari ${PIN_LENGTH} digit terisi`}>
          {Array.from({ length: PIN_LENGTH }, (_, i) => <i key={i} className={i < pin.length ? 'on' : ''} />)}
        </div>
        <div className="pad">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
            <button key={d} onClick={() => press(d)} aria-label={d}>{d}</button>
          ))}
          <button className="pad__skip" onClick={() => !busy && void submitTransfer()} aria-label="Lewati PIN (dummy)">Lewati</button>
          <button onClick={() => press('0')} aria-label="0">0</button>
          <button onClick={() => setPin((p) => p.slice(0, -1))} aria-label="Hapus digit"><Icon name="del" /></button>
        </div>
      </Screen>
    </>
  );
}
