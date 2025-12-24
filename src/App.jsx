import { Routes, Route } from 'react-router-dom'
import Home from './screens/home'
import SignUp from './screens/signup'
import SignIn from './screens/signin'
import Account from './screens/accountsetting'


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/account" element={<Account />} />
    </Routes>
  )
}

export default App
