import {AdicionarProcesso} from './adicionarProcesso';

export function AdicionarCliente(){
    
    return(
        <div className="mt-4">
            <form action="http://localhost:3001/clientes" method="POST" className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-6">Adicionar Cliente</h2>
                <div className="mb-4">
                    <label htmlFor="nome" className="block text-gray-700 font-semibold mb-2">Nome:</label>
                    <input type="text" id="nome" name="nome" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-500" required minLength={2} />
                </div>
                <div className="mb-4">
                    <label htmlFor="cpf_cnpj" className="block text-gray-700 font-semibold mb-2">CPF/CNPJ:</label>
                    <input type="text" id="cpf_cnpj" name="cpf_cnpj" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-500" required maxLength={14} />
                </div>
                <div className="mb-4">
                    <label htmlFor="telefone" className="block text-gray-700 font-semibold mb-2">Telefone:</label>
                    <input type="text" id="telefone" name="telefone" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-500" required minLength={13} maxLength={16} />
                </div>
                <div className="mb-4">
                    <label htmlFor="status" className="block text-gray-700 font-semibold mb-2">Status:</label>
                    <select id="status" name="status" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-500" required>
                        <option value="ativo">PARCIAL</option>
                        <option value="inativo">DEFERIDO</option>
                    </select>
                </div>
            </form>
            < AdicionarProcesso />
        </div>
    )
}