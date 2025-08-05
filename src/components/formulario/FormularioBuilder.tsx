'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Condicionalidade, Formulario, Pergunta, TipoPergunta } from '@/lib/types';
import { gerarId } from '@/lib/utils';
import { useState } from 'react';

interface FormularioBuilderProps {
  onSalvar: (formulario: Formulario, perguntas: Pergunta[]) => void;
  formularioInicial?: Formulario;
  perguntasIniciais?: Pergunta[];
  modoEdicao?: boolean;
}

interface OpcaoEscolha {
  id: string;
  texto: string;
  ordem: number;
}

export function FormularioBuilder({ onSalvar, formularioInicial, perguntasIniciais = [], modoEdicao = false }: FormularioBuilderProps) {
  const [formulario, setFormulario] = useState<Formulario>(
    formularioInicial || {
      id: gerarId(),
      titulo: '',
      descricao: '',
      ordem: 1
    }
  );

  const [perguntas, setPerguntas] = useState<Pergunta[]>(perguntasIniciais);
  const [perguntaAtual, setPerguntaAtual] = useState<Pergunta>({
    id: gerarId(),
    id_formulario: formulario.id,
    titulo: '',
    codigo: '',
    orientacao_resposta: '',
    ordem: 1,
    obrigatoria: false,
    sub_pergunta: false,
    tipo_pergunta: 'texto_livre',
    condicionalidades: []
  });

  const [opcoesEscolha, setOpcoesEscolha] = useState<OpcaoEscolha[]>([]);
  const [mostrarDialog, setMostrarDialog] = useState(false);
  const [editandoPergunta, setEditandoPergunta] = useState<Pergunta | null>(null);
  const [mostrarDialogEdicao, setMostrarDialogEdicao] = useState(false);

  const tiposPergunta: { value: TipoPergunta; label: string }[] = [
    { value: 'texto_livre', label: 'Texto Livre' },
    { value: 'unica_escolha', label: 'Escolha Única' },
    { value: 'multipla_escola', label: 'Múltipla Escolha' },
    { value: 'Sim_Não', label: 'Sim/Não' },
    { value: 'Inteiro', label: 'Número Inteiro' },
    { value: 'Numero_com_duas_casas_decimais', label: 'Número Decimal' }
  ];

  const adicionarOpcaoEscolha = () => {
    const novaOpcao: OpcaoEscolha = {
      id: gerarId(),
      texto: '',
      ordem: opcoesEscolha.length + 1
    };
    setOpcoesEscolha(prev => [...prev, novaOpcao]);
  };

  const removerOpcaoEscolha = (id: string) => {
    setOpcoesEscolha(prev => prev.filter(o => o.id !== id));
  };

  const atualizarOpcaoEscolha = (id: string, texto: string) => {
    setOpcoesEscolha(prev => 
      prev.map(o => o.id === id ? { ...o, texto } : o)
    );
  };

  const adicionarPergunta = () => {
    const novaPergunta = {
      ...perguntaAtual,
      id: gerarId(),
      id_formulario: formulario.id,
      ordem: perguntas.length + 1,
      opcoes_escolha: opcoesEscolha.length > 0 ? opcoesEscolha : undefined
    };

    setPerguntas(prev => [...prev, novaPergunta]);

    setPerguntaAtual({
      id: gerarId(),
      id_formulario: formulario.id,
      titulo: '',
      codigo: '',
      orientacao_resposta: '',
      ordem: 1,
      obrigatoria: false,
      sub_pergunta: false,
      tipo_pergunta: 'texto_livre',
      condicionalidades: []
    });
    setOpcoesEscolha([]);
    setMostrarDialog(false);
  };

  const removerPergunta = (id: string) => {
    setPerguntas(prev => prev.filter(p => p.id !== id));
  };

  const adicionarCondicionalidade = () => {
    const novaCondicionalidade: Condicionalidade = {
      id: gerarId(),
      id_pergunta_origem: '',
      id_opcao_resposta: '',
      operador: 'igual'
    };

    setPerguntaAtual(prev => ({
      ...prev,
      condicionalidades: [...(prev.condicionalidades || []), novaCondicionalidade]
    }));
  };

  const removerCondicionalidade = (id: string) => {
    setPerguntaAtual(prev => ({
      ...prev,
      condicionalidades: prev.condicionalidades?.filter(c => c.id !== id) || []
    }));
  };

  const atualizarCondicionalidade = (id: string, campo: keyof Condicionalidade, valor: string) => {
    setPerguntaAtual(prev => ({
      ...prev,
      condicionalidades: prev.condicionalidades?.map(c => 
        c.id === id ? { ...c, [campo]: valor } : c
      ) || []
    }));
  };

  const editarPergunta = (pergunta: Pergunta) => {
    setEditandoPergunta(pergunta);
    setPerguntaAtual({
      ...pergunta,
      condicionalidades: pergunta.condicionalidades || []
    });
    setOpcoesEscolha(pergunta.opcoes_escolha || []);
    setMostrarDialogEdicao(true);
  };

  const salvarEdicaoPergunta = () => {
    if (!editandoPergunta) return;

    const perguntaAtualizada = {
      ...editandoPergunta,
      ...perguntaAtual,
      opcoes_escolha: opcoesEscolha.length > 0 ? opcoesEscolha : undefined
    };

    setPerguntas(prev => 
      prev.map(p => p.id === editandoPergunta.id ? perguntaAtualizada : p)
    );

    setEditandoPergunta(null);
    setMostrarDialogEdicao(false);
    setPerguntaAtual({
      id: gerarId(),
      id_formulario: formulario.id,
      titulo: '',
      codigo: '',
      orientacao_resposta: '',
      ordem: 1,
      obrigatoria: false,
      sub_pergunta: false,
      tipo_pergunta: 'texto_livre',
      condicionalidades: []
    });
    setOpcoesEscolha([]);
  };

  const handleSalvar = () => {
    onSalvar(formulario, perguntas);
  };

  return (
    <div className="space-y-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle>Informações do Formulário</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="titulo">Título do Formulário *</Label>
              <Input
                id="titulo"
                value={formulario.titulo}
                onChange={(e) => setFormulario(prev => ({ ...prev, titulo: e.target.value }))}
                placeholder="Digite o título do formulário"
              />
            </div>
            <div>
              <Label htmlFor="ordem">Ordem</Label>
              <Input
                id="ordem"
                type="number"
                value={formulario.ordem}
                onChange={(e) => setFormulario(prev => ({ ...prev, ordem: parseInt(e.target.value) || 1 }))}
              />
            </div>
          </div>
          <div>
            <Label htmlFor="descricao">Descrição</Label>
            <Textarea
              id="descricao"
              value={formulario.descricao}
              onChange={(e) => setFormulario(prev => ({ ...prev, descricao: e.target.value }))}
              placeholder="Digite a descrição do formulário"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Perguntas do Formulário</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Perguntas ({perguntas.length})</h3>
              <p className="text-sm text-gray-600">Adicione perguntas ao seu formulário</p>
            </div>

            {/* Modal de Criação de Pergunta */}
            <Dialog open={mostrarDialog} onOpenChange={setMostrarDialog}>
              <DialogTrigger asChild>
                <Button>Adicionar Pergunta</Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Adicionar Nova Pergunta</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  {/* Campos básicos */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label htmlFor="titulo">Título da Pergunta *</Label>
                      <Input
                        id="titulo"
                        value={perguntaAtual.titulo}
                        onChange={(e) => setPerguntaAtual(prev => ({ ...prev, titulo: e.target.value }))}
                        placeholder="Digite o título da pergunta"
                      />
                    </div>
                    <div>
                      <Label htmlFor="codigo">Código</Label>
                      <Input
                        id="codigo"
                        value={perguntaAtual.codigo}
                        onChange={(e) => setPerguntaAtual(prev => ({ ...prev, codigo: e.target.value }))}
                        placeholder="Código da pergunta"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    <div>
                      <Label htmlFor="tipo">Tipo de Pergunta</Label>
                      <Select
                        value={perguntaAtual.tipo_pergunta}
                        onValueChange={(value: TipoPergunta) => {
                          setPerguntaAtual(prev => ({ ...prev, tipo_pergunta: value }));
                          if (!['unica_escolha', 'multipla_escola', 'Sim_Não'].includes(value)) {
                            setOpcoesEscolha([]);
                          }
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {tiposPergunta.map((tipo) => (
                            <SelectItem key={tipo.value} value={tipo.value}>
                              {tipo.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="orientacao">Orientação/Explicação</Label>
                      <Input
                        id="orientacao"
                        value={perguntaAtual.orientacao_resposta}
                        onChange={(e) => setPerguntaAtual(prev => ({ ...prev, orientacao_resposta: e.target.value }))}
                        placeholder="Digite uma explicação ou dica para responder..."
                      />
                    </div>
                    <div>
                      <Label htmlFor="ordem">Ordem</Label>
                      <Input
                        id="ordem"
                        type="number"
                        value={perguntaAtual.ordem}
                        onChange={(e) => setPerguntaAtual(prev => ({ ...prev, ordem: parseInt(e.target.value) || 1 }))}
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="obrigatoria"
                      checked={perguntaAtual.obrigatoria}
                      onCheckedChange={(checked) => setPerguntaAtual(prev => ({ ...prev, obrigatoria: checked as boolean }))}
                    />
                    <Label htmlFor="obrigatoria">Pergunta obrigatória</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="sub-pergunta"
                      checked={perguntaAtual.sub_pergunta}
                      onCheckedChange={(checked) => setPerguntaAtual(prev => ({ ...prev, sub_pergunta: checked as boolean }))}
                    />
                    <Label htmlFor="sub-pergunta">Sub-pergunta (condicional)</Label>
                  </div>

                  {/* Opções de Escolha */}
                  {['unica_escolha', 'multipla_escola', 'Sim_Não'].includes(perguntaAtual.tipo_pergunta) && (
                    <div className="space-y-3">
                      <Label>Opções de Escolha</Label>
                      {opcoesEscolha.map((opcao, index) => (
                        <div key={opcao.id} className="flex items-center gap-2">
                          <Input
                            value={opcao.texto}
                            onChange={(e) => atualizarOpcaoEscolha(opcao.id, e.target.value)}
                            placeholder={`Opção ${index + 1}`}
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removerOpcaoEscolha(opcao.id)}
                          >
                            Remover
                          </Button>
                        </div>
                      ))}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={adicionarOpcaoEscolha}
                      >
                        Adicionar Opção
                      </Button>
                    </div>
                  )}

                  {/* Condicionalidades */}
                  {perguntaAtual.sub_pergunta && (
                    <div className="space-y-3">
                      <Label>Condicionalidades</Label>
                      {perguntaAtual.condicionalidades?.map((condicionalidade) => (
                        <div key={condicionalidade.id} className="p-3 border rounded space-y-3">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 justify-between">
                            <div>
                              <Label className="text-xs text-gray-600 mb-1 block">Pergunta Origem</Label>
                              <Select
                                value={condicionalidade.id_pergunta_origem}
                                onValueChange={(value) => atualizarCondicionalidade(condicionalidade.id, 'id_pergunta_origem', value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Selecione a pergunta" />
                                </SelectTrigger>
                                <SelectContent>
                                  {perguntas
                                    .filter(p => p.id !== perguntaAtual.id && !p.sub_pergunta)
                                    .map((p) => (
                                      <SelectItem key={p.id} value={p.id}>
                                        {p.titulo}
                                      </SelectItem>
                                    ))}
                                </SelectContent>
                              </Select>
                            </div>

                            <div>
                              <Label className="text-xs text-gray-600 mb-1 block">Operador</Label>
                              <Select
                                value={condicionalidade.operador}
                                onValueChange={(value) => atualizarCondicionalidade(condicionalidade.id, 'operador', value)}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="igual">Igual</SelectItem>
                                  <SelectItem value="diferente">Diferente</SelectItem>
                                  <SelectItem value="contem">Contém</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            <div>
                              <Label className="text-xs text-gray-600 mb-1 block">Opção</Label>
                              <Select
                                value={condicionalidade.id_opcao_resposta}
                                onValueChange={(value) => atualizarCondicionalidade(condicionalidade.id, 'id_opcao_resposta', value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Selecione a opção" />
                                </SelectTrigger>
                                <SelectContent>
                                  {perguntas
                                    .find(p => p.id === condicionalidade.id_pergunta_origem)
                                    ?.opcoes_escolha?.map((opcao) => (
                                      <SelectItem key={opcao.id} value={`${condicionalidade.id_pergunta_origem}-${opcao.id}`}>
                                        {opcao.texto}
                                      </SelectItem>
                                    )) || []}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          
                          <div className="flex justify-end">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => removerCondicionalidade(condicionalidade.id)}
                            >
                              Remover Condicionalidade
                            </Button>
                          </div>
                        </div>
                      ))}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={adicionarCondicionalidade}
                      >
                        Adicionar Condicionalidade
                      </Button>
                    </div>
                  )}

                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setMostrarDialog(false)}>
                      Cancelar
                    </Button>
                    <Button onClick={adicionarPergunta} disabled={!perguntaAtual.titulo.trim()}>
                      Adicionar
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Modal de Edição de Pergunta */}
          <Dialog open={mostrarDialogEdicao} onOpenChange={setMostrarDialogEdicao}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Editar Pergunta</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                {/* Campos básicos */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="titulo-edicao">Título da Pergunta *</Label>
                    <Input
                      id="titulo-edicao"
                      value={perguntaAtual.titulo}
                      onChange={(e) => setPerguntaAtual(prev => ({ ...prev, titulo: e.target.value }))}
                      placeholder="Digite o título da pergunta"
                    />
                  </div>
                  <div>
                    <Label htmlFor="codigo-edicao">Código</Label>
                    <Input
                      id="codigo-edicao"
                      value={perguntaAtual.codigo}
                      onChange={(e) => setPerguntaAtual(prev => ({ ...prev, codigo: e.target.value }))}
                      placeholder="Código da pergunta"
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <Label htmlFor="tipo-edicao">Tipo de Pergunta</Label>
                    <Select
                      value={perguntaAtual.tipo_pergunta}
                      onValueChange={(value: TipoPergunta) => {
                        setPerguntaAtual(prev => ({ ...prev, tipo_pergunta: value }));
                        if (!['unica_escolha', 'multipla_escola', 'Sim_Não'].includes(value)) {
                          setOpcoesEscolha([]);
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {tiposPergunta.map((tipo) => (
                          <SelectItem key={tipo.value} value={tipo.value}>
                            {tipo.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="orientacao-edicao">Orientação/Explicação</Label>
                    <Input
                      id="orientacao-edicao"
                      value={perguntaAtual.orientacao_resposta}
                      onChange={(e) => setPerguntaAtual(prev => ({ ...prev, orientacao_resposta: e.target.value }))}
                      placeholder="Digite uma explicação ou dica para responder..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="ordem-edicao">Ordem</Label>
                    <Input
                      id="ordem-edicao"
                      type="number"
                      value={perguntaAtual.ordem}
                      onChange={(e) => setPerguntaAtual(prev => ({ ...prev, ordem: parseInt(e.target.value) || 1 }))}
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="obrigatoria-edicao"
                    checked={perguntaAtual.obrigatoria}
                    onCheckedChange={(checked) => setPerguntaAtual(prev => ({ ...prev, obrigatoria: checked as boolean }))}
                  />
                  <Label htmlFor="obrigatoria-edicao">Pergunta obrigatória</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="sub-pergunta-edicao"
                    checked={perguntaAtual.sub_pergunta}
                    onCheckedChange={(checked) => setPerguntaAtual(prev => ({ ...prev, sub_pergunta: checked as boolean }))}
                  />
                  <Label htmlFor="sub-pergunta-edicao">Sub-pergunta (condicional)</Label>
                </div>

                {/* Opções de Escolha */}
                {['unica_escolha', 'multipla_escola', 'Sim_Não'].includes(perguntaAtual.tipo_pergunta) && (
                  <div className="space-y-3">
                    <Label>Opções de Escolha</Label>
                    {opcoesEscolha.map((opcao, index) => (
                      <div key={opcao.id} className="flex items-center gap-2">
                        <Input
                          value={opcao.texto}
                          onChange={(e) => atualizarOpcaoEscolha(opcao.id, e.target.value)}
                          placeholder={`Opção ${index + 1}`}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removerOpcaoEscolha(opcao.id)}
                        >
                          Remover
                        </Button>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={adicionarOpcaoEscolha}
                    >
                      Adicionar Opção
                    </Button>
                  </div>
                )}

                {/* Condicionalidades */}
                {perguntaAtual.sub_pergunta && (
                  <div className="space-y-3">
                    <Label>Condicionalidades</Label>
                                         {perguntaAtual.condicionalidades?.map((condicionalidade) => (
                       <div key={condicionalidade.id} className="p-3 border rounded space-y-3">
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-3 justify-between">
                           <div>
                             <Label className="text-xs text-gray-600 mb-1 block">Pergunta Origem</Label>
                             <Select
                               value={condicionalidade.id_pergunta_origem}
                               onValueChange={(value) => atualizarCondicionalidade(condicionalidade.id, 'id_pergunta_origem', value)}
                             >
                               <SelectTrigger>
                                 <SelectValue placeholder="Selecione a pergunta" />
                               </SelectTrigger>
                               <SelectContent>
                                 {perguntas
                                   .filter(p => p.id !== perguntaAtual.id && !p.sub_pergunta)
                                   .map((p) => (
                                     <SelectItem key={p.id} value={p.id}>
                                       {p.titulo}
                                     </SelectItem>
                                   ))}
                               </SelectContent>
                             </Select>
                           </div>

                           <div>
                             <Label className="text-xs text-gray-600 mb-1 block">Operador</Label>
                             <Select
                               value={condicionalidade.operador}
                               onValueChange={(value) => atualizarCondicionalidade(condicionalidade.id, 'operador', value)}
                             >
                               <SelectTrigger>
                                 <SelectValue />
                               </SelectTrigger>
                               <SelectContent>
                                 <SelectItem value="igual">Igual</SelectItem>
                                 <SelectItem value="diferente">Diferente</SelectItem>
                                 <SelectItem value="contem">Contém</SelectItem>
                               </SelectContent>
                             </Select>
                           </div>

                           <div>
                             <Label className="text-xs text-gray-600 mb-1 block">Opção</Label>
                             <Select
                               value={condicionalidade.id_opcao_resposta}
                               onValueChange={(value) => atualizarCondicionalidade(condicionalidade.id, 'id_opcao_resposta', value)}
                             >
                               <SelectTrigger>
                                 <SelectValue placeholder="Selecione a opção" />
                               </SelectTrigger>
                               <SelectContent>
                                 {perguntas
                                   .find(p => p.id === condicionalidade.id_pergunta_origem)
                                   ?.opcoes_escolha?.map((opcao) => (
                                     <SelectItem key={opcao.id} value={`${condicionalidade.id_pergunta_origem}-${opcao.id}`}>
                                       {opcao.texto}
                                     </SelectItem>
                                   )) || []}
                               </SelectContent>
                             </Select>
                           </div>
                         </div>
                         
                         <div className="flex justify-end">
                           <Button
                             variant="outline"
                             size="sm"
                             onClick={() => removerCondicionalidade(condicionalidade.id)}
                           >
                             Remover Condicionalidade
                           </Button>
                         </div>
                       </div>
                     ))}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={adicionarCondicionalidade}
                    >
                      Adicionar Condicionalidade
                    </Button>
                  </div>
                )}

                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setMostrarDialogEdicao(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={salvarEdicaoPergunta} disabled={!perguntaAtual.titulo.trim()}>
                    Salvar Alterações
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Lista de perguntas existentes */}
          <div className="space-y-3">
            {perguntas.map((pergunta, index) => (
              <Card key={pergunta.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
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
                      {pergunta.condicionalidades && pergunta.condicionalidades.length > 0 && (
                        <div className="mt-1 text-sm text-blue-600">
                          Condicionalidades: {pergunta.condicionalidades.length}
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => editarPergunta(pergunta)}
                      >
                        Editar
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removerPergunta(pergunta.id)}
                      >
                        Remover
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Botões de ação */}
      <div className="flex justify-end space-x-2 pt-6">
        <Button variant="outline" onClick={() => window.history.back()}>
          Cancelar
        </Button>
        <Button onClick={handleSalvar}>
          {modoEdicao ? 'Atualizar Formulário' : 'Salvar Formulário'}
        </Button>
      </div>
    </div>
  );
} 