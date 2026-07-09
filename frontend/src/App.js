import './App.css';
import 'w3-css/w3.css'
import CustomerForm from './components/Form'
import Carousel from './components/Carousel'
function App() {
  
  return (
    <div className="w3-container">
      <div className="w3-card w3-center"><h1>Page's Cleaning Services</h1></div>
      <br/>
      <Carousel/>
      <br/>
      <CustomerForm/>
    </div>
  );
}

export default App;
