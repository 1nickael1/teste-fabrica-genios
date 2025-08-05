'use client';

import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { obterOpcoesPorPergunta } from '@/lib/mock-data';
import { OpcaoResposta, Pergunta } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

interface PerguntaInputProps {
  pergunta: Pergunta;
  valor: string | string[] | number;
  onChange: (valor: string | string[] | number) => void;
  erro?: string;
}

export function PerguntaInput({ pergunta, valor, onChange, erro }: PerguntaInputProps) {
  const [opcoes, setOpcoes] = useState<OpcaoResposta[]>([]);
  const [opcoesSelecionadas, setOpcoesSelecionadas] = useState<string[]>(
    Array.isArray(valor) ? valor : []
  );

  // Carregar opções quando o componente montar
  useEffect(() => {
    const opcoesData = obterOpcoesPorPergunta(pergunta.id);
    setOpcoes(opcoesData);
  }, [pergunta.id]);

  const handleCheckboxChange = (opcao: string, checked: boolean) => {
    let novasOpcoes: string[];
    
    if (checked) {
      novasOpcoes = [...opcoesSelecionadas, opcao];
    } else {
      novasOpcoes = opcoesSelecionadas.filter(o => o !== opcao);
    }
    
    setOpcoesSelecionadas(novasOpcoes);
    onChange(novasOpcoes);
  };

  // Usar opções de escolha da pergunta se disponível, senão usar opções do mock
  const opcoesDisponiveis = pergunta.opcoes_escolha && pergunta.opcoes_escolha.length > 0 
    ? pergunta.opcoes_escolha 
    : opcoes.map(o => ({ id: o.id, texto: o.resposta, ordem: o.ordem }));

  const renderInput = () => {
    switch (pergunta.tipo_pergunta) {
      case 'texto_livre':
        return (
          <Input
            value={typeof valor === 'string' ? valor : ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Digite sua resposta..."
            className={cn(erro && "border-red-500")}
          />
        );

      case 'unica_escolha':
        return (
          <div className="space-y-2">
            {opcoesDisponiveis.map((opcao) => (
              <div key={opcao.id} className="flex items-center space-x-2">
                <input
                  type="radio"
                  id={`${pergunta.id}-${opcao.id}`}
                  name={pergunta.id}
                  value={opcao.texto}
                  checked={valor === opcao.texto}
                  onChange={(e) => onChange(e.target.value)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                />
                <Label htmlFor={`${pergunta.id}-${opcao.id}`} className="text-sm font-medium">
                  {opcao.texto}
                </Label>
              </div>
            ))}
          </div>
        );

      case 'multipla_escola':
        return (
          <div className="space-y-2">
            {opcoesDisponiveis.map((opcao) => (
              <div key={opcao.id} className="flex items-center space-x-2">
                <Checkbox
                  id={`${pergunta.id}-${opcao.id}`}
                  checked={opcoesSelecionadas.includes(opcao.texto)}
                  onCheckedChange={(checked) => handleCheckboxChange(opcao.texto, checked as boolean)}
                />
                <Label htmlFor={`${pergunta.id}-${opcao.id}`} className="text-sm font-medium">
                  {opcao.texto}
                </Label>
              </div>
            ))}
          </div>
        );

      case 'Sim_Não':
        return (
          <div className="space-y-2">
            {opcoesDisponiveis.map((opcao) => (
              <div key={opcao.id} className="flex items-center space-x-2">
                <input
                  type="radio"
                  id={`${pergunta.id}-${opcao.id}`}
                  name={pergunta.id}
                  value={opcao.texto}
                  checked={valor === opcao.texto}
                  onChange={(e) => onChange(e.target.value)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                />
                <Label htmlFor={`${pergunta.id}-${opcao.id}`} className="text-sm font-medium">
                  {opcao.texto}
                </Label>
              </div>
            ))}
          </div>
        );

      case 'Inteiro':
        return (
          <Input
            type="number"
            value={typeof valor === 'number' ? valor : ''}
            onChange={(e) => onChange(parseInt(e.target.value) || 0)}
            placeholder="Digite um número inteiro..."
            className={cn(erro && "border-red-500")}
          />
        );

      case 'Numero_com_duas_casas_decimais':
        return (
          <Input
            type="number"
            step="0.01"
            value={typeof valor === 'number' ? valor : ''}
            onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
            placeholder="Digite um número decimal..."
            className={cn(erro && "border-red-500")}
          />
        );

      default:
        return (
          <Input
            value={typeof valor === 'string' ? valor : ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Digite sua resposta..."
            className={cn(erro && "border-red-500")}
          />
        );
    }
  };

  return (
    <div className="space-y-2">
      <Label className="text-base font-medium">
        {pergunta.titulo}
        {pergunta.obrigatoria && <span className="text-red-500 ml-1">*</span>}
        {pergunta.sub_pergunta && <span className="text-blue-500 ml-1">(Sub-pergunta)</span>}
      </Label>
      {pergunta.orientacao_resposta && (
        <p className="text-sm text-gray-600 italic">{pergunta.orientacao_resposta}</p>
      )}
      {renderInput()}
      {erro && (
        <p className="text-sm text-red-500">{erro}</p>
      )}
    </div>
  );
} 