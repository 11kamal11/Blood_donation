document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('donationForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const fullname = document.getElementById('fullname').value;
        const email = document.getElementById('email').value;
        const bloodgroup = document.getElementById('bloodgroup').value;
        const age = document.getElementById('age').value;
        
        if(fullname && bloodgroup && email && age) {
            const donorData = {
                fullname,
                email,
                bloodgroup,
                age
            };

            fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(donorData)
            })
            .then(response => {
                if (response.ok) {
                    window.location.href = 'thanks.html';
                } else {
                    alert('Something went wrong. Please try again.');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Error connecting to the server.');
            });
        } else {
            alert('Please fill in all required fields.');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Text Rotation Logic
    const changingText = document.getElementById('changing-text');
    const phrases = ["Save Lives", "Be a Hero", "Give Hope", "Share Life"];
    let phraseIndex = 0;

    setInterval(() => {
        phraseIndex = (phraseIndex + 1) % phrases.length;
        changingText.style.opacity = 0;
        setTimeout(() => {
            changingText.textContent = phrases[phraseIndex];
            changingText.style.opacity = 1;
        }, 500);
    }, 3000);

    // Quote Rotation Logic
    const quoteText = document.querySelector('.quote-container blockquote');
    const quotes = [
        "Excuses never save a life, Blood Donation does.",
        "A single pint can save three lives, a single gesture can create a million smiles.",
        "Blood Donation costs you nothing, but it can mean the world to someone in need.",
        "Heroes come in all types and sizes."
    ];
    let quoteIndex = 0;

    setInterval(() => {
        quoteIndex = (quoteIndex + 1) % quotes.length;
        quoteText.style.opacity = 0;
        setTimeout(() => {
            quoteText.textContent = quotes[quoteIndex];
            quoteText.style.opacity = 1;
        }, 500);
    }, 5000);
});