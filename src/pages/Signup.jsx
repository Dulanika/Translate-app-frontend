import AuthForm from "../components/forms/AuthForm";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const handleSignup = (values) => {
    console.log("Signup data", values);
    navigate("/login");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <AuthForm type="signup" onSubmit={handleSignup} />
    </div>
  );
}
