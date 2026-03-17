let alunos = [
    {nome: "Maria", idade: 22, curso: "Publicidade", nota: 8},
    {nome: "Jonas", idade: 19, curso: "Engenharia", nota: 5},
    {nome: "Fernanda", idade: 25, curso: "Direito", nota: 9}
];

for (let aluno of alunos){
    alert(
        "Aluno: " + aluno.nome +
        "\nCurso: " + aluno.curso +
        "\nNota: " + aluno.nota
    );

    if (aluno.nota >= 7){

        alert(aluno.nome + " está APROVADO");

    }else{
        alert(aluno.nome + " está REPROVADO");
    }
}