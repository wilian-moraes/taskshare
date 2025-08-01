import { useState } from "react";
import FormAuth from "../components/FormAuth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${apiUrl}/api/auth/login`, {
        method: "post",
        headers: { "Content-Type": "application/json" },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        const { message } = await response.json();
        throw new Error(message || "Erro ao fazer login");
      }

      navigate("/dashboard")

    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Ocorreu um erro inesperado.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormAuth
    title="TaskShare"
    titleBox="Login"
    textButton="Entrar"
    link={{href:"/register", text:"Criar conta"}}
    fields={[
      {id:"email", type:"email", name:"email", label: "email", 
        onChange: (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)
      },
      {id:"password", type:"password", name:"password", label: "senha", 
        onChange: (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)
      }
    ]}
    handleSubmit={handleSubmit}
    loading={loading}
    error={error}
    />
  );
}
