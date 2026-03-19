export const movies = [
  { id: 1, title: "Dune: Part Three", genre: "Sci-Fi / Пригоди", duration: "2г 38хв", rating: "12+", score: 8.9,
    poster: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=450&fit=crop", accent: "#f5c842",
    description: "Пол Атрейдес веде фрименів до остаточної битви за Арракіс і долю всесвіту.",
    times: ["10:00","13:20","16:40","20:00","23:15"] },
  { id: 2, title: "Wicked", genre: "Мюзикл / Фентезі", duration: "2г 40хв", rating: "6+", score: 8.2,
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300&h=450&fit=crop", accent: "#22c55e",
    description: "Неймовірна вистава про відьом Оз — до того, як Дороті приземлилася.",
    times: ["11:30","14:45","18:00","21:20"] },
  { id: 3, title: "Alien: Romulus", genre: "Жахи / Sci-Fi", duration: "1г 59хв", rating: "16+", score: 7.4,
    poster: "https://images.unsplash.com/photo-1596727147705-61a532a659bd?w=300&h=450&fit=crop", accent: "#e8273a",
    description: "Молоді колоністи потрапляють у пастку на закинутій космічній станції.",
    times: ["12:00","15:00","18:30","22:00"] },
  { id: 4, title: "Deadpool & Wolverine", genre: "Екшн / Комедія", duration: "2г 07хв", rating: "17+", score: 7.8,
    poster: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=300&h=450&fit=crop", accent: "#ef4444",
    description: "Найнесподіваніший дует Марвел руйнує мультивсесвіт.",
    times: ["11:00","14:00","17:00","20:30","23:45"] },
];
export function generateSeats() {
  const rows = ["A","B","C","D","E","F","G","H"];
  const vipRows = ["F","G","H"];
  const seats = [];
  for (const row of rows) {
    for (let n = 1; n <= 12; n++) {
      const isVip = vipRows.includes(row);
      const status = Math.random() < 0.28 ? "taken" : "free";
      seats.push({ id: `${row}${n}`, row, number: n, status, isVip, price: isVip ? 320 : 220 });
    }
  }
  return seats;
}
export function getDates() {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(d);
  }
  return dates;
}