import './App.css';
import 'w3-css/w3.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BookingFormPage from './components/BookingFormPage'
import JobCarouselPage from './components/JobCarouselPage';
import ConfirmationPage from './components/ConfirmationPage'
function App() {
  
  return (
    <BrowserRouter>
        <Routes>
           <Route path="/" element={ <JobCarouselPage/> }/>
           <Route path="/book/:jobId" element={ <BookingFormPage/> }/>
           <Route path="/confirmation/:bookingId" element={ <ConfirmationPage/> }/>
        </Routes>
    </BrowserRouter>
  );
}

export default App;
