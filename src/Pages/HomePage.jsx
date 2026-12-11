import { useState, useEffect } from 'react';
import { createMediaItem } from '../Interfaces/mediaModel';
import { getMediaList, saveMediaList } from '../Interfaces/storageHelper';
import MediaForm from '../Components/MediaForm';
import MediaCard from '../Components/MediaCard';

export default function HomePage() {
  // Load initial list from LocalStorage
  const [items, setItems] = useState(() => getMediaList());
  const [editingItem, setEditingItem] = useState(null);
  const [filterType, setFilterType] = useState('All');

  // Sync items with LocalStorage whenever items state changes
  useEffect(() => {
    saveMediaList(items);
  }, [items]);

  // CREATE & UPDATE handler
  const handleSaveItem = (formData) => {
    if (editingItem) {
      const updatedItems = Items.map((item) => 
        item.id === editingItem.id ? {...item, ...formData}: item);

      setItems(updatedItems);

      setEditingItem(null);
    } else {
      // TODO (CREATE): Use createMediaItem(formData) and add it to the beginning of items array
      const newItem = createMediaItem(formData);
      setItems((prevItems) => [newItem, ...prevItems]);
    }
  };

  // DELETE handler
  const handleDeleteItem = (id) => {

    setItems((prevItems) =>
      prevItems.filter((item) => item.id !== id)
    );
    if (editingItem?.id === id) {
      setEditingItem(null);
    }
  };

  // FILTER logic for listing
  const filteredItems = items.filter((item) => {
    if (filterType === 'All') return true;
    return item.type === filterType;
  });

  return (
    <div className="min-h-screen bg-[#FFEFF1]/40 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Watch & Read List</h1>
          <p className="text-gray-500 mt-1">Track your favorite books and movies</p>
        </header>

        {/* Form Component */}
        <MediaForm
          onSave={handleSaveItem}
          editingItem={editingItem}
          onCancelEdit={() => setEditingItem(null)}
        />

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6">
          {['All', 'Book', 'Movie'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilterType(tab)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition cursor-pointer ${
                filterType === tab
                  ? 'bg-pink-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* READ (List) Section */}
        {filteredItems.length === 0 ? (
          <p className="text-center text-gray-500 py-10 bg-white rounded-xl shadow-sm">
            No items found. Add your first book or movie above!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredItems.map((item) => (

                        <MediaCard
                            key={item.id}
                            item={item}
                            onEdit={() => setEditingItem(item)}
                            onDelete={() => handleDeleteItem(item.id)}
                        />

                        ))}        
            </div>
        )}
      </div>
    </div>
  );
}