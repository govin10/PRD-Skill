import { Icon } from '../ui/Icon';
import { Button } from '../ui/Button';
import { SCENARIOS } from '../../domain/rules';
import type { CheckOutcome, ScenarioKey } from '../../domain/types';
import { useAppData } from '../../state/appData';

/** Panel pengujian: memilih skenario hasil transfer dan hasil pemeriksaan status. Bukan bagian UI produk. */
export function ScenarioPanel({ defaultOpen }: { defaultOpen: boolean }) {
  const { data, dispatch } = useAppData();
  return (
    <details className="panel" open={defaultOpen}>
      <summary><Icon name="flask" /> Panel pengujian prototipe</summary>
      <div className="panel__body">
        <p className="panel__note">
          Prototipe konsep untuk simulasi UX. <b>Bukan aplikasi resmi DANA</b>; seluruh data adalah dummy dan tidak ada transaksi sungguhan.
        </p>
        <h3>Skenario hasil transfer berikutnya</h3>
        <div role="radiogroup" aria-label="Skenario hasil transfer">
          {(Object.keys(SCENARIOS) as ScenarioKey[]).map((k) => (
            <label className="opt" key={k}>
              <input type="radio" name="scenario" value={k} checked={data.scenario === k}
                onChange={() => dispatch({ type: 'setScenario', scenario: k })} />
              <span><b>{SCENARIOS[k].label}</b><span>{SCENARIOS[k].description}</span></span>
            </label>
          ))}
        </div>
        <h3>Hasil saat "Periksa Status" ditekan</h3>
        <label className="sr-only" htmlFor="checkOutcome">Hasil pemeriksaan status</label>
        <select id="checkOutcome" className="select" value={data.checkOutcome}
          onChange={(e) => dispatch({ type: 'setCheckOutcome', outcome: e.target.value as CheckOutcome })}>
          <option value="still">Masih diproses (status belum berubah)</option>
          <option value="success">Berubah menjadi Berhasil</option>
          <option value="failed">Berubah menjadi Gagal (aman diulang)</option>
        </select>
        <p className="panel__note">Berlaku untuk transaksi berstatus Sedang Diproses.</p>
        <Button variant="secondary" onClick={() => dispatch({ type: 'reset' })}>Reset data dummy</Button>
      </div>
    </details>
  );
}
