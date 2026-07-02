export function AdicionarProcesso(){
    return(
        <div>
            <form action="http://localhost:3001/processos" method="POST" className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-6">Adicionar Processo</h2>
                
            </form>
        </div>
    )
}