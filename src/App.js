import {BrowserRouter,Routes,Route} from "react-router-dom"; 
import './App.css';
import Home from "./Home";
import Register from "./Register";
import Login from "./Login";
import HrDashboard from "./hr/HrDashboard";
import BookCab from "./hr/BookCab";
import MyBookings from "./hr/MyBookings";
import DriverDashboard from "./driver/DriverDashboard";

function App() {
  return (
    <>
    <BrowserRouter>
    
            <Routes>
              <Route path="/" element={<Home/>}></Route>     
              <Route path="/reg" element={<Register/>}></Route>     
              <Route path="/log" element={<Login/>}></Route>
              <Route path="/hrdashboard" element={<HrDashboard/>}></Route>
              {/* <Route path="/driverdashboard" element={<DriverDashboard/>}></Route> */}
              <Route path="/hr/book-cab" element={<BookCab/>}></Route>
              <Route path="/hr/MyBookings" element={<MyBookings/>}></Route>
              {/* <Route path="/hr/my-bookings" element={<MyBookings/>}></Route> */}
              <Route path="/driverdashboard" element={<DriverDashboard/>}></Route>
            </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
