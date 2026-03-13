// pegar elementos
const busca = document.getElementById("busca");
const filtro = document.getElementById("filtroModalidade");
const cursos = document.querySelectorAll(".curso");
const listaInteresse = document.getElementById("listaInteresse");


// =========================
// FILTRO DE CURSOS
// =========================
function filtrarCursos(){

let textoBusca = busca.value.toLowerCase();
let modalidade = filtro.value;

cursos.forEach(curso => {

let nome = curso.dataset.nome.toLowerCase();
let tipo = curso.dataset.modalidade;

let correspondeBusca = nome.includes(textoBusca);
let correspondeFiltro = modalidade === "todos" || modalidade === tipo;

curso.style.display = (correspondeBusca && correspondeFiltro) ? "block" : "none";

});

}

busca.addEventListener("keyup", filtrarCursos);
filtro.addEventListener("change", filtrarCursos);


// =========================
// DADOS DOS CURSOS
// =========================
const cursosInfo = {

HTML:{
inicio:"10/06/2026",
fim:"10/07/2026",
horario:"19:00 às 21:00",
carga:"40 horas",
preco:"R$ 299,00"
},

JavaScript:{
inicio:"15/06/2026",
fim:"30/07/2026",
horario:"19:00 às 22:00",
carga:"60 horas",
preco:"R$ 399,00"
},

Design:{
inicio:"20/06/2026",
fim:"20/07/2026",
horario:"18:30 às 21:30",
carga:"45 horas",
preco:"R$ 349,00"
}

}


// =========================
// DETALHES DO CURSO
// =========================
function detalhes(curso){

let c = cursosInfo[curso]

alert(
"📚 Curso de " + curso +

"\n\n📅 Início: " + c.inicio +
"\n📅 Fim: " + c.fim +

"\n\n⏰ Horário: " + c.horario +

"\n\n📖 Carga Horária: " + c.carga +

"\n\n💰 Preço: " + c.preco

)

}
// =========================
// REGISTRAR INTERESSE
// =========================
function interesse(curso){

let lista = JSON.parse(localStorage.getItem("interesses")) || [];

let data = new Date().toLocaleString();

let novo = {
curso: curso,
data: data
};

lista.push(novo);

localStorage.setItem("interesses", JSON.stringify(lista));

mostrarInteresses();

}


// =========================
// MOSTRAR HISTÓRICO
// =========================
function mostrarInteresses(){

listaInteresse.innerHTML = "";

let lista = JSON.parse(localStorage.getItem("interesses")) || [];

if(lista.length === 0){

listaInteresse.innerHTML = "<li class='list-group-item text-muted'>Nenhum interesse registrado</li>";
return;

}

lista.forEach((item,index)=>{

let li = document.createElement("li");

li.className = "list-group-item d-flex justify-content-between align-items-center";

li.innerHTML = `
<div>
<strong>${item.curso}</strong>
<br>
<small class="text-muted">Registrado em: ${item.data}</small>
</div>

<button class="btn btn-sm btn-danger" onclick="removerInteresse(${index})">
Remover
</button>
`;

listaInteresse.appendChild(li);

});

}


// =========================
// REMOVER ITEM
// =========================
function removerInteresse(index){

let lista = JSON.parse(localStorage.getItem("interesses")) || [];

lista.splice(index,1);

localStorage.setItem("interesses", JSON.stringify(lista));

mostrarInteresses();

}


// =========================
// LIMPAR HISTÓRICO
// =========================
function limparHistorico(){

localStorage.removeItem("interesses");

mostrarInteresses();

}


// iniciar histórico
mostrarInteresses();