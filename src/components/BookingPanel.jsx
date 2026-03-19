import { useMemo } from "react";
import { Ticket, Trash2, CreditCard, ChevronRight } from "lucide-react";
import styles from "./BookingPanel.module.css";
export default function BookingPanel({ movie, date, time, selectedSeats, seats, onConfirm, onRemove }) {
  const selected = useMemo(() => seats.filter(s => selectedSeats.includes(s.id)), [seats, selectedSeats]);
  const total = useMemo(() => selected.reduce((acc, s) => acc + s.price, 0), [selected]);
  const formatDate = (d) => {
    if (!d) return "";
    const days = ["Нд","Пн","Вт","Ср","Чт","Пт","Сб"];
    const months = ["січ","лют","бер","кві","тра","чер","лип","сер","вер","жов","лис","гру"];
    return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`;
  };
  return (
    <div className={styles.panel}>
      <div className={styles.header}><Ticket size={18} /><span>Ваше замовлення</span></div>
      {movie && (
        <div className={styles.movieInfo}>
          <div className={styles.movieTitle}>{movie.title}</div>
          {date && time && <div className={styles.sessionInfo}><span>{formatDate(date)}</span><span className={styles.dot2}>·</span><span>{time}</span></div>}
        </div>
      )}
      <div className={styles.seats}>
        {selected.length === 0 ? (
          <div className={styles.empty}><div className={styles.emptyIcon}>🎬</div><p>Оберіть місця на схемі залу</p></div>
        ) : selected.map(seat => (
          <div key={seat.id} className={styles.seatRow}>
            <div className={styles.seatBadge} data-vip={seat.isVip}>{seat.isVip ? "★" : "○"} {seat.id}</div>
            <div className={styles.seatDetails}><span>{seat.isVip ? "VIP" : "Стандарт"}</span><span className={styles.price}>{seat.price}грн</span></div>
            <button className={styles.remove} onClick={() => onRemove(seat.id)}><Trash2 size={13} /></button>
          </div>
        ))}
      </div>
      {selected.length > 0 && <>
        <div className={styles.divider} />
        <div className={styles.totalRow}><span>Разом ({selected.length} місць)</span><span className={styles.total}>{total}грн</span></div>
        <button className={styles.confirmBtn} onClick={onConfirm} disabled={!date || !time}>
          <CreditCard size={16} />Перейти до оплати<ChevronRight size={16} />
        </button>
        {(!date || !time) && <p className={styles.hint}>Оберіть дату та час сеансу</p>}
      </>}
    </div>
  );
}
