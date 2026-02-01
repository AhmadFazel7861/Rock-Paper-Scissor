const choices = document.querySelectorAll('.choice');
const userText = document.getElementById('user-choice');
const computerText = document.getElementById('computer-choice');
const resultText = document.getElementById('result');

choices.forEach(choice => {
    choice.addEventListener('click', () => {
        const userChoice = choice.dataset.choice;
        
        fetch('/play', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ choice: userChoice })
        })
        .then(response => response.json())
        .then(data => {
            userText.textContent = `Your Choice: ${data.user}`;
            computerText.textContent = `Computer Choice: ${data.computer}`;
            resultText.textContent = `Result: ${data.result}`;
            
            // simple animation
            resultText.style.color = data.result.includes("win") ? 'yellow' : data.result === "Tie" ? 'white' : 'red';
            resultText.style.transform = 'scale(1.3)';
            setTimeout(() => resultText.style.transform = 'scale(1)', 300);
        });
    });
});
