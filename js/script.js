
// VER DETALHES

function detalhes(nome){

alert("Você selecionou o curso de " + nome)

}


// REGISTRAR INTERESSE

function interesse(nome){

let lista = JSON.parse(localStorage.getItem("interesses")) || []

lista.push(nome)

localStorage.setItem("interesses", JSON.stringify(lista))

alert("Interesse registrado no curso de " + nome)

} // FILTRO DE BUSCA
const search = document.getElementById("search");
const courses = document.querySelectorAll(".course");

search.addEventListener("keyup", function () {

    const text = search.value.toLowerCase();

    courses.forEach(function (course) {

        const name = course.dataset.name.toLowerCase();

        if (name.includes(text)) {
            course.style.display = "block";
        } else {
            course.style.display = "none";
        }

    });

});


// BOTÃO VER DETALHES
function detalhes(curso) {

    alert(
        "Curso: " + curso +
        "\n\nNesse curso você aprenderá tudo do básico ao avançado."
    );

}


// BOTÃO INTERESSE
function interesse(curso) {

    alert("👍 Interesse registrado no curso de " + curso);

}