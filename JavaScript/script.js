        //for image slider

       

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

        // Feedback form validation
        const feedbackForm = document.querySelector('form');
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const firstName = document.getElementById('first-name').value.trim();
            const lastName = document.getElementById('last-name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!firstName || !lastName || !email || !message) {
                alert('All fields are required! Please fill them in.');
                return;
            }

            if (!validateEmail(email)) {
                alert('Please enter a valid email address!');
                return;
            }

            alert(`Thank you, ${firstName}! Your feedback has been submitted successfully.`);
            feedbackForm.reset();
        });

        function validateEmail(email) {
            const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
            return emailPattern.test(email);
        }
    