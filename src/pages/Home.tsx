import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 p-8 text-center space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Gerador de Currículo</h1>
        <p className="text-gray-600">
          Crie seu currículo profissional de forma simples e rápida através do
          nosso chatbot inteligente.
        </p>
        <Link to="/criar-curriculo">
          <Button className="w-full">Começar</Button>
        </Link>
      </div>
    </div>
  );
};

export default Home;