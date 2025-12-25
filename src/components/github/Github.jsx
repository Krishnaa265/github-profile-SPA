import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'
export default function Github() {
    const data = useLoaderData();
//   const [data, setData] = useState(null)

//   useEffect(() => {
//     fetch('https://api.github.com/users/Krishnaa265')
//       .then(res => res.json())
//       .then(data => {
//         setData(data)
//         console.log(data)
//       })
//   }, [])
// if (!data) {
//   return (
//     <div className="text-center text-white m-4">
//       Loading GitHub data...
//     </div>
//   )
// }

  return (
    <>
    <div className="m-4 bg-gray-700 p-6 rounded-lg">
  <div className="flex items-center justify-center gap-8 text-white">
    
    <img
      src={data.avatar_url}
      alt="GitHub"
      className="w-24 h-24"
    />

    <div className="text-left text-3xl">
      <p>Github Followers: {data.followers}</p>
      <p>Total Repositories: {data.public_repos}</p>
    </div>

  </div>
</div>

    </>
   
  )
}
export const githubLoader = async ()=>{
    const response = await fetch('https://api.github.com/users/Krishnaa265');
    return response.json();
}