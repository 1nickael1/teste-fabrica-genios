'use client';

import { FormularioBuilder } from '@/components/formulario/FormularioBuilder';
import { salvarFormulario, salvarPerguntas } from '@/lib/mock-data';
import { Formulario, Pergunta } from '@/lib/types';
import { useRouter } from 'next/navigation';

export default function CriarFormularioPage() {
  const router = useRouter();

  const handleSalvar = (formulario: Formulario, perguntas: Pergunta[]) => {
    salvarFormulario(formulario);
    salvarPerguntas(perguntas);
    alert('Formulário criado com sucesso!');
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <FormularioBuilder onSalvar={handleSalvar} />
    </div>
  );
} 