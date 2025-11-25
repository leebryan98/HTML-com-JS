const form = document.getElementById('form-number');
const valorA = document.getElementById('campo-a');
const valorB = document.getElementById('campo-b');
const mensagemSucessoContainer = document.querySelector('.success-message');
const mensagemErroContainer = document.querySelector('.error-message');
let formEValido = false;

function validaNumero() {
    const numeroA = Number(valorA.value);
    const numeroB = Number(valorB.value);
    return numeroB > numeroA;
}

form.addEventListener('submit', function(e){
    e.preventDefault();

    const mensagemSucesso = `Muito bem! O valor do campo B: <b>${valorB.value}</b> é maior que o valor do campo A: <b>${valorA.value}</b>`;
    formEValido = validaNumero()

    if (formEValido) {
        mensagemSucessoContainer.innerHTML = mensagemSucesso;
        mensagemSucessoContainer.style.display = 'block';
        mensagemErroContainer.style.display = 'none';
        valorA.value = '';
        valorB.value = '';
    } else {
        mensagemErroContainer.style.display = 'block'
        mensagemSucessoContainer.style.display = 'none'
    }
})

valorA.addEventListener('input', validarAoDigitar);
valorB.addEventListener('input', validarAoDigitar);

function validarAoDigitar() {
    formEValido = validaNumero()

    if(!formEValido) {
        valorA.classList.add('error');
        valorB.classList.add('error');
        mensagemErroContainer.style.display = 'block'
        mensagemSucessoContainer.style.display = 'none'
    } else {
        valorA.classList.remove('error');
        valorB.classList.remove('error');
        mensagemErroContainer.style.display = 'none'
    }
};