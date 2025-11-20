import Marquee from "react-fast-marquee";
import { Link } from "react-router";

const Home = () => {
  return (
    <div className="pb-20">

      {/* ---------------- Banner Section ---------------- */}
      <div className="carousel w-full h-[350px] rounded-xl overflow-hidden shadow">

        {/* Slide 1 */}
        <div id="slide1" className="carousel-item relative w-full">
          <img
            src="https://i.ibb.co/ydHXVmt/electricity-bill-1.jpg"
            className="w-full object-cover"
          />
          <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
            <a href="#slide3" className="btn btn-circle">❮</a>
            <a href="#slide2" className="btn btn-circle">❯</a>
          </div>
        </div>

        {/* Slide 2 */}
        <div id="slide2" className="carousel-item relative w-full">
          <img
            src="https://i.ibb.co/PQMYhrV/water-bill.jpg"
            className="w-full object-cover"
          />
          <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
            <a href="#slide1" className="btn btn-circle">❮</a>
            <a href="#slide3" className="btn btn-circle">❯</a>
          </div>
        </div>

        {/* Slide 3 */}
        <div id="slide3" className="carousel-item relative w-full">
          <img
            src="https://i.ibb.co/MsRqsyg/internet-bill.jpg"
            className="w-full object-cover"
          />
          <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
            <a href="#slide2" className="btn btn-circle">❮</a>
            <a href="#slide1" className="btn btn-circle">❯</a>
          </div>
        </div>

      </div>


      {/* ---------------- Category Section ---------------- */}
      <div className="mt-14 text-center">
        <h2 className="text-3xl font-bold text-blue-600">Utility Categories</h2>
        <p className="mt-2 text-gray-600">Manage and pay different types of bills easily.</p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10">

          {/* Electricity */}
          <div className="p-6 rounded-xl shadow hover:shadow-lg transition bg-white">
            <img
              src="https://i.ibb.co/vx0rL7b/electricity.png"
              className="w-20 mx-auto"
            />
            <h3 className="text-xl font-semibold mt-4">Electricity</h3>
          </div>

          {/* Gas */}
          <div className="p-6 rounded-xl shadow hover:shadow-lg transition bg-white">
            <img
              src="https://i.ibb.co/pbmNh2k/gas.png"
              className="w-20 mx-auto"
            />
            <h3 className="text-xl font-semibold mt-4">Gas</h3>
          </div>

          {/* Water */}
          <div className="p-6 rounded-xl shadow hover:shadow-lg transition bg-white">
            <img
              src="https://i.ibb.co/cN24b76/water.png"
              className="w-20 mx-auto"
            />
            <h3 className="text-xl font-semibold mt-4">Water</h3>
          </div>

          {/* Internet */}
          <div className="p-6 rounded-xl shadow hover:shadow-lg transition bg-white">
            <img
              src="https://i.ibb.co/7jwNQ5J/internet.png"
              className="w-20 mx-auto"
            />
            <h3 className="text-xl font-semibold mt-4">Internet</h3>
          </div>

        </div>
      </div>


      {/* ---------------- Recent Bills Section ---------------- */}
      <div className="mt-20">
        <h2 className="text-3xl font-bold text-center text-blue-600">Recent Bills</h2>

        <p classname="text-center text-gray-600 mt-2">
          Latest utility bills added to the system.
        </p>

        {/* 6 cards (later fetched from backend) */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

          {[1, 2, 3, 4, 5, 6].map((item, index) => (
            <div key={index} className="card bg-white shadow hover:shadow-lg transition">
              <figure>
                <img
                  src="https://i.ibb.co/ydHXVmt/electricity-bill-1.jpg"
                  className="h-40 w-full object-cover"
                />
              </figure>

              <div className="card-body">
                <h3 className="font-bold text-xl">Bill Title {item}</h3>
                <p className="text-gray-500">Electricity — Dhaka</p>
                <p className="text-gray-500">Date: 2025-01-01</p>

                <Link className="btn btn-sm btn-primary mt-3">
                  See Details
                </Link>
              </div>
            </div>
          ))}

        </div>
      </div>

      
      {/* ---------------- Marquee Section ---------------- */}
      <div className="mt-20">
        <Marquee className="text-xl font-semibold text-blue-600">
          Pay Your Bills Easily — Electricity • Gas • Water • Internet — Secure & Fast — Pay Only Current Month Bills
        </Marquee>
      </div>


      {/* ---------------- Extra Section 1 ---------------- */}
      <div className="mt-20 max-w-6xl mx-auto p-10 bg-blue-50 rounded-xl">
        <h2 className="text-3xl font-bold mb-3">Why Use Our System?</h2>
        <p className="text-gray-700">
          A modern utility bill management platform designed to help users view, track and pay bills effortlessly.
        </p>
      </div>


      {/* ---------------- Extra Section 2 ---------------- */}
      <div className="mt-10 max-w-6xl mx-auto p-10 bg-gray-100 rounded-xl">
        <h2 className="text-3xl font-bold mb-3">Instant Payment History</h2>
        <p className="text-gray-700">
          View all your paid bills at a glance, download PDF reports, and manage your transactions easily.
        </p>
      </div>

    </div>
  );
};

export default Home;
