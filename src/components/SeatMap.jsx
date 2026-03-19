import styles from "./SeatMap.module.css";
export default function SeatMap({ seats, selected, onToggle }) {
  const rows = [...new Set(seats.map(s => s.row))];
  return (
    <div className={styles.wrap}>
      <div className={styles.screen}><span>ЕКРАН</span></div>
      <div className={styles.grid}>
        {rows.map(row => (
          <div key={row} className={styles.row}>
            <span className={styles.rowLabel}>{row}</span>
            <div className={styles.seats}>
              {seats.filter(s => s.row === row).map(seat => {
                const isSel = selected.includes(seat.id);
                const cls = [styles.seat, seat.status==="taken"?styles.taken:"", isSel?styles.selectedSeat:"", seat.isVip&&seat.status!=="taken"?styles.vip:"", isSel&&seat.isVip?styles.vipSelected:""].filter(Boolean).join(" ");
                return (
                  <button key={seat.id} className={cls} disabled={seat.status==="taken"} onClick={() => onToggle(seat)}>
                    <span className={styles.seatNum}>{seat.number}</span>
                  </button>
                );
              })}
            </div>
            <span className={styles.rowLabel}>{row}</span>
          </div>
        ))}
      </div>
      <div className={styles.legend}>
        <div className={styles.legendItem}><div className={`${styles.dot} ${styles.dotFree}`} /><span>Вільне — 220грн</span></div>
        <div className={styles.legendItem}><div className={`${styles.dot} ${styles.dotVip}`} /><span>VIP — 320грн</span></div>
        <div className={styles.legendItem}><div className={`${styles.dot} ${styles.dotSelected}`} /><span>Обрано</span></div>
        <div className={styles.legendItem}><div className={`${styles.dot} ${styles.dotTaken}`} /><span>Зайнято</span></div>
      </div>
    </div>
  );
}