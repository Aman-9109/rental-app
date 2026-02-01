export async function getOwnerInfo(id:string) {
    const ownerId = await id
   const res = await fetch(`http://localhost:3000/api/getOwnerDetails/${ownerId}`)
   const data =  await res.json();
   return data
    
}