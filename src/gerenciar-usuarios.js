/*
    Exemplo:
    {
        primeiraPropriedade: 'Valor'
        segundaPropriedade: 'Valor'    
    }     
    
*/

const usuarios = [
    {
        nome: 'Matheus',
        email: 'matheus@gospel.com'
    },        
    {
        nome: 'Marcos',
        email: 'marcos@gospel.com'
    },
    {
        nome: 'Lucas',
        email: 'lucas@gospel.com'
    },
    {
        nome: 'João',
        email: 'joao@gospel.com'
    }
];

function retornarUsuarios() {
    return usuarios;
}

function adicionarNovoUsuario(usuario){
    //adiconar um novo item no final da lista
    usuarios.push(usuario);
}

module.exports = {
    retornarUsuarios,
    adicionarNovoUsuario
}