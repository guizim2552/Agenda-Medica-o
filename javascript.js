let listaMedicamentos = []; 
const ID_STORAGE = 'agendaMedicamentos'; 

function obterLista() {
    const dadosSalvos = localStorage.getItem(ID_STORAGE); 
    return dadosSalvos ? JSON.parse(dadosSalvos) : []; 
}

function salvarLista() {
    const listaJSON = JSON.stringify(listaMedicamentos);
    localStorage.setItem(ID_STORAGE, listaJSON);
}

function criarItemHTML(item) {
    let novoItem = document.createElement("li");
    novoItem.setAttribute('data-id', item.id); 

    novoItem.innerHTML = `
        <div style="flex-grow: 1;"> 
            <strong>${item.nome}</strong> <small>(${item.dosagem})</small>
            <br>
            <span>⏰ ${item.horario}</span>
        </div>
        <button onclick="removerMedicamento('${item.id}')">🗑️</button>
    `;
    return novoItem;
}

function carregarLista() {
    listaMedicamentos = obterLista(); 

    listaMedicamentos.sort(function(a, b) {
        if (a.horario < b.horario) {
            return -1;
        } else {
            return 1;
        }
    });

    const ul = document.getElementById("listaRemedios");
    ul.innerHTML = ''; 

    listaMedicamentos.forEach((item) => {
        const novoItem = criarItemHTML(item);

        let partes = item.horario.split(":"); 
        let horas = parseInt(partes[0]);      

        if (horas >= 6 && horas < 12) {
            novoItem.classList.add('manha');
        } else if (horas >= 12 && horas < 18) {
            novoItem.classList.add('tarde');
        } else {
            novoItem.classList.add('noite');
        }
        
        ul.appendChild(novoItem);
    });
}

function adicionarRemedio() {
    let nome = document.getElementById("nomeRemedio").value;
    let numeroDose = document.getElementById("dosagemRemedio").value;
    let unidade = document.getElementById("unidadeRemedio").value;
    let horario = document.getElementById("horarioRemedio").value;

    if (nome === "" ||numeroDose === "" || horario === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let dosagemCompleta = `${numeroDose} ${unidade}`;

    const novoMedicamento = {
        id: Date.now().toString(), 
        nome: nome,
        dosagem: dosagemCompleta,
        horario: horario
    };

    listaMedicamentos.push(novoMedicamento); 
    salvarLista(); 
    carregarLista(); 

    document.getElementById("nomeRemedio").value = "";
    document.getElementById("dosagemRemedio").value = "";
    document.getElementById("horarioRemedio").value = "";
}

function removerMedicamento(id) {
    listaMedicamentos = listaMedicamentos.filter(item => item.id !== id);
    salvarLista(); 
    carregarLista(); 
}

carregarLista();