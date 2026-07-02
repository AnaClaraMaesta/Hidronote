import ClienteListar from "./clientesListar"

export default function index(){

    return(
        <>
            <div className="App h-screen w-screen bg-gray-50">
                <header className="App-header flex flex-col justify-content">
                    <div className="mx-auto my-4 flex items-center justify-between px-5 w-full">
                        <h1 className="text-3xl font-semibold">Sistema de gerenciamento</h1>
                    </div>

                    <div className="py-4 px-4">
                        <img src="src/assest/logo.png" alt="logo"
                        className="rounded-xl h-30 w=100"></img>
                    </div>

                </header>
                <ClienteListar />
            </div>
        </>
    )
}