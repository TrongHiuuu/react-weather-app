import React from 'react'
import { iconUrlAW } from './Weather';

const ForecastDaily = ({title, items }) => {
  return (
    <div>
      <div className="flex items-center justify-start my-3 min-w-fit">
        <p className="text-white font-medium uppercase">{title}</p>
      </div>
      <hr className="my-1" />

      {/* <div className="flex flex-row items-center justify-between text-white space-x-0">
        {items.map((item) => (
          <div className="flex flex-col items-center w-16 justify-center">
            <p className="font-light text-xs">{`${item.title}`}</p>
            <img
              src={iconUrlAW(item.iconDay)}
              alt='weather-icon'
              className="w-10 my-1"
            />
            <p className="font-medium text-sm">{item.temp}</p>
          </div>
        ))} */}
        <div className="flex flex-col...">
<div className="flex flex-row items-center justify-start overflow-x-auto scrollbar-hide space-x-3">
  {items.map((item, index) => (
    <div key={index} className="forecast-card">
      <p className="font-light text-xs">{item.title}</p>
      {/* Thêm class để icon nổi bật hơn */}
      {/* <img
        src={iconUrlAW(item.weatherIcon || item.iconDay)}
        alt="weather-icon"
        className="w-12 my-1 drop-shadow-md" 
      /> */}
      <img
  src={iconUrlAW(item.weatherIcon || item.iconDay)} // Đảm bảo lấy đúng thuộc tính icon
  alt="weather-icon"
  className="w-12 h-12 object-contain my-1 drop-shadow-md" // object-contain giúp icon không bị méo
  onError={(e) => {
    e.target.src = "https://www.freeiconspng.com/uploads/no-image-icon-11.PNG"; // Hình ảnh thay thế nếu URL lỗi
  }}
/>
      <p className="font-medium text-sm">{item.temp + (item.temp.toString().includes('°') ? '' : '°')}</p>
    </div>
  ))}
</div>
      </div>
    </div>
  );
}

export default ForecastDaily