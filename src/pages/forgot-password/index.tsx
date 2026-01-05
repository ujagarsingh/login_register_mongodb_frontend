import ForgotPasswordForm from './_includes/ForgotPasswordForm'
import AuthLayout from '@/components/layout/AuthLayout'

const index = () => {
  return (
    <AuthLayout>
      <h3>Forgot password</h3>
      <ForgotPasswordForm />
    </AuthLayout>
  )
}

export default index
