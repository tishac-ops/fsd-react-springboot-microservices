import React, {useState} from "react";

const RegisterPage = ()=>{
    // const [firstName,setFirstName] = useState('<<first_name>>');
    // const [lastName,setLastName] = useState('<<last_name>>');
    // const onChangeFirstNameHandler = (event)=>{
    //     console.log(event.target.value);
    //     setFirstName(event.target.value);
    // }
    // const onChangeLastNameHandler = (event)=>{
    //     console.log(event.target.value);
    //     setLastName(event.target.value);
    // }


    const [user,setUser] = useState({
        firstName:"",
        lastName:"",
    });

    const onChangeHandler = (event)=>{
        setUser({
            ...user,
            [event.target.name]:event.target.value,
        })
    }

    return (
        <div className="container">
        <div className="row">
            <div className="col-md-3"></div>
            <div className="col-md-6">
                <div className="wrapper">
                    <h2>Register</h2>
                    <hr />
                    <form action="">
                        <div className="form-group">
                            <h2>{user.firstName} {user.lastName}</h2>
                        </div>
                        <div className="form-group">
                            <label htmlFor="">First Name</label>
                            <input type="text" name="firstName" id="t1" value={user.firstName} onChange={onChangeHandler} className="form-control" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="">Last Name</label>
                            <input type="text" name="lastName" id="t2" value={user.lastName}  onChange={onChangeHandler} className="form-control" />
                        </div>
                        <input type="submit" value="Register" className="btn btn-primary btn-block" />
                    </form>
                </div>
            </div>
            <div className="col-md-3"></div>
        </div>
        </div>
    )

}

export default RegisterPage;