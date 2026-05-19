const codigo = document.getElementById("codigo");
const mensagem = document.getElementById("mensagem");

let linhasCodigo = [];

const sonsinho = () => {
  const audio = new Audio("https://actions.google.com/sounds/v1/cartoon/pop.ogg");
  audio.volume = 0.25;
  audio.play();
};

const atualizarTela = (textoExplicativo) => {
  codigo.textContent = linhasCodigo.join("\n\n");
  mensagem.textContent = textoExplicativo;
  sonsinho();
};

const inserirVariavel = () => {
  linhasCodigo.push(`const nome = "Andrea";`);

  atualizarTela(
    "Você criou uma variável com const. Variável é uma caixinha que guarda um valor."
  );
};

const inserirArray = () => {
  linhasCodigo.push(`const habilidades = ["HTML", "CSS", "JavaScript"];`);

  atualizarTela(
    "Você criou um array. Array é uma lista de valores dentro de colchetes."
  );
};

const inserirObjeto = () => {
  linhasCodigo.push(`const candidata = {
  nome: "Andrea",
  area: "Front-End",
  nivel: "Iniciante corajosa"
};`);

  atualizarTela(
    "Você criou um objeto. Objeto guarda informações em pares de chave e valor."
  );
};

const inserirFuncao = () => {
  linhasCodigo.push(`const apresentar = () => {
  console.log("Olá, eu estou aprendendo JavaScript!");
};`);

  atualizarTela(
    "Você criou uma função. Função é um bloco de código que pode ser chamado quando você quiser."
  );
};

const inserirClasse = () => {
  linhasCodigo.push(`class Pessoa {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }
}`);

  atualizarTela(
    "Você criou uma classe. Classe é um molde para criar objetos parecidos."
  );
};

const inserirInstancia = () => {
  linhasCodigo.push(`const pessoa1 = new Pessoa("Andrea", 54);`);

  atualizarTela(
    "Você criou uma instância. Isso significa que usou o molde da classe para criar uma pessoa real no código."
  );
};

const inserirConsole = () => {
  linhasCodigo.push(`console.log(pessoa1);`);

  atualizarTela(
    "Você usou console.log para mostrar uma informação no console."
  );
};

const limparCodigo = () => {
  linhasCodigo = [];
  codigo.textContent = "";
  mensagem.textContent = "Código limpo. Bora brincar de novo com JavaScript!";
  sonsinho();
};

const inserirMap = () => {
  linhasCodigo.push(`const numeros = [1, 2, 3];

const dobrados = numeros.map(numero => numero * 2);

console.log(dobrados);`);

  atualizarTela(
    "map() cria um novo array transformando os valores."
  );
};

const inserirFilter = () => {
  linhasCodigo.push(`const numeros = [1, 2, 3, 4, 5];

const pares = numeros.filter(numero => numero % 2 === 0);

console.log(pares);`);

  atualizarTela(
    "filter() filtra elementos do array conforme uma condição."
  );
};

const inserirFind = () => {
  linhasCodigo.push(`const pessoas = ["Ana", "Carlos", "Maria"];

const encontrada = pessoas.find(nome => nome === "Maria");

console.log(encontrada);`);

  atualizarTela(
    "find() procura o primeiro elemento que atende a condição."
  );
};

const inserirReduce = () => {
  linhasCodigo.push(`const numeros = [10, 20, 30];

const soma = numeros.reduce((total, numero) => total + numero, 0);

console.log(soma);`);

  atualizarTela(
    "reduce() reduz vários valores para um único resultado."
  );
};

const inserirEvery = () => {
  linhasCodigo.push(`const notas = [8, 9, 10];

const aprovado = notas.every(nota => nota >= 7);

console.log(aprovado);`);

  atualizarTela(
    "every() verifica se TODOS os elementos atendem a condição."
  );
};