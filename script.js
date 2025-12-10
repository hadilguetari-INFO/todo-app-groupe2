console.log("To-Do App initialisée");
function ajouterTache(){
    const input=document.getElementById("taskInput");
    const texte=input.value.trim();

    if (texte !== ""){
        const li= document.createElement("li");
        li.textContent=texte;
        document.getElementById("taskList").appendChild(li);
        input.value="";
    }
}
const boutonAjout =document.getElementById("addTaskBtn");
boutonAjout.addEventListener("click",ajouterTache);

function activerSuppressionTache(){
    const liste=document.getElementById("TaskList");
    liste.addEventListener("click", function (event){
        const elementClique=event.target;
        if(elementClique.tagName==="LI"){
            elementClique.remove(); //supprimer la tâche
        }
    });
}