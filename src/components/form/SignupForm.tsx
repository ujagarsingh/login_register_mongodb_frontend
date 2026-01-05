import { signupValidationSchema } from "@/validation/authForm"
import axios, { AxiosError } from "axios"
import { Formik, Form, Field, ErrorMessage } from "formik"
import Link from "next/link"
import { useRouter } from "next/router"
import { useState } from "react"
import { toast } from "react-toastify"

type SignupFormValues = {
  name: string
  email: string
  password: string
}

const initialValues: SignupFormValues = {
  name: "",
  email: "",
  password: "",
}

const SignupForm = () => {
  const { push } = useRouter()


  const onSubmit = async (
    values: SignupFormValues,
    {
      resetForm,
      setFieldError,
      setSubmitting
    }: {
      resetForm: () => void;
      setFieldError: (field: string, message: string) => void;
      setSubmitting: (isSubmitting: boolean) => void;
    }
  ) => {
    try {
      const { data } = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/signup`,
        values
      );

      if (data?.success) {
        toast.success(data?.message)
        resetForm();
        push('/verify')
      } else {
        toast.info(data?.message || "something went worng")
      }
    } catch (err) {
      const error = err as AxiosError<any>;
      const data = error.response?.data;

      // ✅ 1. Field-level errors
      if (data?.errors && Array.isArray(data.errors)) {
        data.errors.forEach(
          (errObj: { field: string; message: string }) => {
            setFieldError(errObj.field, errObj.message);
          }
        );
      }
      // ✅ 2. Global error
      else if (data?.message) {
        toast.error(data.message);
      }
      // ✅ 3. Fallback
      else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={signupValidationSchema}
      onSubmit={onSubmit}
    >
      {({ isSubmitting, errors, touched }) => (
        <Form
          className="container mt-4"
          style={{ maxWidth: "400px" }}
        >
          {/* Name */}
          <div className="mb-3">
            <label className="form-label">Name</label>
            <Field
              name="name"
              className={`form-control ${errors.name && touched.name ? "is-invalid" : ""
                }`}
              placeholder="Enter name"
            />
            <ErrorMessage
              name="name"
              component="div"
              className="invalid-feedback"
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <Field
              name="email"
              type="email"
              className={`form-control ${errors.email && touched.email ? "is-invalid" : ""
                }`}
              placeholder="Enter email"
            />
            <ErrorMessage
              name="email"
              component="div"
              className="invalid-feedback"
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <Field
              name="password"
              type="password"
              className={`form-control ${errors.password && touched.password ? "is-invalid" : ""
                }`}
              placeholder="Enter password"
            />
            <ErrorMessage
              name="password"
              component="div"
              className="invalid-feedback"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating account..." : "Register"}
          </button>

          <p className="mt-4">
            Do you have an account? <Link href="/login">Login</Link>
          </p>
        </Form>
      )}
    </Formik>
  )
}

export default SignupForm
