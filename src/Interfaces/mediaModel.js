export const MEDIA_TYPES = [
    "Book", "Movie" 
];

export const MEDIA_STATUSES = [
    "To Watch / Read" , "In Progress", "Completed"
]

export function createMediaItem({title, type, creator, status, rating}) {
    return {
    id: Date.now(),
    title: title.trim(),
    type: type || MEDIA_TYPES[0],
    creator: creator.trim(),
    status: status || MEDIA_STATUSES[0],
    rating: Number(rating) || 0,
  };
}