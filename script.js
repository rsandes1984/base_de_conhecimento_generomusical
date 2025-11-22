document.getElementById('search-form').addEventListener('submit', async function(event) {
    event.preventDefault(); // Impede o envio do formulário
    const query = document.getElementById('genre-input').value.trim();
    
    // Elementos da UI
    const container = document.querySelector('.container');
    const loadingContainer = document.getElementById('loading-container');
    const progressBar = document.getElementById('progress-bar');
    const searchResults = document.getElementById('search-results');
    
    if (!query) {
        searchResults.innerHTML = '<p>Por favor, digite um gênero musical.</p>';
        return;
    }

    // 1. Prepara a UI para o carregamento
    container.classList.add('searching-overlay'); // Adiciona o efeito translúcido
    searchResults.innerHTML = ''; // Limpa resultados antigos
    progressBar.style.width = '0%'; // Reseta a barra
    loadingContainer.style.display = 'block'; // Mostra o container de loading

    // 2. Inicia a animação da barra de progresso
    setTimeout(() => {
        progressBar.style.width = '100%';
    }, 100); // Pequeno delay para garantir que a transição CSS funcione

    // 3. Define o tempo total da animação e busca os dados em paralelo
    const animationDuration = 1500; // Duração da animação da barra em milissegundos

    try {
        // Espera pela animação E pela busca de dados
        const [_, genres] = await Promise.all([
            new Promise(resolve => setTimeout(resolve, animationDuration)), // Garante que a barra chegue a 100%
            fetch('data.json').then(res => res.json()) // Busca os dados
        ]);

        // 4. Processa e exibe os resultados
        const foundGenre = genres.find(genre => genre.name.toLowerCase() === query.toLowerCase());

        if (foundGenre) {
            searchResults.innerHTML = `
                <h2>${foundGenre.name}</h2>
                <p>${foundGenre.description}</p>
                <h3>Artistas Notáveis:</h3>
                <ul>
                    ${foundGenre.artists.map(artist => `<li><a href="${artist.url}" target="_blank" rel="noopener noreferrer">${artist.name}</a></li>`).join('')}
                </ul>
            `;
        } else {
            searchResults.innerHTML = `<p>O gênero "<strong>${query}</strong>" não foi encontrado em nossa base de dados.</p>`;
        }
    } catch (error) {
        console.error('Erro ao buscar os dados:', error);
        searchResults.innerHTML = '<p>Ocorreu um erro ao carregar os dados. Tente novamente mais tarde.</p>';
    } finally {
        // 5. Esconde a barra de carregamento ao final de tudo
        container.classList.remove('searching-overlay'); // Remove o efeito translúcido
        loadingContainer.style.display = 'none';
    }
});