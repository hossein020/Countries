import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [dates, setDates] = useState(new Date());
  const [isDark, setIsDark] = useState(false);
  const [showColon, setShowColon] = useState(true);

  // ⏰ بروزرسانی زمان هر ثانیه
  useEffect(() => {
    const timer = setInterval(() => {
      setDates(new Date());
      setShowColon((prev) => !prev);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 🕒 زمان
  const hours = String(dates.getHours()).padStart(2, "0");
  const minutes = String(dates.getMinutes()).padStart(2, "0");
  const seconds = String(dates.getSeconds()).padStart(2, "0");

  // 📅 تاریخ شمسی
  const persianDate = dates.toLocaleDateString("fa-IR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // 🌍 تاریخ میلادی
  const gregorianDate = dates.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // 🕋 تاریخ قمری (هجری قمری)
  const hijriDate = dates.toLocaleDateString("ar-SA-u-ca-islamic", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // 💬 پیام خوش‌آمد بر اساس ساعت
  let greeting = "";
  const hour = dates.getHours();
  if (hour >= 5 && hour < 12) greeting = "☀️ صبح بخیر!";
  else if (hour >= 12 && hour < 18) greeting = "🌤️ عصر بخیر!";
  else if (hour >= 18 && hour < 22) greeting = "🌇 غروب بخیر!";
  else greeting = "🌙 شب بخیر!";

  return (
    <div
      style={{
        backgroundColor: isDark ? "#1a1a1a" : "#f8f8f8",
        color: isDark ? "#fff" : "#000",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        transition: "all 0.5s ease",
        fontFamily: "Vazirmatn, sans-serif",
        textAlign: "center",
      }}
    >
      {/* پیام خوش‌آمد */}
      <h2>{greeting}</h2>

      <h1>🕒 ساعت دیجیتال</h1>

      {/* تاریخ‌ها */}
      <h2>🇮🇷 {persianDate}</h2>
      <h3>🌍 {gregorianDate}</h3>
      <h3>🕋 {hijriDate}</h3>

      {/* ساعت با دو نقطه چشمک‌زن */}
      <h2
        style={{
          fontSize: "3.5rem",
          margin: "15px 0",
          letterSpacing: "4px",
        }}
      >
        {hours}
        <span style={{ opacity: showColon ? 1 : 0 }}>:</span>
        {minutes}
        <span style={{ opacity: showColon ? 1 : 0 }}>:</span>
        {seconds}
      </h2>

      {/* دکمه تغییر تم با آیکون */}
      <button
        onClick={() => setIsDark(!isDark)}
        style={{
          marginTop: "20px",
          padding: "15px",
          borderRadius: "50%",
          border: "none",
          cursor: "pointer",
          backgroundColor: isDark ? "#fff" : "#333",
          color: isDark ? "#333" : "#fff",
          fontSize: "2rem",
          transition: "all 0.3s ease",
        }}
        title="تغییر تم"
      >
        {isDark ? "☀️" : "🌙"}
      </button>
    </div>
  );
}
