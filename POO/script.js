class Tarea{
    constructor(titulo, descripcion, completado){
        this.titulo=titulo
        this.descripcion=descripcion
        this.completado=completado
    }
    cambiarCompletado(){
        this.completado= !this.completado
    }
    getTitulo(){
        return this.titulo
    }
    getDes(){
        return this.descripcion
    }
    getCompletao(){
        return this.completado
    }
}

var lista = []

function listarTareas(){
   document.getElementById("contenedor").innerHTML = "";
  
   for(var i = 0; i < lista.length; i++){
       
       document.getElementById("contenedor").innerHTML += "Tarea: " + lista[i].getTitulo() + " ";
      
       if(lista[i].getCompletao()){
           document.getElementById("contenedor").innerHTML += "<button onclick='cambiar(" + i + ")'>Completo</button>" + "<br>";
       }else{
           document.getElementById("contenedor").innerHTML += "<button onclick='cambiar(" + i + ")'>No Completo</button>" + "<br>";
       }
   }
}

function Cargar(){
    var titulo = document.getElementById("titulo").value
    var descripcion = document.getElementById("des").value
    var completo = document.getElementById("completo").value

    var tarea = new Tarea(titulo, descripcion, completo);
    lista.push(tarea)
    
    listarTareas()
}


function cambiar(indice){
   lista[indice].cambiarCompletado();
   listarTareas()
}
