import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Condicionalidade, Pergunta } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function gerarId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function avaliarCondicionalidade(
  condicionalidade: Condicionalidade,
  respostas: Record<string, string | string[] | number>,
  perguntas: Pergunta[]
): boolean {
  const resposta = respostas[condicionalidade.id_pergunta_origem];
  if (!resposta) return false;

  // Encontrar a pergunta origem
  const perguntaOrigem = perguntas.find(p => p.id === condicionalidade.id_pergunta_origem);
  if (!perguntaOrigem) return false;

  // Extrair o ID da opção da condicionalidade (formato: "perguntaId-opcaoId")
  const [, opcaoId] = condicionalidade.id_opcao_resposta.split('-');
  
  // Encontrar a opção de resposta correspondente
  let opcaoResposta: string | null = null;
  
  if (perguntaOrigem.opcoes_escolha && perguntaOrigem.opcoes_escolha.length > 0) {
    // Usar opções definidas na pergunta
    const opcao = perguntaOrigem.opcoes_escolha.find(o => o.id === opcaoId);
    opcaoResposta = opcao?.texto || null;
  } else {
    // Fallback para opções mockadas (simplificado)
    opcaoResposta = condicionalidade.id_opcao_resposta;
  }

  if (!opcaoResposta) return false;

  const valor = Array.isArray(resposta) ? resposta[0] : String(resposta);

  switch (condicionalidade.operador) {
    case 'igual':
      return valor === opcaoResposta;
    case 'diferente':
      return valor !== opcaoResposta;
    case 'contem':
      return String(valor).includes(opcaoResposta);
    default:
      return false;
  }
}

export function perguntaDeveSerExibida(
  pergunta: Pergunta,
  perguntas: Pergunta[],
  respostas: Record<string, string | string[] | number>
): boolean {
  // Se não é sub-pergunta, sempre exibe
  if (!pergunta.sub_pergunta) {
    return true;
  }

  // Se não tem condicionalidades, não exibe
  if (!pergunta.condicionalidades || pergunta.condicionalidades.length === 0) {
    return false;
  }

  // Verificar se pelo menos uma condicionalidade é verdadeira
  return pergunta.condicionalidades.some(condicionalidade => 
    avaliarCondicionalidade(condicionalidade, respostas, perguntas)
  );
}

export function validarFormulario(
  perguntas: Pergunta[],
  respostas: Record<string, string | string[] | number>
): { valido: boolean; erros: string[] } {
  const erros: string[] = [];

  perguntas.forEach((pergunta) => {
    if (pergunta.obrigatoria && perguntaDeveSerExibida(pergunta, perguntas, respostas)) {
      const resposta = respostas[pergunta.id];
      if (!resposta || (Array.isArray(resposta) && resposta.length === 0)) {
        erros.push(`Campo "${pergunta.titulo}" é obrigatório`);
      }
    }
  });

  return {
    valido: erros.length === 0,
    erros
  };
}

export function formatarData(data: Date | string): string {
  // Se for string, converter para Date
  const dataObj = typeof data === 'string' ? new Date(data) : data;
  
  // Verificar se a data é válida
  if (isNaN(dataObj.getTime())) {
    return 'Data inválida';
  }
  
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(dataObj);
}

export function obterTipoPerguntaLabel(tipo: string): string {
  const tipos: Record<string, string> = {
    'Sim_Não': 'Sim/Não',
    'multipla_escola': 'Múltipla Escolha',
    'unica_escolha': 'Escolha Única',
    'texto_livre': 'Texto Livre',
    'Inteiro': 'Número Inteiro',
    'Numero_com_duas_casas_decimais': 'Número Decimal'
  };
  
  return tipos[tipo] || tipo;
}
