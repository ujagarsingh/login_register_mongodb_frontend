import AuthLayout from "@/components/layout/AuthLayout"
import SignupForm from "@/components/form/SignupForm"

const RegisterPage = () => {
  return (
    <AuthLayout>
      <h3>Create Account</h3>
      <SignupForm />
    </AuthLayout>
  )
}

export default RegisterPage
