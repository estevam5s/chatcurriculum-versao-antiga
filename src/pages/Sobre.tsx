const Sobre = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-4 sm:p-6">
      <div className="max-w-3xl mx-auto bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Sobre Nós</h1>
        <div className="space-y-4 text-gray-600">
          <p>
            Somos uma plataforma dedicada a ajudar pessoas a criarem currículos profissionais
            de maneira simples e eficiente. Nossa missão é facilitar o processo de busca por
            oportunidades profissionais, fornecendo ferramentas intuitivas para a criação de
            currículos impressionantes.
          </p>
          <p>
            Utilizamos tecnologia de ponta e inteligência artificial para garantir que seu
            currículo seja apresentado da melhor forma possível, destacando suas habilidades
            e experiências de maneira profissional.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sobre;