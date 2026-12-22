import { ChatInput } from "@/components/ChatInput";
import { ChatMessage } from "@/components/ChatMessage";
import { ResumePreview } from "@/components/ResumePreview";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

type Step =
  | "nomeCompleto"
  | "dataNascimento"
  | "endereco"
  | "telefone"
  | "email"
  | "redesSociais"
  | "nacionalidade"
  | "estadoCivil"
  | "objetivoProfissional"
  | "formacaoAcademica"
  | "experienciaProfissional"
  | "habilidades"
  | "cursos"
  | "idiomas"
  | "projetos"
  | "informacoesAdicionais"
  | "referencias";

const ChatCurriculo = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Array<{ text: string; isAi: boolean }>>([
    {
      text: "Olá! Vou te ajudar a criar seu currículo. Para começar, qual é o seu nome completo?",
      isAi: true,
    },
  ]);
  const [currentStep, setCurrentStep] = useState<Step>("nomeCompleto");
  const [resumeData, setResumeData] = useState<Record<string, string>>({});

  const getNextQuestion = (step: Step): { nextStep: Step; question: string } => {
    const steps: Record<Step, { nextStep: Step; question: string }> = {
      nomeCompleto: {
        nextStep: "dataNascimento",
        question: "Qual é sua data de nascimento?",
      },
      dataNascimento: {
        nextStep: "endereco",
        question: "Qual é seu endereço (cidade e estado)?",
      },
      endereco: {
        nextStep: "telefone",
        question: "Qual é seu número de telefone?",
      },
      telefone: {
        nextStep: "email",
        question: "Qual é seu e-mail?",
      },
      email: {
        nextStep: "redesSociais",
        question: "Possui LinkedIn ou outras redes profissionais? Se sim, informe os links:",
      },
      redesSociais: {
        nextStep: "nacionalidade",
        question: "Qual é sua nacionalidade?",
      },
      nacionalidade: {
        nextStep: "estadoCivil",
        question: "Qual é seu estado civil?",
      },
      estadoCivil: {
        nextStep: "objetivoProfissional",
        question: "Qual é seu objetivo profissional?",
      },
      objetivoProfissional: {
        nextStep: "formacaoAcademica",
        question: "Descreva sua formação acadêmica (instituição, curso, período):",
      },
      formacaoAcademica: {
        nextStep: "experienciaProfissional",
        question: "Descreva suas experiências profissionais (empresa, cargo, período e principais atividades):",
      },
      experienciaProfissional: {
        nextStep: "habilidades",
        question: "Quais são suas principais habilidades e competências?",
      },
      habilidades: {
        nextStep: "cursos",
        question: "Liste seus principais cursos e certificados:",
      },
      cursos: {
        nextStep: "idiomas",
        question: "Quais idiomas você domina e qual seu nível em cada um?",
      },
      idiomas: {
        nextStep: "projetos",
        question: "Descreva seus principais projetos ou realizações:",
      },
      projetos: {
        nextStep: "informacoesAdicionais",
        question: "Há alguma informação adicional que gostaria de incluir?",
      },
      informacoesAdicionais: {
        nextStep: "referencias",
        question: "Gostaria de incluir referências profissionais?",
      },
      referencias: {
        nextStep: "referencias",
        question: "Ótimo! Seu currículo está pronto para download!",
      },
    };

    return steps[step];
  };

  const handleSendMessage = (message: string) => {
    setMessages((prev) => [...prev, { text: message, isAi: false }]);
    
    setResumeData((prev) => ({ ...prev, [currentStep]: message }));
    
    const { nextStep, question } = getNextQuestion(currentStep);
    setCurrentStep(nextStep);

    setTimeout(() => {
      setMessages((prev) => [...prev, { text: question, isAi: true }]);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-4 sm:p-6">
      <Button
        variant="outline"
        className="mb-4"
        onClick={() => navigate(-1)}
      >
        Voltar
      </Button>
      <div className="max-w-7xl mx-auto bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 p-4 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[80vh]">
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-auto space-y-4 p-4">
              {messages.map((msg, idx) => (
                <ChatMessage
                  key={idx}
                  message={msg.text}
                  isAi={msg.isAi}
                />
              ))}
            </div>
            <div className="p-4 border-t">
              <ChatInput onSend={handleSendMessage} />
            </div>
          </div>

          <div className="hidden lg:block border-l p-4">
            <ResumePreview data={resumeData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatCurriculo;
