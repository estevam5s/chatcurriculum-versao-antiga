import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Servicos = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-4 sm:p-6">
      <Button
        variant="outline"
        className="mb-4"
        onClick={() => navigate(-1)}
      >
        Voltar
      </Button>
      <div className="max-w-3xl mx-auto bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Nossos Serviços</h1>
        <div className="space-y-6">
          <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-xl font-semibold mb-2">Geração de Currículo</h2>
            <p className="text-gray-600">
              Crie seu currículo profissional de forma interativa através do nosso chatbot
              inteligente. Personalize seu documento com todas as informações relevantes para
              sua carreira.
            </p>
          </div>
          
          <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-xl font-semibold mb-2">Exportação em PDF</h2>
            <p className="text-gray-600">
              Exporte seu currículo em formato PDF profissional, pronto para ser enviado
              para processos seletivos e oportunidades de trabalho.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Servicos;