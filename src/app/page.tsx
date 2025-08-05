'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { obterFormularios, obterRespostasPorFormulario, obterPerguntasPorFormulario } from '@/lib/mock-data';
import { Formulario } from '@/lib/types';


export default function HomePage() {
  const [formularios, setFormularios] = useState<Formulario[]>([]);

  useEffect(() => {
    setFormularios(obterFormularios());
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Sistema de Formulários Dinâmicos
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Crie formulários personalizados com condicionalidades e colete respostas de forma eficiente.
          </p>
        </div>

        {/* Botões de ação */}
        <div className="flex justify-center mb-8">
          <Link href="/formularios/criar">
            <Button size="lg" className="mr-4">
              Criar Novo Formulário
            </Button>
          </Link>
        </div>

        {/* Lista de formulários */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">Formulários Disponíveis</h2>
          
          {formularios.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-gray-500 mb-4">Nenhum formulário criado ainda.</p>
                <Link href="/formularios/criar">
                  <Button>Criar Primeiro Formulário</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {formularios.map((formulario) => {
                const respostas = obterRespostasPorFormulario(formulario.id);
                const perguntas = obterPerguntasPorFormulario(formulario.id);
                
                return (
                  <Card key={formulario.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg">{formulario.titulo}</CardTitle>
                      {formulario.descricao && (
                        <CardDescription>{formulario.descricao}</CardDescription>
                      )}
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="text-sm text-gray-600">
                          <p><strong>Perguntas:</strong> {perguntas.length}</p>
                          <p><strong>Respostas:</strong> {respostas.length}</p>
                          <p><strong>Ordem:</strong> {formulario.ordem}</p>
                        </div>
                        
                        <div className="flex space-x-2">
                          <Link href={`/formularios/responder/${formulario.id}`}>
                            <Button size="sm" className="flex-1">
                              Responder
                            </Button>
                          </Link>
                          <Link href={`/formularios/${formulario.id}`}>
                            <Button variant="outline" size="sm">
                              Ver Detalhes
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>

        {/* Funcionalidades */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
            Funcionalidades Principais
          </h2>
          
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Formulários Dinâmicos</h3>
                <p className="text-sm text-gray-600">
                  Crie formulários personalizados com diferentes tipos de perguntas
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Condicionalidades</h3>
                <p className="text-sm text-gray-600">
                  Mostre perguntas baseadas nas respostas anteriores
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">Análise de Dados</h3>
                <p className="text-sm text-gray-600">
                  Visualize e analise as respostas coletadas
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
