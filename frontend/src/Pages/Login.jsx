import axios from "axios";
import { useStore } from "../api/store";

export default function Login() {
  const { login } = useStore();

  const handleLogin = async () => {
    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email: "test@test.com",
      password: "123456"
    });
    login(res.data.token);
  };

  return <button onClick={handleLogin}>Login</button>;
}
