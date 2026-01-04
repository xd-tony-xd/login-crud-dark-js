
const usuarioEmpresa = {
    email:"admin@empresa.com",
    password:"123456"
};

const loginDiv = document.getElementById("login");
const crudDiv = document.getElementById("crud");

const mensaje = document.getElementById("loginMsg");

document.getElementById("btnLogin").onclick = function(){
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    if(email ===usuarioEmpresa.email && password === usuarioEmpresa.password){
        localStorage.setItem("login","true");
        mostrarCrud();
    }else{
        mensaje.innerText = "Credenciales incorrectas";
    }
}
function mostrarCrud(){
    loginDiv.classList.add("d-none");
    crudDiv.classList.remove("d-none");
}

if(localStorage.getItem("login")==="true"){
    mostrarCrud();
}
let usuarios =JSON.parse(localStorage.getItem("usuarios")) || [];
let editIndex = null;
const tabla =document.getElementById("tabla");

function renderUsuarios(){
   tabla.innerHTML="";
   for(let i=0;i<usuarios.length;i++){
    tabla.innerHTML +=`
    <tr>
        <td>${usuarios[i].nombre}</td>
        <td>${usuarios[i].rol}</td>
        <td>
            <button class="btn btn-warning btn-sm" onclick="editar(${i})">Editar</button>
            <button class="btn btn-danger btn-sm" onclick="eliminar(${i})">Eliminar</button>
        </td>
    </tr>
    `;
   }
}

document.getElementById("btnGuardar").onclick = function(){
    const nombre = document.getElementById("nombre").value;
    const rol = document.getElementById("rol").value;
    if(nombre==="" || rol===""){
        alert("Por favor complete todos los campos");
        return;
    }
    const usuario ={
        nombre:nombre,
        rol:rol
    };
    if(editIndex===null){
        usuarios.push(usuario);
    }else{
        usuarios[editIndex]=usuario;
        editIndex = null;   
    }

    localStorage.setItem("usuarios",JSON.stringify(usuarios));

    limpiarImputs();
    renderUsuarios();

};

function editar(index){
    document.getElementById("nombre").value = usuarios[index].nombre;
    document.getElementById("rol").value = usuarios[index].rol;
    
    editIndex = index;
}

function eliminar(index){
    usuarios.splice(index,1);
    localStorage.setItem("usuarios",JSON.stringify(usuarios));
    renderUsuarios();
}
function limpiarImputs(){
    const inputs = document.querySelectorAll("input");
    let i=0
    while(i<inputs.length){
        inputs[i].value="";
        i++;
    }
}
renderUsuarios();
document.getElementById("logout").onclick = function(){
    localStorage.removeItem("login");
    location.reload();
}
/*boton de modo noche*/ 
document.getElementById("modonoche").onclick = function(){
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("modo","dark");
    }else{
        localStorage.setItem("modo","light");

    }
}
if(localStorage.getItem("modo")==="dark"){
    document.body.classList.add("dark");
}