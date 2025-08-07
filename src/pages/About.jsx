export default function About() {
  return (
    <section className="min-h-screen bg-teal-500 flex flex-col justify-center items-center text-white text-center px-4">
      <div className="max-w-5xl w-full">
        <h2 className="text-4xl font-bold uppercase mb-6">About Component</h2>

        <div className="flex justify-center items-center mb-10">
          <div className="w-16 h-[2px] bg-white"></div>
          <div className="mx-4 text-2xl">★</div>
          <div className="w-16 h-[2px] bg-white"></div>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-10">
          <p className="text-lg leading-7 max-w-md">
            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
          </p>
          <p className="text-lg leading-7 max-w-md">
            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
          </p>
        </div>
      </div>
    </section>
  );
}
