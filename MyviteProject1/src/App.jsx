// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// Mytscode
import React from 'react'
function App(){
  return <div>Tinku prasad
    <h1>React Vite</h1>
    <p>React is frontend framework.</p>
    <table border="10">
      <tr>
        <th>Roll No.</th>
        <th>Name</th>
        <th>Class</th>
        <th>parcentage</th>
      </tr>
      <tr>
        <td>01</td>
        <td>Tinku</td>
        <td>B.Tech.</td>
        <td>76%</td>
      </tr>
      <tr>
        <td>02</td>
        <td>Shubham</td>
        <td>B.Tech.</td>
        <td>75%</td>
      </tr>
       <tr>
        <td>03</td>
        <td>Rahul</td>
        <td>B.Tech.</td>
        <td>81%</td>
      </tr>
       <tr>
        <td>04</td>
        <td>Shivam</td>
        <td>B.Tech.</td>
        <td>75%</td>
      </tr>
      
    </table>
  </div>
}

export default App
