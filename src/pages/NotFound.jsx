import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center">
      <h1 className="text-6xl font-bold text-red-600">404</h1>
      <p className="text-xl mt-3 text-gray-700">Page Not Found</p>

      <Link
        to="/"
        className="btn btn-primary mt-5"
      >
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
