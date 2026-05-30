function AddNumbers() {

  const a = 5
  const b = 10

  return (
    <>
      <h1>Addition</h1>
      <h2>{a + b}</h2>
    </>
  )
}

export default AddNumbers


// inside app.jsx add :
// import AddNumbers from './basics/AddNumbers'

// function App() {
//   return (
//     <>
//       <AddNumbers />
//     </>
//   )
// }

// export default App