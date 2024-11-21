import { ChatInput } from "@/components/ChatInput";
import { ChatMessage } from "@/components/ChatMessage";
import { ResumePreview } from "@/components/ResumePreview";
import { useState } from "react";

const ChatCurriculo = () => {
  const [messages, setMessages] = useState<Array<{ text: string; isAi: boolean }>>([
    {
      text: "Olá! Vou te ajudar a criar seu currículo. Para começar, qual é o seu nome?",
      isAi: true,
    },
  ]);
  const [currentStep, setCurrentStep] = useState<"nome" | "sobrenome" | "email">("nome");
  const [resumeData, setResumeData] = useState<Record<string, string>>({});

  const handleSendMessage = (message: string) => {
    setMessages((prev) => [...prev, { text: message, isAi: false }]);
    
    let nextMessage = "";
    
    switch (currentStep) {
      case "nome":
        setResumeData((prev) => ({ ...prev, nome: message }));
        nextMessage = "Ótimo! Agora, qual é o seu sobrenome?";
        setCurrentStep("sobrenome");
        break;
      case "sobrenome":
        setResumeData((prev) => ({ ...prev, sobrenome: message }));
        nextMessage = "Perfeito! Por favor, me informe seu email:";
        setCurrentStep("email");
        break;
      case "email":
        setResumeData((prev) => ({ ...prev, email: message }));
        nextMessage = "Muito obrigado! Seu currículo está sendo gerado.";
        break;
    }

    setTimeout(() => {
      setMessages((prev) => [...prev, { text: nextMessage, isAi: true }]);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-4 sm:p-6">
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