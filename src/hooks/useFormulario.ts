import { obterFormularioPorId, obterOpcoesPorPergunta, obterPerguntasPorFormulario, salvarResposta } from '@/lib/mock-data';
import { Formulario, FormularioResposta, OpcaoResposta, Pergunta, Resposta } from '@/lib/types';
import { perguntaDeveSerExibida, validarFormulario } from '@/lib/utils';
import { useEffect, useState } from 'react';

export function useFormulario(formularioId?: string) {
  const [formulario, setFormulario] = useState<Formulario | null>(null);
  const [perguntas, setPerguntas] = useState<Pergunta[]>([]);
  const [opcoesResposta, setOpcoesResposta] = useState<OpcaoResposta[]>([]);
  const [respostas, setRespostas] = useState<Record<string, string | string[] | number>>({});
  const [erros, setErros] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (formularioId) {
      carregarFormulario(formularioId);
    }
  }, [formularioId]);

  const carregarFormulario = async (id: string) => {
    setLoading(true);
    try {
      const formularioData = obterFormularioPorId(id);
      const perguntasData = obterPerguntasPorFormulario(id);
      const opcoesData = obterOpcoesPorPergunta(''); // Carregar todas as opções
      
      setFormulario(formularioData);
      setPerguntas(perguntasData);
      setOpcoesResposta(opcoesData);
    } catch (error) {
      console.error('Erro ao carregar formulário:', error);
    } finally {
      setLoading(false);
    }
  };

  const atualizarResposta = (perguntaId: string, valor: string | string[] | number) => {
    setRespostas(prev => ({
      ...prev,
      [perguntaId]: valor
    }));
  };

  const validarRespostas = () => {
    if (!formulario || perguntas.length === 0) return { valido: false, erros: ['Formulário não encontrado'] };
    
    const resultado = validarFormulario(perguntas, respostas);
    setErros(resultado.erros);
    return resultado;
  };

  const enviarFormulario = async () => {
    const validacao = validarRespostas();
    
    if (!validacao.valido) {
      return false;
    }

    if (!formulario) return false;

    try {
      const respostasArray: Resposta[] = Object.entries(respostas).map(([perguntaId, valor]) => ({
        id: Math.random().toString(36).substr(2, 9),
        id_formulario: formulario.id,
        id_pergunta: perguntaId,
        valor,
        data_resposta: new Date()
      }));

      const formularioResposta: FormularioResposta = {
        id: Math.random().toString(36).substr(2, 9),
        id_formulario: formulario.id,
        respostas: respostasArray,
        data_envio: new Date()
      };

      salvarResposta(formularioResposta);
      return true;
    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      return false;
    }
  };

  const perguntasVisiveis = perguntas.filter(pergunta => 
    perguntaDeveSerExibida(pergunta, perguntas, respostas)
  );

  return {
    formulario,
    perguntas,
    opcoesResposta,
    respostas,
    erros,
    loading,
    perguntasVisiveis,
    atualizarResposta,
    validarRespostas,
    enviarFormulario,
    carregarFormulario
  };
} 