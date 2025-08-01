import { useState } from "react";
import FormAuth from "../components/FormAuth";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${apiUrl}/api/auth/register`, {
        method: "post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      })

      if (!response.ok) {
        const { message } = await response.json();
        throw new Error(message || "Erro ao fazer cadastro");
      }

      navigate("/")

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
    titleBox="Cadastro"
    textButton="Registrar"
    link={{href:"/", text:"Login"}}
    fields={[
      {id:"name", type:"text", name:"name", label: "Nome",
        onChange: (e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)
      },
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
