let collectedItems = 0;
document.getElementById('collect').addEventListener('click', () => {
    while (collectedItems < 10) {
        collectedItems++;
        document.getElementById('items').textContent = `Itens coletados: ${collectedItems}`;
        break;
    }

    if (collectedItems === 10) {
        document.getElementById('win-message').textContent = 'Parabéns! Você coletou todas as moedas!';
        document.getElementById('collect').disabled = true;
    }
});