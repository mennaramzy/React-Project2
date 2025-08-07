export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!");
  };

  return (
    <section className="min-h-[85vh] py-12 bg-gray-100 px-4">
      <h2 className="text-4xl font-bold text-center uppercase text-gray-800 mb-6">
        Contact Me
      </h2>

      <div className="flex justify-center mb-8">
        <div className="w-16 h-1 bg-gray-800"></div>
        <div className="mx-4 text-2xl text-gray-800">★</div>
        <div className="w-16 h-1 bg-gray-800"></div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto space-y-6 bg-white p-6 rounded shadow"
      >
        <input
          type="text"
          placeholder="Your Name"
          required
          className="w-full p-3 border-b-2 border-gray-300 focus:outline-none focus:border-teal-500"
        />
        <input
          type="number"
          placeholder="Your Age"
          required
          className="w-full p-3 border-b-2 border-gray-300 focus:outline-none focus:border-teal-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          required
          className="w-full p-3 border-b-2 border-gray-300 focus:outline-none focus:border-teal-500"
        />
        <input
          type="password"
          placeholder="Your Password"
          required
          className="w-full p-3 border-b-2 border-gray-300 focus:outline-none focus:border-teal-500"
        />
        <textarea
          placeholder="Your Message"
          rows="4"
          className="w-full p-3 border-b-2 border-gray-300 focus:outline-none focus:border-teal-500"
        ></textarea>

        <button
          type="submit"
          className="w-full bg-teal-500 text-white py-3 uppercase font-semibold hover:bg-teal-600"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
