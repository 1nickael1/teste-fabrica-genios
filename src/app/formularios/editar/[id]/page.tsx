'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { obterFormularioPorId, obterPerguntasPorFormulario, salvarFormulario, salvarPerguntas } from '@/lib/mock-data';
import { Formulario, Pergunta } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FormularioBuilder } from '@/components/formulario/FormularioBuilder';

export default function EditarFormularioPage() {
  const params = useParams();
  const router = useRouter();
  const [formulario, setFormulario] = useState<Formulario | null>(null);
  const [perguntas, setPerguntas] = useState<Pergunta[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const formularioId = params.id as string;
    
    const formularioData = obterFormularioPorId(formularioId);
    const perguntasData = obterPerguntasPorFormulario(formularioId);
    
    if (!formularioData) {
      alert('Formulário não encontrado!');
      router.push('/');
      return;
    }
    
    setFormulario(formularioData);
    setPerguntas(perguntasData);
    setLoading(false);
  }, [params.id, router]);

  const handleSalvar = (formularioEditado: Formulario, perguntasEditadas: Pergunta[]) => {
    try {
      // Atualizar o formulário
      salvarFormulario(formularioEditado);
      
      // Atualizar as perguntas
      salvarPerguntas(perguntasEditadas);
      
      alert('Formulário atualizado com sucesso!');
      router.push(`/formularios/${formularioEditado.id}`);
    } catch (error) {
      console.error('Erro ao salvar formulário:', error);
      alert('Erro ao salvar formulário. Tente novamente.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!formulario) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900">Formulário não encontrado</h2>
          <p className="text-gray-600 mt-2">O formulário solicitado não existe.</p>
          <Button onClick={() => router.push('/')} className="mt-4">
            Voltar ao Início
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Button 
              variant="outline" 
              onClick={() => router.push(`/formularios/${formulario.id}`)}
            >
              ← Voltar aos Detalhes
            </Button>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Editar Formulário</CardTitle>
              <CardDescription>
                Modifique as informações do formulário e suas perguntas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h3 className="font-semibold mb-2">Formulário Atual</h3>
                  <div className="space-y-2 text-sm">
                    <div><strong>Título:</strong> {formulario.titulo}</div>
                    <div><strong>Descrição:</strong> {formulario.descricao}</div>
                    <div><strong>Ordem:</strong> {formulario.ordem}</div>
                    <div><strong>Perguntas:</strong> {perguntas.length}</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Ações</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div>• Edite o título e descrição do formulário</div>
                    <div>• Adicione, edite ou remova perguntas</div>
                    <div>• Configure condicionalidades</div>
                    <div>• Defina opções de escolha</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Formulário Builder */}
        <FormularioBuilder 
          formularioInicial={formulario}
          perguntasIniciais={perguntas}
          onSalvar={handleSalvar}
          modoEdicao={true}
        />
      </div>
    </div>
  );
} 