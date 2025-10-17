import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";

const RegistrationPage = () => {
  const initialValues = {
    firstName: "",
    email: "",
    mobile: "",
    password: "",
  };
  const onSubmit = (values) => {
    console.log("Form data: ", values);
  };

  // const validate = (values)=>{
  //     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  //     let errors = {};
  //     if(!values.firstName){
  //         errors.firstName="first name is required";
  //     }
  //     if(!values.email){
  //         errors.email="email is required";
  //     }else if(emailRegex.test(values.email)){
  //         errors.email="invalid email format";
  //     }
  //     if(!values.mobile){
  //         errors.mobile="mobile is required";
  //     }else if(values.mobile.length!=10){
  //         errors.mobile="mobile number must be 10 digits";
  //     }
  //     if(!values.password){
  //         errors.password="password is required";
  //     }else if(values.password.length!=10){
  //         errors.password="mobile number must be 10 digits";
  //     }

  //     return errors;

  // }

  const validationSchema = Yup.object({
    firstName: Yup.string().required("First name is required"),
    email: Yup.string()
      .required("Email is required")
      .email("invalid email format"),
    mobile: Yup.string()
      .required("Mobile is required")
      .length(10, "mobile number must be 10 digits"),
    password: Yup.string()
      .required("Password is required")
      .min(6, "password must be atleast 6 characters"),
  });

  const formik = useFormik({
    initialValues,
    onSubmit,
    // validate,
    validationSchema,
    validateOnMount: true,
  });

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-3"></div>
        <div className="col-md-6">
          <div className="wrapper">
            <h2>Register</h2>
            <hr />
            <form onSubmit={formik.handleSubmit}>
              <div className="form-group">
                <label htmlFor="">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  id="t1"
                  value={formik.values.firstName}
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  className={
                    formik.errors.firstName && formik.touched.firstName
                      ? "form-control is-invalid"
                      : "form-control"
                  }
                />
                {formik.errors.firstName && formik.touched.firstName ? (
                  <small className="text-danger">
                    {formik.errors.firstName}
                  </small>
                ) : null}
              </div>
              <div className="form-group">
                <label htmlFor="">Email</label>
                <input
                  type="text"
                  name="email"
                  id="t2"
                  value={formik.values.email}
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  className={
                    formik.errors.email && formik.touched.email
                      ? "form-control is-invalid"
                      : "form-control"
                  }
                />
                {formik.errors.email && formik.touched.email ? (
                  <small className="text-danger">{formik.errors.email}</small>
                ) : null}
              </div>
              <div className="form-group">
                <label htmlFor="">Mobile</label>
                <input
                  type="text"
                  name="mobile"
                  id="t2"
                  value={formik.values.mobile}
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  className={
                    formik.errors.mobile && formik.touched.mobile
                      ? "form-control is-invalid"
                      : "form-control"
                  }
                />
                {formik.errors.mobile && formik.touched.mobile ? (
                  <small className="text-danger">{formik.errors.mobile}</small>
                ) : null}
              </div>
              <div className="form-group">
                <label htmlFor="">Password</label>
                <input
                  type="password"
                  name="password"
                  id="t2"
                  value={formik.values.password}
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  className={
                    formik.errors.password && formik.touched.password
                      ? "form-control is-invalid"
                      : "form-control"
                  }
                />
                {formik.errors.password && formik.touched.password ? (
                  <small className="text-danger">
                    {formik.errors.password}
                  </small>
                ) : null}
              </div>

              <input
                type="submit"
                value="Register"
                disabled={!formik.isValid}
                className="btn btn-primary btn-block"
              />
            </form>
            <div>
              <p className="text-center">
                Already have an account? <Link to={`/login`}>Login</Link>
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-3"></div>
      </div>
    </div>
  );
};

export default RegistrationPage;

// References: yup github
