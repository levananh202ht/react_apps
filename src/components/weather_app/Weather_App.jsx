import React from 'react'

export default function Weather_App() {
    const weatherData = {
        "hanoi": { city: "Hà Nội", temp: 28, weather: "Nắng",
        humidity: 65 },
        "hcm": { city: "TP.HCM", temp: 32, weather: "Có mây",
        humidity: 78 },
        "danang": { city: "Đà Nẵng", temp: 30, weather: "Mưa nhẹ",
        humidity: 82 }
        };

    const [selected, setSelected] = React.useState("hanoi");
        const [data, setData] = React.useState(weatherData);

        const city = data[selected];

        const handleWeather = () => {
            setData((prev) => {
                const newData = { ...prev };
                const randomTemp = city.temp + (Math.floor(Math.random() * 11) - 5);
                const randomHumidity = city.humidity + (Math.floor(Math.random() * 11) - 5);

                newData[selected] = {
                ...city,
                temp: randomTemp,
                humidity: randomHumidity,
                };
                return newData;
            });
        };


    return (
        <div className='flex justify-center'>
            <div className="items-center bg-white w-[40%] rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-center mb-4"> Thời tiết</h2>

                <select
                    value={selected}
                    onChange={(e) => setSelected(e.target.value)}
                    className=" p-2 w-full mb-4 border rounded-lg bg-gray-50"
                    >
                    <option value="hanoi">Hà Nội</option>
                    <option value="hcm">TP.HCM</option>
                    <option value="danang">Đà Nẵng</option>
                    </select>

                    <div className="bg-blue-50 rounded-xl p-4 text-center shadow-inner">
                    <h3 className="text-xl font-semibold">
                        {city.city} {[city.weather]}
                    </h3>
                    <p className="mt-2 text-lg">
                        <b>Nhiệt độ:</b> {city.temp}°C
                    </p>
                    <p className="mt-1 text-lg">
                        <b>Tình trạng:</b> {city.weather}
                    </p>
                    <p className="mt-1 text-lg">
                        <b>Độ ẩm:</b> {city.humidity}%
                    </p>

                    <button
                        onClick={handleWeather}
                        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                    >
                        Làm mới
                    </button>
                    </div>
            </div>
        </div>
    )
}
