const cpfCnpjInput = document.getElementById('cpf_cnpj');

function validarCpfCnpj(cpfCnpj: string): boolean {
    const cleanedCpfCnpj = cpfCnpj.replace(/\D/g, '');

    if(cleanedCpfCnpj.length < 11 || cleanedCpfCnpj.length > 14) {
        console.log('invalido');
        return false;
    }

    console.log('valido');
    return cleanedCpfCnpj.length === 11 || cleanedCpfCnpj.length === 14;
}