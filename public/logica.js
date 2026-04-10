document.addEventListener('DOMContentLoaded', () => {
    const submitBtn = document.getElementById('submitBtn');
    const textInput = document.getElementById('textInput');
    const imageContainer = document.getElementById('imageContainer');

    submitBtn.addEventListener('click', async () => {
        const text = textInput.value.trim();
        if (text) {
            console.log('Texto enviado:', text);
            // Llamar al servidor con el prompt
            const response = await fetch(`/api/image?prompt=${encodeURIComponent(text)}`);
            if (response.ok) {
                const blob = await response.blob();
                const imageUrl = URL.createObjectURL(blob);
                imageContainer.innerHTML = `<img src="${imageUrl}" alt="Imagen generada">`;
            } else {
                imageContainer.innerHTML = '<p>Error al generar la imagen</p>';
            }
        }
    });
    
    textInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            submitBtn.click();
        }
    });
});