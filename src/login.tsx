
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const api = "https://test-swagger-2ph6.onrender.com";

function Login() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function LoginFn(obj: {
    email: string;
    password: string;
  }) {
    try {
      setLoading(true);
      setError("");

      const { data } = await axios.post(
        api + "/auth/login",
        obj
      );

      localStorage.setItem("token", data.token);

      navigate("/", { replace: true });

    } catch (error) {
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.message || "Login failed!"
        );
      } else {
        setError("Something went wrong!");
      }
    } finally {
      setLoading(false);
    }
  }

  const handleLogin = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const form = e.currentTarget;

    const obj = {
      email: form.email.value,
      password: form.password.value,
    };

    LoginFn(obj);
  };

  return (
    <div>
      <form onSubmit={handleLogin}>
        <h1>Login</h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          required
        />

        {error && <p>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
