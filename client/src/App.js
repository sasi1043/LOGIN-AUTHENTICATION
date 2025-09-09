
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import Login from './components/Login';
import Signup from './components/Signup';
import Main from './components/Main';

 
  function PrivateRoute({children}){
    const token=localStorage.getItem('token');
    return token?children:<Navigate to='/login'/>;
  }

function App() {
 
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<PrivateRoute>
            <Main></Main>
          </PrivateRoute>}></Route>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='*' element={<Navigate to='/' replace></Navigate>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
