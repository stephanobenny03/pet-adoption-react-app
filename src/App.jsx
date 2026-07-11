import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddPet from './components/AddPet'
import SearchPet from './components/SearchPet'
import DelPet from './components/DelPet'
import ViewPets from './components/ViewPets'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<AddPet/>}/>
          <Route path='/search' element={<SearchPet/>}/>
          <Route path='/delete' element={<DelPet/>}/>
          <Route path='/view' element={<ViewPets/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
