import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";
import './index.css';
import Body from "./components/Body";
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter basename='/'>
      <Body />
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/login" element={<h1>Login</h1>} />
        <Route path="/profile" element={<h1>Profile</h1>} />
        {/* <Route path="/profile" element={<h1>Profile</h1>} />
        <Route path="/connections" element={<h1>Connections</h1>} />
        <Route path="/requests" element={<h1>Requests</h1>} /> */}
      </Routes>
    </BrowserRouter>
     
    </>
  )
}

export default App
