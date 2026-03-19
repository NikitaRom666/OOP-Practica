import { CheckCircle2, X, Download, Calendar, Clock, MapPin } from "lucide-react";
import styles from "./ConfirmModal.module.css";
export default function ConfirmModal({ booking, onClose }) {
  const { movie, date, time, seats, total } = booking;
  const formatDate = (d) => {
    if (!d) return "";
    const months = ["січня","лютого","березня","квітня","травня","червня","липня","серпня","вересня","жовтня","листопада","грудня"];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  };
  const code = Math.random().toString(36).substring(2, 10).toUpperCase();
  const handleDownload = () => {
    const seatItems = seats.map(s => `<span class="seat">${s.id}${s.isVip ? " ★" : ""}</span>`).join("");
    const html = `<!DOCTYPE html><html lang="uk"><head><meta charset="UTF-8"><title>CinemaX — Квиток</title><style>body{font-family:Arial,sans-serif;background:#0a0a0f;color:#f0f0f5;display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0}.ticket{background:#1e1e2e;border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:40px;max-width:420px;width:100%}.logo{font-size:28px;font-weight:900;letter-spacing:3px;margin-bottom:24px}.logo span{color:#e8273a}h2{font-size:26px;margin:0 0 6px;letter-spacing:1px}.code{font-size:12px;color:#5a5a72;font-family:monospace;margin-bottom:20px}.row{display:flex;align-items:center;gap:10px;margin:10px 0;font-size:14px;color:#9090a8}hr{border:none;border-top:1px dashed rgba(255,255,255,.1);margin:20px 0}.seats{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}.seat{background:#252538;border:1px solid rgba(255,255,255,.1);border-radius:6px;padding:4px 10px;font-size:12px;font-family:monospace}.total{display:flex;justify-content:space-between;font-size:14px;color:#9090a8;margin-top:16px;padding-top:16px;border-top:1px solid rgba(255,255,255,.07)}.total span:lj�~child{font-size:24px;font-weight:900;color:#f0f0f5}.footer{text-align:center;margin-top:24px;font-size:11px;color:#5a5a72}</style></head><body><div class="ticket"><div class="logo">CINEMA<span>X</span></div><h2>${movie.title}</h2><div class="code"># ${code}</div><div class="row">📅 ${formatDate(date)}</div><div class="row">🕔 ${time}</div><div class="row">🔍 Зал ��3 — CinemaX</div><hr><div style="font-size:12px;color:#5a5a72;margin-bottom:8px">Місця:</div><div class="seats">${seatItems}</div><div class="total"><span>Сплачено</span><span>${total}грн</span></div><div class="footer">Дякуємо за вибір!</div></div></body></html>`;
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `CinemaX-${code}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose}><X size={18} /></button>
        <div className={styles.successIcon}><CheckCircle2 size={48} /></div>
        <h2 className={styles.title}>Бронювання підтверджен�o!</h2>
        <p className={styles.subtitle}>Ваші квитки заброньовано.</p>
        <div className={styles.ticket}>
          <div className={styles.ticketTop}>
            <div className={styles.movieName}>{movie.title}</div>
            <div className={styles.ticketCode}># {code}</div>
          </div>
          <div className={styles.ticketDetails}>
            <div className={styles.detail}><Calendar size={14} /><span>{formatDate(date)}</span></div>
            <div className={styles.detail}><Clock size={14} /><span>{time}</span></div>
            <div className={styles.detail}><MapPin size={14} /><span>Зал &#8218;3 — CinemaX</span></div>
          </div>
          <div className={styles.divider}><div className={styles.cutLeft} /><div className={styles.cutRight} /></div>
          <div className={styles.seatsList}>
            {seats.map(s => <span key={s.id} className={styles.seatChip} data-vip={s.isVip}>{s.id} {s.isVip ? "★" : ""}</span>)}
          </div>
          <div className={styles.totalLine}><span>Сплаченп</span><span className={styles.totalAmount}>{total}грн</span></div>
        </div>
        <div className={styles.actions}>
          <button className={styles.downloadBtn} onClick={handleDownload}><Download size={15} />Завантажити квиток</button>
          <button className={styles.closeBtn} onClick={onClose}>Нові бронювання</button>
        </div>
      </div>
    </div>
  );
}