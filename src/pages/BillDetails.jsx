import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { useParams } from "react-router";

const BillDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [bill, setBill] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);

  // Fetch bill by ID
  useEffect(() => {
    const fetchBill = async () => {
      try {
        const res = await fetch(`http://localhost:5000/bills/${id}`);
        const data = await res.json();
        setBill(data);
      } catch (error) {
        console.log(error);
      }
      setLoading(false);
    };

    fetchBill();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-20">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!bill) {
    return (
      <div className="text-center py-20 text-red-500 font-bold">
        Bill not found!
      </div>
    );
  }

  // Check if bill is for current month
  const billMonth = new Date(bill.date).getMonth();
  const currentMonth = new Date().getMonth();
  const isCurrentMonth = billMonth === currentMonth;

  return (
    <div className="max-w-4xl mx-auto py-12 px-5">

      {/* -------- Bill Image -------- */}
      <img
        src={bill.image}
        alt={bill.title}
        className="w-full h-72 object-cover rounded-xl shadow"
      />

      {/* -------- Bill Info -------- */}
      <h1 className="text-4xl font-bold text-blue-600 mt-6">{bill.title}</h1>

      <div className="mt-4 space-y-2 text-gray-700">
        <p><span className="font-semibold">Category:</span> {bill.category}</p>
        <p><span className="font-semibold">Location:</span> {bill.location}</p>
        <p><span className="font-semibold">Amount:</span> ৳{bill.amount}</p>
        <p><span className="font-semibold">Date:</span> {bill.date}</p>
        <p><span className="font-semibold">Description:</span> {bill.description}</p>
      </div>

      {/* -------- Pay Bill Button -------- */}
      <div className="mt-6">

        {isCurrentMonth ? (
          <button
            className="btn btn-primary px-8"
            onClick={() => setOpenModal(true)}
          >
            Pay Bill
          </button>
        ) : (
          <button className="btn btn-disabled">
            Pay Bill (Only current month bills can be paid)
          </button>
        )}

      </div>

      {/* -------- Pay Bill Modal -------- */}
      {openModal && (
        <dialog open className="modal">
          <div className="modal-box max-w-lg">
            <h3 className="font-bold text-2xl mb-4">Pay Bill</h3>

            <form
              method="dialog"
              onSubmit={(e) => {
                e.preventDefault();

                const paymentData = {
                  billId: bill._id,
                  username: e.target.username.value,
                  address: e.target.address.value,
                  phone: e.target.phone.value,
                  amount: bill.amount,
                  email: user.email,
                  date: new Date().toISOString().split("T")[0],
                };

                // Submit to backend
                fetch("http://localhost:5000/mypaybills", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(paymentData),
                })
                  .then((res) => res.json())
                  .then(() => {
                    alert("Bill paid successfully!");
                    setOpenModal(false);
                  });
              }}
            >

              {/* Read only fields */}
              <input
                type="text"
                value={user.email}
                readOnly
                className="input input-bordered w-full mb-3"
              />

              <input
                type="text"
                value={bill._id}
                readOnly
                className="input input-bordered w-full mb-3"
              />

              <input
                type="number"
                value={bill.amount}
                readOnly
                className="input input-bordered w-full mb-3"
              />

              {/* Editable fields */}
              <input
                type="text"
                name="username"
                placeholder="Your Name"
                required
                className="input input-bordered w-full mb-3"
              />

              <input
                type="text"
                name="address"
                placeholder="Your Address"
                required
                className="input input-bordered w-full mb-3"
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                required
                className="input input-bordered w-full mb-3"
              />

              <textarea
                name="extra"
                placeholder="Additional Info (optional)"
                className="textarea textarea-bordered w-full mb-3"
              ></textarea>

              <div className="flex justify-end gap-4 mt-3">
                <button
                  className="btn"
                  onClick={() => setOpenModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="btn btn-primary"
                  type="submit"
                >
                  Pay Now
                </button>
              </div>
            </form>

          </div>
        </dialog>
      )}

    </div>
  );
};

export default BillDetails;
