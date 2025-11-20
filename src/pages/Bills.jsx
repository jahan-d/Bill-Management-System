import { useEffect, useState } from "react";
import { Link } from "react-router";

const Bills = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("all");

  // Fetch bills from backend (with category filter)
  const fetchBills = async (selectedCategory) => {
    setLoading(true);

    try {
      let url = "http://localhost:5000/bills";   // change to your server URL later

      if (selectedCategory !== "all") {
        url += `?category=${selectedCategory}`;
      }

      const res = await fetch(url);
      const data = await res.json();
      setBills(data);
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  // Initial fetch
  useEffect(() => {
    fetchBills("all");
  }, []);

  // Dropdown handler
  const handleFilter = (e) => {
    const selected = e.target.value;
    setCategory(selected);
    fetchBills(selected);
  };

  return (
    <div className="py-12 px-5 max-w-7xl mx-auto">

      {/* Page Title */}
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
        All Bills
      </h1>

      {/* ----------- Filter Dropdown ----------- */}
      <div className="flex justify-end mb-5">
        <select
          value={category}
          onChange={handleFilter}
          className="select select-bordered w-48"
        >
          <option value="all">All Categories</option>
          <option value="Electricity">Electricity</option>
          <option value="Gas">Gas</option>
          <option value="Water">Water</option>
          <option value="Internet">Internet</option>
        </select>
      </div>

      {/* ----------- Loading State ----------- */}
      {loading && (
        <div className="text-center py-10">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      )}

      {/* ----------- Bills Grid ----------- */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bills.map((bill) => (
            <div key={bill._id} className="card bg-white shadow hover:shadow-lg transition">
              <figure>
                <img
                  src={bill.image}
                  alt={bill.title}
                  className="h-40 w-full object-cover"
                />
              </figure>

              <div className="card-body">
                <h3 className="font-bold text-xl">{bill.title}</h3>

                <p className="text-gray-500">{bill.category}</p>
                <p className="text-gray-500">Location: {bill.location}</p>
                <p className="text-gray-500">Amount: ৳{bill.amount}</p>

                <Link
                  to={`/bill/${bill._id}`}
                  className="btn btn-sm btn-primary mt-3"
                >
                  See Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ----------- No Bills Found ----------- */}
      {!loading && bills.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No bills found for this category.
        </p>
      )}
    </div>
  );
};

export default Bills;
