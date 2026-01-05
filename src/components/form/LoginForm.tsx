import { useUser } from '@/context/userContext'
import { loginValidationSchema } from '@/validation/authForm'
import axios, { AxiosError } from 'axios'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { toast } from 'react-toastify'

type LoginFormValues = {
  email: string,
  password: string
}

const initialValues: LoginFormValues = {
  email: "ujagar.singh.meena+2@gmail.com",
  password: "Test@123"
}

const LoginForm = () => {
  const { push } = useRouter();
  const { setUser } = useUser()

  const onSubmit = async (values: LoginFormValues,
    { resetForm,
      setFieldError,
      setSubmitting
    }: {
      resetForm: () => void;
      setFieldError: (field: string, message: string) => void;
      setSubmitting: (isSubmitting: boolean) => void;
    }) => {
    // console.log("Login Data: ", values)

    try {
      const { data } = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, values)
      // console.log(data)

      if (data?.success) {
        toast.success(data.message);
        resetForm();
        setUser(data?.user)
        localStorage.setItem("accessToken", data?.accessToken);
        localStorage.setItem("refreshToken", data?.refreshToken);
        push('/home')
      }
    } catch (err) {
      const error = err as AxiosError<any>;
      const data = error.response?.data;

      // 1. Field-lavel errors
      if (data?.errors && Array.isArray(data.errors)) {
        data.errors.forEach(
          (errObj: { field: string; message: string }) => {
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
      setSubmitting(false);
    }
  }

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={loginValidationSchema}
      onSubmit={onSubmit}
    >
      {({ isSubmitting, errors, touched }) => (
        <Form
          className="container mt-4"
          style={{ maxWidth: "400px" }}
        >
          {/* Email */}
          <div className='mb-3'>
            <label className="form-label">Email</label>
            <Field
              name="email"
              type="email"
              className={`form-control ${errors.email && touched.email ? "is-invalid" : ""}`}
              placeholder="Enter email"
            />
            <ErrorMessage
              name="email"
              component="div"
              className='invalid-feedback'
            />
          </div>

          {/* Password */}
          <div className='mb-3'>
            <label className='form-label d-flex justify-content-between'>
              <span>Password</span>
              <Link href="/forgot-password">Forgot</Link>
            </label>
            <Field
              name="password"
              type="password"
              className={`form-control ${errors.password && touched.password ? "is-invalid" : ""}`}
              placeholder="Enter password"
            />
            <ErrorMessage
              name="password"
              component="div"
              className="invalid-feedback"
            />
          </div>

          <button
            type='submit'
            className='btn btn-primary w-100'
            disabled={isSubmitting}
          >
            {isSubmitting ? "Checking credentials..." : "Login"}
          </button>

          <p className='mt-4'>
            You have no account ? <Link href="/signup">Signup</Link>
          </p>
        </Form>
      )}

    </Formik>
  )
}

export default LoginForm
