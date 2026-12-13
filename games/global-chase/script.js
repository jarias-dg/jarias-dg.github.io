
var suspects = [
    { id: "hiba", name: "Hiba Ahmed", hair: "black", voice: "soft", hobby: "photography", food: "rice", transport: "public", img: "https://randomuser.me/api/portraits/women/17.jpg" },
    { id: "priyanka", name: "Priyanka Singh", hair: "black", voice: "soft", hobby: "coding", food: "rice", transport: "public", img: "https://randomuser.me/api/portraits/women/8.jpg" },
    { id: "anna", name: "Anna Maria", hair: "brown", voice: "sharp", hobby: "art", food: "fastfood", transport: "plane", img: "https://randomuser.me/api/portraits/women/56.jpg" },
    { id: "stella", name: "Stella McGraw", hair: "blonde", voice: "sharp", hobby: "journalism", food: "grilled", transport: "car", img: "https://randomuser.me/api/portraits/women/32.jpg" },
    { id: "yalwa", name: "Yalwa Ugochukwu", hair: "black", voice: "deep", hobby: "engineering", food: "rice", transport: "public", img: "https://randomuser.me/api/portraits/men/56.jpg" },
    { id: "karim", name: "Karim Hassan", hair: "black", voice: "deep", hobby: "engineering", food: "grilled", transport: "plane", img: "https://randomuser.me/api/portraits/men/41.jpg" },
    { id: "omar", name: "Omar Radwan", hair: "brown", voice: "deep", hobby: "photography", food: "grilled", transport: "car", img: "https://randomuser.me/api/portraits/men/44.jpg" },
    { id: "ernesto", name: "Ernesto Diógenes", hair: "brown", voice: "sharp", hobby: "coding", food: "fastfood", transport: "public", img: "https://randomuser.me/api/portraits/men/86.jpg" },
    { id: "yaman", name: "Yaman Hamada", hair: "black", voice: "deep", hobby: "engineering", food: "grilled", transport: "plane", img: "https://randomuser.me/api/portraits/men/12.jpg" },
    { id: "john", name: "John Andrew", hair: "blonde", voice: "soft", hobby: "journalism", food: "fastfood", transport: "car", img: "https://randomuser.me/api/portraits/men/81.jpg" }
];
var THIEF_ID = "yalwa";

//Game state
var playerName = "";
var timeLeft = 600;
var cluesCollected = [];
var evidence = { hair: null, voice: null, hobby: null, food: null, transport: null };
var warrantSuspect = null;
var gameActive = true;
var timerInterval = null;

//Loading the safe state
function loadState() {
    var saved = localStorage.getItem("gameState");
    if (saved) {
        var data = JSON.parse(saved);
        playerName = data.playerName || "";
        timeLeft = data.timeLeft || 600;
        cluesCollected = data.cluesCollected || [];
        evidence = data.evidence || { hair: null, voice: null, hobby: null, food: null, transport: null };
        warrantSuspect = data.warrantSuspect || null;
        gameActive = data.gameActive !== undefined ? data.gameActive : true;
    }
    if (timerInterval) clearInterval(timerInterval);
    startTimer();
    saveState();
}
function saveState() {
    var data = {
        playerName: playerName,
        timeLeft: timeLeft,
        cluesCollected: cluesCollected,
        evidence: evidence,
        warrantSuspect: warrantSuspect,
        gameActive: gameActive
    };
    localStorage.setItem("gameState", JSON.stringify(data));
}

//timer
function startTimer() {
    timerInterval = setInterval(function() {
        if (!gameActive) return;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            gameActive = false;
            saveState();
            window.location.href = "Time.html";
        } else {
            timeLeft--;
            updateTimerDisplay();
            saveState();
        }
    }, 1000);
}
function updateTimerDisplay() {
    var timerDiv = document.getElementById("gameTimer");
    if (!timerDiv) {
        var topBar = document.querySelector(".top-bar");
        if (topBar) {
            timerDiv = document.createElement("div");
            timerDiv.id = "gameTimer";
            timerDiv.style.marginLeft = "auto";
            timerDiv.style.color = "#FFD700";
            timerDiv.style.fontFamily = "monospace";
            timerDiv.style.fontSize = "1.2rem";
            topBar.appendChild(timerDiv);
        }
    }
    if (timerDiv) {
        var mins = Math.floor(timeLeft / 60);
        var secs = timeLeft % 60;
        timerDiv.textContent = "⏱️ " + mins + ":" + (secs < 10 ? "0" : "") + secs;
    }
}

// Show player name
function showPlayerName() {
    var topBar = document.querySelector(".top-bar");
    if (topBar && playerName && !document.getElementById("playerNameDisplay")) {
        var nameSpan = document.createElement("span");
        nameSpan.id = "playerNameDisplay";
        nameSpan.style.marginRight = "auto";
        nameSpan.style.color = "#FFD700";
        nameSpan.style.fontFamily = "var(--font-header)";
        nameSpan.textContent = "Detective, " + playerName;
        topBar.insertBefore(nameSpan, topBar.firstChild);
    }
}

//take evidence from clue text
function extractEvidence(text) {
    var ev = {};
    var lower = text.toLowerCase();
    if (lower.indexOf("black hair") !== -1) ev.hair = "black";
    if (lower.indexOf("brown hair") !== -1) ev.hair = "brown";
    if (lower.indexOf("blonde hair") !== -1) ev.hair = "blonde";
    if (lower.indexOf("soft voice") !== -1) ev.voice = "soft";
    if (lower.indexOf("sharp voice") !== -1) ev.voice = "sharp";
    if (lower.indexOf("deep voice") !== -1) ev.voice = "deep";
    if (lower.indexOf("photography") !== -1) ev.hobby = "photography";
    if (lower.indexOf("coding") !== -1) ev.hobby = "coding";
    if (lower.indexOf("art") !== -1) ev.hobby = "art";
    if (lower.indexOf("engineering") !== -1) ev.hobby = "engineering";
    if (lower.indexOf("journalism") !== -1) ev.hobby = "journalism";
    if (lower.indexOf("rice meal") !== -1 || lower.indexOf("rice-based") !== -1) ev.food = "rice";
    if (lower.indexOf("fast food") !== -1) ev.food = "fastfood";
    if (lower.indexOf("grilled food") !== -1) ev.food = "grilled";
    if (lower.indexOf("public transport") !== -1 || lower.indexOf("public taxi") !== -1) ev.transport = "public";
    if (lower.indexOf("plane") !== -1) ev.transport = "plane";
    if (lower.indexOf("car") !== -1) ev.transport = "car";
    return ev;
}
function collectClue(clueId, clueText) {
    if (!gameActive) return;
    for (var i = 0; i < cluesCollected.length; i++) {
        if (cluesCollected[i] === clueId) return;
    }
    cluesCollected.push(clueId);
    var newEv = extractEvidence(clueText);
    for (var key in newEv) {
        if (newEv[key] && !evidence[key]) {
            evidence[key] = newEv[key];
        }
    }
    saveState();
    alert("Clue collected!");
}

function setupClues() {
    var items = document.querySelectorAll(".clue-link-item");
    var pageName = window.location.pathname.split("/").pop().replace(".html", "");
    for (var i = 0; i < items.length; i++) {
        var checkbox = items[i].querySelector(".clue-toggle");
        if (!checkbox) continue;
        var clueTextDiv = items[i].querySelector(".clue-text");
        if (!clueTextDiv) continue;
        var clueText = clueTextDiv.innerText;
        var clueId = pageName + "_clue_" + i;
        var already = false;
        for (var j = 0; j < cluesCollected.length; j++) {
            if (cluesCollected[j] === clueId) already = true;
        }
        if (already) {
            checkbox.checked = true;
            checkbox.disabled = true;
        } else {
            checkbox.addEventListener("change", (function(id, text) {
                return function(e) {
                    if (this.checked) {
                        collectClue(id, text);
                        this.disabled = true;
                    }
                };
            })(clueId, clueText));
        }
    }
}

// Filters: 
function getDropdownValues() {
    var hair = document.getElementById("hair");
    var voice = document.getElementById("voice");
    var hobby = document.getElementById("hobby");
    var food = document.getElementById("food");
    var transport = document.getElementById("transport");
    var filters = {
        hair: hair ? hair.value : "",
        voice: voice ? voice.value : "",
        hobby: hobby ? hobby.value : "",
        food: food ? food.value : "",
        transport: transport ? transport.value : ""
    };
    return filters;
}

function filterSuspectsByDropdowns() {
    var filters = getDropdownValues();
    var matches = [];
    for (var i = 0; i < suspects.length; i++) {
        var s = suspects[i];
        var match = true;
        if (filters.hair && s.hair !== filters.hair) match = false;
        if (filters.voice && s.voice !== filters.voice) match = false;
        if (filters.hobby && s.hobby !== filters.hobby) match = false;
        if (filters.food && s.food !== filters.food) match = false;
        if (filters.transport && s.transport !== filters.transport) match = false;
        if (match) matches.push(s);
    }
    return matches;
}

// computing the filter
function setupSuspectsPage() {
    var computeBtn = document.querySelector(".filters-panel .btn");
    if (!computeBtn) {
        computeBtn = document.querySelector(".btn");
    }
    if (computeBtn) {
        computeBtn.addEventListener("click", function(e) {
            e.preventDefault();
            var matches = filterSuspectsByDropdowns();
            var resultsDiv = document.querySelector(".results-area");
            if (!resultsDiv) return;
            if (matches.length === 0) {
                resultsDiv.innerHTML = "<p>No suspects match the filters.</p>";
                return;
            }
            var html = "<div style='display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:20px;'>";
            for (var i = 0; i < matches.length; i++) {
                var s = matches[i];
                html += "<div class='suspect-card'>";
                html += "<img src='" + s.img + "' alt='" + s.name + "'>";
                html += "<div style='color:#FFD700; font-size:1.3rem; text-align:center;'>" + s.name + "</div>";
                html += "<ul>";
                html += "<li>Hair: " + s.hair + "</li>";
                html += "<li>Voice: " + s.voice + "</li>";
                html += "<li>Hobby: " + s.hobby + "</li>";
                html += "<li>Food: " + (s.food === "fastfood" ? "Fast food" : (s.food === "rice" ? "Rice meals" : "Grilled food")) + "</li>";
                html += "<li>Transport: " + (s.transport === "public" ? "Public transport" : (s.transport === "plane" ? "Plane" : "Car")) + "</li>";
                html += "</ul>";
                html += "<button class='warrant-btn' data-id='" + s.id + "'>Select as Warrant</button>";
                html += "</div>";
            }
            html += "</div>";
            resultsDiv.innerHTML = html;
            var btns = document.querySelectorAll(".warrant-btn");
            for (var i = 0; i < btns.length; i++) {
                btns[i].addEventListener("click", function() {
                    var suspectId = this.getAttribute("data-id");
                    warrantSuspect = suspectId;
                    saveState();
                    var suspectName = "";
                    for (var j = 0; j < suspects.length; j++) {
                        if (suspects[j].id === suspectId) suspectName = suspects[j].name;
                    }
                    alert("Warrant issued for " + suspectName);
                });
            }
        });
    } else {
        console.log("Compute button not found");
    }
}

// arrest button
function setupArrestPage() {
    var travelSection = document.querySelector(".travel-section");
    if (travelSection && !document.getElementById("arrestBtn")) {
        var btnDiv = document.createElement("div");
        btnDiv.style.textAlign = "center";
        btnDiv.style.margin = "20px 0";
        btnDiv.innerHTML = "<button id='arrestBtn' style='background:transparent; border:2px solid #FF6F61; color:#FF6F61; padding:12px 30px; border-radius:50px; font-size:1.2rem; cursor:pointer;'>ARREST SUSPECT</button>";
        travelSection.parentNode.insertBefore(btnDiv, travelSection.nextSibling);
    }
    var arrestBtn = document.getElementById("arrestBtn");
    if (arrestBtn) {
        arrestBtn.addEventListener("click", function() {
            if (!gameActive) {
                window.location.href = "Time.html";
                return;
            }
            if (!warrantSuspect) {
                alert("You must issue a warrant first from the Suspect Dossier.");
                return;
            }
            if (warrantSuspect === THIEF_ID) {
                gameActive = false;
                if (timerInterval) clearInterval(timerInterval);
                saveState();
                window.location.href = "Win.html";
            } else {
                gameActive = false;
                if (timerInterval) clearInterval(timerInterval);
                saveState();
                window.location.href = "Lose.html";
            }
        });
    }
}

// Intro page: save name
function setupIntroPage() {
    var startBtn = document.querySelector(".btn");
    var nameInput = document.getElementById("detectiveName");
    if (startBtn && nameInput) {
        startBtn.addEventListener("click", function() {
            var name = nameInput.value.trim();
            if (name === "") name = "Detective";
            playerName = name;
            timeLeft = 600;
            cluesCollected = [];
            evidence = { hair: null, voice: null, hobby: null, food: null, transport: null };
            warrantSuspect = null;
            gameActive = true;
            if (timerInterval) clearInterval(timerInterval);
            startTimer();
            saveState();
        });
    }
}

// Back button 
function setupBackButton() {
    var backElement = document.querySelector(".back-placeholder");
    if (backElement) {
        var newLink = document.createElement("a");
        newLink.href = "javascript:history.back()";
        newLink.className = "back-link";
        newLink.textContent = "← RETURN TO PREVIOUS LOCATION";
        newLink.style.display = "inline-block";
        newLink.style.marginTop = "30px";
        newLink.style.color = "#FFD700";
        newLink.style.fontFamily = "var(--font-button)";
        newLink.style.border = "2px solid #FFD700";
        newLink.style.padding = "10px 25px";
        newLink.style.borderRadius = "50px";
        newLink.style.textDecoration = "none";
        backElement.parentNode.replaceChild(newLink, backElement);
    }
}

// main page
document.addEventListener("DOMContentLoaded", function() {
    loadState();
    updateTimerDisplay();
    showPlayerName();
    setupBackButton();
    var page = window.location.pathname.split("/").pop();
    if (page === "Global.html" || page === "index.html" || page === "") {
        setupIntroPage();
    } else if (page === "suspects.html") {
        setupSuspectsPage();
    } else if (page === "Turkey.html") {
        setupArrestPage();
    } else {
        setupClues();
    }
});