const fs = require("fs");
const path = require("path");

//criar pasta caso não exita
const logsDir = path.join(__dirname, "logs");
if(!fs.existsSync(logsDir)){
    fs.mkdirSync(logsDir);
}

function SalvarLog(operacao, a, b, resultado){
    const dataAtual = new Date();
    const dataStr = dataAtual.toISOString().split("T")[0]; //2025-10-21
    const logPath = path.join(logsDir, `log-${dataStr}.json`);

    const novoRegistro = {
        data : dataAtual.toISOString(),
        operacao,
        valores : `${a} e ${b}`,
        resultado
    };5

    let logsExistentes = [];
    if (fs.existsSync(logPath)){
        const conteudo = fs.readFileSync(logPath, "utf-8");
        logsExistentes = JSON.parse(conteudo || "[]");
    }

    logsExistentes.push(novoRegistro);
    fs.writeFileSync(logPath, JSON.stringify( logsExistentes, null, 2),
    "utf-8");

    console.log(`Operação registrada em ${path.basename(logPath)}`);
}

module.exports = {SalvarLog}