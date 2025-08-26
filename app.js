let listaNumerosSorteados = [];
let numeroMaximo = 100;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 0;

function exibirTextoNaTela(tag, texto)
{
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, `Brazilian Portuguese Female`, {rate:1.2});
}

function telaInicial()
{
    exibirTextoNaTela(`h1`, `Jogo do Número Secreto!`);
    exibirTextoNaTela(`p`, `Escolha um número entre 1 e ${numeroMaximo}:`);
}

function verificarChute()
{
    if(document.querySelector(`input`).value == ``)
    {
        alert(`Você precisa colocar um número no campo para poder chutar!`);
    } else 
        {
            let escolhaJogador = document.querySelector(`input`).value;
            tentativas++;
            let palavraTentativa = tentativas == 1 ? `tentativa` : `tentativas`;
            let palavraApenas = tentativas > 7 ? `` : `apenas`;

            if (numeroSecreto == escolhaJogador)
            {
                exibirTextoNaTela(`h1`, `Parabéns! Você acertou!`);
                exibirTextoNaTela(`p`, `Você precisou de ${palavraApenas} ${tentativas} ${palavraTentativa}!`);
                desabilitarBotoes(true, false);
            } else
                {
                    if (numeroSecreto > escolhaJogador)
                    {
                        exibirTextoNaTela(`p`, `O número secreto é maior que ${escolhaJogador}, tente novamente!`);
                    } else 
                       {
                    exibirTextoNaTela(`p`, `O número secreto é menor que ${escolhaJogador}, tente novamente!`); 
                        }

                    limparCampo();
                }
        }
}

function desabilitarBotoes(btn1, btn2)
{
    document.getElementById(`escolha_jogador`).disabled = btn1;
    document.getElementById(`reiniciar`).disabled = btn2;
}

function gerarNumeroAleatorio()
{
    desabilitarBotoes(false, true);
    telaInicial();
    let numeroAleatorio = Math.floor(Math.random() * numeroMaximo) + 1;
    let elementosLista = listaNumerosSorteados.length;
    if(elementosLista == numeroMaximo)
        {
            listaNumerosSorteados = [];
        }
    if (listaNumerosSorteados.includes(numeroAleatorio))
        {
            return gerarNumeroAleatorio();
        } else
            {
                listaNumerosSorteados.push(numeroAleatorio);
                return numeroAleatorio;
            }
}

function limparCampo() 
{
    document.querySelector(`input`).value = ``;
}

function novoJogo()
{
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 0;
}