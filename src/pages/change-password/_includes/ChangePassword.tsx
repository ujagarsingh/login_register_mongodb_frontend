import { changePasswordValidationSchema } from '@/validation/authForm'
import axios, { AxiosError } from 'axios'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { useRouter } from 'next/router'
import React from 'react'
import { toast } from 'react-toastify'


interface changePasswordFormValues {
  newPassword: string,
  confirmPassword: string
}
const initialValues: changePasswordFormValues = {
  newPassword: "",
  confirmPassword: ""
}

const ChangePassword = () => {

  const router = useRouter();
  const { email } = router.query;

  const onSubmit = async (values: changePasswordFormValues,
    {
      resetForm,
      setFieldError,
      setSubmitting
    }: {
      resetForm: () => void;
      setFieldError: (field: string, message: string) => void;
      setSubmitting: (isSubmitting: boolean) => void;
    }) => {
    console.log("ChangePassword Form Data: ", values);

    try {
      const { data } = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/auth/change-password/${encodeURIComponent(email as string)}`, values);

      if (data?.success) {
        toast.success(data?.message)
        resetForm();
        router.push(`/login/`)
      }

    } catch (err) {

      const error = err as AxiosError<any>;
      const data = error.response?.data;

      // Field-level errors 
      if (data?.errors && Array.isArray(data.errors)) {
        data.errors.forEach(
          (errObj: { field: string, message: string }) => {
            setFieldError(errObj.field, errObj.message)
          }
        )
      }
      // Global error
      else if (data?.message) {
        toast.error(data.message);
      }
      // Fallback
      else {
        toast.error("Somthing went wrong. Please try again")
      }
    } finally {
      setSubmitting(false)
    }

  }

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={changePasswordValidationSchema}
      onSubmit={onSubmit}
    >
      {({ isSubmitting, errors, touched }) => (
        <Form
          className='container mt-4'
          style={{ maxWidth: "400px" }}
        >
          {/* New Password */}
          <div className='mb-3'>
            <label className='form-lable' htmlFor='password'>New Password</label>
            <Field
              name="newPassword"
              type="text"
              className={`form-control ${errors.newPassword && touched.newPassword ? "is-invalid" : ""}`}
              placeholder="Enter new Password"
            />
            <ErrorMessage
              name="newPassword"
              component="div"
              className='invalid-feedback'
            />
          </div>

          {/* Confirm Password */}
          <div className='mb-3'>
            <label className='form-lable' htmlFor='confirmPassword'>Confirm Password</label>
            <Field
              name="confirmPassword"
              type="text"
              className={`form-control ${errors.confirmPassword && touched.confirmPassword ? "is-invalid" : ""}`}
              placeholder="Enter email"
            />
            <ErrorMessage
              name="confirmPassword"
              component="div"
              className='invalid-feedback'
            />
          </div>

          <button
            className='btn btn-primary w-100'
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Submit"}
          </button>
        </Form>
      )}

    </Formik>
  )
}

export default ChangePassword
