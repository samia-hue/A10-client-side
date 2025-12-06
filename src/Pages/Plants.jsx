import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';

const Plants = () => {
    const [plants, setPlants] = useState([]);

    useEffect(()=>{
        fetch("./plants-data.json").then(res => res.json()).then(data => setPlants(data)).catch(err => alert(err))
    },[])

    return (
        <div>
            <div className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-4xl font-bold text-center text-green-700 mb-10">
        🌿 Explore Our Indoor Plants
      </h2>

      {/* Grid layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {plants.map((plant) => (
          <div
            key={plant.plantId}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all overflow-hidden"
          >
            <img
              src={plant.image}
              alt={plant.plantName}
              className="w-full h-56 object-cover"
            />
            <div className="p-4 flex flex-col justify-between h-44">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {plant.plantName}
                </h3>
                <p className="text-green-700 font-medium">${plant.price}</p>
                <p className="text-yellow-600 text-sm">⭐ {plant.rating}</p>
              </div>

              <Link to={`/plants/${plant.plantId}`} ><button className="btn mt-3 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
                View Details
              </button></Link>
            </div>
          </div>
        ))}
      </div>
    </div>
        </div>
    );
};

export default Plants;