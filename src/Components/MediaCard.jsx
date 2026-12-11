export default function MediaCard({ item, onEdit, onDelete }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between gap-4">
      <div>
        <div className="flex justify-between items-start gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-pink-100 text-pink-700">
            {item.type}
          </span>
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 text-gray-700">
            {item.status}
          </span>
        </div>

        <h3 className="text-lg font-bold text-gray-800 mt-3">{item.title}</h3>
        <p className="text-sm text-gray-500">{item.creator || 'Unknown Creator'}</p>
        <p className="text-sm font-medium text-amber-500 mt-2">
          {'★'.repeat(item.rating)}{'☆'.repeat(5 - item.rating)}
        </p>
      </div>

      <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
        <button
          onClick={() => onEdit(item)}
          className="text-sm bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium px-3 py-1.5 rounded-lg transition cursor-pointer"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(item.id)}
          className="text-sm bg-red-50 hover:bg-red-100 text-red-600 font-medium px-3 py-1.5 rounded-lg transition cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  );
}