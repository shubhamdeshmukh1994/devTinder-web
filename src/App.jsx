import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";
import { Provider } from 'react-redux';
import './index.css';
import Body from "./components/Body";
import Login from "./components/Login";
import Feed from "./components/Feed";
import { appStore } from './utils/appStore';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Provider store={appStore}>
      <BrowserRouter basename='/'>
        <Routes>
           <Route path="/" element={<Body />}>
            <Route path="/" element={<h1><Feed/></h1>} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<h1>Profile</h1>} />
            <Route path="/connections" element={<h1>Connections</h1>} />
            <Route path="/requests" element={<h1>Requests</h1>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
    </>
  )
}

export default App
