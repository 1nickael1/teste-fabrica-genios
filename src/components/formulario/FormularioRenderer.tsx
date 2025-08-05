'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useFormulario } from '@/hooks/useFormulario';
import { PerguntaInput } from './PerguntaInput';


interface FormularioRendererProps {
  formularioId: string;
  onEnviado?: () => void;
}

export function FormularioRenderer({ formularioId, onEnviado }: FormularioRendererProps) {
  const {
    formulario,
    respostas,
    erros,
    loading,
    perguntasVisiveis,
    atualizarResposta,
    enviarFormulario
  } = useFormulario(formularioId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const sucesso = await enviarFormulario();
    if (sucesso && onEnviado) {
      onEnviado();
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Carregando formulário...</p>
        </div>
      </div>
    );
  }

  if (!formulario) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900">Formulário não encontrado</h2>
          <p className="text-gray-600 mt-2">O formulário solicitado não existe ou foi removido.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">{formulario.titulo}</CardTitle>
          {formulario.descricao && (
            <CardDescription className="text-base">
              {formulario.descricao}
            </CardDescription>
          )}
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {erros.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-md p-4">
                <h3 className="text-sm font-medium text-red-800">Erros encontrados:</h3>
                <ul className="mt-2 text-sm text-red-700">
                  {erros.map((erro, index) => (
                    <li key={index}>• {erro}</li>
                  ))}
                </ul>
              </div>
            )}

            {perguntasVisiveis.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">Nenhuma pergunta disponível para exibição.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {perguntasVisiveis.map((pergunta) => (
                  <div key={pergunta.id} className="p-4 border border-gray-200 rounded-lg">
                    <PerguntaInput
                      pergunta={pergunta}
                      valor={respostas[pergunta.id]}
                      onChange={(valor) => atualizarResposta(pergunta.id, valor)}
                      erro={erros.find(erro => erro.includes(pergunta.titulo))}
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end pt-6">
              <Button type="submit" className="px-8">
                Enviar Formulário
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
} 