import avatar from "../assets/imgi_1_avataaars.svg";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[80vh] py-16 bg-teal-500 text-white text-center">
      <img src={avatar} alt="Avatar" className="w-48 mb-6" />

      <h1 className="text-5xl font-bold uppercase">Start Framework</h1>

      <div className="flex items-center justify-center my-6">
        <div className="w-16 h-1 bg-white"></div>
        <span className="mx-4 text-2xl">★</span>
        <div className="w-16 h-1 bg-white"></div>
      </div>

      <p className="text-lg font-light">
        Graphic Artist - Web Designer - Illustrator
      </p>
    </section>
  );
}
