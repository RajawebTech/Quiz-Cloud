function startQuiz() {
    document.getElementById("welcomeScreen").style.display = "none";

    const quizScreen = document.getElementById("quizScreen");
    quizScreen.classList.remove("d-none");

    loadQuestion();
}

const quizData = [
    {
        question: "What is AWS EC2?",
        options: ["Storage", "Virtual Server", "Database", "Network"],
        answer: "Virtual Server",
        reason: "EC2 provides virtual servers in the cloud."
    },
    {
        question: "What is AWS S3 used for?",
        options: ["Compute", "Storage", "Networking", "Database"],
        answer: "Storage",
        reason: "S3 is used to store files like images and backups."
    },
    {
        question: "What is AWS Lambda?",
        options: ["Serverless compute", "Storage", "Database", "VM"],
        answer: "Serverless compute",
        reason: "Lambda runs code without managing servers."
    },
    {
        question: "What is DynamoDB?",
        options: ["Relational DB", "NoSQL DB", "Storage", "VM"],
        answer: "NoSQL DB",
        reason: "DynamoDB is a NoSQL database service."
    },
    {
        question: "Which service is used for monitoring?",
        options: ["CloudWatch", "EC2", "S3", "IAM"],
        answer: "CloudWatch",
        reason: "CloudWatch monitors AWS resources and logs."
    },
    {
        question: "What does IAM stand for?",
        options: ["Identity Access Management", "Internet Access Mode", "Instance Access Management", "Internal AWS Management"],
        answer: "Identity Access Management",
        reason: "IAM controls user access and permissions."
    },
    {
        question: "Which service provides CDN?",
        options: ["CloudFront", "CloudWatch", "Route53", "EC2"],
        answer: "CloudFront",
        reason: "CloudFront delivers content globally with low latency."
    },
    {
        question: "What is Route 53?",
        options: ["DNS Service", "Storage", "Compute", "Monitoring"],
        answer: "DNS Service",
        reason: "Route 53 manages domain names and routing."
    },
    {
        question: "What is AWS RDS?",
        options: ["NoSQL DB", "Relational Database Service", "Storage", "Compute"],
        answer: "Relational Database Service",
        reason: "RDS manages relational databases like MySQL."
    },
    {
        question: "Which service is used for messaging?",
        options: ["SQS", "EC2", "Lambda", "S3"],
        answer: "SQS",
        reason: "SQS is used for sending messages between systems."
    },
    {
        question: "What is AWS EBS?",
        options: ["Block Storage", "Object Storage", "File Storage", "Database"],
        answer: "Block Storage",
        reason: "EBS provides block-level storage volumes for EC2 instances."
    },
    {
        question: "Which AWS service is used for load balancing?",
        options: ["ELB", "S3", "IAM", "Lambda"],
        answer: "ELB",
        reason: "Elastic Load Balancer distributes incoming traffic across multiple servers."
    }
    
];

let currentQuestion = 0;
let userAnswers = new Array(quizData.length).fill(null);

let currentTeam = "A";
let scoreA = 0;
let scoreB = 0;

function setTeam(team) {
    currentTeam = team;
    alert("Now Team " + team + " turn");
}

function loadQuestion() {
    const quizContainer = document.getElementById("quiz");
    const q = quizData[currentQuestion];

    quizContainer.innerHTML = `
        <div class="fade-in">
            <h5>Question ${currentQuestion + 1}</h5>
            <p>${q.question}</p>

            ${q.options.map(opt => `
                <div>
                    <input type="radio" name="option" value="${opt}"
                    ${userAnswers[currentQuestion] === opt ? "checked" : ""}
                    onclick="checkAnswer('${opt}')">
                    <label>${opt}</label>
                </div>
            `).join("")}

            <p id="feedback" class="fw-bold mt-2"></p>
            <p id="reason"></p>
        </div>
    `;

    if (userAnswers[currentQuestion]) {
        checkAnswer(userAnswers[currentQuestion]);
    }
}

function checkAnswer(selected) {
    userAnswers[currentQuestion] = selected;

    const correct = quizData[currentQuestion].answer;
    const reason = quizData[currentQuestion].reason;

    const feedback = document.getElementById("feedback");
    const reasonBox = document.getElementById("reason");

    if (selected === correct) {
        feedback.innerHTML = `✅ Correct! (Team ${currentTeam} +1)`;
        feedback.style.color = "#00ff9f";

        if (currentTeam === "A") {
            scoreA++;
        } else {
            scoreB++;
        }
    } else {
        feedback.innerHTML = "❌ Wrong!";
        feedback.style.color = "#ff4d4d";
    }

    reasonBox.innerHTML = `💡 Correct: ${correct}<br>📘 ${reason}`;

    document.getElementById("scoreA").innerText = scoreA;
    document.getElementById("scoreB").innerText = scoreB;
}

function nextQuestion() {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResult();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function showResult() {
    document.getElementById("quiz").innerHTML = `
        <div class="text-center fade-in">
            <h3>🏁 Quiz Completed!</h3>
            <h4>Team A: ${scoreA}</h4>
            <h4>Team B: ${scoreB}</h4>
            <h2 class="mt-3">
                ${scoreA > scoreB ? "🏆 Team A Wins!" : scoreB > scoreA ? "🏆 Team B Wins!" : "🤝 It's a Tie!"}
            </h2>
        </div>
    `;
}

loadQuestion();