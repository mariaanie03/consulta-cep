function buscarCEP() {
    // Pega o valor do input e remove caracteres que não sejam números (ex: pontos e traços)
    const cepInput = document.getElementById('cep').value;
    const cep = cepInput.replace(/\D/g, ''); 
    const resultadoDiv = document.getElementById('resultado');

    // Limpa o resultado anterior e mostra um "Carregando..."
    resultadoDiv.innerHTML = '<p>Buscando...</p>';

    // Validação básica: verifica se tem 8 dígitos
    if (cep.length !== 8) {
        resultadoDiv.innerHTML = '<p style="color: red;">O CEP deve conter exatamente 8 números.</p>';
        return;
    }

    // Construir a URL da API ViaCEP
    const url = `https://viacep.com.br/ws/${cep}/json/`;

    // Fazer a requisição usando fetch
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Erro na requisição: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            if (data.erro) {
                resultadoDiv.innerHTML = '<p style="color: red;">CEP não encontrado.</p>';
            } else {
                // Exibe os dados formatados
                resultadoDiv.innerHTML = `
                    <p><strong>CEP:</strong> ${data.cep}</p>
                    <p><strong>Logradouro:</strong> ${data.logradouro || 'N/A'}</p>
                    <p><strong>Bairro:</strong> ${data.bairro || 'N/A'}</p>
                    <p><strong>Cidade:</strong> ${data.localidade}</p>
                    <p><strong>Estado:</strong> ${data.uf}</p>
                `;
            }
        })
        .catch(error => {
            resultadoDiv.innerHTML = `<p style="color: red;">Erro ao buscar CEP: ${error.message}</p>`;
        });
}

// Evento para permitir busca ao pressionar a tecla "Enter"
document.getElementById('cep').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        buscarCEP();
    }
});