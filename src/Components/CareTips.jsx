import React from 'react';

const CareTips = () => {

    const tips = [
        { title: "Watering", text: "Water once a week during summer." },
        { title: "Sunlight", text: "Place near bright but indirect sunlight." },
        { title: "Fertilizer", text: "Use organic fertilizer twice a month." }
    ]
    return (
        <div>
             <section className="my-10 bg-green-50 p-10 rounded-lg">
      <h2 className="text-3xl font-bold text-center mb-5">🌱 Plant Care Tips</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tips.map((t, i) => (
          <div key={i} className="p-5 bg-white rounded-lg shadow text-center">
            <h3 className="text-xl font-semibold text-green-600">{t.title}</h3>
            <p>{t.text}</p>
          </div>
        ))}
      </div>
    </section>
        </div>
    );
};

export default CareTips;