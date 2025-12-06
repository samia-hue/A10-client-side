import React, { useEffect, useState } from "react";

const TopRated = () => {

    const [plants, setPlant] = useState([])

    useEffect(() =>{
        fetch("/plants.json")
        .then(res => res.json()).then(data => setPlant(data))
    },[])
  return <div className="grid lg:flex flex-col">
    
     <section className="my-10">
      <h2 className="text-3xl font-bold text-center mb-5">🌿 Top Rated Indoor Plants</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10">
        {plants.map(p => (
          <div key={p.plantId} className="card bg-[#F5F5F5] shadow-lg">
            <img className="h-[250px] w-[250px] mx-auto" src={p.image} alt={p.plantName} />
            <div className="p-4">
              <h3 className="text-xl font-semibold">{p.plantName}</h3>
              <p>${p.price}</p>
              <p>⭐ {p.rating}</p>
              <button className="btn btn-success btn-sm mt-2">View Details</button>
            </div>
          </div>
        ))}
      </div>
    </section>
    
    </div>;
};

export default TopRated;
