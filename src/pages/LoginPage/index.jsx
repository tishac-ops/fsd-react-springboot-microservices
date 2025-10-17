import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./styles.css";
import { Formik, Form, Field, ErrorMessage } from "formik";
import axios from "axios";
import * as Yup from "yup";
import { Navigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();
  const [requestResponse, setRequestResponse] = useState({
    message: "",
    alertClass: "",
  });
  const intialValues = {
    email: "",
    password: "",
  };
  const onSubmit = (values) => {
    axios
      .post("https://api.escuelajs.co/api/v1/auth/login", values)
      .then(
        (response) => {
          // successs
          console.log(response.data);
          setRequestResponse({
            message: "Login Successful",
            alertClass: "alert alert-success",
          });
          localStorage.setItem("token",response.data.access_token);
          navigate("/");
        },
        (error) => {
          // error
          console.log(error);
          setRequestResponse({
            message: "Login Failed!, try again",
            alertClass: "alert alert-danger",
          });
        }
      )
      .catch((error) => console.log(error));
    // console.log("Form data : ", values);
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .required("email is required")
      .email("invalid email format"),
    password: Yup.string()
      .required("password is required")
      .min(6, "Password should be atleast 6 characters"),
  });

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-3"></div>
        <div className="col-md-6">
          <div className="wrapper">
            <div className={requestResponse.alertClass}>
              {requestResponse.message}
            </div>
            <h2>Login</h2>
            <hr />
            <Formik
              initialValues={intialValues}
              onSubmit={onSubmit}
              validationSchema={validationSchema}
              validateOnMount
            >
              {(formik) => {
                return (
                  <Form action="">
                    <div className="form-group">
                      <label htmlFor="">Email</label>
                      <Field
                        type="text"
                        name="email"
                        className={
                          formik.errors.email && formik.touched.email
                            ? "form-control is-invalid"
                            : "form-control"
                        }
                      />
                      <ErrorMessage name="email">
                        {(errorMessage) => (
                          <span className="text-danger">{errorMessage}</span>
                        )}
                      </ErrorMessage>
                    </div>
                    <div className="form-group">
                      <label htmlFor="">Password</label>
                      <Field
                        type="password"
                        name="password"
                        className={
                          formik.errors.password && formik.touched.password
                            ? "form-control is-invalid"
                            : "form-control"
                        }
                      />
                      <ErrorMessage name="password">
                        {(errorMessage) => (
                          <span className="text-danger">{errorMessage}</span>
                        )}
                      </ErrorMessage>
                    </div>

                    <input
                      type="submit"
                      value="Login"
                      disabled={!formik.isValid}
                      className="btn btn-primary btn-block"
                    />
                  </Form>
                );
              }}
            </Formik>
            <p className="text-center">
              New user?<Link to="/registration">Register Here</Link>
            </p>
          </div>
        </div>
        <div className="col-md-3"></div>
      </div>
    </div>
  );
};

export default LoginPage;

// npm i formik yup
