import { stdin, stdout } from "process"; //standardIn E standardOut -> entrada padrão e saída padrão
import { createInterface } from "node:readline/promises";

import { adicao } from "./services/adicao.js";
import { subtracao } from "./services/subtracao.js";
import { multiplicacao } from "./services/multiplicacao.js";
import { divisao } from "./services/divisao.js";

async function main() {
  const interfaceConsole = createInterface(stdin, stdout);

  const respostaOperação = await interfaceConsole.question(
    "Digite a operação:\n", // \n - Quebra de linha
  );

  const primeiroNumero = await interfaceConsole.question("Digite o primeiro número: \n");
  const segundoNumero = await interfaceConsole.question("Digite o segundo número: \n"); // string -> texto

  // 1- Fazer a transformação para número -> Caso o usuário não digite um número, jogue um erro ->
  // 2- Criar as outras operações uma em cada arquivo e importar -> FEITO
  // BÔNUS: Resolver o problema do console preso quando a aplicação dá erro. -> FEITO

  try { 
    const a = Number(primeiroNumero) // transforme
      if (isNaN(a)) {
        throw new Error("Número inválido")
    }
    const b = Number(segundoNumero) // transforme
      if (isNaN(b)) {
        throw new Error("Número inválido")
    }


    switch (respostaOperação) {
      case "+":
        const resposta = adicao(a, b);
        console.log(`Resposta da operação: ${resposta}`);
        break;
      case "-":
        const respostaSub = subtracao(a, b);
        console.log(`Resposta da operação: ${respostaSub}`);
        break;
      case "*":
        const respostaMulti = multiplicacao(a, b);
        console.log(`Resposta da operação: ${respostaMulti}`);
        break;
      case "/":
        const respostaDiv = divisao(a, b);
        console.log(`Resposta da operação: ${respostaDiv}`);
        break;

      default:
        throw new Error(`Não suportamos essa operação`);
    }

  } catch (erro) {
      console.log(erro)
  } finally {
      interfaceConsole.close();
  }
}

main().catch(console.log);