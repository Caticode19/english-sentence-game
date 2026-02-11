// Frasi target (presente semplice, affermative, negative, interrogative)
let sentences = [
    { correct: "She plays the piano.", words: ["She", "plays", "the", "piano."] },
    { correct: "They do not like apples.", words: ["They", "do", "not", "like", "apples."] },
    { correct: "Does he read books?", words: ["Does", "he", "read", "books?"] },
    { correct: "We go to school every day.", words: ["We", "go", "to", "school", "every", "day."] },
    { correct: "I do not watch TV.", words: ["I", "do", "not", "watch", "TV."] },
    { correct: "Do you play football?", words: ["Do", "you", "play", "football?"] },
    { correct: "He does not eat fish.", words: ["He", "does", "not", "eat", "fish."] },
    { correct: "She likes ice cream.", words: ["She", "likes", "ice", "cream."] },
    { correct: "Do we have homework?", words: ["Do", "we", "have", "homework?"] },
    { correct: "You do not run fast.", words: ["You", "do", "not", "run", "fast."] }
];



let current = 0; // Indice della frase corrente
let score = 0; // Punteggio dell'utente
let selected = []; // Indici delle parole selezionate dall'utente
let shuffled = []; // Array delle parole mescolate
let totalSentences = () => sentences.length; // Restituisce il numero totale di frasi

// Mescola le parole di una frase usando l'algoritmo di Fisher-Yates
function shuffle(array) {
    let arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Mostra la frase corrente, mescola le parole e resetta la selezione
function renderSentence() {
    document.getElementById('result').textContent = '';
    document.getElementById('answer-box').innerHTML = '';
    selected = [];
    let s = sentences[current];
    shuffled = shuffle(s.words);
    const box = document.getElementById('sentence-box');
    box.innerHTML = '';
    // Crea gli elementi delle parole mescolate
    shuffled.forEach((word, idx) => {
        const span = document.createElement('span');
        span.textContent = word;
        span.className = 'word';
        span.onclick = () => selectWord(idx); // Seleziona la parola al click
        box.appendChild(span);
    });
    document.getElementById('sentence-number').textContent = `Sentence ${current + 1} of ${totalSentences()}`;
    document.getElementById('check-btn').disabled = false;
    document.getElementById('next-btn').disabled = true;
    document.getElementById('check-btn').onclick = checkAnswer;
}

// Aggiunge l'indice della parola selezionata all'array 'selected'
function selectWord(idx) {
    if (selected.includes(idx)) return;
    selected.push(idx);
    updateAnswerBox();
    document.getElementsByClassName('word')[idx].classList.add('selected');
}

// Aggiorna la visualizzazione delle parole selezionate dall'utente
function updateAnswerBox() {
    const answerBox = document.getElementById('answer-box');
    answerBox.innerHTML = '';
    selected.forEach((idx, i) => {
        const span = document.createElement('span');
        span.textContent = shuffled[idx];
        span.className = 'answer-word';
        span.onclick = () => removeWord(i); // Permette di rimuovere la parola selezionata
        answerBox.appendChild(span);
    });
}

// Rimuove una parola selezionata dall'array 'selected' e aggiorna la visualizzazione
function removeWord(selIdx) {
    const idx = selected[selIdx];
    selected.splice(selIdx, 1);
    document.getElementsByClassName('word')[idx].classList.remove('selected');
    updateAnswerBox();
}

// Controlla se la frase costruita dall'utente è corretta
function checkAnswer() {
    const userSentence = selected.map(idx => shuffled[idx]).join(' ');
    let correct = sentences[current].correct;
    if (userSentence === correct) {
        document.getElementById('result').textContent = 'Correct!';
        document.getElementById('result').style.color = '#388e3c';
        score++; // Incrementa il punteggio se la risposta è corretta
    } else {
        document.getElementById('result').textContent = `Wrong! Correct: ${correct}`;
        document.getElementById('result').style.color = '#d32f2f';
    }
    document.getElementById('score').textContent = `Score: ${score} / ${totalSentences()}`;
    document.getElementById('check-btn').disabled = true;
    document.getElementById('next-btn').disabled = false;
}

// Passa alla frase successiva o termina il gioco se sono finite le frasi
function nextSentence() {
    current++;
    if (current < totalSentences()) {
        renderSentence();
    } else {
        document.getElementById('game-area').innerHTML = `<h2>Game Over</h2><div class='score'>Final Score: ${score} / ${totalSentences()}</div>`;
    }
}

// Collega il pulsante "Next" alla funzione per la frase successiva
document.getElementById('next-btn').onclick = nextSentence;

// Avvia il gioco mostrando la prima frase
renderSentence();
