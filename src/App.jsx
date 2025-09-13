// import { useState } from 'react'

// import './App.css'
// // const student=[
// //   {
// //     name:"saloni",age:12,mathe:74
// //   },
// //   {
// //     name:"sanu",age:10,mathe:44
// //   },
// //  {
// //     name:"kritika",age:14,mathe:64
// //   },
// //    {
// //     name:"yash",age:10,mathe:84
// //   },
// //    {
// //     name:"Abhishek",age:12,mathe:94
// //   },
// // ]
// // const data=[
  
// //   {
// //     1:{label:"name",value:"milk"},
// //     2:{label:"price",value:55},
// //     3:{label:"company", value:"Amul"}
   
// //   },
// //   {
// //     1:{label:"name",value:"milk"},
// //     2:{label:"price",value:55},
// //     3:{label:"company", value:"Amul"}
   
// //   },
// //   {
// //     1:{label:"name",value:"milk"},
// //     2:{label:"price",value:55},
// //     3:{label:"company", value:"Amul"}
   
// //   },
// //  {
// //     1:{label:"name",value:"milk"},
// //     2:{label:"price",value:55},
// //     3:{label:"company", value:"Amul"}
   
// //   },
// //  {
// //     1:{label:"name",value:"milk"},
// //     2:{label:"price",value:55},
// //     3:{label:"company", value:"Amul"}
   
// //   },
// //  {
// //     1:{label:"name",value:"milk"},
// //     2:{label:"price",value:55},
// //     3:{label:"company", value:"Amul"}
   
// //   },
// //   {
// //     1:{label:"name",value:"milk"},
// //     2:{label:"price",value:55},
// //     3:{label:"company", value:"Amul"}
   
// //   },
// //   {
// //     1:{label:"name",value:"milk"},
// //     2:{label:"price",value:55},
// //     3:{label:"company", value:"Amul"}
   
// //   },
// //   {
// //     1:{label:"name",value:"milk"},
// //     2:{label:"price",value:55},
// //     3:{label:"company", value:"Amul"}
   
// //   },
// //   {
// //     1:{label:"name",value:"milk"},
// //     2:{label:"price",value:55},
// //     3:{label:"company", value:"Amul"}
   
// //   },
// // ]
// // const data=[
  
// //   {
// //     name:"milk",price:55,company:"Amul", category: "Dairy" 
// //   },
// //   {
// //     name:"butter",price:55,company:"Amul", category: "Dairy" 
// //   },
// //   {
// //     name:"cake ",price:55,company:"Vinni Bakery", category: "Bakery"
// //   },
// //   {
// //     name:"bread",price:55,company:"Vinni Bakery ", category: "Bakery"
// //   },
// //   {
// //     name:"laptop",price:55,company:"Dell" , category: "Electric"
// //   },
// //   {
// //     name:"milk",price:55,company:"Amul", category: "Dairy"
// //   },
// //   {
// //     name:"milk",price:55,company:"Amul", category: "Dairy"
// //   },
// //   {
// //     name:"milk",price:55,company:"Amul", category: "Dairy"
// //   },
// //   {
// //     name:"milk",price:55,company:"Amul", category: "Dairy"
// //   },
// //   {
// //     name:"milk",price:55,company:"Amul", category: "Dairy"
// //   },
// // ]
// export const products = [
//     {
//         name: "choclate",
//         price: "50",
//         company: "Amul",
//         category: "Snacks"
//     },
//     {
//         name: "Ice Cream",
//         price: "70",
//         company: "Magnum",
//         category: "Snacks"
//     },
//     {
//         name: "Laptop",
//         price: "1000000",
//         company: "Apple",
//         category: "Electronics"
//     },
//     {
//         name: "Mobile",
//         price: "100000",
//         company: "Samsung",
//         category: "Electronics"
//     },
//     {
//         name: "Hat",
//         price: "5000",
//         company: "H&M",
//         category: "Wearables"
//     },
//     {
//         name: "Shoes",
//         price: "10000",
//         company: "Jordans",
//         category: "Wearables"
//     },
//     {
//         name: "Spinach",
//         price: "50",
//         category: "groceries"
//     },
//     {
//         name: "Apple",
//         price: "70",
//         category: "groceries"
//     },
//     {
//         name: "Pen",
//         price: "10",
//         company: "Reynolds",
//         category: "stationary"

//     },
//     {
//         name: "Notebook",
//         price: "100",
//         company: "Classmate",
//         category: "stationary"
//     },

// ]
// // A Set is a built-in JavaScript object that stores unique values.

// // It automatically removes duplicates.

// // For example:

// // const numbers = [1, 2, 2, 3, 4, 4, 5];
// // const uniqueNumbers = new Set(numbers);
// // console.log(uniqueNumbers); // Set(5) {1, 2, 3, 4, 5}
// const category= [...new Set(products.map((products)=>products.category))];
// function App() {
  
//   return (
//    <>
//      {/* <table>
//       <thead >
//           <tr>
//           <th>Name</th>
//           <th>Age</th>
//           <th>Math Score</th>
//           </tr>
          
         
//       </thead>
//       <tbody>

//       {
//         student.map((student,index)=>{
//           return(
//           <tr key={index}>
//             <td>{student.name}</td>
//             <td> { student.age}</td>
//             <td>{student.mathe}</td>
//           </tr>)

//         })
//       }
//       </tbody>
//      </table> */}
     
//      <select name="category" id="category">
//       {category.map((category)=>{
//         return(
//         <option value={category} key={category}>{category}</option>
      
//         )
//       })}
      
//      </select>
//      {products.map((products,index)=>{
//       return(
//         <div key={index }>
//             {Object.entries(products).map(([key, value]) => (
//             <div key={key}>
//               <strong>{key}:</strong> {value}
//             </div>
//           ))}
//         </div>
        
//       )
//      })
//      }
//    </>
   
//   )
// }

// export default App
// const data={
//   header:['LOGO' ,'HOME' ,'ABOUTUS' ,'PORTFOLIO' ,'CONTACT'],
//   card:[
//     {heading:"marketing",param:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem excepturi voluptate harum repellendus."},
//      {heading:"marketing",param:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem excepturi voluptate harum repellendus."},
//       {heading:"marketing",param:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem excepturi voluptate harum repellendus."}
//   ]
// }
// function App() {
  
//    return ( 
//       <>
//         <header>
//         {data.header.map((item, index) => (
//           <div key={index}>{item}</div>
//         ))}
//       </header>
//       <main>
//         {data.card.map((item,index)=>{
//           return(
//             <div key={index}>
//               <h3>{item.heading}</h3>
//               <p>{item.param}</p>
//             </div>
//           )
//         })}
//       </main>
//       </>
//    )
//   }
// export default App


// const books = [
//   { title: 1984, author: "Orwell" },
//   { title: "Sapiens" },
//   { name: "Atomic Habits", writer: "James Clear" }
// ]


// const data=[
//   {
//   title :"abc",
//   director:"abc",
//   yearReleased :2025,
//    genres:["action","dangrous","horror"],
//    isSequel:true
// },
// {
//   title :"abc",
//   director:"abc",
//   yearReleased :2025,
//    genres:["comedy","full od adventure","horror"],
//    isSequel:true
// },
// ]
// const studentData=[
//   {
//     id:19,
//     name:'abc',
//     subdetails:[101,201]
//   },
//    {
//     id:20,
//     name:'abj',
//     subdetails:[201]

//   }
// ]
// const teacherData=[
//   {
//     id:1,
//     name:'ramu',

//   },
//    {
//     id:2,
//     name:'syam'
//   }
// ]

// const subjects=[
//   {  
//     id:101,
//     name:"webtech",
//     teacherDtails:[1]
      
//  },
//  {
//   id:201,
//   name:"cloud computing",
//   teacherDtails:[2]

//  },
// ]
// const artists=[
//   {id:1,name:'abc'},
//    {id:2,name:'xyz'}
//   ]
// const  songs=[
//   {id:10,name:"ghgd",artistsDetails:1},
//   {id:20,name:"vasfags",artistsDetails:2},
// ]
// const playlist=[
//   {
//     id:101,
//     name:"morning",
//     songsDetails:[10,20]
//   },
//   {
//     id:102,
//     name:"exercise",
//     songsDetails:[10,20]
//   }
// ]
// artists, songs, playlist
const artists = [
  { id: 1, name: "Billie Eilish" },
  { id: 2, name: "The Weeknd" },
  { id: 3, name: "Ariana Grande" },
  { id: 4, name: "Drake" },
  { id: 5, name: "Ed Sheeran" },
  { id: 6, name: "Dua Lipa" },
  { id: 7, name: "Post Malone" },
  { id: 8, name: "Bruno Mars" },
  { id: 9, name: "Taylor Swift" },
  { id: 10, name: "Justin Bieber" },
  { id: 11, name: "Olivia Rodrigo" },
  { id: 12, name: "Shawn Mendes" },
  { id: 13, name: "Khalid" },
  { id: 14, name: "Lady Gaga" },
  { id: 15, name: "Sia" },
  { id: 16, name: "Imagine Dragons" },
  { id: 17, name: "Maroon 5" },
  { id: 18, name: "Camila Cabello" },
  { id: 19, name: "Halsey" },
  { id: 20, name: "Sam Smith" }
];

const songs = [
  { id: 1001, title: "Ocean Eyes", duration: 210, artistId: 1 },
  { id: 1002, title: "Blinding Lights", duration: 200, artistId: 2 },
  { id: 1003, title: "Bad Guy", duration: 190, artistId: 1 },
  { id: 1004, title: "7 rings", duration: 180, artistId: 3 },
  { id: 1005, title: "God's Plan", duration: 210, artistId: 4 },
  { id: 1006, title: "Shape of You", duration: 240, artistId: 5 },
  { id: 1007, title: "Don't Start Now", duration: 200, artistId: 6 },
  { id: 1008, title: "Circles", duration: 215, artistId: 7 },
  { id: 1009, title: "That's What I Like", duration: 205, artistId: 8 },
  { id: 1010, title: "Love Story", duration: 230, artistId: 9 },
  { id: 1011, title: "Peaches", duration: 210, artistId: 10 },
  { id: 1012, title: "Drivers License", duration: 220, artistId: 11 },
  { id: 1013, title: "Treat You Better", duration: 205, artistId: 12 },
  { id: 1014, title: "Talk", duration: 190, artistId: 13 },
  { id: 1015, title: "Poker Face", duration: 200, artistId: 14 },
  { id: 1016, title: "Cheap Thrills", duration: 195, artistId: 15 },
  { id: 1017, title: "Believer", duration: 210, artistId: 16 },
  { id: 1018, title: "Sugar", duration: 225, artistId: 17 },
  { id: 1019, title: "Havana", duration: 230, artistId: 18 },
  { id: 1020, title: "Without Me", duration: 205, artistId: 19 }
];

const playlists = [
  { id: 900, name: "Chill Vibes", songIds: [1001, 1003, 1007, 1016] },
  { id: 901, name: "Party Hits", songIds: [1002, 1005, 1009, 1018] },
  { id: 902, name: "Top 40", songIds: [1004, 1006, 1010, 1012] },
  { id: 903, name: "Workout", songIds: [1005, 1008, 1017, 1020] },
  { id: 904, name: "Relaxing", songIds: [1001, 1003, 1011, 1015] },
  { id: 905, name: "Hits of 2020", songIds: [1002, 1011, 1014, 1019] },
  { id: 906, name: "Romantic", songIds: [1006, 1010, 1013, 1019] },
  { id: 907, name: "Feel Good", songIds: [1009, 1015, 1018, 1017] },
  { id: 908, name: "Indie Vibes", songIds: [1016, 1017, 1012, 1007] },
  { id: 909, name: "Pop Essentials", songIds: [1002, 1004, 1010, 1011] },
  { id: 910, name: "Dance Party", songIds: [1007, 1015, 1018, 1019] },
  { id: 911, name: "Mellow Beats", songIds: [1001, 1013, 1012, 1014] },
  { id: 912, name: "Late Night", songIds: [1003, 1010, 1015, 1019] },
  { id: 913, name: "Acoustic Hits", songIds: [1006, 1011, 1012, 1013] },
  { id: 914, name: "Epic Sounds", songIds: [1005, 1008, 1017, 1018] }
];
import { useState } from "react";
export default function App(){
  const [selectedArtistId, setSelectedArtistId] = useState(1);
  const filterSongsByArtist = (artistId) => {
          return songs.filter(song => song.artistId === artistId);
       };
  
  const filteredSongs = filterSongsByArtist(selectedArtistId);
  const filterSongs = songs.filter(song => song.artistId === 3 );
      console.log("filtered songs by artist", filterSongs);
  return(
    <>
    <div>

      <h2>1. Filter songs by Artist</h2>
      <select value={selectedArtistId} onChange={(e) => setSelectedArtistId(Number(e.target.value))}>
        {artists.map(artist => (
          <option key={artist.id} value={artist.id}>
            {artist.name}
          </option>
        ))}
      </select>
      {filteredSongs.map(song => (
        <div key={song.id}>
          {song.title} 
        </div>
      ))}
      <h1>Music Data</h1>
      
      <h2>Artists</h2>
      {artists.map(artist => (
        <div key={artist.id}>{artist.id} - {artist.name}</div>
      ))}

      <h2>Songs</h2>
      {songs.map(song => (
        <div key={song.id}>{song.id} - {song.title} - {song.duration}s - Artist: {song.artistId}</div>
      ))}

      {/* <h2>Playlists</h2>
      {playlists.map(playlist => (
        <div key={playlist.id}>{playlist.id} - {playlist.name} - Songs: [{playlist.songIds.join(', ')}]</div>
      ))} */}

      
    </div>
    </>
  )
}
