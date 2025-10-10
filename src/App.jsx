import { useState } from "react";
import React from "react";
import Countries from "./Countries";
import "./App.css";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(null);

  // کشورهایی که با جستجو مطابقت دارند
  const filteredCountries = Countries.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    // اگر دقیقاً اسم کشور وارد شد، انتخاب می‌کنیم
    const country = Countries.find(
      (c) => c.name.toLowerCase() === value.toLowerCase()
    );
    setSelectedCountry(country || null);
  };

  const handleSelect = (name) => {
    setSearchTerm(name);
    const country = Countries.find(
      (c) => c.name.toLowerCase() === name.toLowerCase()
    );
    setSelectedCountry(country);
  };

  return (
    <div className="app">
      <h1>جستجوی کشور</h1>
      <input
        type="text"
        placeholder="اسم کشور را وارد کنید..."
        value={searchTerm}
        onChange={handleChange}
      />

      {/* لیست پیشنهادی */}
      {searchTerm && filteredCountries.length > 0 && (
        <ul className="suggestions">
          {filteredCountries.map((c) => (
            <li key={c.name} onClick={() => handleSelect(c.name)}>
              {c.flag} {c.name}
            </li>
          ))}
        </ul>
      )}

      {/* اطلاعات کشور */}
      {selectedCountry && (
        <div className="country-info">
          <h2>
            {selectedCountry.flag} {selectedCountry.name}
          </h2>
          <p>پایتخت: {selectedCountry.capital}</p>
          <p>زبان: {selectedCountry.language}</p>
          <p>واحد پول: {selectedCountry.currency}</p>
          <p>جمعیت: {selectedCountry.population.toLocaleString()}</p>
          <p>مساحت: {selectedCountry.area.toLocaleString()} km²</p>
          <p>قاره: {selectedCountry.continent}</p>
          <p>ماه‌ها: {selectedCountry.months.join(", ")}</p>
          <p>روزهای هفته: {selectedCountry.weekdays.join(", ")}</p>
          <p>تقویم: {selectedCountry.calendarType}</p>
          <p>سال نو: {selectedCountry.newYear}</p>
          <p>روز ملی: {selectedCountry.nationalDay}</p>
          <p>دین غالب: {selectedCountry.mainReligion}</p>
          <p>عادات فرهنگی: {selectedCountry.culturalNotes.join(", ")}</p>
          <p>کد تلفن: {selectedCountry.countryCode}</p>
        </div>
      )}
    </div>
  );
}
