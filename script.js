 const questions = {
            easy: [
                {
                    emoji: "🦠",
                    question: "What is the basic unit of life?",
                    answers: ["Cell", "Atom", "Molecule", "Tissue"],
                    correct: 0
                },
                {
                    emoji: "🌱",
                    question: "What do plants need to make their own food?",
                    answers: ["Sunlight and water", "Only soil", "Only air", "Only sunlight"],
                    correct: 0
                },
                {
                    emoji: "🐕",
                    question: "Which group do dogs belong to?",
                    answers: ["Mammals", "Birds", "Fish", "Reptiles"],
                    correct: 0
                },
                {
                    emoji: "🧫",
                    question: "What part of the plant makes food?",
                    answers: ["Leaves", "Roots", "Stem", "Flowers"],
                    correct: 0
                },
                {
                    emoji: "🦠",
                    question: "What controls what goes in and out of a cell?",
                    answers: ["Cell membrane", "Nucleus", "Cytoplasm", "Mitochondria"],
                    correct: 0
                }
            ],
            medium: [
                {
                    emoji: "🌱",
                    question: "What is the process by which plants make their own food called?",
                    answers: ["Photosynthesis", "Respiration", "Digestion", "Absorption"],
                    correct: 0
                },
                {
                    emoji: "🦠",
                    question: "Which organelle is known as the 'powerhouse of the cell'?",
                    answers: ["Mitochondria", "Nucleus", "Ribosome", "Vacuole"],
                    correct: 0
                },
                {
                    emoji: "🐸",
                    question: "Animals that can live both on land and in water are called:",
                    answers: ["Amphibians", "Reptiles", "Mammals", "Birds"],
                    correct: 0
                },
                {
                    emoji: "🧬",
                    question: "What does DNA stand for?",
                    answers: ["Deoxyribonucleic Acid", "Dynamic Nuclear Acid", "Double Nucleic Acid", "Deoxyribose Nucleic Acid"],
                    correct: 0
                },
                {
                    emoji: "🌿",
                    question: "What gas do plants release during photosynthesis?",
                    answers: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
                    correct: 0
                }
            ],
            hard: [
                {
                    emoji: "🦠",
                    question: "Which organelle contains the cell's genetic material?",
                    answers: ["Nucleus", "Mitochondria", "Endoplasmic reticulum", "Golgi apparatus"],
                    correct: 0
                },
                {
                    emoji: "🌱",
                    question: "In which part of the chloroplast does photosynthesis occur?",
                    answers: ["Thylakoids", "Stroma", "Outer membrane", "Inner membrane"],
                    correct: 0
                },
                {
                    emoji: "🧬",
                    question: "What is the complementary base pair to Adenine in DNA?",
                    answers: ["Thymine", "Guanine", "Cytosine", "Uracil"],
                    correct: 0
                },
                {
                    emoji: "🔬",
                    question: "Which kingdom do bacteria belong to?",
                    answers: ["Prokaryotae", "Protista", "Fungi", "Plantae"],
                    correct: 0
                },
                {
                    emoji: "🧫",
                    question: "What is the process of cell division that produces gametes?",
                    answers: ["Meiosis", "Mitosis", "Binary fission", "Budding"],
                    correct: 0
                }
            ]
        };

        let currentDifficulty = '';
        let currentQuestionIndex = 0;
        let score = 0;
        let totalQuestions = 0;
        let answered = false;

        // Create floating background cells
        function createFloatingCells() {
            const cells = ['🔬🦠', '🧫', '🧬', '🌱'];
            setInterval(() => {
                const cell = document.createElement('div');
                cell.className = 'floating-cell';
                cell.textContent = cells[Math.floor(Math.random() * cells.length)];
                cell.style.left = Math.random() * 100 + '%';
                cell.style.animationDuration = (Math.random() * 5 + 5) + 's';
                document.body.appendChild(cell);
                
                setTimeout(() => {
                    cell.remove();
                }, 10000);
            }, 2000);
        }

        function startQuiz(difficulty) {
            currentDifficulty = difficulty;
            currentQuestionIndex = 0;
            score = 0;
            totalQuestions = questions[difficulty].length;
            answered = false;

            document.getElementById('difficultySelector').style.display = 'none';
            document.getElementById('quizContainer').style.display = 'block';
            
            updateProgress();
            showQuestion();
        }

        function showQuestion() {
            const question = questions[currentDifficulty][currentQuestionIndex];
            document.getElementById('questionEmoji').textContent = question.emoji;
            document.getElementById('questionText').textContent = question.question;
            
            const answersContainer = document.getElementById('answersContainer');
            answersContainer.innerHTML = '';
            
            question.answers.forEach((answer, index) => {
                const button = document.createElement('button');
                button.className = 'answer-btn';
                button.textContent = answer;
                button.onclick = () => selectAnswer(index, question.correct);
                answersContainer.appendChild(button);
            });
            
            document.getElementById('nextBtn').style.display = 'none';
            answered = false;
        }

        function selectAnswer(selectedIndex, correctIndex) {
            if (answered) return;
            answered = true;
            
            const buttons = document.querySelectorAll('.answer-btn');
            buttons.forEach((button, index) => {
                if (index === correctIndex) {
                    button.classList.add('correct');
                } else if (index === selectedIndex && selectedIndex !== correctIndex) {
                    button.classList.add('incorrect');
                }
                button.style.pointerEvents = 'none';
            });
            
            if (selectedIndex === correctIndex) {
                score++;
            }
            
            updateProgress();
            document.getElementById('nextBtn').style.display = 'block';
        }

        function nextQuestion() {
            currentQuestionIndex++;
            if (currentQuestionIndex < totalQuestions) {
                showQuestion();
            } else {
                showCompletion();
            }
        }

        function updateProgress() {
            const progress = ((currentQuestionIndex + (answered ? 1 : 0)) / totalQuestions) * 100;
            document.getElementById('progressFill').style.width = progress + '%';
            document.getElementById('scoreDisplay').textContent = `Score: ${score}/${currentQuestionIndex + (answered ? 1 : 0)}`;
            
            // Update plant progress
            const plantEmoji = document.getElementById('plantProgress');
            if (progress < 40) {
                plantEmoji.textContent = '🌱';
            } else if (progress < 80) {
                plantEmoji.textContent = '🌿';
            } else {
                plantEmoji.textContent = '🌳';
            }
        }

        function showCompletion() {
            document.getElementById('quizContainer').style.display = 'none';
            document.getElementById('completionScreen').style.display = 'block';
            
            const percentage = Math.round((score / totalQuestions) * 100);
            document.getElementById('finalScore').textContent = `Final Score: ${score}/${totalQuestions} (${percentage}%)`;
            
            // Create floating leaves animation
            createFloatingLeaves();
        }

        function createFloatingLeaves() {
            const leaves = ['🍃', '🌿', '🍀'];
            for (let i = 0; i < 15; i++) {
                setTimeout(() => {
                    const leaf = document.createElement('div');
                    leaf.className = 'floating-leaf';
                    leaf.textContent = leaves[Math.floor(Math.random() * leaves.length)];
                    leaf.style.left = Math.random() * 100 + '%';
                    leaf.style.top = Math.random() * 100 + '%';
                    leaf.style.animationDelay = Math.random() * 2 + 's';
                    document.getElementById('completionScreen').appendChild(leaf);
                    
                    setTimeout(() => {
                        leaf.remove();
                    }, 6000);
                }, i * 200);
            }
        }

        function restartQuiz() {
            document.getElementById('completionScreen').style.display = 'none';
            document.getElementById('difficultySelector').style.display = 'block';
            document.getElementById('plantProgress').textContent = '🌱';
            document.getElementById('progressFill').style.width = '0%';
            document.getElementById('scoreDisplay').textContent = 'Score: 0/0';
        }

   