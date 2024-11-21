import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download } from "lucide-react";

interface ResumePreviewProps {
  data?: {
    nome?: string;
    sobrenome?: string;
    email?: string;
  };
}

export const ResumePreview = ({ data }: ResumePreviewProps) => {
  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Visualização</h2>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Baixar PDF
        </Button>
      </div>
      <Card className="flex-1 p-6 overflow-auto backdrop-blur-sm bg-white/80">
        {data && Object.keys(data).length > 0 ? (
          <div className="space-y-6 animate-fade-up">
            {(data.nome || data.sobrenome) && (
              <h1 className="text-2xl font-bold">
                {[data.nome, data.sobrenome].filter(Boolean).join(" ")}
              </h1>
            )}
            {data.email && (
              <div className="space-y-2">
                <p className="text-sm">{data.email}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-gray-400">
            Comece a conversar para gerar seu currículo
          </div>
        )}
      </Card>
    </div>
  );
};