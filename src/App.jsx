import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { BrowserRouter, Routes, Route} from "react-router-dom";
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import StudentLandingPage from './Components/Student-LandingPage-Component/Student-LandingPage';
import CreateStudent from './Components/CreateStudent-Component/CreateStudent';
import EditStudentDetails from './Components/EditStudent-Details-Component/EditStudent-Details';




function App() {
  const studentData = [
      { stuId : 1, studentName:"Susan", fatherName :"Krishna", gender : "Male", email: "susan@gmail.com", dob : 2003, course:"EEE", address : "Kammari Wada", state : "Telangana", city : "Hyderabad",  pinCode : 506001, action : "Edit, Delete"  },
      { stuId : 2, studentName:"Ramu", fatherName :"Rakesh", gender : "Male", email: "ramu@gmail.com", dob : 2006, course:"ECE", address : "Rampur", state : "Telangana", city : "Hyderabad",  pinCode : 506001, action : "Edit, Delete"  },
      { stuId : 3, studentName:"Raju", fatherName :"Jordon", gender : "Male", email: "raju@gmail.com", dob : 2003, course:"CSE", address : "Ameerpet", state : "Telangana", city : "Hyderabad",  pinCode : 506001, action : "Edit, Delete"  },
      { stuId : 4, studentName:"Pavani", fatherName :"Ramu", gender : "Female", email: "pavani@gmail.com", dob : 2004, course:"EEE", address : "LashkarBazar", state : "Telangana", city : "Hyderabad",  pinCode : 506001, action : "Edit, Delete"  },
      { stuId : 5, studentName:"Bharath", fatherName :"Pavan", gender : "Male", email: "bharath@gmail.com", dob : 2002, course:"Civil", address : "Prashanthi Hills", state : "Telangana", city : "Hyderabad",  pinCode : 506001, action : "Edit, Delete"  },
      { stuId : 6, studentName:"Bhanu", fatherName :"Jordon", gender : "Male", email: "bhanu@gmail.com", dob : 2008, course:"Mech", address : "Kammari Wada", state : "Telangana", city : "Hyderabad",  pinCode : 506001, action : "Edit, Delete"  },
      { stuId : 7, studentName:"Sunitha", fatherName :"Mohan", gender : "Female", email: "sunitha@gmail.com", dob : 2005, course:"ECE", address : "Ramagundam", state : "Telangana", city : "Hyderabad",  pinCode : 506001, action : "Edit, Delete"  },
      { stuId : 8, studentName:"Ramya", fatherName :"Venkat", gender : "Female", email: "ramya@gmail.com", dob : 2003, course:"EEE", address : "Kammam", state : "Telangana", city : "Hyderabad",  pinCode : 506001, action : "Edit, Delete"  },
      { stuId : 9, studentName:"Roja", fatherName :"Ramesh", gender : "Female", email: "roja@gmail.com", dob : 2002, course:"Mech", address : "Kammari Wada", state : "Telangana", city : "Hyderabad",  pinCode : 506001, action : "Edit, Delete"  },
   
  ]

    
    // useState is used to bind data 
    const[student, setStudent] = useState([]);
    //useEffect means lifeCycle hook(useeffect to bind the data or call API on  page load )
    useEffect(() =>{
        setStudent(studentData);
    },[]);
  return (
   // browser router use to navigate between pages.
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentLandingPage  student = {student} setStudent={setStudent} />} />
        <Route path="CreateStudent" element={<CreateStudent  student = {student} setStudent={setStudent} />} />
        <Route path="/EditStudentDetails/:id" element={<EditStudentDetails  student = {student} setStudent={setStudent} />}/>
       
      </Routes>
    </BrowserRouter>
    
  );
}
export default App;