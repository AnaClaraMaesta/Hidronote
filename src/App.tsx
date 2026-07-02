import { HashRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './componentes/homePage';
import {ProcessosListar} from './componentes/processosListar';
import {AdicionarCliente} from './componentes/adicionarCliente';

function App() {

  return (
    <>
      <HashRouter>
        <Routes>
          <Route path='/' element={<Header/>} />  
          <Route path='/processos/:clienteId' element={<ProcessosListar/>} />
          <Route path='/adicionar' element={<AdicionarCliente/>} />
        </Routes>
      </HashRouter>
    </>
  )
}

export default App
