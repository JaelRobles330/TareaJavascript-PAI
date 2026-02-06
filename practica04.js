let saldo = 100;

function cajero(opcion, monto){
    switch(opcion){
        case "consultar":
            console.log("Saldo disponible:", saldo);
            break;
        case "depositar":
            saldo += monto;
            console.log("Depositaste", monto, "en tu cuenta");
            break;
        case "retirar":
            if(monto <= saldo){
                saldo -= monto;
                console.log("Retiraste", monto, "de tu cuenta");
            } else {
                console.log("Saldo insuficiente");
            }
            break;
        default:
            console.log("Opción no válida");
    }
}

cajero("consultar");
cajero("depositar", 500);
cajero("retirar", 50);