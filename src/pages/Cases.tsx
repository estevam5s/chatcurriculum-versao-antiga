import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Cases = () => {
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
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Cases de Sucesso</h1>
        <div className="space-y-6">
          <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-xl font-semibold mb-2">Profissionais Recolocados</h2>
            <p className="text-gray-600">
              Diversos profissionais conseguiram novas oportunidades de trabalho após
              utilizarem nosso gerador de currículo inteligente.
            </p>
          </div>
          
          <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-xl font-semibold mb-2">Feedback Positivo</h2>
            <p className="text-gray-600">
              Recebemos diversos feedbacks positivos sobre a facilidade de uso e
              qualidade dos currículos gerados através de nossa plataforma.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cases;