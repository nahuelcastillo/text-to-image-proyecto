document.addEventListener('DOMContentLoaded', () => {
    const submitBtn = document.getElementById('submitBtn');
    const textInput = document.getElementById('textInput');
    const imageContainer = document.getElementById('imageContainer');
    const loader = document.getElementById('loader');
    const loaderText = document.getElementById('loaderText');
    const placeholder = document.querySelector('.placeholder');

    submitBtn.addEventListener('click', async () => {
        const text = textInput.value.trim();
        if (text) {
            console.log('Texto enviado:', text);
            
            // Ocultar placeholder y mostrar loader
            if (placeholder) placeholder.style.display = 'none';
            loader.classList.add('active');
            loaderText.classList.add('active');
            
            // Limpiar imagen anterior si existe
            const img = imageContainer.querySelector('img');
            if (img) img.remove();
            
            // Llamar al servidor con el prompt
            try {
                const response = await fetch(`/api/image?prompt=${encodeURIComponent(text)}`);
                
                // Ocultar loader
                loader.classList.remove('active');
                loaderText.classList.remove('active');
                
                if (response.ok) {
                    const blob = await response.blob();
                    const imageUrl = URL.createObjectURL(blob);
                    imageContainer.innerHTML += `<a href="${imageUrl}" download="${imageUrl}.jpg"><img src="${imageUrl}" alt="Imagen generada"></a>`;
                } else {
                    imageContainer.innerHTML += '<p style="color: #d32f2f;">Error al generar la imagen</p>';
                }
            } catch (error) {
                loader.classList.remove('active');
                loaderText.classList.remove('active');
                console.error('Error:', error);
                imageContainer.innerHTML += '<p style="color: #d32f2f;">Error en la solicitud</p>';
            }
        }
    });
    
    textInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && textInput.value.trim() !== '') {
            submitBtn.click();
        }
    });


});