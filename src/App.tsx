import './App.css'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import UserPage from "./pages/UserPage.tsx";
import UserDetailPage from "./pages/UserDetailPage.tsx";

function App() {
  return (
    <>
      <Router >
        <Routes >
          <Route path={'/'} element={<UserPage />} />
          <Route path={'/user/:id'} element = {<UserDetailPage />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
