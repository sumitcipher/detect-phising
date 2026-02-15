// Dark Mode Toggle
const toggle = document.getElementById('dark-mode-toggle');
toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    toggle.innerHTML = document.body.classList.contains('dark-mode') ? '<i class="fas fa-sun"></i> Light Mode' : '<i class="fas fa-moon"></i> Dark Mode';
});

// Phishing Detection Logic
const scanBtn = document.getElementById('scan-btn');
const inputText = document.getElementById('input-text');
const resultBox = document.getElementById('result');

scanBtn.addEventListener('click', () => {
    const text = inputText.value.toLowerCase();
    if (!text.trim()) {
        alert('Please paste some text to scan!');
        return;
    }

    let flags = [];
    let risk = 'low';

    // Check for urgent language
    if (/\b(urgent|immediate|act now|account suspended|limited time)\b/.test(text)) {
        flags.push('Urgent language detected.');
        risk = risk === 'low' ? 'medium' : 'high';
    }

    // Check for suspicious links (simple regex for URLs)
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const urls = text.match(urlRegex);
    if (urls) {
        flags.push('Suspicious links found: ' + urls.join(', '));
        risk = 'high';
    }

    // Check for generic greetings
    if (/\b(dear customer|hello user|valued member)\b/.test(text)) {
        flags.push('Generic greeting used.');
        risk = risk === 'low' ? 'medium' : 'high';
    }

    // Check for requests for info
    if (/\b(password|ssn|credit card|bank details|personal info)\b/.test(text)) {
        flags.push('Request for sensitive information.');
        risk = 'high';
    }

    // Display result
    resultBox.style.display = 'block';
    resultBox.className = `result-box ${risk}`;
    resultBox.innerHTML = `<strong>Risk Level: ${risk.toUpperCase()}</strong><br>${flags.length ? flags.join('<br>') : 'No obvious phishing signs detected, but stay cautious!'}`;
});

// Quiz Logic (unchanged from before)
const questions = [
    {
        question: "What is a common sign of a phishing email?",
        options: ["Personalized greeting", "Urgent request for action", "Official logo", "Short message"],
        answer: 1
    },
    {
        question: "Should you click on links in unsolicited emails?",
        options: ["Yes, always", "No, never", "Only if from a friend", "Only if it looks safe"],
        answer: 1
    },
    {
        question: "What should you do if you suspect a phishing text?",
        options: ["Reply with your info", "Ignore and delete", "Forward to friends", "Click the link to check"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const resultQuizEl = document.getElementById('result-quiz');

function loadQuestion() {
    const q = questions[currentQuestion];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = '';
    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.textContent = option;
        btn.onclick = () => selectAnswer(index);
        optionsEl.appendChild(btn);
    });
}

function selectAnswer(index) {
    if (index === questions[currentQuestion].answer) {
        score++;
    }
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    questionEl.textContent = '';
    optionsEl.innerHTML = '';
    nextBtn.style.display = 'none';
    resultQuizEl.textContent = `You scored ${score}/${questions.length}. Great job staying vigilant!`;
}

loadQuestion();