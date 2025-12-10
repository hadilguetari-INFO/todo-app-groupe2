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