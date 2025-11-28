import React, { useMemo } from "react";

function toLocalTime(unixSeconds, timezoneOffsetSeconds) {
  
  const ms = (unixSeconds + timezoneOffsetSeconds) * 1000;
  return new Date(ms).toUTCString().replace("GMT", "").trim();
}

export default function WeatherCard({ weather, unitsLabel }) {
  const name = weather?.name ?? "";
  const country = weather?.sys?.country ?? "";
  const temp = Math.round(weather?.main?.temp ?? 0);
  const feels = Math.round(weather?.main?.feels_like ?? 0);
  const humidity = weather?.main?.humidity ?? 0;
  const wind = weather?.wind?.speed ?? 0;

  const main = weather?.weather?.[0]?.main ?? "";
  const desc = weather?.weather?.[0]?.description ?? "";
  const icon = weather?.weather?.[0]?.icon ?? "01d";

  const sunrise = weather?.sys?.sunrise ?? 0;
  const sunset = weather?.sys?.sunset ?? 0;
  const tz = weather?.timezone ?? 0;

  const iconUrl = useMemo(
    () => `https://openweathermap.org/img/wn/${icon}@2x.png`,
    [icon]
  );

  return (
    <section className="panel card">
      <div className="cardHeader">
        <div>
          <h2 className="place">
            {name}
            {country ? <span className="country"> • {country}</span> : null}
          </h2>
          <p className="condition">
            <span className="conditionMain">{main}</span>
            <span className="conditionDesc">{desc ? ` — ${desc}` : ""}</span>
          </p>
        </div>

        <div className="iconWrap" aria-label="Weather icon">
          <img className="icon" src={iconUrl} alt={desc || main || "Weather"} />
        </div>
      </div>

      <div className="bigTemp">
        {temp}
        <span className="deg">{unitsLabel}</span>
      </div>

      <div className="stats">
        <div className="stat">
          <div className="statLabel">Feels like</div>
          <div className="statValue">
            {feels}
            {unitsLabel}
          </div>
        </div>
        <div className="stat">
          <div className="statLabel">Humidity</div>
          <div className="statValue">{humidity}%</div>
        </div>
        <div className="stat">
          <div className="statLabel">Wind</div>
          <div className="statValue">{wind} {unitsLabel === "°C" ? "m/s" : "mph"}</div>
        </div>
      </div>

      <div className="sunRow">
        <div className="sun">
          <span className="sunLabel">Sunrise</span>
          <span className="sunValue">{toLocalTime(sunrise, tz)}</span>
        </div>
        <div className="sun">
          <span className="sunLabel">Sunset</span>
          <span className="sunValue">{toLocalTime(sunset, tz)}</span>
        </div>
      </div>
    </section>
  );
}
