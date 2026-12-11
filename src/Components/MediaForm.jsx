import { useState, useEffect } from 'react';
import { MEDIA_TYPES, MEDIA_STATUSES } from '../Interfaces/mediaModel';

export default function MediaForm({ onSave, editingItem, onCancelEdit }) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState(MEDIA_TYPES[0]);
  const [creator, setCreator] = useState('');
  const [status, setStatus] = useState(MEDIA_STATUSES[0]);
  const [rating, setRating] = useState(5);

  useEffect(() => {
    if(editingItem){
        setTitle(editingItem.title);
        setType(editingItem.type);
        setCreator(editingItem.creator);
        setStatus(editingItem.status);
        setRating(editingItem.rating);
    }else {
      resetForm();
    }
  }, [editingItem]);

  const resetForm = () => {
    setTitle('');
    setType(MEDIA_TYPES[0]);
    setCreator('');
    setStatus(MEDIA_STATUSES[0]);
    setRating(5);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    // TODO: Call onSave with { title, type, creator, status, rating }
    onSave({
        title:title.trim(),
        type,
        creator: creator.trim(),
        status,
        rating: Number(rating) || 0
        });
    // TODO: If not editing, call resetForm()
    if(!editingItem){resetForm();}
  };
  
  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md mb-6 space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">
        {editingItem ? 'Edit Item' : 'Add New Book / Movie'}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Title Input */}
        <input
          type="text"
          placeholder="Title (e.g., Dune)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-pink-400"
          required
        />

        {/* Creator (Author / Director) Input */}
        <input
          type="text"
          placeholder="Author or Director"
          value={creator}
          onChange={(e) => setCreator(e.target.value)}
          className="border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-pink-400"
        />

        {/* Type Select */}
        <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="border border-gray-300 rounded-lg p-2.5 bg-white"
            >
            {MEDIA_TYPES.map((mediaType) => (
                <option key={mediaType} value={mediaType}>
                {mediaType}
                </option>
            ))}
        </select>

        {/* Status Select */}
        <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border border-gray-300 rounded-lg p-2.5 bg-white"
            >
            {MEDIA_STATUSES.map((mediaStatus) => (
                <option key={mediaStatus} value={mediaStatus}>
                {mediaStatus}
                </option>
            ))}
        </select>
      </div>

      {/* Rating Input (1-5) */}
      <div className="flex items-center gap-3">
        <label className="text-sm font-medium text-gray-700">Rating (1-5):</label>
        <input
          type="number"
          min="1"
          max="5"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="border border-gray-300 rounded-lg p-2 w-20"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          type="submit"
          className="bg-pink-600 hover:bg-pink-700 text-white font-medium px-5 py-2 rounded-lg transition cursor-pointer"
        >
          {editingItem ? 'Update' : 'Add to List'}
        </button>

        {editingItem && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-5 py-2 rounded-lg transition cursor-pointer"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}