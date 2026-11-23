import { Row, Rows } from '../ui/Rows';
import { formatDateTime, maskAccount, rupiah } from '../../domain/format';
import type { Transaction } from '../../domain/types';

export function TxSummary({ tx }: { tx: Transaction }) {
  return (
    <Rows>
      <Row label="Penerima">{tx.recipientName}</Row>
      <Row label="Bank tujuan">{tx.bank}</Row>
      <Row label="Rekening">{maskAccount(tx.accountNumber)}</Row>
      <Row label="Nominal">{rupiah(tx.amount)}</Row>
      <Row label="Waktu">{formatDateTime(tx.createdAt)}</Row>
      <Row label="ID Transaksi">{tx.id}</Row>
    </Rows>
  );
}
