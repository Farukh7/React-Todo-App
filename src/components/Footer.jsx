const Footer = ({ itemsLeft, filter, setFilter, clearCompleted }) => {
  return (
    <>
      <footer className="flex justify-between items-center px-4 py-2 text-sm text-gray-600 border-t bg-white">
        <span>
          <strong>{itemsLeft}</strong> items left
        </span>

        <div className="flex gap-2">
          {["all", "active", "completed"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-2 py-1 border rounded ${
                filter === f ? "border-red-400" : "border-transparent"
              }`}
            >
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <button onClick={clearCompleted} className="hover:underline">
          Clear completed
        </button>
      </footer>
    </>
  );
};

export default Footer;
