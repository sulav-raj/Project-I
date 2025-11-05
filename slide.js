
        // Slider functionality
        const slides = document.getElementById('slides');
        const indicators = document.querySelectorAll('.indicator');
        const prev = document.getElementById('prev');
        const next = document.getElementById('next');
        let currentIndex = 0;

        function updateSlider(index) {
            slides.style.transform = `translateX(-${index * 100}%)`;
            indicators.forEach(indicator => indicator.classList.remove('active'));
            indicators[index].classList.add('active');
        }

        prev.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + indicators.length) % indicators.length;
            updateSlider(currentIndex);
        });

        next.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % indicators.length;
            updateSlider(currentIndex);
        });

        indicators.forEach(indicator => {
            indicator.addEventListener('click', () => {
                currentIndex = parseInt(indicator.getAttribute('data-index'));
                updateSlider(currentIndex);
            });
        });

        let autoSlide = setInterval(() => {
  currentIndex = (currentIndex + 1) % indicators.length;
  updateSlider(currentIndex);
}, 3000); // change slide every 3 seconds

const sliderWrapper = document.querySelector('.partners-slider-wrapper');
sliderWrapper.addEventListener('mouseenter', () => clearInterval(autoSlide));
sliderWrapper.addEventListener('mouseleave', () => {
  autoSlide = setInterval(() => {
    currentIndex = (currentIndex + 1) % indicators.length;
    updateSlider(currentIndex);
  }, 2800);
});

