import axios from "axios";
import React, { useState } from "react";

const AddService = () => {
  
  const [submit, setSubmit] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmit(true);

    const form = e.target;

    const name = form.name.value;
    const category = form.category.value;
    const email = form.email.value;
    const price = parseInt(form.price.value);
    const location = form.location.value;
    const phone = form.phone.value;
    const description = form.description.value;
    const pickupDate = form.pickupDate.value;
    const image = form.image.value;


    const formData = {
    name,
    category,
    email,
    price,
    location,
    phone,
    description,
    pickupDate,
    image,
  };
  console.log(formData);

  // axios use kore API call kora
  axios.post('http://localhost:3000/services',formData).then(res =>{
    console.log(res);
  
  })
  
  };



  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-green-100 p-8">
        <h1 className="text-3xl font-bold text-green-700 mb-6">
          Plant Purchase Form
        </h1>

        <form 
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Product name */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700">
              Product name
            </label>
            <input
            required
              type="text"
              name="name"
              placeholder="e.g. Rose (Rosa)"
              className="mt-2 block w-full rounded-xl border border-gray-200 bg-gray-50 p-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Category
            </label>
            <select
            required
              name="category"
              className="mt-2 block w-full rounded-xl border border-gray-200 bg-gray-50 p-4 shadow-sm focus:ring-2 focus:ring-green-400"
            >
              <option>Flowering</option>
              <option>Foliage</option>
              <option>Succulent</option>
              <option>Herb</option>
              <option>Tree / Shrub</option>
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Price
            </label>
            <div className="mt-2 flex rounded-xl border border-gray-200 bg-gray-50 shadow-sm overflow-hidden">
              <span className="inline-flex items-center px-4 bg-gray-100 text-gray-600 border-r border-gray-200">
                ৳
              </span>
              <input
              required
                name="price"
                placeholder="e.g. 250"
                className="w-full p-4 bg-transparent focus:outline-none"
              />
            </div>
          </div>

          {/* Location */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700">
              Location
            </label>
            <input
            required
              name="location"
              placeholder="e.g. Dhanmondi, Dhaka"
              className="mt-2 block w-full rounded-xl border border-gray-200 bg-gray-50 p-4 shadow-sm focus:ring-green-400"
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Image URL
            </label>
            <input
            required
              name="image"
              placeholder="https://example.com/plant.jpg"
              className="mt-2 block w-full rounded-xl border border-gray-200 bg-gray-50 p-4 shadow-sm"
            />
          </div>

          {/* Image preview */}
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Image Preview
            </label>
            <div  className="mt-2 h-32 rounded-xl border-2 border-dashed border-green-300 bg-green-50/40 flex items-center justify-center text-sm text-green-600">
              Preview box
            </div>
          </div>

          {/* Pickup date */}
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Pickup Date
            </label>
            <input
            required
              name="pickupDate"
              type="date"
              className="mt-2 block w-full rounded-xl border border-gray-200 bg-gray-50 p-4 shadow-sm"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Phone
            </label>
            <input
            required
              name="phone"
              placeholder="01XXXXXXXXX"
              className="mt-2 block w-full rounded-xl border border-gray-200 bg-gray-50 p-4 shadow-sm"
            />
          </div>

          {/* Email */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700">
              Email
            </label>
            <input
            required
              type="email"
              name="email"
              placeholder="name@example.com"
              className="mt-2 block w-full rounded-xl border border-gray-200 bg-gray-50 p-4 shadow-sm"
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700">
              Description
            </label>
            <textarea
            required
              name="description"
              rows={4}
              placeholder="Short description about the plant or details"
              className="mt-2 block w-full rounded-xl border border-gray-200 bg-gray-50 p-4 shadow-sm"
            ></textarea>
          </div>

          {/* Submit */}
          <div className="md:col-span-2 flex justify-end">
            <button 
             
              type="submit"
              className="px-8 py-4 rounded-xl bg-green-600 hover:bg-green-700 transition text-white font-semibold shadow-lg"

              disabled={submit}
            >
            {submit?"Submitted":"Submit"}
              
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddService;
