export default function Footer() {
  return (
    <footer className="bg-[#2c3e50] text-white text-center pt-20">
      <div className="flex flex-wrap justify-center gap-10 max-w-6xl mx-auto px-4">
        {/* Location */}
        <div className="max-w-xs">
          <h3 className="text-xl font-bold uppercase mb-4">Location</h3>
          <p>2215 John Daniel Drive<br />Clark, MO 65243</p>
        </div>

        {/* Around the Web */}
        <div className="max-w-xs">
          <h3 className="text-xl font-bold uppercase mb-4">Around the Web</h3>
          <div className="flex justify-center gap-4">
            {["f", "in", "t", "w"].map((icon, i) => (
              <div
                key={i}
                className="w-10 h-10 border-2 rounded-full flex items-center justify-center cursor-pointer hover:bg-white hover:text-[#2c3e50] transition font-bold"
              >
                {icon}
              </div>
            ))}
          </div>
        </div>

        {/* About */}
        <div className="max-w-xs">
          <h3 className="text-xl font-bold uppercase mb-4">About Freelancer</h3>
          <p>
            Freelance is a free to use, licensed Bootstrap theme created by Route.
          </p>
        </div>
      </div>

      <div className="bg-[#1a252f] py-4 mt-12">
        <p className="text-sm">© Your Website 2021</p>
      </div>
    </footer>
  );
}
