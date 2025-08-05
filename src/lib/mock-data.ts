import { Formulario, FormularioResposta, OpcaoResposta, Pergunta } from './types';

// Dados mockados para formulários
export const formulariosMock: Formulario[] = [
  {
    id: '1',
    titulo: 'Formulário de Cadastro',
    descricao: 'Formulário para cadastro de novos usuários',
    ordem: 1
  },
  {
    id: '2',
    titulo: 'Pesquisa de Satisfação',
    descricao: 'Avalie sua experiência conosco',
    ordem: 2
  }
];

// Dados mockados para perguntas
export const perguntasMock: Pergunta[] = [
  {
    id: '1',
    id_formulario: '1',
    titulo: 'Nome completo',
    codigo: 'NOME',
    orientacao_resposta: 'Digite seu nome completo como aparece em documentos oficiais',
    ordem: 1,
    obrigatoria: true,
    sub_pergunta: false,
    tipo_pergunta: 'texto_livre'
  },
  {
    id: '2',
    id_formulario: '1',
    titulo: 'Email',
    codigo: 'EMAIL',
    orientacao_resposta: 'Digite um email válido que você acessa regularmente',
    ordem: 2,
    obrigatoria: true,
    sub_pergunta: false,
    tipo_pergunta: 'texto_livre'
  },
  {
    id: '3',
    id_formulario: '1',
    titulo: 'Tipo de conta',
    codigo: 'TIPO_CONTA',
    orientacao_resposta: 'Selecione o tipo de conta que melhor representa sua situação',
    ordem: 3,
    obrigatoria: true,
    sub_pergunta: false,
    tipo_pergunta: 'unica_escolha',
    opcoes_escolha: [
      {
        id: '1',
        texto: 'Pessoa Física',
        ordem: 1
      },
      {
        id: '2',
        texto: 'Pessoa Jurídica',
        ordem: 2
      }
    ]
  },
  {
    id: '4',
    id_formulario: '1',
    titulo: 'CNPJ',
    codigo: 'CNPJ',
    orientacao_resposta: 'Digite apenas os números do CNPJ (14 dígitos)',
    ordem: 4,
    obrigatoria: true,
    sub_pergunta: true,
    tipo_pergunta: 'texto_livre',
    condicionalidades: [
      {
        id: '1',
        id_pergunta_origem: '3',
        id_opcao_resposta: '3-2', // Tipo de conta - Pessoa Jurídica
        operador: 'igual'
      }
    ]
  },
  {
    id: '5',
    id_formulario: '1',
    titulo: 'CPF',
    codigo: 'CPF',
    orientacao_resposta: 'Digite apenas os números do CPF (11 dígitos)',
    ordem: 5,
    obrigatoria: true,
    sub_pergunta: true,
    tipo_pergunta: 'texto_livre',
    condicionalidades: [
      {
        id: '2',
        id_pergunta_origem: '3',
        id_opcao_resposta: '3-1', // Tipo de conta - Pessoa Física
        operador: 'igual'
      }
    ]
  },
  {
    id: '6',
    id_formulario: '1',
    titulo: 'Interesses',
    codigo: 'INTERESSES',
    orientacao_resposta: 'Selecione todas as áreas que te interessam',
    ordem: 6,
    obrigatoria: false,
    sub_pergunta: false,
    tipo_pergunta: 'multipla_escola',
    opcoes_escolha: [
      {
        id: '3',
        texto: 'Tecnologia',
        ordem: 1
      },
      {
        id: '4',
        texto: 'Saúde',
        ordem: 2
      },
      {
        id: '5',
        texto: 'Educação',
        ordem: 3
      },
      {
        id: '6',
        texto: 'Finanças',
        ordem: 4
      }
    ]
  },
  {
    id: '7',
    id_formulario: '2',
    titulo: 'Como você conheceu nossos serviços?',
    codigo: 'CONHECIMENTO',
    orientacao_resposta: 'Selecione a opção que melhor descreve como você descobriu nossos serviços',
    ordem: 1,
    obrigatoria: true,
    sub_pergunta: false,
    tipo_pergunta: 'unica_escolha',
    opcoes_escolha: [
      {
        id: '7',
        texto: 'Redes Sociais',
        ordem: 1
      },
      {
        id: '8',
        texto: 'Indicação',
        ordem: 2
      },
      {
        id: '9',
        texto: 'Busca na Internet',
        ordem: 3
      },
      {
        id: '10',
        texto: 'Outros',
        ordem: 4
      }
    ]
  },
  {
    id: '8',
    id_formulario: '2',
    titulo: 'Qual sua faixa etária?',
    codigo: 'IDADE',
    orientacao_resposta: 'Selecione a faixa etária que corresponde à sua idade atual',
    ordem: 2,
    obrigatoria: true,
    sub_pergunta: false,
    tipo_pergunta: 'unica_escolha',
    opcoes_escolha: [
      {
        id: '11',
        texto: '18-25',
        ordem: 1
      },
      {
        id: '12',
        texto: '26-35',
        ordem: 2
      },
      {
        id: '13',
        texto: '36-45',
        ordem: 3
      },
      {
        id: '14',
        texto: '46-55',
        ordem: 4
      },
      {
        id: '15',
        texto: '55+',
        ordem: 5
      }
    ]
  },
  {
    id: '9',
    id_formulario: '2',
    titulo: 'Você recomendaria nossos serviços?',
    codigo: 'RECOMENDACAO',
    orientacao_resposta: 'Sua opinião é muito importante para nós. Seja sincero em sua resposta',
    ordem: 3,
    obrigatoria: true,
    sub_pergunta: false,
    tipo_pergunta: 'Sim_Não',
    opcoes_escolha: [
      {
        id: '16',
        texto: 'Sim',
        ordem: 1
      },
      {
        id: '17',
        texto: 'Não',
        ordem: 2
      }
    ]
  },
  {
    id: '10',
    id_formulario: '2',
    titulo: 'Por que você não recomendaria?',
    codigo: 'JUSTIFICATIVA',
    orientacao_resposta: 'Conte-nos o que podemos melhorar. Sua opinião nos ajudará a crescer',
    ordem: 4,
    obrigatoria: false,
    sub_pergunta: true,
    tipo_pergunta: 'texto_livre',
    condicionalidades: [
      {
        id: '3',
        id_pergunta_origem: '9',
        id_opcao_resposta: '9-17', // Você recomendaria - Não
        operador: 'igual'
      }
    ]
  }
];

// Dados mockados para opções de resposta
export const opcoesRespostaMock: OpcaoResposta[] = [
  // Opções para Tipo de Conta
  {
    id: '1',
    id_pergunta: '3',
    resposta: 'Pessoa Física',
    ordem: 1,
    resposta_aberta: false
  },
  {
    id: '2',
    id_pergunta: '3',
    resposta: 'Pessoa Jurídica',
    ordem: 2,
    resposta_aberta: false
  },
  // Opções para Interesses
  {
    id: '3',
    id_pergunta: '5',
    resposta: 'Tecnologia',
    ordem: 1,
    resposta_aberta: false
  },
  {
    id: '4',
    id_pergunta: '5',
    resposta: 'Saúde',
    ordem: 2,
    resposta_aberta: false
  },
  {
    id: '5',
    id_pergunta: '5',
    resposta: 'Educação',
    ordem: 3,
    resposta_aberta: false
  },
  {
    id: '6',
    id_pergunta: '5',
    resposta: 'Finanças',
    ordem: 4,
    resposta_aberta: false
  },
  // Opções para Como Conheceu
  {
    id: '7',
    id_pergunta: '6',
    resposta: 'Redes Sociais',
    ordem: 1,
    resposta_aberta: false
  },
  {
    id: '8',
    id_pergunta: '6',
    resposta: 'Indicação',
    ordem: 2,
    resposta_aberta: false
  },
  {
    id: '9',
    id_pergunta: '6',
    resposta: 'Busca na Internet',
    ordem: 3,
    resposta_aberta: false
  },
  {
    id: '10',
    id_pergunta: '6',
    resposta: 'Outros',
    ordem: 4,
    resposta_aberta: true
  },
  // Opções para Faixa Etária
  {
    id: '11',
    id_pergunta: '7',
    resposta: '18-25',
    ordem: 1,
    resposta_aberta: false
  },
  {
    id: '12',
    id_pergunta: '7',
    resposta: '26-35',
    ordem: 2,
    resposta_aberta: false
  },
  {
    id: '13',
    id_pergunta: '7',
    resposta: '36-45',
    ordem: 3,
    resposta_aberta: false
  },
  {
    id: '14',
    id_pergunta: '7',
    resposta: '46-55',
    ordem: 4,
    resposta_aberta: false
  },
  {
    id: '15',
    id_pergunta: '7',
    resposta: '55+',
    ordem: 5,
    resposta_aberta: false
  },
  // Opções para Sim/Não
  {
    id: '16',
    id_pergunta: '8',
    resposta: 'Sim',
    ordem: 1,
    resposta_aberta: false
  },
  {
    id: '17',
    id_pergunta: '8',
    resposta: 'Não',
    ordem: 2,
    resposta_aberta: false
  }
];

// Dados mockados para respostas
export const respostasMock: FormularioResposta[] = [
  {
    id: '1',
    id_formulario: '1',
    respostas: [
      {
        id: '1',
        id_formulario: '1',
        id_pergunta: '1',
        valor: 'João Silva',
        data_resposta: new Date('2024-01-15')
      },
      {
        id: '2',
        id_formulario: '1',
        id_pergunta: '2',
        valor: 'joao@email.com',
        data_resposta: new Date('2024-01-15')
      },
      {
        id: '3',
        id_formulario: '1',
        id_pergunta: '3',
        valor: 'Pessoa Física',
        data_resposta: new Date('2024-01-15')
      },
      {
        id: '5',
        id_formulario: '1',
        id_pergunta: '5',
        valor: ['999.999.999-99'],
        data_resposta: new Date('2024-01-15')
      }
    ],
    data_envio: new Date('2024-01-15')
  }
];

// Funções para gerenciar dados mockados
export function salvarFormulario(formulario: Formulario): void {
  const formularios = JSON.parse(localStorage.getItem('formularios') || '[]');
  const index = formularios.findIndex((f: Formulario) => f.id === formulario.id);
  
  if (index >= 0) {
    formularios[index] = formulario;
  } else {
    formularios.push(formulario);
  }
  
  localStorage.setItem('formularios', JSON.stringify(formularios));
}

export function salvarPerguntas(perguntas: Pergunta[]): void {
  const perguntasExistentes = JSON.parse(localStorage.getItem('perguntas') || '[]');
  
  // Para cada pergunta, verificar se já existe e atualizar ou adicionar
  perguntas.forEach(pergunta => {
    const index = perguntasExistentes.findIndex((p: Pergunta) => p.id === pergunta.id);
    if (index >= 0) {
      perguntasExistentes[index] = pergunta;
    } else {
      perguntasExistentes.push(pergunta);
    }
  });
  
  localStorage.setItem('perguntas', JSON.stringify(perguntasExistentes));
}

export function obterFormularios(): Formulario[] {
  const formularios = localStorage.getItem('formularios');
  if (formularios) {
    const dados = JSON.parse(formularios);
    return dados.sort((a: Formulario, b: Formulario) => a.ordem - b.ordem);
  }
  
  // Se não há dados salvos, usar mock inicial
  localStorage.setItem('formularios', JSON.stringify(formulariosMock));
  return formulariosMock.sort((a, b) => a.ordem - b.ordem);
}

export function obterFormularioPorId(id: string): Formulario | null {
  const formularios = obterFormularios();
  return formularios.find(f => f.id === id) || null;
}

export function obterPerguntasPorFormulario(idFormulario: string): Pergunta[] {
  const perguntas = localStorage.getItem('perguntas');
  if (perguntas) {
    const dados = JSON.parse(perguntas);
    return dados.filter((p: Pergunta) => p.id_formulario === idFormulario)
      .sort((a: Pergunta, b: Pergunta) => a.ordem - b.ordem);
  }
  
  // Se não há dados salvos, usar mock inicial
  localStorage.setItem('perguntas', JSON.stringify(perguntasMock));
  return perguntasMock.filter(p => p.id_formulario === idFormulario)
    .sort((a, b) => a.ordem - b.ordem);
}

export function obterOpcoesPorPergunta(idPergunta: string): OpcaoResposta[] {
  const opcoes = localStorage.getItem('opcoes_resposta');
  if (opcoes) {
    const dados = JSON.parse(opcoes);
    return dados.filter((o: OpcaoResposta) => o.id_pergunta === idPergunta)
      .sort((a: OpcaoResposta, b: OpcaoResposta) => a.ordem - b.ordem);
  }
  
  // Se não há dados salvos, usar mock inicial
  localStorage.setItem('opcoes_resposta', JSON.stringify(opcoesRespostaMock));
  return opcoesRespostaMock.filter(o => o.id_pergunta === idPergunta)
    .sort((a, b) => a.ordem - b.ordem);
}

export function salvarResposta(resposta: FormularioResposta): void {
  const respostas = JSON.parse(localStorage.getItem('respostas') || '[]');
  respostas.push(resposta);
  localStorage.setItem('respostas', JSON.stringify(respostas));
}

export function obterRespostas(): FormularioResposta[] {
  const respostas = localStorage.getItem('respostas');
  if (respostas) {
    const dados = JSON.parse(respostas);
    return dados.map((resposta: { data_envio: string; respostas: { data_resposta: string; [key: string]: unknown }[]; [key: string]: unknown }) => ({
      ...resposta,
      data_envio: new Date(resposta.data_envio),
      respostas: resposta.respostas.map((r) => ({
        ...r,
        data_resposta: new Date(r.data_resposta)
      }))
    }));
  }
  
  // Se não há dados salvos, usar mock inicial
  localStorage.setItem('respostas', JSON.stringify(respostasMock));
  return respostasMock;
}

export function obterRespostasPorFormulario(formularioId: string): FormularioResposta[] {
  const respostas = obterRespostas();
  return respostas.filter(r => r.id_formulario === formularioId);
} 