// criar uma função aonde gerencia a conta bancaria do cliente: 





function mostrarConta(saldo){

let SimOuNao = Number(prompt('(1- continuar) (2-sair)'));

if(SimOuNao === 1){
    alert(`Seu saldo atual é de: R$${saldo} `)
} else if (SimOuNao === 2){
    alert('Tudo bem, obrigado pela preferência!');
} else{
    alert('Valor não reconhecido! Por favor, digite novamente.');
}
 
}

// mostrarConta(saldo);




function depositoDevalor(saldo){

let valor = Number(prompt(`Quanto você quer depositar? (EX: 100,00)`));
let resultado = valor + saldo;


if( resultado === valor + saldo){
    alert(`Agora seu saldo é de: R$${resultado}`);
} else {
alert("Valor digitado incorretamente. Por favor digite de novo:");
}    

}

// chama função 
// saldo = depositoDevalor(saldo)



// retira um valor da conta, retornando mensagem caso não tenha saldo suficiente. 

function sacar(){

let valorSaque = Number(prompt(`Quanto você quer sacar? (EX: 100,00)`));


 if(valorSaque <= saldo){
    saldo -= valorSaque;
    alert(`Valor de ${valorSaque}R$ foi sacado da sua conta.`)
    alert(`Agora seu saldo é de: R$${saldo}`);
 } else {
    alert("Saldo índisponiel na conta.");
    return saldo;
 }


}

// chama função 
//sacar();



 
function transferir(){


let destino = (prompt(`Digite a conta de quem quer transferir: (EX: 1234-5)`));

if( destino && destino.includes ('-')){
    let valorDestino = Number(prompt(`Quanto você quer transferir? (EX: 100,00)`));

    if (valorDestino <= saldo){
        saldo -= valorDestino;

    alert(`Transferencia no valor de ${valorDestino}R$ realizada com sucesso para ${destino}.`);
    alert(`Seu saldo atual é de: ${saldo}R$`);

} else{
    alert('Saldo índisponivel em sua conta.')
}

} else {
    alert('Conta inválida, por favor digite novamente. ')
}

}




// chamada de função
//transferir()





// funções sendo executadas 

let nome = "Pedro Rossi";
let saldo = 100;


alert(`Bem-vindo ${nome}!`);

let quest = Number(prompt("O que vamos fazer hoje? (1- Mostrar saldo | 2- Depositar | 3- Sacar | 4- Transferir)"));

if(quest === 1){
  mostrarConta(saldo);
} else if(quest === 2){
  saldo = depositoDevalor(saldo);
} else if(quest === 3){
  saldo = sacar(saldo);
} else if(quest === 4){
  saldo = transferir(saldo);
} else {
  alert("Valor digitado está incorreto, por favor digite novamente.");
}


