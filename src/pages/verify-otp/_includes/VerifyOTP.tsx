import { verifyOtpValidationSchema } from '@/validation/authForm'
import axios, { AxiosError } from 'axios'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState } from 'react'
import { toast } from 'react-toastify'


interface verifyOtpValues {
  otp: string
}
const initialValues: verifyOtpValues = {
  otp: ""
}

const VerifyOtpForm = () => {

  const router = useRouter()
  const { email } = router.query;

  const [showResend, setShowResend] = useState(false)

  const onSubmit = async (values: verifyOtpValues,
    {
      resetForm,
      setFieldError,
      setSubmitting
    }: {
      resetForm: () => void;
      setFieldError: (field: string, message: string) => void;
      setSubmitting: (isSubmitting: boolean) => void;
    }) => {

    setShowResend(false);

    console.log("OtpForm Data: ", email, values);

    if (!email) {
      toast.error("Invalid request. Email missing.")
      resetForm();
      setSubmitting(false);
      return
    }

    try {
      const emailStr = encodeURIComponent(email as string)

      const URL = `${process.env.NEXT_PUBLIC_API_URL}/auth/verify-otp/${emailStr}`

      const { data } = await axios.post(URL, values);

      if (data?.success) {
        toast.success(data?.message)
        resetForm();
        router.push(`/change-password/${emailStr}`)
      }

    } catch (err) {

      const error = err as AxiosError<any>;
      const data = error.response?.data;

      if (data?.code === "OTP_EXPIRED") {
        setShowResend(true)
      }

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

  const otpSendAgain = async () => {
    try {
      const { data } = await axios.post(`${process.env.NEXT_PUBLIC_API_URL} / auth / forgot - password`, { email });
      if (data?.success) {
        toast.success(data?.message)
        setShowResend(false)
      }
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={verifyOtpValidationSchema}
      onSubmit={onSubmit}
    >
      {({ isSubmitting, errors, touched }) => (
        <Form
          className='container mt-4'
          style={{ maxWidth: "400px" }}
        >
          {/* Email */}
          <div className='mb-3'>
            <label className='form-lable' htmlFor='opt'>OTP</label>
            <Field
              name="otp"
              type="text"
              inputMode="numeric"
              className={`form - control ${errors.otp && touched.otp ? "is-invalid" : ""}`}
              placeholder="Enter OTP"
            />
            <ErrorMessage
              name="otp"
              component="div"
              className='invalid-feedback'
            />
          </div>

          <button
            className='btn btn-primary w-100'
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Verifying OTP..." : "Verify OTP"}
          </button>

          {showResend ?
            <p className='mt-4'>
              If OTP expired? <button
                type='button'
                onClick={otpSendAgain}
                className="btn btn-info ml-5"
              >Send Again</button>
            </p> : null}
        </Form>
      )}

    </Formik>
  )
}

export default VerifyOtpForm
