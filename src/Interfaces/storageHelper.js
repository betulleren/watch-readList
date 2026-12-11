const STORAGE_KEY = 'watch_read_list';

export function getMediaList(){
    const savedData = localStorage.getItem(STORAGE_KEY);
    if(savedData){
        return JSON.parse(savedData);
    }else{
        return [];
    }
}

export function saveMediaList(list){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}