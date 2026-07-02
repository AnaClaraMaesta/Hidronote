import { useEffect, useState } from 'react';
import type { Processo } from '../types/models.types';
import type { ApiResponse } from '../types/api.types';
import { useNavigate, useParams } from 'react-router-dom';

export function ProcessosListar(){
    const [processo, setProcesso] = useState<Processo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const clienteIdNumber = Number(useParams().clienteId);
    const navigate = useNavigate();

    useEffect(() => {

        async function fetchProcessos(){
            try{
                const res = await fetch(`http://localhost:3001/processos/${clienteIdNumber}`) 
                const json: ApiResponse<Processo[]> = await res.json();

                console.log('ENTRA AQUI')
                
                if (!json.success) {
                    setError(json.error);
                    return;
                } 
    
                setProcesso(json.data);
            }catch(err: unknown){
                const message = err instanceof Error ? err.message : 'Erro desconhecido';
                setError(message);
            } finally {
                setLoading(false);
          }
        }
        fetchProcessos();
    
        
    }, [clienteIdNumber]);
    if (loading) return <p>Carregando...</p>;
    if (error) return <p>Erro: {error}</p>;

 return(
    <div className='min-h-screen bg-gray-50 p-8'>


        <div className='max-w-7xl mx-auto'>
            <h1 className='text-2xl font-bold text-gray-800 mb-6'>
                    <strong>Processos de {processo[0].clientes?.nome ?? 'Carregando...'}</strong></h1>

            <div className="bg-white rounded-xl shadow overflow-hidden">

                <table className='w-full text-sm text-left text-gray-600'>
                    <thead className='bg-gray-100 text-gray-700 uppercase text-xs'>
                        <tr className='border-b-2 border-gray-300' >
                            <th className='px-6 py-4'>Nome</th>
                            <th className='px-6 py-4'>CPF/CNPJ</th>
                            <th className='px-6 py-4'>Endereço</th>
                            <th className='px-6 py-4'>Cidade</th>
                            <th className='px-6 py-4'>Interessado</th>
                            <th className='px-6 py-4'>N° do Poço</th>
                            <th className='px-6 py-4'>Pendencias</th>
                            <th className='px-6 py-4'></th>
                        </tr>
                    </thead>
                    <tbody>
                        {processo.map((processo) =>(
                            <tr key={processo.id} className='border-b border-gray-200'>
                                <td className='px-6 py-4 font-medium text-gray-800'>{processo.clientes?.nome}</td>
                                <td className='px-6 py-4'>{processo.clientes?.cpf_cnpj}</td>
                                <td className='px-6 py-4'>{processo.poco?.endereco}</td>
                                <td className='px-6 py-4'>{processo.poco?.cidade}</td>
                                <td className='px-6 py-4'>
                                    <div className='font-medium text-gray-800'>{processo.interessados?.nome}</div>    
                                    <div className='text-xs text-gray-400 mt-0.5'>{processo.interessados?.cpf_cnpj}</div>
                                </td>
                                <td className='px-6 py-4'>{processo.poco?.numero_poco}</td>
                                <td className='px-6 py-4'>{processo.pendencias}</td>
                                <td className='px-6 py-4'>
                                    <button
                                    onClick={() =>
                                        navigate(`/arquivos/${processo.id}`)
                                    } 
                                    className='bg-blue-700 hover:bg-blue-900 text-white py-2 px-4 rounded transition-colors cursor-pointer'>
                                        ver arquivos
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>   
  );
}