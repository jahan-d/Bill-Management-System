import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-base-200 mt-20 py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-2xl font-bold text-blue-600">UtilityBills</h2>
          <p className="mt-3 text-gray-600">
            A modern platform to manage, view and pay your monthly utility bills 
            securely and efficiently.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Useful Links</h3>
          <ul className="space-y-2 text-gray-700">
            <li><Link to="/" className="hover:text-blue-600">Home</Link></li>
            <li><Link to="/bills" className="hover:text-blue-600">Bills</Link></li>
            <li><Link to="/mypaybills" className="hover:text-blue-600">My Pay Bills</Link></li>
            <li><Link to="/login" className="hover:text-blue-600">Login</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <p className="text-gray-700">Email: support@utilitybills.com</p>
          <p className="text-gray-700">Phone: +880-1234-567890</p>
          <p className="text-gray-700 mt-2">Location: Dhaka, Bangladesh</p>
        </div>
      </div>

      <hr className="my-6" />

      <p className="text-center text-gray-600">
        © {new Date().getFullYear()} UtilityBills — All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
