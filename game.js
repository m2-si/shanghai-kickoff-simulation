// State Tracking Variable
let currentTurn = 1;
let frictionScore = 0;
const maxFrictionValue = 4; // Total possible high friction choices

// Elements Selection
const videoPlayer = document.getElementById('video-player');
const videoSource = document.getElementById('video-source');
const turnHeading = document.getElementById('turn-heading');
const scenarioText = document.getElementById('scenario-text');
const choicesContainer = document.getElementById('choices-container');
const frictionBar = document.getElementById('friction-bar');

// Interactive Scenario Matrix Definition
const scenarioData = {
    1: {
        title: "Turn 1: Pre-Meeting Strategy",
        prompt: "The Shanghai team will log on in two minutes. We have our standard internal 45-slide deck ready, packed with corporate acronyms and complex workflows. How should we kick off the document sharing?",
        videoIntro: "media/turn1_intro.mp4",
        choices: [
            {
                text: "Option A: Drop the full, unedited internal deck directly into the Zoom chat right now so they have all raw data immediately.",
                frictionValue: 1,
                nextVideo: "media/turn1_consequence_A.mp4",
                consequenceText: "The Shanghai team logs on and downloads the file. Long silence. The client lead states: 'Thank you... can you clarify what SaaS Cross-Functional Protocols means here?'"
            },
            {
                text: "Option B: Share a 1-page plain-language summary first using clear headers, and let them know the heavy deck will follow asynchronously.",
                frictionValue: 0,
                nextVideo: "media/turn1_consequence_B.mp4",
                consequenceText: "The Shanghai team logs on, scans the summary, and nods warmly. The client lead states: 'Thank you for sending this summary. The milestones are very clear.'"
            }
        ]
    },
    2: {
        title: "Turn 2: Explaining the Workflow",
        prompt: "Now we need to explain how to audit user access logs. The manual says: 'The execution of log evaluations must be performed on a bi-weekly cadence by your security division to ensure compliance verification.' How should we present this?",
        videoIntro: "media/turn2_intro.mp4",
        choices: [
            {
                text: "Option A: Read the manual text as written to maintain our formal corporate authority: 'The execution of log evaluations must be performed...'",
                frictionValue: 1,
                nextVideo: "media/turn2_consequence_A.mp4",
                consequenceText: "The Shanghai team looks confused. A member starts typing into a translation app. The lead asks: 'Apologies... who is executing the action? Our team or yours?'"
            },
            {
                text: "Option B: Adapt using active verbs: 'Your security team must check the user logs every two weeks to make sure the system is safe.'",
                frictionValue: 0,
                nextVideo: "media/turn2_consequence_B.mp4",
                consequenceText: "The client team takes notes quickly. The lead states: 'Understood. Our security team will handle the checks and log the results.'"
            }
        ]
    },
    3: {
        title: "Turn 3: Live Discussion Pivot",
        prompt: "An unexpected server error code manifests during the live call. We need to tell them we are going to fix the system bugs quickly after the call. How should we phrase our recovery play?",
        videoIntro: "media/turn3_intro.mp4",
        // Choices will branch their consequences dynamically in function based on cumulative tracking score
        choices: [
            {
                text: "Option A: Use agile corporate shorthand: 'Let's circle back and touch base offline. We will move the needle on these anomalies posthaste so we are firing on all cylinders.'",
                frictionValue: 1
            },
            {
                text: "Option B: Stick to clear words and concrete timelines: 'We see the server error. Our engineering team will fix this software bug after this call ends and email you an update by 4:00 PM today.'",
                frictionValue: 0
            }
        ]
    },
    4: {
        title: "Turn 4: Post-Meeting Documentation",
        prompt: "The call ends. Your supervisor avatar turns to you to wrap up the onboarding checklist. What formatting priority should we use for post-meeting documentation?",
        videoIntro: "media/turn4_intro.mp4",
        choices: [
            {
                text: "Option A: Send a link to the raw, unedited 2-hour video recording file so they can look through the audio track themselves.",
                frictionValue: 1
            },
            {
                text: "Option B: Send a plain-language summary email alongside a time-stamped, indexed video link and a clean transcript layout.",
                frictionValue: 0
            }
        ]
    }
};

// UI Engine Initialization
function initGame() {
    renderStage(currentTurn);
}

function renderStage(turn) {
    const stage = scenarioData[turn];
    turnHeading.textContent = stage.title;
    scenarioText.textContent = stage.prompt;
    
    // Switch Video Player Resource
    videoSource.src = stage.videoIntro;
    videoPlayer.load();
    
    // Generate Interface Choices
    choicesContainer.innerHTML = '';
    stage.choices.forEach((choice, index) => {
        const button = document.createElement('button');
        button.className = 'choice-btn';
        button.textContent = choice.text;
        button.onclick = () => handleChoice(turn, index);
        choicesContainer.innerHTML += button.outerHTML; // Workaround for event binding re-evaluation
    });
    
    // Reassign active click events
    const renderedButtons = choicesContainer.querySelectorAll('.choice-btn');
    renderedButtons.forEach((btn, idx) => {
        btn.onclick = () => handleChoice(turn, idx);
    });
}

function handleChoice(turn, choiceIndex) {
    const stage = scenarioData[turn];
    const chosen = stage.choices[choiceIndex];
    
    // Update Score tracking Metrics
    frictionScore += chosen.frictionValue;
    updateFrictionMeter();
    
    // Override Default Consequence logic for the Turn 3 Climax Branch
    if (turn === 3) {
        processTurn3Climax(chosen.frictionValue);
        return;
    }
    
    // Handle End-Game Evaluation on Turn 4
    if (turn === 4) {
        processGameEnding();
        return;
    }

    // Play Instant Reaction/Consequence Clips for Turns 1 and 2
    scenarioText.textContent = chosen.consequenceText;
    videoSource.src = chosen.nextVideo;
    videoPlayer.load();
    videoPlayer.play();
    
    // Advance Scenario Sequence State after Consequence Video Completes
    choicesContainer.innerHTML = '';
    const nextBtn = document.createElement('button');
    nextBtn.className = 'choice-btn';
    nextBtn.style.textAlign = 'center';
    nextBtn.style.borderColor = 'var(--brand-blue)';
    nextBtn.textContent = "Advance to Next Operational Stage →";
    nextBtn.onclick = () => {
        currentTurn++;
        renderStage(currentTurn);
    };
    choicesContainer.appendChild(nextBtn);
}

function processTurn3Climax(selectedFriction) {
    choicesContainer.innerHTML = '';
    
    // Logic branch evaluation based on performance thresholds
    if (frictionScore >= 2) {
        turnHeading.textContent = "Turn 3 Climax: Communication Bottleneck";
        scenarioText.textContent = "The Shanghai client lead unmutes, looking visibly exhausted: 'Please, let us pause. We are experiencing a significant language barrier here. We do not understand what \"firing on all cylinders\" means in relation to a server error. We need clear parameters, not idioms.'";
        videoSource.src = "media/turn3_collapse.mp4";
    } else {
        turnHeading.textContent = "Turn 3: Clear Alignment";
        scenarioText.textContent = "The client lead appreciates the transparent processing: 'Thank you for that clear timeline. We will watch for the 4:00 PM email and pause our testing until it arrives.'";
        videoSource.src = "media/turn3_smooth.mp4";
    }
    
    videoPlayer.load();
    videoPlayer.play();
    
    const nextBtn = document.createElement('button');
    nextBtn.className = 'choice-btn';
    nextBtn.style.textAlign = 'center';
    nextBtn.textContent = "Proceed to Wrap-up Stage →";
    nextBtn.onclick = () => {
        currentTurn = 4;
        renderStage(currentTurn);
    };
    choicesContainer.appendChild(nextBtn);
}

function processGameEnding() {
    choicesContainer.innerHTML = '';
    videoPlayer.pause();
    
    if (frictionScore >= 3) {
        turnHeading.textContent = "Simulation Complete: Critical Friction Failure";
        scenarioText.textContent = "Project Stalled. By overloading your global partners with structural density, jargon, passive voice, and unindexed recordings, you maximized cognitive fatigue. The Shanghai team requested a formal contract review due to systemic communication barriers.";
        videoSource.src = "media/ending_failed.mp4";
    } else {
        turnHeading.textContent = "Simulation Complete: Language Justice Attained!";
        scenarioText.textContent = "Launch Successful! By applying NARA principles, isolating identification from adaptation, and scaffolding your media multi-modally, you engineered a universally accessible digital workspace. Your global partners felt empowered and completed the integration ahead of schedule.";
        videoSource.src = "media/ending_success.mp4";
    }
    
    videoPlayer.load();
    videoPlayer.play();
}

function updateFrictionMeter() {
    const percentage = (frictionScore / maxFrictionValue) * 100;
    frictionBar.style.width = `${percentage}%`;
    
    // Dynamic Visual Indicator Changes
    if (percentage >= 75) {
        frictionBar.style.backgroundColor = 'var(--friction-high)';
    } else if (percentage >= 50) {
        frictionBar.style.backgroundColor = '#dd6b20'; // Attention Amber orange
    } else {
        frictionBar.style.backgroundColor = 'var(--friction-low)';
    }
}

// Fire up the simulation engine on file call
window.onload = initGame;