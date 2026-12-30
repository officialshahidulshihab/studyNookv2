export const getHomeData=async()=>{
    const res=await fetch('http://localhost:5000/rooms/6');
    const data=await res.json();
    return data;

} 

export const getAllRooms=async()=>{
    const res=await fetch('http://localhost:5000/rooms');
    const data=await res.json();
    return data;
}
export const getRoomById=async(id)=>{
    const res=await fetch(`http://localhost:5000/rooms/${id}`);
    const data=await res.json();
    return data;
}