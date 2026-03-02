// Your existing AddContact component with modern design
const AddContact = ({ onAdded, onClose }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    setLoading(true);
    try {
      await API.post("/user/contacts", { name, phone });
      setName("");
      setPhone("");
      onAdded();
      onClose();
    } catch (err) {
      alert(err.response?.data?.error || "Error adding contact");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Add New Contact</h3>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Contact name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
          />
          <input
            type="tel"
            placeholder="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
          />
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 p-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleAdd}
              disabled={loading || !name || !phone}
              className="flex-1 bg-green-500 text-white p-3 rounded-xl hover:bg-green-600 disabled:bg-gray-300 transition-all"
            >
              {loading ? "Adding..." : "Add"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
