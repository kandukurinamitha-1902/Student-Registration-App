import { useEffect, useState } from "react";
import "./Student-LandingPage.css";
import { useNavigate } from "react-router-dom";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import CreateStudent from "../CreateStudent-Component/CreateStudent";
import EditStudentDetails from "../EditStudent-Details-Component/EditStudent-Details";
function StudentLandingPage({student, setStudent}){

    // navigation:
const navigate = useNavigate();

 // functionality for delete.
 const handleDelete = (stuId) => {
        // functionality for delete.
        const updatedStudent = student.filter(stud => stud.stuId !== stuId);
        // console.log(updatedStudent);
        setStudent(updatedStudent);
        alert(" Student Is Deleted ");
    };

      // functionality for search.
    const [searchTerm, setSearchTerm] = useState("");
 // functionality for search.
    const filteredStudent = () =>{
        console.log(searchTerm);
        const searchedStudent = student.filter((stud) =>
            stud.studentName.toLowerCase() == searchTerm.toLowerCase()
        );
        setStudent(searchedStudent);
    };



    return(
        <div style={{width: "1260px"}}>   
            <nav class="navbar navbar-expand-lg bg-body-tertiary" >
                <div class="container-fluid">
                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul class="navbar-nav me-auto mb-2 mb-lg-0"> 
                            <li class="nav-item" style={{fontSize: "20px", marginTop: "28px"}} >
                                <h4>Manage Student</h4>
                            </li>
                            <li class="nav-item" style={{padding: "30px"}}>
                                <button class="btn btn-success"  onClick={() => navigate("/CreateStudent")} style={{height: "40px"}}>Add New Student</button>                                
                            </li>
                        </ul>
                        <div class="d-flex" role="search">
                            {/* onchange will send data  */}
                            <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}/>
                            <button class="btn btn-outline-success" type="text"  placeholder="Search Student" onClick={()=>filteredStudent()}>Search</button>
                        </div>
                    </div>
                </div>
            </nav>
            <div className="container" >
                <table class = "table table-striped">
                    <thead>
                        <tr >
                            <th scope="col" >StuId</th>
                            <th scope="col">StudentName</th>
                            <th scope="col">FatherName</th>
                            <th scope="col">Gender</th>
                            <th scope="col">Email</th>
                            <th scope="col">DOB</th>
                            <th scope="col">Course</th>
                            <th scope="col">Address</th>
                            <th scope="col">State</th>
                            <th scope="col">City</th>
                            <th scope="col">PinCode</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                     <tbody >
                            {student.map((stud) => (
                                <tr  key={stud.stuId}>
                                    <th scope="row">{stud.stuId}</th>
                                    <th scope="row">{stud.studentName}</th>
                                    <td>{stud.fatherName}</td>
                                    <td>{stud.gender}</td>
                                    <td>{stud.email}</td>
                                    <td>{stud.dob}</td>
                                    <td>{stud.course}</td>
                                    <td>{stud.address}</td>
                                    <td>{stud.state}</td>
                                    <td>{stud.city}</td>
                                    <td>{stud.pinCode}</td>
                                    <td style={{display: "flex", gap: "20px", height: "80px"}}>
                                        <button type="button" class="btn btn-light" onClick={() => navigate(`/EditStudentDetails/${stud.stuId}`)} >
                                            <EditIcon fontSize="small" />
                                            <span style={{ fontSize: '15px' }}></span>
                                        </button>
                                        <button type="button" class="btn btn-outline-danger" style={{ width: '50px', marginLeft: " 20px" }} onClick={() => handleDelete(stud.stuId)} >
                                            <DeleteIcon fontSize="small" />
                                            <span style={{ fontSize: '15px' }}></span>
                                        </button>
                                    </td>       
                                </tr>    
                            ))}
                        </tbody>
                </table>
            </div>
        </div>
    )
};
export default StudentLandingPage;

