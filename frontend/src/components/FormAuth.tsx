import { Link } from "react-router-dom";

interface InputField {
  label: string;
  name: string;
  type: string;
  id: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

interface FormAuthProps {
    title: string;
    titleBox: string;
    fields: InputField[];
    textButton: string;
    handleSubmit: (e: React.FormEvent) => void;
    loading: boolean;
    link?: {href: string, text: string};
    error?: string | null;
}


export default function FormAuth({fields,textButton,title,titleBox,handleSubmit,loading,link,error}: FormAuthProps) {
  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 bg-[url('/background.png')] bg-cover bg-center"></div>
      <div className="absolute inset-0 bg-purple-200/70"></div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
        <div className="mb-10">
          <span className="font-semibold text-4xl bg-gradient-to-br from-blue-600 to-purple-500 text-transparent bg-clip-text">
            {title}
          </span>
        </div>
        
        <div className="bg-white border-1 border-pink-500 rounded-2xl shadow-lg p-8 w-full max-w-md">
          <h2 className="text-center text-xl font-bold text-pink-500 mb-6">{titleBox}</h2>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            {fields.map((field, index) => {
              return (
                <div key={index} className="flex flex-col">
                  <label htmlFor={field.id} className="text-sm font-medium text-gray-700 capitalize">{field.label}</label>
                  <input
                    type={field.type}
                    name={field.name}
                    id={field.id}
                    onChange={field.onChange}
                    className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
              )
            })}

            <button
              type="submit"
              className={`mt-4 flex items-center justify-center gap-2 bg-pink-500 text-white py-2 rounded-md ${loading ? 'opacity-50' : 'hover:bg-pink-600 transition cursor-pointer'}`}
            >
              {loading ? (
                <div className="border-t-transparent border-solid animate-spin rounded-full border-2 border-white h-5 w-5"></div>
              ) : (
                textButton
              )}
            </button>
          </form>

          {link && (
            <div className="mt-4 text-center">
              <Link to={link.href} className="text-sm text-pink-500 hover:underline">
                {link.text}
              </Link>
            </div>
          )}

          {error && <p className="mt-4 text-red-500 text-center font-semibold">{error}</p>}
        </div>
      </div>

    </div>
  );
}
