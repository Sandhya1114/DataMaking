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