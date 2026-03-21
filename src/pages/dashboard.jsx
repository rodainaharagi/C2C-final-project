import react, { useState } from "react";
import Nav from "../components/navbar";
import Footer1 from "../components/footer1";

export default function Dashboard() {
    const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  bio: ""
});

const [photo, setPhoto] = useState(null);
const [errors, setErrors] = useState({});

const handleChange = (e)=>{
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

const handlePhoto = (e)=>{
  setPhoto(URL.createObjectURL(e.target.files[0]));
};

const validate = ()=>{
  let newErrors = {};

  if(!formData.name){
    newErrors.name = "Name is required";
  }

  if(!formData.email){
    newErrors.email = "Email is required";
  }else if(!/\S+@\S+\.\S+/.test(formData.email)){
    newErrors.email = "Invalid email";
  }

  if(!formData.phone){
    newErrors.phone = "Phone is required";
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

const handleSubmit = (e)=>{
  e.preventDefault();

  if(validate()){
    alert("Form submitted successfully");
  }
};

  return (
    <div style={{
      padding:0,
        margin: 0,
  fontFamily: "Roboto,sans-serif",
  backgroundcolor: "#f6f6f8",
  width:"100%",
  overflowX:"hidden",
    }} className="container-fluid">
      <Nav />
      <div className="row">

        {/* Sidebar */}
        {/* <div className="col-md-3 col-lg-2 bg-secondary-subtle vh-100 p-3">
         */}
         <div
 className="col-md-3 col-lg-2 vh-100 p-3 bg-white shadow-sm border-end"
  style={{
    backgroundColor: "#ffffff",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    borderRight: "1px solid #eee",
    
  }}
>
          <h4 style={{fontWeight:"bold",fontSize:30}} className="mb-4">Portal</h4>

          <ul style={{color:"#16439c"}} className="nav flex-column">
            <li className="nav-item mb-2">
              <a className="nav-link active" href="#">My Bookings</a>
            </li>

            <li className="nav-item mb-2">
              <a className="nav-link" href="#">History</a>
            </li>

            <li className="nav-item mb-2">
              <a className="nav-link" href="#">Profile</a>
            </li>

            <li className="nav-item mb-2">
              <a className="nav-link" href="#">Settings</a>
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div  className="col-md-8 col-lg-9 p-4 ">

          <h3 style={{fontWeight:"bold",fontSize:32}} className="mb-4">Dashboard Overview</h3>

          {/* Upcoming Bookings */}
          <h5 style={{fontWeight:"bold",}}>Upcoming Bookings</h5>

          <div className="row g-6 mb-5 d-flex justify-content-between">

            {/* Card 1 */}
            <div className="col-md-5 me-3">
              <div className="card shadow-sm">

                 <img
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  className="card-img-top"
                  alt="flight"
                />


                <div className="card-body">
                  <span className="badge bg-success mb-2">
                   Confirmed
                  </span>

                  <h5 style={{fontWeight:"bold"}}  className="card-title">Grand Azure Resort & Spa</h5>

                  <p className="text-muted">Maldives, Indian Ocean</p>

                  <p>
                    <strong>Check-in:</strong> Oct 12, 2023 <br />
                    <strong>Check-out:</strong> Oct 15, 2023
                  </p>

                  <button style={{backgroundColor:"#16439c"}} className="btn btn-dark me-2 ">
                    View Details
                  </button>

                  <button className="btn btn-outline-danger">
                    Cancel
                  </button>

                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="col-md-5 ms-6">
              <div className="card shadow-sm">

                <img
                  src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05"
                  className="card-img-top"
                  alt="flight"
                />

                <div className="card-body">

                  <span className="badge bg-warning text-white mb-2">
                     Pending
                  </span>

                  <h5 style={{fontWeight:"bold"}} className="card-title">
                    Flight: NYC to London
                  </h5>

                  <p className="text-muted">
                    JFK International Airport
                  </p>

                  <p>
                    <strong>Departure:</strong> Nov 05, 2023 <br />
                    <strong>Arrival:</strong> Nov 06, 2023
                  </p>

                  <button style={{backgroundColor:"#16439c"}} className="btn btn-dark me-2">
                    Manage Flight
                  </button>

                  <button className="btn btn-outline-danger">
                    Cancel
                  </button>

                </div>
              </div>
            </div>

          </div>

          {/* Booking History */}

          <h5 style={{fontWeight:"bold", fontSize:25}}  className="mb-3">Booking History</h5>

          <div className="table-responsive mb-5">

            <table className="table table-bordered">

              <thead className="table-light">
                <tr>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>City Center Loft</td>
                  <td>Aug 20 - Aug 25</td>
                  <td>$850</td>
                  <td>
                    <span className="badge bg-success">
                      Completed
                    </span>
                  </td>
                  <td>Receipt</td>
                </tr>

                <tr>
                  <td>Car Rental</td>
                  <td>Jul 12 - Jul 15</td>
                  <td>$420</td>
                  <td>
                    <span className="badge bg-success">
                      Completed
                    </span>
                  </td>
                  <td>Receipt</td>
                </tr>

                <tr>
                  <td>Dinner Reservation</td>
                  <td>Jun 30</td>
                  <td>$120</td>
                  <td>
                    <span className="badge bg-secondary">
                      Cancelled
                    </span>
                  </td>
                  <td>Rebook</td>
                </tr>

              </tbody>

            </table>

          </div>

        <div className="container mt-5">

<h4 style={{fontWeight:"bold",fontSize:30}} className="mb-4">Profile Update</h4>
<p style={{color:"gray",}}>Personlize your account details and preference</p>

<div className="card p-4">
{/* Profile Photo */}


<div className="d-flex align-items-center mb-4">

  <img
    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    alt="profile"
    className="rounded-circle me-3"
    width="120"
    height="120"
  />

  <div>
    <h5 style={{fontWeight:"bold"}} className="mb-1">Profile Photo</h5>
    <p className="mb-0 text-muted">Update your profile photo,Recommended size:400x400px</p>
  </div>

</div>


<form onSubmit={handleSubmit}>

<div className="row">

<div className="col-md-6 mb-3">

<label>Full Name</label>

<input
type="text"
name="name"
className="form-control"
onChange={handleChange}
/>

{errors.name && <small className="text-danger">{errors.name}</small>}

</div>

<div className="col-md-6 mb-3">

<label>Email</label>

<input
type="email"
name="email"
className="form-control"
onChange={handleChange}
/>

{errors.email && <small className="text-danger">{errors.email}</small>}

</div>

<div className="col-md-6 mb-3">

<label>Phone</label>

<input
type="text"
name="phone"
className="form-control"
onChange={handleChange}
/>

{errors.phone && <small className="text-danger">{errors.phone}</small>}

</div>

<div className="col-md-12 mb-3">

<label>Bio</label>

<textarea
name="bio"
className="form-control"
rows="3"
onChange={handleChange}
placeholder="Tell us a bit about yourself"
/>

</div>

</div>

<button style={{backgroundColor:"#16439c"}} className="btn btn-dark">
Save Changes
</button>

</form>
</div> 
</div> 
</div> 
</div> 
<Footer1 />
</div>
);
}