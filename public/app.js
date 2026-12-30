const images = ['1f.jpg', '2f.jpg', '3f.jpg', '4f.jpg'];
const targetImage = document.querySelector('.cv-image img');
let i = 1;

targetImage.addEventListener('click', () => {

    targetImage.style.opacity = '0';

    setTimeout(() => {

        if (i === images.length) {
            i = 0;
        }

        targetImage.src = 'images/' + images[i];
        i++;

        targetImage.style.opacity = '1';

    }, 200);

})