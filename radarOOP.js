/* 
=========================================================
RELATÓRIO DE AUDITORIA OOP (Mapeamento e Delegação)
Auditores: [Luana Geronute Golembewshi] e [Isabelly Vitoria Estacio Trulia de Oliveira]

1. Por que um dado JSON (ex: {id: "123"}) que vem da internet não possui os métodos da nossa classe Voo? Como o comando 'new' resolve isso?

R: O JSON que vem da internet é apenas um dado bruto em forma de texto, quando o JavaScript o converte, ele vira um Objeto Literal como 
uma sacola de dados vazia. Ele tem os valores (id, cidade), mas não tem o comportamento (os métodos) da sua classe.
O comando new cria uma Instância. Ele pega essa sacola de dados e injeta nela o "DNA" (protótipo) da classe,
ativando o construtor e liberando o uso dos métodos.

2. O que aconteceria com a manutenção do sistema se tivéssemos 15 arquivos diferentes avaliando a velocidade do vento manualmente com "IFs",
e amanhã a regra mudasse para "ventos > 100"? Por que colocar essa regra dentro do método da Classe Voo salva a nossa vida?

R: Se você deixa a lógica de negócio (o if do vento) solta pelo sistema, você cria duplicação de código. Se a regra mudar no futuro, 
você terá que caçar cada arquivo para atualizar o valor manualmente, o que gera bugs visuais e falhas críticas de segurança.
Colocar a regra dentro da classe se chama Encapsulamento. A classe Voo se torna a "dona da verdade". Se a regra mudar, você altera em um único 
lugar e o sistema inteiro se atualiza sozinho
=========================================================
*/
// SISTEMA DE RADAR OOP - CORRIGIDO E REFATORADO

class Voo {
    // Atributo privado para garantir o encapsulamento
    #status;

    constructor(codigo, destino) {
        this.codigo = codigo;
        this.destino = destino;
        this.#status = "Aguardando Leitura do Radar";
    }

    // Getter para permitir a leitura externa do status privado
    get status() { 
        return this.#status; 
    }

    // A própria classe decide o seu estado interno com base nas regras de negócio
    avaliarCondicoesClimaticas(velocidadeDoVento) {
        if (velocidadeDoVento > 80) {
            this.#status = "CANCELADO - Risco de Ciclone";
        } else {
            this.#status = "Liberado para Decolagem";
        }
    }
}

// Simulando os dados brutos que chegam da API (JSON/Objetos literais)
const dadosDaApi = [
    { id_voo: "G3-111", cidade: "Curitiba", vento_kmh: 90 },
    { id_voo: "LA-222", cidade: "São Paulo", vento_kmh: 40 }
];

console.log("Processando dados do Radar...\n");

// CORREÇÃO 1: Mapeamos o array bruto transformando cada item em uma Instância Real da classe Voo
const listaDeVoos = dadosDaApi.map(dado => {
    const novoVoo = new Voo(dado.id_voo, dado.cidade);
    
    // CORREÇÃO 2: Agora que é uma instância real, podemos invocar o método da classe
    novoVoo.avaliarCondicoesClimaticas(dado.vento_kmh);
    
    return novoVoo;
});

// Exibindo os resultados de forma limpa usando forEach
listaDeVoos.forEach(voo => {
    console.log(`Voo ${voo.codigo} para ${voo.destino} | Status: ${voo.status}`);
});