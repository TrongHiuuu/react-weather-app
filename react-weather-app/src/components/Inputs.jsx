// import React from "react";
// import { UilSearch, UilLocationPoint } from "@iconscout/react-unicons";
// import { useRef } from "react";
// // const Inputs = ({ setQuery, unit }) => {
//   // const [city, setCity] = useState("");
//   // 
//   const Inputs = ({ setQuery, units, setUnits }) => {
//   const cityRef = useRef("");

//   // DÒNG 8: Định nghĩa hàm handleSearchClick để xử lý tìm kiếm
//   const handleSearchClick = () => {
//     if (cityRef.current.value !== "") {
//       setQuery({ q: cityRef.current.value });
//     }
//   };

//   const handleUnitsChange = (e) => {
//     const selectedUnit = e.currentTarget.name;
//     // Kiểm tra nếu đơn vị chọn khác với đơn vị hiện tại thì mới cập nhật
//     if (units !== selectedUnit) {
//       setUnits(selectedUnit);
//     }
//   };

//   return (
//     <div className="flex flex-row justify-center my-5">
//       <div className="flex flex-row w-3/4 items-center justify-center space-x-4">
//         <input
//           type="text"
//           ref={cityRef}
//           placeholder="search..."
//           className="text-m font-light p-1.5 w-full shadow-xl focus:outline-none capitalize placeholder:lowercase"
//         />
//         <UilSearch
//           size={25}
//           className="text-white cursor-pointer transition ease-out hover:scale-125 "
//           onClick={submitHandler}
//         />
//         <UilLocationPoint
//           size={25}
//           className="text-white cursor-pointer transition ease-out hover:scale-125 "
//         />
//       </div>
//       <div className="flex flex-row w-1/4 items-center justify-center">
//       <button
//         name="metric"
//         className="text-xl text-white font-light transition ease-out hover:scale-125"
//         onClick={handleUnitsChange} // Thêm sự kiện này
//       >
//         °C
//       </button>
//       <p className="text-xl text-white mx-1">|</p>
//       <button
//         name="imperial"
//         className="text-xl text-white font-light transition ease-out hover:scale-125"
//         onClick={handleUnitsChange} // Thêm sự kiện này
//       >
//         °F
//       </button>
//     </div>
//       </div>
  
//   );
// };


import React, { useRef } from "react";
import { UilSearch, UilLocationPoint } from "@iconscout/react-unicons";

const Inputs = ({ setQuery, unit, setUnit }) => {
  const cityRef = useRef("");

  // const handleSearchClick = () => {
  //   if (cityRef.current.value !== "") setQuery({ q: cityRef.current.value });
  // };
const handleSearchClick = () => {
    const cityName = cityRef.current.value;
    if (cityName !== "") {
      setQuery({ q: cityName });
      // Xóa nội dung trong input sau khi tìm kiếm
      cityRef.current.value = "";
    }
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearchClick();
    }
  };

  const handleUnitsChange = (e) => {
    const selectedUnit = e.currentTarget.name;
    if (unit !== selectedUnit) setUnit(selectedUnit);
  };

  return (
    <div className="flex flex-row justify-center my-6">
      <div className="flex flex-row w-3/4 items-center justify-center space-x-4">
        <input
          ref={cityRef}
          type="text"
          placeholder="Search city..."
          onKeyDown={handleKeyDown}
          className="text-xl font-light p-2 w-full shadow-xl focus:outline-none capitalize text-black rounded-lg"
        />
        <UilSearch 
          size={25} 
          className="text-white cursor-pointer hover:scale-125 transition" 
          onClick={handleSearchClick} 
        />
        <UilLocationPoint size={25} className="text-white cursor-pointer hover:scale-125 transition" />
      </div>

      <div className="flex flex-row w-1/4 items-center justify-center">
        <button
          name="metric"
          className={`text-xl text-white font-light hover:scale-125 transition ${unit === 'metric' ? 'font-bold underline' : ''}`}
          onClick={handleUnitsChange}
        >°C</button>
        <p className="text-xl text-white mx-1">|</p>
        <button
          name="imperial"
          className={`text-xl text-white font-light hover:scale-125 transition ${unit === 'imperial' ? 'font-bold underline' : ''}`}
          onClick={handleUnitsChange}
        >°F</button>
      </div>
    </div>
  );
};

export default Inputs;