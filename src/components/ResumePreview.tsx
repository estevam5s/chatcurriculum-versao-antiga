import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download } from "lucide-react";

interface ResumePreviewProps {
  data?: {
    name?: string;
    email?: string;
    phone?: string;
    summary?: string;
  };
}

export const ResumePreview = ({ data }: ResumePreviewProps) => {
  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Preview</h2>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </Button>
      </div>
      <Card className="flex-1 p-6 overflow-auto backdrop-blur-sm bg-white/80">
        {data ? (
          <div className="space-y-6 animate-fade-up">
            {data.name && <h1 className="text-2xl font-bold">{data.name}</h1>}
            <div className="space-y-2">
              {data.email && <p className="text-sm">{data.email}</p>}
              {data.phone && <p className="text-sm">{data.phone}</p>}
            </div>
            {data.summary && (
              <div>
                <h2 className="text-lg font-semibold mb-2">Professional Summary</h2>
                <p className="text-sm text-gray-600">{data.summary}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-gray-400">
            Start chatting to generate your resume
          </div>
        )}
      </Card>
    </div>
  );
};