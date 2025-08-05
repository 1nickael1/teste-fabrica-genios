export interface Formulario {
  id: string;
  titulo: string;
  descricao: string;
  ordem: number;
}

export interface OpcaoEscolha {
  id: string;
  texto: string;
  ordem: number;
}

export interface Pergunta {
  id: string;
  id_formulario: string;
  titulo: string;
  codigo?: string;
  orientacao_resposta?: string;
  ordem: number;
  obrigatoria: boolean;
  sub_pergunta: boolean;
  tipo_pergunta: 'Sim_Não' | 'multipla_escola' | 'unica_escolha' | 'texto_livre' | 'Inteiro' | 'Numero_com_duas_casas_decimais';
  condicionalidades?: Condicionalidade[];
  opcoes_escolha?: OpcaoEscolha[];
}

export interface OpcaoResposta {
  id: string;
  id_pergunta: string;
  resposta: string;
  ordem: number;
  resposta_aberta: boolean;
}

export interface OpcaoRespostaPergunta {
  id: string;
  id_opcao_resposta: string;
  id_pergunta: string;
}

export interface Condicionalidade {
  id: string;
  id_pergunta_origem: string;
  id_opcao_resposta: string;
  operador: 'igual' | 'diferente' | 'contem';
}

export interface Resposta {
  id: string;
  id_formulario: string;
  id_pergunta: string;
  valor: string | string[] | number;
  data_resposta: Date;
}

export interface FormularioResposta {
  id: string;
  id_formulario: string;
  respostas: Resposta[];
  data_envio: Date;
}

export type TipoPergunta = 'Sim_Não' | 'multipla_escola' | 'unica_escolha' | 'texto_livre' | 'Inteiro' | 'Numero_com_duas_casas_decimais'; 