import { useState } from "react";
import p1 from "../assets/imgi_1_port1.png";
import p2 from "../assets/imgi_2_port2.png";
import p3 from "../assets/imgi_3_port3.png";

export default function Portfolio() {
  const [selected, setSelected] = useState(null);
  const images = [p1, p2, p3, p1, p2, p3];

  return (
    <section className="bg-gray-200 py-20 text-center">
      <h2 className="text-4xl font-bold uppercase text-gray-800">Portfolio</h2>

      <div className="flex justify-center my-6">
        <div className="w-20 h-1 bg-gray-800"></div>
        <span className="mx-4 text-2xl text-gray-800">★</span>
        <div className="w-20 h-1 bg-gray-800"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-8">
        {images.map((img, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded cursor-pointer group"
            onClick={() => setSelected(img)}
          >
            <img src={img} alt="" className="w-full h-full object-cover group-hover:scale-110 transition" />
            <div className="absolute inset-0 bg-teal-500 bg-opacity-80 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-4xl font-bold">
              +
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setSelected(null)}
        >
          <div className="relative">
            <span
              className="absolute top-[-40px] right-0 text-white text-4xl cursor-pointer"
              onClick={() => setSelected(null)}
            >
              &times;
            </span>
            <img src={selected} alt="Modal" className="max-w-full max-h-screen rounded" />
          </div>
        </div>
      )}
    </section>
  );
}
