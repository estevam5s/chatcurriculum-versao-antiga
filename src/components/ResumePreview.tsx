import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import jsPDF from "jspdf";

interface ResumePreviewProps {
  data?: Record<string, string>;
}

export const ResumePreview = ({ data }: ResumePreviewProps) => {
  const { toast } = useToast();

  const handleDownload = () => {
    if (!data || Object.keys(data).length === 0) {
      toast({
        title: "Erro",
        description: "Preencha as informações do currículo primeiro",
        variant: "destructive",
      });
      return;
    }

    const doc = new jsPDF();
    let yPosition = 20;
    const leftMargin = 20;
    const lineHeight = 10;

    // Nome completo
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    if (data.nomeCompleto) {
      doc.text(data.nomeCompleto, leftMargin, yPosition);
      yPosition += lineHeight * 2;
    }

    // Informações pessoais
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    const pessoalInfo = [];
    if (data.email) pessoalInfo.push(`Email: ${data.email}`);
    if (data.telefone) pessoalInfo.push(`Telefone: ${data.telefone}`);
    if (data.endereco) pessoalInfo.push(`Endereço: ${data.endereco}`);
    if (data.dataNascimento) pessoalInfo.push(`Data de Nascimento: ${data.dataNascimento}`);
    if (data.nacionalidade) pessoalInfo.push(`Nacionalidade: ${data.nacionalidade}`);
    if (data.estadoCivil) pessoalInfo.push(`Estado Civil: ${data.estadoCivil}`);

    pessoalInfo.forEach(info => {
      doc.text(info, leftMargin, yPosition);
      yPosition += lineHeight;
    });
    yPosition += lineHeight;

    // Redes sociais
    if (data.redesSociais) {
      doc.setFont("helvetica", "bold");
      doc.text("Redes Profissionais", leftMargin, yPosition);
      yPosition += lineHeight;
      doc.setFont("helvetica", "normal");
      doc.text(data.redesSociais, leftMargin, yPosition);
      yPosition += lineHeight * 1.5;
    }

    // Objetivo Profissional
    if (data.objetivoProfissional) {
      doc.setFont("helvetica", "bold");
      doc.text("Objetivo Profissional", leftMargin, yPosition);
      yPosition += lineHeight;
      doc.setFont("helvetica", "normal");
      doc.text(data.objetivoProfissional, leftMargin, yPosition);
      yPosition += lineHeight * 1.5;
    }

    // Formação Acadêmica
    if (data.formacaoAcademica) {
      doc.setFont("helvetica", "bold");
      doc.text("Formação Acadêmica", leftMargin, yPosition);
      yPosition += lineHeight;
      doc.setFont("helvetica", "normal");
      doc.text(data.formacaoAcademica, leftMargin, yPosition);
      yPosition += lineHeight * 1.5;
    }

    // Experiência Profissional
    if (data.experienciaProfissional) {
      doc.setFont("helvetica", "bold");
      doc.text("Experiência Profissional", leftMargin, yPosition);
      yPosition += lineHeight;
      doc.setFont("helvetica", "normal");
      doc.text(data.experienciaProfissional, leftMargin, yPosition);
      yPosition += lineHeight * 1.5;
    }

    // Habilidades
    if (data.habilidades) {
      doc.setFont("helvetica", "bold");
      doc.text("Habilidades e Competências", leftMargin, yPosition);
      yPosition += lineHeight;
      doc.setFont("helvetica", "normal");
      doc.text(data.habilidades, leftMargin, yPosition);
      yPosition += lineHeight * 1.5;
    }

    // Cursos
    if (data.cursos) {
      doc.setFont("helvetica", "bold");
      doc.text("Cursos e Certificados", leftMargin, yPosition);
      yPosition += lineHeight;
      doc.setFont("helvetica", "normal");
      doc.text(data.cursos, leftMargin, yPosition);
      yPosition += lineHeight * 1.5;
    }

    // Idiomas
    if (data.idiomas) {
      doc.setFont("helvetica", "bold");
      doc.text("Idiomas", leftMargin, yPosition);
      yPosition += lineHeight;
      doc.setFont("helvetica", "normal");
      doc.text(data.idiomas, leftMargin, yPosition);
      yPosition += lineHeight * 1.5;
    }

    // Projetos
    if (data.projetos) {
      doc.setFont("helvetica", "bold");
      doc.text("Projetos e Realizações", leftMargin, yPosition);
      yPosition += lineHeight;
      doc.setFont("helvetica", "normal");
      doc.text(data.projetos, leftMargin, yPosition);
      yPosition += lineHeight * 1.5;
    }

    // Informações Adicionais
    if (data.informacoesAdicionais) {
      doc.setFont("helvetica", "bold");
      doc.text("Informações Adicionais", leftMargin, yPosition);
      yPosition += lineHeight;
      doc.setFont("helvetica", "normal");
      doc.text(data.informacoesAdicionais, leftMargin, yPosition);
      yPosition += lineHeight * 1.5;
    }

    // Referências
    if (data.referencias) {
      doc.setFont("helvetica", "bold");
      doc.text("Referências", leftMargin, yPosition);
      yPosition += lineHeight;
      doc.setFont("helvetica", "normal");
      doc.text(data.referencias, leftMargin, yPosition);
    }

    doc.save("curriculo.pdf");
    
    toast({
      title: "Sucesso!",
      description: "Seu currículo foi baixado com sucesso",
    });
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Visualização</h2>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handleDownload}
        >
          <Download className="h-4 w-4 mr-2" />
          Baixar PDF
        </Button>
      </div>
      <Card className="flex-1 p-6 overflow-auto backdrop-blur-sm bg-white/80">
        {data && Object.keys(data).length > 0 ? (
          <div className="space-y-6 animate-fade-up">
            {data.nomeCompleto && (
              <h1 className="text-2xl font-bold">{data.nomeCompleto}</h1>
            )}
            
            <div className="space-y-2">
              {data.email && <p className="text-sm">{data.email}</p>}
              {data.telefone && <p className="text-sm">{data.telefone}</p>}
              {data.endereco && <p className="text-sm">{data.endereco}</p>}
              {data.dataNascimento && <p className="text-sm">Data de Nascimento: {data.dataNascimento}</p>}
              {data.nacionalidade && <p className="text-sm">Nacionalidade: {data.nacionalidade}</p>}
              {data.estadoCivil && <p className="text-sm">Estado Civil: {data.estadoCivil}</p>}
            </div>

            {data.redesSociais && (
              <div className="space-y-2">
                <h2 className="text-lg font-semibold">Redes Profissionais</h2>
                <p className="text-sm">{data.redesSociais}</p>
              </div>
            )}

            {data.objetivoProfissional && (
              <div className="space-y-2">
                <h2 className="text-lg font-semibold">Objetivo Profissional</h2>
                <p className="text-sm">{data.objetivoProfissional}</p>
              </div>
            )}

            {data.formacaoAcademica && (
              <div className="space-y-2">
                <h2 className="text-lg font-semibold">Formação Acadêmica</h2>
                <p className="text-sm">{data.formacaoAcademica}</p>
              </div>
            )}

            {data.experienciaProfissional && (
              <div className="space-y-2">
                <h2 className="text-lg font-semibold">Experiência Profissional</h2>
                <p className="text-sm">{data.experienciaProfissional}</p>
              </div>
            )}

            {data.habilidades && (
              <div className="space-y-2">
                <h2 className="text-lg font-semibold">Habilidades e Competências</h2>
                <p className="text-sm">{data.habilidades}</p>
              </div>
            )}

            {data.cursos && (
              <div className="space-y-2">
                <h2 className="text-lg font-semibold">Cursos e Certificados</h2>
                <p className="text-sm">{data.cursos}</p>
              </div>
            )}

            {data.idiomas && (
              <div className="space-y-2">
                <h2 className="text-lg font-semibold">Idiomas</h2>
                <p className="text-sm">{data.idiomas}</p>
              </div>
            )}

            {data.projetos && (
              <div className="space-y-2">
                <h2 className="text-lg font-semibold">Projetos e Realizações</h2>
                <p className="text-sm">{data.projetos}</p>
              </div>
            )}

            {data.informacoesAdicionais && (
              <div className="space-y-2">
                <h2 className="text-lg font-semibold">Informações Adicionais</h2>
                <p className="text-sm">{data.informacoesAdicionais}</p>
              </div>
            )}

            {data.referencias && (
              <div className="space-y-2">
                <h2 className="text-lg font-semibold">Referências</h2>
                <p className="text-sm">{data.referencias}</p>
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