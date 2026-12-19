export const getHomeData=async()=>{
    const res=await fetch('http://localhost:5000/rooms/6');
    const data=await res.json();
    return data;

} 