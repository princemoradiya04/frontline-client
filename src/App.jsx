import './App.css'
import { BottomBar } from './components/BottomBar'
import FormDetails from './components/FormDetails';
import FrontlineGroupForm from './components/FrontlineGroupForm'
import FullDetails from './components/FullDetails';
import History from './components/History';
import { Routes, Route } from "react-router-dom";
// comment

function App() {

  return (
    <>
      <div className='pb-[120px]'>
        <Routes>
          <Route path='/' element={<FrontlineGroupForm />} />
          <Route path='/history' element={<History />} />
          <Route path='/form-details/:formId' element={<FormDetails />} />
          <Route path='/full-details/:formId' element={<FullDetails />} />
        </Routes>
      </div>
      <BottomBar />
    </>
  )
}

export default App
