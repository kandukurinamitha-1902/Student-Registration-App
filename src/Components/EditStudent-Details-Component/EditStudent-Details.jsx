import { useEffect, useState } from "react";
import './EditStudent-Details.css'
import { useNavigate, useParams } from "react-router-dom";
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';


// edit function:=
function EditStudentDetails({student, setStudent}
    
) {
    const {id} = useParams(); //Taking id from URL

    useEffect(() => {
      //Fetch data from emloyee array using id (by using this we get data in editUser)
      const stud = student.find(s => s.stuId === Number(id));
console.log(stud);
      if(stud){
        setFormData(stud);
      }
    },[]);


    
  const [formData, setFormData] = useState({
        stuId: "",
        studentName: "",
        fatherName: "",
        email: "",
        course: "",
        address: "",
        pinCode: "",
        dob:"",
        state:"",
        city:"",
        gender:"",
  });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");
    const navigate = useNavigate();   // usenavigate is react builtin method.


    // Handle input change(handle change used to stores the data)
    const handleChange = (s) => {
        setFormData({
            ...formData,     // (...) used to add data in the set form.
            [s.target.name]: s.target.value      // (e = event emitter) used to assign respective values to the key.
        });
    };
  // Validation
    const validate = () => {
        let newErrors = {};
        if (!formData.studentName) {
            newErrors.studentName = "Student Name Is Required";
        }
        // Student Name Validation.
        if (!formData.fatherName) {
            newErrors.fatherName = "Father Name Is Required";
        }
        if (!formData.email) {
            newErrors.email = "Email Is Required";
        } else if (!formData.email.includes("@")) {
            newErrors.email = "@ Is Required In Email ";
        }
        
        if (!formData.address) {
            newErrors.address = "Adderss Is Required ";
        }
        if (!formData.pinCode) {
            newErrors.pinCode = "Pin Code Is Required";
        } else if (formData.pinCode.length != 6) {
            newErrors.pinCode = "Max Six Values Is Required";
        }
        if(!formData.state){
            newErrors.state = "Select The State";
        }
        if (!formData.city) {
            newErrors.city = "Select The City";
        }
        if(!formData.course){
            newErrors.course = "Select Course";
        }

        if (!formData.gender) {
            newErrors.gender = "Select Gender";
        }
        
        if (!formData.dob) {
            newErrors.dob = "Select Date Of Birth";
        }
    
         return newErrors;
    };
  // Submit (POST API)
       //( handle submit is used to submit the data.)
  const handleSubmit = async (s) => {
    s.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;    // when we have errors return keyword will(very imp) send them back to validate method, if we wont use return keyword then it will go to next step.
    }
    try {

        // edit functionality:=   
      console.log(formData);
          // 👉 Update data based on ID by using map.
      const updated = student.map(stud =>
        stud.stuId === Number(id) ? formData : stud
      );

      setStudent([...updated]);
      setSuccess("User edited successfully ✅");
      setErrors({});
      setFormData({ stuId: "",studentName: "", fatherName: "", address: "", gender: "", state: "", city: "", course: "", dob : "", pinCode: "" });

      //Navigate to User landing page
      navigate("/");

    } catch (error) {                                   
      console.error("Error:", error);
    }
  };
    return (
        <div style={{ height: '140vh', width: '90vw', background: '#f0f0f0' }}>
            <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={2}>
                    <Grid size={6}>
                        <img src="https://media.istockphoto.com/id/1588289974/photo/multiracial-group-of-happy-students-in-lecture-hall-looking-at-camera.jpg?s=612x612&w=0&k=20&c=9UzdPoenOC6Zwc07TzdkeD4XZpbAnJz4dFwYv2195Kg=" alt="" height={"600px"} width={"600px"} />
                    </Grid>
                    <Grid size={6}>
                        <div>
                            <h4>EDIT STUDENT</h4>
                        </div>
                        <div>
                            <form onSubmit={handleSubmit}>
                                <div class="row">
                                    <div class="col-md-5">
                                        <label for="name" class="form-label" style={{ paddingRight: " 900px" }}>StudentName</label>
                                        {/* <input type="text" class="form-control" id="" style={{ width: "290px" }} /> */}
                                        <input class="form-control"
                                            type="text"
                                            name="studentName"
                                            placeholder="Student Name"
                                            aria-label="default input example"
                                            value={formData.studentName}
                                            onChange={handleChange}
                                            width={"275px"}
                                        />
                                        {errors.studentName && <p style={{ color: "red" }}>{errors.studentName}</p>}
                                    </div>
                                    <div class="col-md-5">
                                        <label for="name" class="form-label" style={{ paddingRight: "900px" }}>FatherName</label>
                                        <input class="form-control"
                                            type="text"
                                            name="fatherName"
                                            placeholder="Father Name"
                                            aria-label="default input example"
                                            value={formData.fatherName}
                                            onChange={handleChange}
                                            width={"275px"}                                        />
                                        {errors.fatherName && <p style={{ color: "red" }}>{errors.fatherName}</p>}
                                    </div>
                                </div>
                                {/* <FormControl style={{ paddingRight: " 700px", paddingTop: "20px"}}>
                                    <FormLabel style={{ paddingRight: "350px"  }}>Gender</FormLabel>
                                    <RadioGroup row aria-labelledby="" name="row-radio-buttons-group" >
                                        <FormControlLabel value="female" control={<Radio />} label="Female" />
                                        <FormControlLabel value="male" control={<Radio />} label="Male" />
                                        <FormControlLabel value="other" control={<Radio />} label="Other" />
                                    </RadioGroup>
                                </FormControl> */}
                                    <div className="radioButton"  style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "15px",
                                            marginRight: "450px",
                                            paddingTop : "5px",
                                        }}>
                                    <label >Gender:</label>
                                     <div className="button1">
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="Male"
                                            checked={formData.gender === "Male"}
                                            onChange={handleChange}
                                        />
                                        Male
                                    </div>
                                    <div className="button2" style={{gap: "20px"}}>
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="Female"
                                            checked={formData.gender === "Female"}
                                            onChange={handleChange}
                                        />
                                        Female
                                    </div>

                                    <p style={{ color: "red" }}>
                                        {errors.gender}
                                    </p>
                                </div>
                                    <div class="row g-3">
                                    <div class="col-md-5">
                                        <label for="inputEmail4" class="form-label" style={{ paddingRight: " 900px" }}>Email</label>
                                        <input type="email"
                                            class="form-control"
                                            name="email"
                                            id="exampleFormControlInput1"
                                            placeholder="name@example.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
                                    </div>
                                        <div class="col-md-5">
                                            <label for="" class="form-label" style={{ paddingRight: " 900px" }}>DOB</label>
                                            <input type="date"  name = "dob"  onChange={handleChange} class="form-control" id="" style={{ width: "280px" }} />
                                            <p style={{ color: "red" }}> {errors.dob} </p>
                                        </div>
                                         <Box sx={{ flexGrow: 1 }}>
                                            <Grid container spacing={2}>
                                                 <Grid size={5}>
                                                     <div class="col-12">
                                                        <label for="inputAddress" class="form-label" style={{ paddingRight: " 900px" }}>Course</label>
                                                         <select id="inputState" class="form-select" style={{ width: "275px" }} 
                                                         value={formData.course}
                                                         onChange={handleChange}
                                                         name="course">
                                                            <option selected hidden>Course</option>
                                                            <option value="EEE">EEE</option>
                                                            <option value="ECE">ECE</option>
                                                            <option value="CSE">CSE </option>
                                                            <option value="Mech">Mech</option>
                                                            <option value="Civil">Civil</option>  
                                                        </select>
                                                        {errors.course && <p style={{ color: "red" }}>{errors.course}</p>}
                                                    </div>
                                                </Grid>
                                                 <Grid size={5}>
                                                    <div class="col-12">
                                                            <label for="inputAddress2" class="form-label" style={{ paddingRight: " 900px" }}>Address</label>
                                                                <input class="form-control"
                                                                    type="text"
                                                                    name="address"
                                                                    placeholder="Apartment, studio, or floor"
                                                                    aria-label="default input example"
                                                                    value={formData.address}
                                                                    onChange={handleChange}
                                                                />
                                                                {errors.address && <p style={{ color: "red" }}>{errors.address}</p>}
                                                    </div>
                                                </Grid>
                                            </Grid>
                                        </Box>
                                        <Box sx={{ flexGrow: 1}}>
                                            <Grid container spacing={2}>
                                                <Grid size={5}>
                                                     <div class="col-md-4" style={{ paddingRight: "290px" }}>
                                                        <label for="inputState" class="form-label" style={{ paddingRight: " 700px" }}>State</label>
                                                        <select id="inputState" class="form-select" 
                                                        style={{ width: "275px" }}
                                                        name="state"
                                                        aria-label="default input example"
                                                        onChange={handleChange}
                                                        value={formData.state}>
                                                            <option selected hidden>Select State</option>
                                                            <option value="Andhra Pradesh">Andhra Pradesh</option>
                                                            <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                                                            <option value="Assam">Assam </option>
                                                            <option value="Bihar">Bihar</option>
                                                            <option value="Telangana">Telangana</option>
                                                            <option value="Chhattisgarh">Chhattisgarh</option>
                                                            <option value="Goa">Goa</option>
                                                            <option value="Gujarat">Gujarat</option>
                                                            <option value="Haryana">Haryana </option>
                                                            <option value="Himachal Pradesh">Himachal Pradesh </option>
                                                            <option value="Jharkhand">Jharkhand</option>
                                                            <option value="Karnataka">Karnataka</option>
                                                            <option value="Kerala">Kerala </option>
                                                            <option value="Maharashtra">Maharashtra</option>
                                                            <option value="Manipur">Manipur </option>
                                                            <option value="Meghalaya">Meghalaya</option>
                                                            <option value="Mizoram">Mizoram</option>
                                                            <option value="Nagaland">Nagaland</option>
                                                            <option value="Punjab">Punjab </option>
                                                            <option value="Rajasthan">Rajasthan</option>
                                                            <option value="Sikkim">Sikkim</option>
                                                        </select>
                                                        {errors.state && <p style={{ color: "red" }}>{errors.course}</p>}
                                                    </div>
                                                </Grid>
                                                <Grid size={5}>
                                                    <div class="col-md-5">
                                                        <label for="inputCity" class="form-label" style={{ paddingRight: " 900px" }}>City</label>
                                                        <select id="inputState" class="form-select" style={{ width: "280px" }}
                                                         onChange={handleChange}
                                                         name="city"
                                                          value={formData.city}>
                                                            <option selected hidden >Select City</option>
                                                            <option value="Agartala">Agartala</option>
                                                            <option value="ahmedabad">Ahmedabad</option>
                                                            <option value="Bengaluru">Bengaluru </option>
                                                            <option value="Bhubaneswar">Bhubaneswar</option>
                                                            <option value="Chandigarh">Chandigarh</option>
                                                            <option value="Cuttack">Cuttack </option>
                                                            <option value="Darjeeling">Darjeeling </option>
                                                            <option value="Dhanbad">Dhanbad </option>
                                                            <option value="Faridabad">Faridabad </option>
                                                            <option value="Gurugram">Gurugram </option>
                                                            <option value="Delhi">Delhi</option>
                                                            <option value="Hyderabad">Hyderabad</option>
                                                        </select>
                                                        {errors.city && <p style={{ color: "red" }}>{errors.course}</p>}
                                                    </div>
                                                </Grid>
                                            </Grid>
                                        </Box>
                                    <div class="col-md-5">
                                        <label for="inputZip" class="form-label" style={{ paddingRight: " 900px", minwidth:"1", maxWidth :"10"}}>PinCode</label>
                                        <input class="form-control"
                                            type="text"
                                            name="pinCode"
                                            placeholder="Enter Pin Code"
                                            aria-label="default input example"
                                            value={formData.pinCode}
                                            onChange={handleChange}   
                                        />
                                        {errors.pinCode && <p style={{ color: "red" }}>{errors.pinCode}</p>}
                                    </div>
                                    <div class="col-12">
                                        <button type="submit" class="btn btn-danger">Submit</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </Grid>
                </Grid>
            </Box>   
        </div >
    )
};
export default EditStudentDetails;