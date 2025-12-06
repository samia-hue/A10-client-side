import React from 'react';
import jhankar from "../assets/jhanker.webp";
import zihad from "../assets/zihad.jpg";
import rakib from  "../assets/rakib.jpg"
const Experts = () => {

    const experts = [
        { name: "Jhankar Mahbub", specialty: "Indoor Plant Expert", photo: jhankar},
    { name: "Ferdaus Zihad", specialty: "Botany Consultant", photo: zihad },
    { name: "Abdur Rakib", specialty: "Soil & Fertilizer Expert", photo: rakib }
    ]

    return (
        <div>
           <section className="my-10 ">
      <h2 className="text-3xl font-bold text-center mb-5">🌿 Meet Our Green Experts</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10">
        {experts.map((e, i) => (
          <div key={i} className="card bg-[#F5F5F5] shadow-md text-center p-5">
            <img  src={e.photo} className="rounded-full w-32 h-32 mx-auto object-cover" />
            <h3 className="text-xl font-semibold mt-3">{e.name}</h3>
            <p className="text-sm text-gray-600">{e.specialty}</p>
          </div>
        ))}
      </div>
    </section>
        </div>
    );
};

export default Experts;