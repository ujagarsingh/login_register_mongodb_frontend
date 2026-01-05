import AuthLayout from "@/components/layout/AuthLayout"
import LoginForm from "@/components/form/LoginForm"

const LoginPage = () => {
  return (
    <AuthLayout>
      <h3>Login</h3>
      <LoginForm />
    </AuthLayout>
  )
}

export default LoginPage
