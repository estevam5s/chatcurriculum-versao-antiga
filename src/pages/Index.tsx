import { ChatInput } from "@/components/ChatInput";
import { ChatMessage } from "@/components/ChatMessage";
import { ResumePreview } from "@/components/ResumePreview";
import { useState } from "react";

const Index = () => {
  const [messages, setMessages] = useState<Array<{ text: string; isAi: boolean }>>([
    {
      text: "Hello! I'm here to help you create your resume. Let's start with your name.",
      isAi: true,
    },
  ]);
  const [resumeData, setResumeData] = useState<Record<string, string>>({});

  const handleSendMessage = (message: string) => {
    setMessages((prev) => [...prev, { text: message, isAi: false }]);
    
    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          text: "I've noted that down. What's your email address?",
          isAi: true,
        },
      ]);
      setResumeData((prev) => ({ ...prev, name: message }));
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 p-4 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[80vh]">
          {/* Chat Section */}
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

          {/* Preview Section */}
          <div className="hidden lg:block border-l p-4">
            <ResumePreview data={resumeData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;