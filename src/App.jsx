import './App.css';
import Test1 from './components/Test1.jsx';
import Test2 from './components/Test2.jsx';
import StateDemo from './components/StateDemo.jsx';
import FormDemo1 from './components/FormDemo1.jsx';
import TaskManager from './components/TaskManager.jsx';
import SideEffects from './components/SideEffects.jsx';

function App(){

  //return a react element(mandatory)
  return(
    <div className='text-center border p-24 bg-gray-200'>
      <TaskManager />
    </div>
  )
}


export default App;

//JSX-Javascript Syntax Extentsion 