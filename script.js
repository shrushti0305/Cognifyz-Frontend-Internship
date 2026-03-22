// ===========================
// TASK 4: Interactive Background
// ===========================
const gradients = [
    "linear-gradient(135deg, #4d0019 0%, #80002a 50%, #b38600 100%)", 
    "linear-gradient(135deg, #0a1628 0%, #0d2b55 50%, #1a5276 100%)", 
    "linear-gradient(135deg, #1a0533 0%, #4a0e8f 50%, #7d3caf 100%)", 
    "linear-gradient(135deg, #003d2b 0%, #006644 50%, #b38600 100%)", 
    "linear-gradient(135deg, #1c0a00 0%, #4d2600 50%, #a05c00 100%)", 
    "linear-gradient(135deg, #2d0033 0%, #660033 50%, #cc6600 100%)", 
    "linear-gradient(135deg, #001a33 0%, #003366 50%, #b38600 100%)", 
];

let currentIndex = 0;

function changeBackground() {
    let nextIndex;
    do {
        nextIndex = Math.floor(Math.random() * gradients.length);
    } while (nextIndex === currentIndex);
    currentIndex = nextIndex;
    document.body.style.background = gradients[currentIndex];
}

// ===========================
// TASK 5: API Integration (ZenQuotes)
// ===========================
async function fetchQuote() {
    try {
        const response = await fetch(
            'https://api.allorigins.win/get?url=' + encodeURIComponent('https://zenquotes.io/api/random')
        );
        const raw = await response.json();
        const data = JSON.parse(raw.contents);
        const quote = data[0];
        document.getElementById('quote').innerText = `"${quote.q}" — ${quote.a}`;
    } catch (err) {
        // Fallback quotes if API fails
        const fallbacks = ["First, solve the problem. Then, write the code.", "Simplicity is the soul of efficiency."];
        document.getElementById('quote').innerText = `"${fallbacks[Math.floor(Math.random() * fallbacks.length)]}"`;
    }
}
fetchQuote();

// ===========================
// TASK 6: Validation + Formspree Mailing
// ===========================
const form = document.getElementById('contactForm');

form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const nameErr = document.getElementById('nameError');
    const emailErr = document.getElementById('emailError');
    const statusMsg = document.getElementById('successMsg');
    const submitBtn = document.getElementById('submit-btn');

    // Reset messages
    nameErr.innerText = '';
    emailErr.innerText = '';
    statusMsg.innerText = '';

    let valid = true;

    // Basic Validation
    if (name === '') {
        nameErr.innerText = '⚠️ Name is required.';
        valid = false;
    }

    if (email === '') {
        emailErr.innerText = '⚠️ Email is required.';
        valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailErr.innerText = '⚠️ Enter a valid email address.';
        valid = false;
    }

    // AJAX Submission to Formspree
    if (valid) {
        submitBtn.innerText = "Sending... 🚀";
        submitBtn.disabled = true;

        const data = new FormData(e.target);

        try {
            const response = await fetch(e.target.action, {
                method: 'POST',
                body: data,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                statusMsg.style.color = "#a8ff78"; 
                statusMsg.innerText = '🚀 Message sent! Check your inbox soon.';
                form.reset();
            } else {
                statusMsg.style.color = "#ff6b6b";
                statusMsg.innerText = '❌ Failed to send message.';
            }
        } catch (error) {
            statusMsg.style.color = "#ff6b6b";
            statusMsg.innerText = '❌ Connection error.';
        } finally {
            submitBtn.innerText = "Send Message 🚀";
            submitBtn.disabled = false;
            // Clear status after 5 seconds
            setTimeout(() => { statusMsg.innerText = ''; }, 5000);
        }
    }
});