import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { toast } from "react-toastify";
import jsPDF from "jspdf";
import "jspdf-autotable";

const API_BASE = "http://localhost:5000"; // change to your server URL when ready

const MyPayBills = () => {
  const { user, loading } = useContext(AuthContext);

  const [bills, setBills] = useState([]);
  const [fetching, setFetching] = useState(true);

  // For update modal
  const [editing, setEditing] = useState(null);
  const [updating, setUpdating] = useState(false);

  // Fetch user's paid bills
  const fetchMyBills = async () => {
    if (!user?.email) return;
    setFetching(true);
    try {
      const res = await fetch(`${API_BASE}/mypaybills?email=${encodeURIComponent(user.email)}`);
      const data = await res.json();
      setBills(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load your paid bills.");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (!loading) {
      fetchMyBills();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, loading]);

  // Compute totals
  const totalRecords = bills.length;
  const totalAmount = bills.reduce((s, b) => s + Number(b.amount || 0), 0);

  // Delete bill
  const handleDelete = async (id) => {
    const ok = window.confirm("Are you sure you want to delete this record permanently?");
    if (!ok) return;

    try {
      const res = await fetch(`${API_BASE}/mypaybills/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      toast.success("Record deleted");
      setBills((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete record");
    }
  };

  // Open edit modal
  const openEdit = (bill) => {
    setEditing({
      id: bill._id,
      username: bill.username || "",
      address: bill.address || "",
      phone: bill.phone || "",
      amount: bill.amount || 0,
      date: bill.date || new Date().toISOString().split("T")[0],
    });
  };

  // Save update
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!editing) return;

    setUpdating(true);
    const payload = {
      username: editing.username,
      address: editing.address,
      phone: editing.phone,
      amount: editing.amount,
      date: editing.date,
    };

    try {
      const res = await fetch(`${API_BASE}/mypaybills/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Update failed");

      const updated = await res.json();

      // Update local state
      setBills((prev) => prev.map((b) => (b._id === editing.id ? { ...b, ...updated } : b)));
      toast.success("Record updated");
      setEditing(null);
    } catch (err) {
      console.error(err);
      toast.error("Update failed");
    } finally {
      setUpdating(false);
    }
  };

  // Download PDF
  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("My Paid Bills Report", 14, 18);

    const tableColumn = ["Username", "Email", "Amount (৳)", "Address", "Phone", "Date"];
    const tableRows = bills.map((b) => [
      b.username || "-",
      b.email || "-",
      String(b.amount ?? "-"),
      b.address || "-",
      b.phone || "-",
      b.date || "-",
    ]);

    // add totals row if you want
    doc.autoTable({
      startY: 24,
      head: [tableColumn],
      body: tableRows,
      theme: "striped",
    });

    // Add total summary below table
    const finalY = doc.lastAutoTable.finalY || 24;
    doc.setFontSize(12);
    doc.text(`Total Records: ${totalRecords}`, 14, finalY + 10);
    doc.text(`Total Amount: ৳${totalAmount}`, 14, finalY + 18);

    doc.save(`my-paid-bills-${(new Date()).toISOString().split("T")[0]}.pdf`);
  };

  if (loading || fetching) {
    return (
      <div className="py-10 text-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-3xl font-bold text-blue-600">My Paid Bills</h1>

        <div className="flex items-center gap-3">
          <div className="text-sm">
            <div>Total Records: <span className="font-semibold">{totalRecords}</span></div>
            <div>Total Amount: <span className="font-semibold">৳{totalAmount}</span></div>
          </div>

          <button onClick={downloadPDF} className="btn btn-sm btn-outline">
            Download Report (PDF)
          </button>
        </div>
      </div>

      <div className="overflow-x-auto mt-6">
        <table className="table w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Username</th>
              <th>Email</th>
              <th>Amount (৳)</th>
              <th>Address</th>
              <th>Phone</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {bills.map((b, idx) => (
              <tr key={b._id}>
                <th>{idx + 1}</th>
                <td>{b.username}</td>
                <td>{b.email}</td>
                <td>{b.amount}</td>
                <td>{b.address}</td>
                <td>{b.phone}</td>
                <td>{b.date}</td>
                <td>
                  <div className="flex gap-2">
                    <button className="btn btn-xs btn-info" onClick={() => openEdit(b)}>
                      Update
                    </button>
                    <button className="btn btn-xs btn-error" onClick={() => handleDelete(b._id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {bills.length === 0 && (
              <tr>
                <td colSpan={8} className="text-center text-gray-500 py-8">
                  You have no paid bills yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editing && (
        <dialog open className="modal">
          <div className="modal-box max-w-lg">
            <h3 className="font-bold text-lg mb-3">Update Payment</h3>

            <form onSubmit={handleUpdateSubmit} className="space-y-3">
              <input
                type="text"
                value={editing.username}
                onChange={(e) => setEditing({ ...editing, username: e.target.value })}
                placeholder="Username"
                className="input input-bordered w-full"
                required
              />

              <input
                type="number"
                value={editing.amount}
                onChange={(e) => setEditing({ ...editing, amount: e.target.value })}
                placeholder="Amount"
                className="input input-bordered w-full"
                required
              />

              <input
                type="text"
                value={editing.address}
                onChange={(e) => setEditing({ ...editing, address: e.target.value })}
                placeholder="Address"
                className="input input-bordered w-full"
                required
              />

              <input
                type="text"
                value={editing.phone}
                onChange={(e) => setEditing({ ...editing, phone: e.target.value })}
                placeholder="Phone"
                className="input input-bordered w-full"
                required
              />

              <input
                type="date"
                value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                className="input input-bordered w-full"
                required
              />

              <div className="flex justify-end gap-3 mt-2">
                <button type="button" className="btn" onClick={() => setEditing(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={updating}>
                  {updating ? "Updating..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default MyPayBills;
