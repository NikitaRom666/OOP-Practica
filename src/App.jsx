import { useState, useCallback } from "react";
import { movies, generateSeats, getDates } from "./data/movies";
import MovieCard from "./components/MovieCard";
import SeatMap from "./components/SeatMap";
import BookingPanel from "./components/BookingPanel";
import ConfirmModal from "./components/ConfirmModal";
import styles from "./App.module.css";
const DATES = getDates();
export default function App() {
  const [selectedMovie, setSelectedMovie] = useState(movies[0]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [seats, setSeats] = useState(() => generateSeats());
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [booking, setBooking] = useState(null);
  const [city, setCity] = useState("Львів");
  const handleMovieChange = (movie) => { setSelectedMovie(movie); setSelectedDate(null); setSelectedTime(null); setSeats(generateSeats()); setSelectedSeats([]); };
  const handleDateChange = (date) => { setSelectedDate(date); setSelectedTime(null); setSeats(generateSeats()); setSelectedSeats([]); };
  const handleTimeChange = (time) => { setSelectedTime(time); setSeats(generateSeats()); setSelectedSeats([]); };
  const toggleSeat = useCallback((seat) => { setSelectedSeats(prev => prev.includes(seat.id) ? prev.filter(id => id !== seat.id) : prev.length >= 8 ? prev : [...prev, seat.id]); }, []);
  const removeSeat = useCallback((id) => { setSelectedSeats(prev => prev.filter(s => s !== id)); }, []);
  const handleConfirm = () => { const bookedSeats = seats.filter(s => selectedSeats.includes(s.id)); const total = bookedSeats.reduce((a, s) => a + s.price, 0); setBooking({ movie: selectedMovie, date: selectedDate, time: selectedTime, seats: bookedSeats, total }); };
  const handleCloseModal = () => { setBooking(null); setSelectedSeats([]); setSeats(generateSeats()); setSelectedDate(null); setSelectedTime(null); };
  const formatDay = (d) => ["НД","ПН","ВТ","СР","ЧТ","ПТ","СБ"][d.getDay()];
  const isToday = (d) => { const now = new Date(); return d.getDate()===now.getDate() && d.getMonth()===now.getMonth(); };
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.logo}><span className={styles.logoText}>CINEMA</span><span className={styles.logoX}>X</span></div>
        <nav className={styles.nav}><a href="#">Репертуар</a><a href="#">Акції</a><a href="#">Зали</a><a href="#">Контакти</a></nav>
        <div className={styles.headerRight}>
          <select value={city} onChange={e => setCity(e.target.value)} className={styles.citySelect}>
            <option>Львів</option><option>Київ</option><option>Харків</option>
            <option>Одеса</option><option>Дніпро</option><option>Запоріжжя</option><option>Рівне</option>
          </select>
        </div>
      </header>
      <main className={styles.main}>
        <section className={styles.section}>
          <div className={styles.stepLabel}><span className={styles.stepNum}>01</span><h2>Оберіть фільм</h2></div>
          <div className={styles.movieScroll}>{movies.map(m => <MovieCard key={m.id} movie={m} selected={selectedMovie?.id===m.id} onClick={() => handleMovieChange(m)} />)}</div>
          {selectedMovie && <div className={styles.movieDesc}><p>{selectedMovie.description}</p></div>}
        </section>
        <div className={styles.splitLayout}>
          <div className={styles.leftCol}>
            <section className={styles.section}>
              <div className={styles.stepLabel}><span className={styles.stepNum}>02</span><h2>Оберіть дату</h2></div>
              <div className={styles.datePicker}>
                {DATES.map((d, i) => (
                  <button key={i} className={[styles.dateBtn, selectedDate?.getTime()===d.getTime()?styles.dateActive:""].join(" ")} onClick={() => handleDateChange(d)}>
                    <span className={styles.dateDow}>{isToday(d)?"СЬО":formatDay(d)}</span>
                    <span className={styles.dateNum}>{d.getDate()}</span>
                    {isToday(d) && <span className={styles.todayDot} />}
                  </button>
                ))}
              </div>
            </section>
            {selectedDate && (
              <section className={styles.section}>
                <div className={styles.stepLabel}><span className={styles.stepNum}>03</span><h2>Оберіть час</h2></div>
                <div className={styles.timePicker}>{selectedMovie.times.map(t => <button key={t} className={[styles.timeBtn, selectedTime===t?styles.timeActive:""].join(" ")} onClick={() => handleTimeChange(t)}>{t}</button>)}</div>
              </section>
            )}
            {selectedTime && (
              <section className={styles.section}>
                <div className={styles.stepLabel}><span className={styles.stepNum}>04</span><h2>Оберіть місця <span className={styles.hintSmall}>(max 8)</span></h2></div>
                <div className={styles.hallWrap}><SeatMap seats={seats} selected={selectedSeats} onToggle={toggleSeat} /></div>
              </section>
            )}
          </div>
          <aside className={styles.rightCol}><BookingPanel movie={selectedMovie} date={selectedDate} time={selectedTime} selectedSeats={selectedSeats} seats={seats} onConfirm={handleConfirm} onRemove={removeSeat} /></aside>
        </div>
      </main>
      {booking && <ConfirmModal booking={booking} onClose={handleCloseModal} />}
    </div>
  );
}