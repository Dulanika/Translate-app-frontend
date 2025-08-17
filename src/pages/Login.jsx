import AuthForm from "../components/forms/AuthForm";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (values) => {
    console.log("Login data", values);
    navigate("/translate");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <AuthForm type="login" onSubmit={handleLogin} />
    </div>
  );
}
