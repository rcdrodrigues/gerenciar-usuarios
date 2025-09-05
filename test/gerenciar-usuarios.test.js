const {retornarUsuarios, adicionarNovoUsuario} = require ('../src/gerenciar-usuarios');
const {expecxted, expect} = require ('chai');

describe ('Testar as funções de gestão de usuários', function (){
    it ('Validar que posso adicionar um novo nome do usuário na lista', function() {
        //1. Adicionar um novo nome na lista de usuários 
        adicionarNovoUsuario ('Maria');

        //2. Retonar a lista de usuários na caixa lista de usuários
        const listaDeUsuarios = retornarUsuarios();

        //3. Comparar se o novo nome está no fim da lista de usuários
        expect(listaDeUsuarios.at(-1)).to.equal('Maria');
    });
});
