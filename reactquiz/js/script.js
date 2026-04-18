// Variáveis globais
let questions = [];
let currentTopicIndex = 0;
let currentQuestionIndex = 0;
let correctAnswers = 0;
let incorrectAnswers = 0;
let totalQuestions = 0;

// Elementos do DOM
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-button');
const correctProgressFill = document.getElementById('correct-progress-fill');
const incorrectProgressFill = document.getElementById('incorrect-progress-fill');
const correctProgressText = document.getElementById('correct-progress-text');
const incorrectProgressText = document.getElementById('incorrect-progress-text');

// Carregar as questões do JSON
async function loadQuestions() {
    try {
        const response = await fetch('data/questions.json');
        const data = await response.json();
        questions = data.topics;
        totalQuestions = questions.reduce((total, topic) => total + topic.questions.length, 0);

        // Iniciar o quiz
        displayQuestion();
    } catch (error) {
        console.error('Erro ao carregar as questões:', error);
        questionText.textContent = 'Erro ao carregar as questões. Por favor, recarregue a página.';
    }
}

// Exibir a questão atual
function displayQuestion() {
    const currentTopic = questions[currentTopicIndex];
    const currentQuestion = currentTopic.questions[currentQuestionIndex];

    // Atualizar o texto da questão
    questionText.textContent = `[${currentTopic.name}] ${currentQuestion.question}`;

    // Limpar as opções anteriores
    optionsContainer.innerHTML = '';

    // Adicionar as novas opções
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-button';
        button.textContent = option;
        button.dataset.index = index;
        button.addEventListener('click', checkAnswer);
        optionsContainer.appendChild(button);
    });

    // Esconder o botão "Próxima"
    nextButton.style.display = 'none';
}

// Verificar a resposta selecionada
function checkAnswer(event) {
    const selectedIndex = parseInt(event.target.dataset.index);
    const currentTopic = questions[currentTopicIndex];
    const currentQuestion = currentTopic.questions[currentQuestionIndex];
    const correctIndex = currentQuestion.correctAnswer;

    // Desabilitar todas as opções
    const optionButtons = document.querySelectorAll('.option-button');
    optionButtons.forEach(button => {
        button.disabled = true;

        // Destacar a resposta correta
        if (parseInt(button.dataset.index) === correctIndex) {
            button.classList.add('correct');
        }
    });

    // Destacar a resposta selecionada se estiver incorreta
    if (selectedIndex !== correctIndex) {
        event.target.classList.add('incorrect');
        incorrectAnswers++;
    } else {
        correctAnswers++;
    }

    // Atualizar as barras de progresso
    updateProgressBars();

    // Mostrar o botão "Próxima"
    nextButton.style.display = 'block';
}

// Atualizar as barras de progresso
function updateProgressBars() {
    const correctPercentage = (correctAnswers / totalQuestions) * 100;
    const incorrectPercentage = (incorrectAnswers / totalQuestions) * 100;

    correctProgressFill.style.width = `${correctPercentage}%`;
    incorrectProgressFill.style.width = `${incorrectPercentage}%`;

    correctProgressText.textContent = `${Math.round(correctPercentage)}% Correto (${correctAnswers}/${totalQuestions})`;
    incorrectProgressText.textContent = `${Math.round(incorrectPercentage)}% Incorreto (${incorrectAnswers}/${totalQuestions})`;
}

// Ir para a próxima questão
function nextQuestion() {
    // Verificar se há mais questões no tópico atual
    if (currentQuestionIndex < questions[currentTopicIndex].questions.length - 1) {
        currentQuestionIndex++;
    } else {
        // Verificar se há mais tópicos
        if (currentTopicIndex < questions.length - 1) {
            currentTopicIndex++;
            currentQuestionIndex = 0;
        } else {
            // Fim do quiz
            const proficiency = Math.round((correctAnswers / totalQuestions) * 100);

            questionText.textContent = 'Parabéns! Você completou o quiz!';
            optionsContainer.innerHTML = `
                <div class="quiz-summary">
                    <p>✅ Respostas corretas: ${correctAnswers}</p>
                    <p>❌ Respostas incorretas: ${incorrectAnswers}</p>
                    <p>📊 Proficiência: <strong>${proficiency}%</strong></p>
                </div>
            `;

            nextButton.textContent = 'Reiniciar Quiz';
            nextButton.removeEventListener('click', nextQuestion);
            nextButton.addEventListener('click', restartQuiz);

            // Impede o displayQuestion após o fim
            return;
        }
    }

    // Exibir a próxima questão
    displayQuestion();
}

// Reiniciar o quiz
function restartQuiz() {
    currentTopicIndex = 0;
    currentQuestionIndex = 0;
    correctAnswers = 0;
    incorrectAnswers = 0;

    // Resetar as barras de progresso
    updateProgressBars();

    // Mudar o texto do botão de volta para "Próxima Questão"
    nextButton.textContent = 'Próxima Questão';
    nextButton.removeEventListener('click', restartQuiz);
    nextButton.addEventListener('click', nextQuestion);

    // Exibir a primeira questão
    displayQuestion();
}

// Eventos
nextButton.addEventListener('click', nextQuestion);
document.addEventListener('DOMContentLoaded', loadQuestions);
