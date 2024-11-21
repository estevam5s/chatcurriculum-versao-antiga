const Contato = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-4 sm:p-6">
      <div className="max-w-3xl mx-auto bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Contato</h1>
        <div className="space-y-4">
          <p className="text-gray-600">
            Entre em contato conosco para dúvidas, sugestões ou suporte:
          </p>
          <div className="space-y-2">
            <p className="text-gray-800">
              <strong>Email:</strong> contato@geradordecurriculo.com
            </p>
            <p className="text-gray-800">
              <strong>Telefone:</strong> (11) 1234-5678
            </p>
            <p className="text-gray-800">
              <strong>Horário de Atendimento:</strong> Segunda a Sexta, das 9h às 18h
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contato;