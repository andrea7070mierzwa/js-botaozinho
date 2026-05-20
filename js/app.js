const titulo = document.getElementById("titulo");
const explicacao = document.getElementById("explicacao");
const codigo = document.getElementById("codigo");
const resultado = document.getElementById("resultado");

const exemplos = {
  adicionar: {
    titulo: "➕ Adicionar item — push()",
    explicacao: "Use push() quando quiser adicionar um novo item ao final de um array.",
    codigo: `const frutas = ["maçã", "banana"];

frutas.push("uva");

console.log(frutas);`,
    resultado: `["maçã", "banana", "uva"]`
  },

  remover: {
    titulo: "🗑️ Remover item — filter()",
    explicacao: "Use filter() quando quiser criar uma nova lista removendo algo.",
    codigo: `const nomes = ["Ana", "Bruno", "Carlos"];

const semBruno = nomes.filter(nome => nome !== "Bruno");

console.log(semBruno);`,
    resultado: `["Ana", "Carlos"]`
  },

  filtrar: {
    titulo: "🔎 Filtrar lista — filter()",
    explicacao: "Use filter() quando quiser manter apenas os itens que passam em uma condição.",
    codigo: `const idades = [12, 18, 25, 10, 30];

const maiores = idades.filter(idade => idade >= 18);

console.log(maiores);`,
    resultado: `[18, 25, 30]`
  },

  procurar: {
    titulo: "🧭 Procurar item — find()",
    explicacao: "Use find() quando quiser encontrar o primeiro item que atende uma condição.",
    codigo: `const alunos = ["Luana", "Andrea", "Carlos"];

const encontrado = alunos.find(nome => nome === "Andrea");

console.log(encontrado);`,
    resultado: `Andrea`
  },

  transformar: {
    titulo: "✨ Transformar lista — map()",
    explicacao: "Use map() quando quiser transformar todos os itens de uma lista.",
    codigo: `const numeros = [1, 2, 3];

const dobrados = numeros.map(numero => numero * 2);

console.log(dobrados);`,
    resultado: `[2, 4, 6]`
  },

  somar: {
    titulo: "🧮 Somar valores — reduce()",
    explicacao: "Use reduce() quando quiser reduzir vários valores a um único resultado.",
    codigo: `const valores = [10, 20, 30];

const total = valores.reduce((soma, valor) => soma + valor, 0);

console.log(total);`,
    resultado: `60`
  },

  verificar: {
    titulo: "✅ Verificar todos — every()",
    explicacao: "Use every() quando quiser saber se todos os itens passam em uma condição.",
    codigo: `const notas = [8, 9, 10];

const todosAprovados = notas.every(nota => nota >= 7);

console.log(todosAprovados);`,
    resultado: `true`
  },

  callback: {
    titulo: "📞 Callback",
    explicacao: "Callback é uma função passada como parâmetro para outra função.",
    codigo: `const finalizar = (callback) => {
  console.log("Processo finalizado.");
  callback();
};

finalizar(() => {
  console.log("Callback executado!");
});`,
    resultado: `Processo finalizado.
Callback executado!`
  },

  closure: {
    titulo: "🧠 Closure",
    explicacao: "Closure é uma função que lembra das variáveis do lugar onde foi criada.",
    codigo: `const criarContador = () => {
  let contador = 0;

  return () => {
    contador++;
    return contador;
  };
};

const contar = criarContador();

console.log(contar());
console.log(contar());
console.log(contar());`,
    resultado: `1
2
3`
  },

  factory: {
    titulo: "🏭 Função fábrica",
    explicacao: "Função fábrica cria e retorna objetos prontos, como uma mini fábrica de dados.",
    codigo: `const criarPessoa = (nome, idade) => {
  return {
    nome,
    idade,
    apresentar() {
      return \`Oi, eu sou \${this.nome}\`;
    }
  };
};

const pessoa = criarPessoa("Andrea", 54);

console.log(pessoa.apresentar());`,
    resultado: `Oi, eu sou Andrea`
  },

  promise: {
    titulo: "⏳ Promise",
    explicacao: "Promise representa algo que pode dar certo ou errado no futuro.",
    codigo: `const buscarDados = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Dados carregados!");
    }, 1000);
  });
};

buscarDados().then(resposta => {
  console.log(resposta);
});`,
    resultado: `Dados carregados!`
  },

  async: {
    titulo: "🚀 Async/Await",
    explicacao: "async/await deixa o código assíncrono mais fácil de ler.",
    codigo: `const buscarDados = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Dados chegaram!");
    }, 1000);
  });
};

const iniciar = async () => {
  const resposta = await buscarDados();
  console.log(resposta);
};

iniciar();`,
    resultado: `Dados chegaram!`
  }
};

const tocarSom = () => {
  const audio = new Audio("https://actions.google.com/sounds/v1/cartoon/pop.ogg");
  audio.volume = 0.25;
  audio.play();
};

const gerarExemplo = (tipo) => {
  const exemplo = exemplos[tipo];

  titulo.textContent = exemplo.titulo;
  explicacao.textContent = exemplo.explicacao;
  codigo.textContent = exemplo.codigo;
  resultado.textContent = exemplo.resultado;

  tocarSom();
};

const copiarCodigo = () => {
  navigator.clipboard.writeText(codigo.textContent);
  explicacao.textContent = "Código copiado! Agora é só colar e brincar no console.";
  tocarSom();
};