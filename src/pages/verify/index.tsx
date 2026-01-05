import AuthLayout from "@/components/layout/AuthLayout"
import VerifyEmail from "./_includes/VerifyEmail"

export default function VerifyPage() {
  return (
    <AuthLayout>
      <h3 className="mb-3">Verify Email</h3>
      <VerifyEmail />
    </AuthLayout>
  )
}
