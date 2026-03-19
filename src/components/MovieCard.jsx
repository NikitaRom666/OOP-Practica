import { Star, Clock, Film } from "lucide-react";
import styles from "./MovieCard.module.css";
export default function MovieCard({ movie, selected, onClick }) {
  return (
    <div className={`${styles.card} ${selected ? styles.selected : ""}`} onClick={onClick} style={{ "--accent": movie.accent }}>
      <div className={styles.poster}>
        <img src={movie.poster} alt={movie.title} loading="lazy" />
        <div className={styles.overlay} />
        <span className={styles.rating}>{movie.rating}</span>
        <div className={styles.score}><Star size={12} fill="currentColor" />{movie.score}</div>
      </div>
      <div className={styles.info}>
        <h3 className={styles.title}>{movie.title}</h3>
        <p className={styles.genre}>{movie.genre}</p>
        <div className={styles.meta}>
          <span><Clock size={12} /> {movie.duration}</span>
          <span><Film size={12} /> {movie.times.length} сеансів</span>
        </div>
      </div>
      {selected && <div className={styles.activeBorder} />}
    </div>
  );
}