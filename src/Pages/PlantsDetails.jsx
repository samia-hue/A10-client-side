import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import Loading from './Loading';

const PlantsDetails = () => {

    const {id} = useParams();
    const [plant, setPlant] = useState(null);

    useEffect(() =>{
        fetch("/plants-data.json").then(res => res.json()).then(data => {
            const foundPlant = data.find((p) => p.plantId === parseInt(id));

            setPlant(foundPlant);
          
        })
      
    },[id])

    if(!plant){
        return <Loading></Loading>
        
    }

    return (
        <div>
           <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <img
            src={plant.image}
            alt={plant.plantName}
            className="w-full rounded-xl shadow-lg object-cover"
          />
        </div>

        <div className="flex flex-col justify-center space-y-4">
          <h2 className="text-3xl font-bold text-green-800">{plant.plantName}</h2>
          <p className="text-gray-600">{plant.description}</p>

          <p className="text-lg font-semibold text-green-700">
            💰 Price: ${plant.price}
          </p>
          <p className="text-yellow-600 font-medium">⭐ Rating: {plant.rating}</p>
          <p className="text-gray-700"> In Stock: {plant.availableStock}</p>
          <p className="text-gray-700"> Care Level: {plant.careLevel}</p>
          <p className="text-gray-700"> Provider: {plant.providerName}</p>

          <div className="mt-6 flex gap-3">
            <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
              Book Consultation
            </button>

            <Link
              to="/plants"
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
            >
              Back to Plants
            </Link>
          </div>
        </div>
      </div>
    </div>
        </div>
    );
};

export default PlantsDetails;