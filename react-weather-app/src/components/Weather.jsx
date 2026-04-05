import { DateTime } from "luxon";

const API_KEY = "f1a58cc5cb976327dc093fb99167e099";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// const API_KEY_AW = "zpka_74ec089789494e9c9eef6b169e27a9c3_d16c1b9f";
const API_KEY_AW = "zpka_800e30cd4072455587237dc0cd5447cc_9395070c";
const BASE_URL_AW =
  "https://dataservice.accuweather.com/locations/v1/cities/search";
const BASE_URL_AW_FORECAST = "https://dataservice.accuweather.com/forecasts/v1";

const getOPWeatherData = (infoType, searchParams) => {
  const url = new URL(BASE_URL + "/" + infoType);
  url.search = new URLSearchParams({
    ...searchParams,
    appid: API_KEY,
    
  });

  return fetch(url).then((res) => res.json());
};

const getAWWeatherData = (searchParams) => {
  const url = new URL(BASE_URL_AW);
  url.search = new URLSearchParams({ ...searchParams, apikey: API_KEY_AW });

  return fetch(url).then((res) => res.json());
};

const getAWForecastData = async (locationKey, infoType, searchParams) => {
  const url = new URL(
    BASE_URL_AW_FORECAST + "/" + infoType + "/" + locationKey
  );
  url.search = new URLSearchParams({ ...searchParams, apikey: API_KEY_AW });
  try {
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error(
        "Something went wrong fetching AccuWeather Forecast Data"
      );
    }

    const data = await res.json();

    return data;
  } catch (err) {
    console.log(err);
  }
};

const formatToDate = (inputDate) => {
  const parsedDate = DateTime.fromISO(inputDate);

  const formattedDate = parsedDate.toFormat("dd LLL");

  return formattedDate;
};

const formatToTime = (inputDate, zone) => {
  const parsedDate = DateTime.fromISO(inputDate, { zone: zone });

  const formattedTime = parsedDate.toFormat("HH:mm");

  //   console.log(formattedTime)

  return formattedTime;
};

const formatToLocalTime = (inputTime, zone) => {
  const parsedTime = DateTime.fromSeconds(inputTime, { zone: zone });

  const formattedLocalTime = parsedTime.toFormat("hh:mm a");

  return formattedLocalTime;
};

const formatHeaderDate = (inputDate, zone) => {
  const luxonHeaderDate = DateTime.fromSeconds(inputDate, { zone: zone });

  const formattedHeaderDate = luxonHeaderDate.toFormat(
    "EEEE, dd LLLL yyyy | 'Local time: ' hh:mm a"
  );

  return formattedHeaderDate;
};

const formatCurrentWeather = (data) => {
  const {
    coord: { lat, lon },
    main: { temp, feels_like, temp_min, temp_max, humidity },
    name,
    dt,
    sys: { country, sunrise, sunset },
    weather,
    wind: { speed },
  } = data;

  const { main: details, icon } = weather[0];

  return {
    lat,
    lon,
    temp,
    feels_like,
    temp_min,
    temp_max,
    humidity,
    name,
    dt,
    country,
    sunrise,
    sunset,
    weather,
    details,
    icon,
    speed,
  };
};

const formatForecastWeather = (data) => {
  let { DailyForecasts } = data;

  DailyForecasts = DailyForecasts.map((d) => {
    return {
      title: formatToDate(d.Date),
      temp: `${Math.round(d.Temperature.Maximum.Value)}° / ${Math.round(
        d.Temperature.Minimum.Value
      )}°`,
      iconDay: String(d.Day.Icon).padStart(2, "0"),
      iconNight: String(d.Night.Icon).padStart(2, "0"),
    };
  });

  return DailyForecasts;
};

// const formatHourlyWeather = (data, zone) => {
//   let hourlyData = data.map((d) => {
//     return {
//       titleDate: formatToDate(d.DateTime),
//       title: formatToTime(d.DateTime, zone),
//       iconPhrase: d.IconPhrase,
//       isDayLight: d.IsDayLight,
//       hasPrecipitation: d.HasPrecipitation,
//       temp: d.Temperature.Value,
//       weatherIcon: String(d.WeatherIcon).padStart(2, "0"),
//     };
//   });

//   return hourlyData;
// };

// const iconUrlAW = (code) =>
//   `https://developer.accuweather.com/sites/default/files/${code}-s.png`;
// // Đảm bảo code luôn có 2 chữ số (ví dụ: "01" thay vì "1")
// const iconUrlAW = (code) =>
//   `https://developer.accuweather.com/sites/default/files/${String(code).padStart(2, "0")}-s.png`;

// const iconUrlOW = (code) => `http://openweathermap.org/img/wn/${code}@2x.png`;
// Weather.jsx

// Fix: Ép kiểu code về String và dùng padStart để luôn có 2 chữ số

// Weather.jsx

const formatHourlyWeather = (data, zone) => {
  return data.map((d) => {
    return {
      title: formatToTime(d.DateTime, zone),
      temp: d.Temperature.Value,
      // Đảm bảo tên thuộc tính này khớp với bên Component ForecastHourly.jsx
      weatherIcon: d.WeatherIcon, 
      iconPhrase: d.IconPhrase,
    };
  });
};

// const iconUrlAW = (code) => {
//   if (!code) return "";
//   const formattedCode = String(code).padStart(2, "0");
//   return `https://developer.accuweather.com/sites/default/files/${formattedCode}-s.png`;
// };
const iconUrlAW = (code) => {
  if (!code) return "";
  // Đảm bảo code là string và luôn có 2 chữ số (ví dụ: 1 -> "01")
  const formattedCode = String(code).padStart(2, "0");
  return `https://vortex.accuweather.com/adc2010/images/icons-numbered/${formattedCode}-l.png`;
};
// Weather.jsx
// Đổi http thành https
const iconUrlOW = (code) => `https://openweathermap.org/img/wn/${code}@2x.png`;

// const formatWeatherData = async (searchParams) => {
//   const isMetric = searchParams.units === "metric";
//   const formattedCurrentWeather = await getOPWeatherData(
//     "weather",
//     searchParams
//   ).then(formatCurrentWeather);

//   const formattedForecastLocationWeather = await getAWWeatherData(searchParams);

//   console.log(formattedForecastLocationWeather);

//   const {
//     Key,
//     Region: { EnglishName: Region },
//     Country: { EnglishName: countryFull },
//      EnglishName: City,
//     TimeZone: { Name: zone },
//   } = formattedForecastLocationWeather[0];

// Weather.jsx

const formatWeatherData = async (searchParams) => {
  const isMetric = searchParams.units === "metric";
  
  // 1. Lấy dữ liệu từ OpenWeather
  const formattedCurrentWeather = await getOPWeatherData(
    "weather",
    searchParams
  ).then(formatCurrentWeather);

  // 2. Lấy dữ liệu từ AccuWeather
  const formattedForecastLocationWeather = await getAWWeatherData(searchParams);

  // --- THÊM ĐOẠN KIỂM TRA NÀY ---
  if (!formattedForecastLocationWeather || formattedForecastLocationWeather.length === 0) {
    console.error("Không tìm thấy dữ liệu vị trí từ AccuWeather!");
    // Trả về dữ liệu mặc định để App không bị crash
    return {
      ...formattedCurrentWeather,
      dailyForecast: [],
      hourlyForecast: [],
      zone: "UTC",
      countryFull: formattedCurrentWeather.country
    };
  }
  // -----------------------------

  // Bây giờ việc destructure mới an toàn
  const {
    Key,
    Country: { EnglishName: countryFull },
    TimeZone: { Name: zone },
  } = formattedForecastLocationWeather[0];

  const formattedDailyForecastWeather = await getAWForecastData(
    Key,
    "daily/5day",
    // { language: "en-us", details: false, metric: true }
    { language: "en-us", details: false, metric: isMetric }
  ).then(formatForecastWeather);

  console.log(formattedDailyForecastWeather);

  const formattedHourlyForecastWeather = await getAWForecastData(
    Key,
    "hourly/12hour",
    // { language: "en-us", details: false, metric: true }
    { language: "en-us", details: false, metric: isMetric }
  ).then((data) => formatHourlyWeather(data, zone));

  console.log(formattedHourlyForecastWeather);

  return {
    ...formattedCurrentWeather,
    dailyForecast: formattedDailyForecastWeather,
    hourlyForecast: formattedHourlyForecastWeather,
    zone,
    countryFull,
  };
};
export { iconUrlAW, iconUrlOW, formatHeaderDate, formatToLocalTime };

export default formatWeatherData;
