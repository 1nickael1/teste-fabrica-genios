'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { obterFormularioPorId, obterPerguntasPorFormulario, obterRespostasPorFormulario } from '@/lib/mock-data';
import { Formulario, FormularioResposta, Pergunta } from '@/lib/types';
import { formatarData } from '@/lib/utils';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DetalhesFormularioPage() {
  const params = useParams();
  const [formulario, setFormulario] = useState<Formulario | null>(null);
  const [perguntas, setPerguntas] = useState<Pergunta[]>([]);
  const [respostas, setRespostas] = useState<FormularioResposta[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const formularioId = params.id as string;
    
    const formularioData = obterFormularioPorId(formularioId);
    const perguntasData = obterPerguntasPorFormulario(formularioId);
    const respostasData = obterRespostasPorFormulario(formularioId);
    
    setFormulario(formularioData);
    setPerguntas(perguntasData);
    setRespostas(respostasData);
    setLoading(false);
  }, [params.id]);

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
          <p className="text-sm text-gray-500 mt-2">ID: {params.id}</p>
          <Link href="/" className="mt-4 inline-block">
            <Button>Voltar ao Início</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <Button variant="outline">← Voltar</Button>
            </Link>
            <div className="flex gap-2">
              <Link href={`/formularios/editar/${formulario.id}`}>
                <Button variant="outline">Editar Formulário</Button>
              </Link>
              <Link href={`/formularios/responder/${formulario.id}`}>
                <Button>Responder Formulário</Button>
              </Link>
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900">{formulario.titulo}</h1>
          {formulario.descricao && (
            <p className="text-gray-600 mt-2">{formulario.descricao}</p>
          )}
          <div className="text-sm text-gray-500 mt-2">
            Ordem: {formulario.ordem}
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Detalhes do Formulário */}
          <Card>
            <CardHeader>
              <CardTitle>Detalhes do Formulário</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Perguntas ({perguntas.length})</h3>
                {perguntas.length === 0 ? (
                  <div className="text-center py-4 text-gray-500">
                    Nenhuma pergunta encontrada para este formulário.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {perguntas.map((pergunta, index) => (
                      <div key={pergunta.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-gray-500">
                                {index + 1}.
                              </span>
                              <span className="font-medium">{pergunta.titulo}</span>
                              <span className="text-xs text-gray-500">
                                ({pergunta.tipo_pergunta})
                              </span>
                              {pergunta.obrigatoria && (
                                <span className="text-xs text-red-500">*</span>
                              )}
                              {pergunta.sub_pergunta && (
                                <span className="text-xs text-blue-500">(Sub)</span>
                              )}
                            </div>
                            {pergunta.codigo && (
                              <div className="mt-1 text-sm text-gray-600">
                                Código: {pergunta.codigo}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Estatísticas */}
          <Card>
            <CardHeader>
              <CardTitle>Estatísticas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{perguntas.length}</div>
                  <div className="text-sm text-gray-600">Perguntas</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{respostas.length}</div>
                  <div className="text-sm text-gray-600">Respostas</div>
                </div>
              </div>
              
              {respostas.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2">Últimas Respostas</h3>
                  <div className="space-y-2">
                    {respostas.slice(-3).map((resposta) => (
                      <div key={resposta.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="text-sm text-gray-600">
                          Enviado em: {formatarData(resposta.data_envio)}
                        </div>
                        <div className="text-sm text-gray-500">
                          {resposta.respostas.length} respostas
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Respostas Detalhadas */}
        {respostas.length > 0 && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Todas as Respostas</CardTitle>
              <CardDescription>
                Visualize todas as respostas coletadas para este formulário
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {respostas.map((resposta) => (
                  <div key={resposta.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold">
                        Resposta #{resposta.id.slice(-6)}
                      </h4>
                      <span className="text-sm text-gray-500">
                        {formatarData(resposta.data_envio)}
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      {resposta.respostas.map((respostaItem) => {
                        const pergunta = perguntas.find(p => p.id === respostaItem.id_pergunta);
                        return (
                          <div key={respostaItem.id} className="flex justify-between py-2 border-b border-gray-100">
                            <div className="flex-1">
                              <div className="font-medium">{pergunta?.titulo || 'Pergunta não encontrada'}</div>
                              <div className="text-sm text-gray-600">
                                {Array.isArray(respostaItem.valor) 
                                  ? respostaItem.valor.join(', ')
                                  : respostaItem.valor
                                }
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
} 