'use client';

import { FormularioRenderer } from '@/components/formulario/FormularioRenderer';
import { useParams, useRouter } from 'next/navigation';

export default function ResponderFormularioPage() {
  const params = useParams();
  const router = useRouter();
  const formularioId = params.id as string;

  const handleEnviado = () => {
    alert('Formulário enviado com sucesso!');
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <FormularioRenderer 
        formularioId={formularioId} 
        onEnviado={handleEnviado}
      />
    </div>
  );
} 