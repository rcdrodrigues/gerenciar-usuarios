
const {retornarUsuarios, adicionarNovoUsuario} = require ('../src/gerenciar-usuarios');
const {expect} = require ('chai');

describe ('Testar as funções de gestão de usuários', function (){
    it ('Validar que posso adicionar um novo nome do usuário na lista', function() {
        //1. Adicionar um novo nome na lista de usuários 
        adicionarNovoUsuario ({
            nome: 'Maria',
            email: 'maria@gospel.com'
        });

        //2. Retonar a lista de usuários na caixa lista de usuários
        const listaDeUsuarios = retornarUsuarios();

        //3. Comparar se o novo nome está no fim da lista de usuários // .at(-1) pega o último item
        expect(listaDeUsuarios.at(-1).nome).to.equal('Maria');
        expect(listaDeUsuarios.at(-1).email).to.equal('maria@gospel.com');
    });
});
