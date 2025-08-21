let store = [];

let nextId = 1;

function list() {        // 'function' cria uma função chamada 'list'
    return store;        // 'return' envia o valor de 'store' para quem chamar a função
};                       // fecha a função


function get(id) { // 'function' cria uma função chamada 'get' que recebe um parâmetro 'id'
    return store.find(task => task.id === id);  
    // 'store.find(...)' percorre o array 'store' e retorna o primeiro elemento que satisfaz a condição
    // 'task' é cada item do array enquanto o find percorre
    // 'task.id === id' é a condição: encontrar a tarefa cujo id seja igual ao id passado
};    

function create(title) {

    // criar objeto da nova tarefa
     const all = {
        id: nextId,                          // pega o id atual e guarda na tarefa
        title: String(title),                // garante que o título é uma string
        completed: false,                    // toda tarefa nova começa como não concluída
        createdAt: new Date().toISOString(), // data/hora de criação em formato ISO
        updatedAt: new Date().toISOString()  // data/hora de atualização inicial
    };
    
    store.push(all); // Adicionar a tarefa no array store
    
    nextId++; // Incrementar o nextId para a próxima tarefa

    return all; // Retornar a tarefa criada
};


function update(id, patch) {

};


function remove(id) {

};

module.exports = {list, get, create, update, remove};

