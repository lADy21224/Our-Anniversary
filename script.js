
// ========================================
// PAGE SETTINGS
// ========================================

const pages = [
    'welcome',
    'letter',
    'cake',
    'scrapbook',
    'reasons',
    'story',
    'final'
];

// RESTORE SAVED PROGRESS
let savedPage = localStorage.getItem('lastPage');

let currentPage = savedPage !== null
    ? Math.max(0, Math.min(pages.length - 1, Number(savedPage)))
    : 0;

let reasonIndex = Number(localStorage.getItem('reasonIndex')) || 0;
let sceneIndex = Number(localStorage.getItem('sceneIndex')) || 0;
let cakeBlown = localStorage.getItem('cakeBlown') === 'true';

const pageCounter = document.getElementById('pageCounter');


// ========================================
// PAGE NAVIGATION
// ========================================

function showPage(index) {

    currentPage = Math.max(0, Math.min(pages.length - 1, index));

    // SAVE CURRENT PAGE
    localStorage.setItem('lastPage', String(currentPage));

    document.querySelectorAll('.page').forEach((page, i) => {
        page.classList.toggle('active', i === currentPage);
    });

    if (pageCounter) {
        pageCounter.textContent =
            `${String(currentPage + 1).padStart(2, '0')} / ${String(pages.length).padStart(2, '0')}`;
    }

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}


// ========================================
// WELCOME BUTTONS
// ========================================

document.getElementById('startBtn').addEventListener('click', () => {
    showPage(1);
});

document.getElementById('openEnvelope').addEventListener('click', () => {
    showPage(1);
});

document.getElementById('openEnvelope').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showPage(1);
    }
});


// ========================================
// NEXT PAGE BUTTONS
// ========================================

document.querySelectorAll('.next').forEach(btn => {
    btn.addEventListener('click', () => {
        showPage(currentPage + 1);
    });
});


// ========================================
// CAKE SECTION
// ========================================

const cakeStage = document.querySelector('.cake-stage');
const wishText = document.getElementById('wishText');
const blowBtn = document.getElementById('blowBtn');
const cakeContinue = document.getElementById('cakeContinue');

function restoreCake() {

    if (cakeBlown) {

        cakeStage.classList.add('blown');

        wishText.textContent =
            'Wish made. May we keep creating beautiful memories together. ♡';

        blowBtn.classList.add('hidden');
        cakeContinue.classList.remove('hidden');

    } else {

        cakeStage.classList.remove('blown');

        wishText.textContent =
            'Tap the button to blow out the candles and make a wish.';

        blowBtn.classList.remove('hidden');
        cakeContinue.classList.add('hidden');
    }
}

blowBtn.addEventListener('click', () => {

    cakeBlown = true;

    localStorage.setItem('cakeBlown', 'true');

    cakeStage.classList.add('blown');

    wishText.textContent =
        'Wish made. May we keep creating beautiful memories together. ♡';

    blowBtn.classList.add('hidden');
    cakeContinue.classList.remove('hidden');
});

cakeContinue.addEventListener('click', () => {
    showPage(3);
});


// ========================================
// 20 REASONS
// ========================================

const reasons = [
    'Kasi mister kitang kalbs ong pwet ka.',
    'Kasi nakita mo na different versions of me.',
    'Kasi mukha kang pwet, jok lang mister ko. next na.',
    'Kasi even ordinary moments can become special memories.',
    'Kasi masarap ka magluto and nakakabusog.',
    'Kasi we have learned lessons together.',
    'Kasi you make me smile in your own little ways.',
    'Kasi I appreciate the effort you give.',
    'Kasi we have memories that only the two of us understand.',
    'Kasi you are someone I want to keep cheering for.',
    'Kasi we have made it through days that were not easy.',
    'Kasi our story reminds me that people can learn and grow.',
    'Kasi I value the time we spend together.',
    'Kasi you make familiar places feel full of memories.',
    'Kasi I get to discover new things about you.',
    'Kasi we still have so many places and moments to experience.',
    'Kasi I appreciate the way we found our way back.',
    'Kasi I want us to keep communicating and understanding each other.',
    'Kasi I am excited for the chapters we have not written yet.',
    'At higit sa lahat. mabait ka, sobrang pogi mo at mukha kang pwet. lagi mo ako chini cheer to be a better person lagi kang nandyan para sakin and ako rin mister ko lagi rin ako nandyan para sayo.'
];

function renderReason() {

    reasonIndex = Math.max(0, Math.min(19, reasonIndex));

    localStorage.setItem('reasonIndex', String(reasonIndex));

    document.getElementById('reasonCount').textContent =
        `${String(reasonIndex + 1).padStart(2, '0')} / 20`;

    document.getElementById('reasonText').textContent =
        reasons[reasonIndex];

    document.getElementById('reasonProgress').style.width =
        `${((reasonIndex + 1) / 20) * 100}%`;

    document.getElementById('prevReason').disabled =
        reasonIndex === 0;

    document.getElementById('nextReason').textContent =
        reasonIndex === 19
            ? 'Continue to our story →'
            : 'Next reason →';
}

document.getElementById('prevReason').addEventListener('click', () => {

    if (reasonIndex > 0) {
        reasonIndex--;
        renderReason();
    }

});

document.getElementById('nextReason').addEventListener('click', () => {

    if (reasonIndex < 19) {
        reasonIndex++;
        renderReason();
    } else {
        showPage(5);
    }

});


// ========================================
// STORY SCENES
// ========================================

const scenes = [
    {
        icon: '🏫',
        title: 'Senior High School: Arellano University',
        text: 'Dito tayo first nagkita and naging magkakilala. Naalala ko pa hindi ko inexpect na ganon yung gupit mo naiinis pa ako kasi ayoko ng ganon na gupit HAHAHAHAHA para kasi talagang bao joke lang mister ko, kidding aside nagpicture picture tayo niyan na parang closed na closed na tayo sa isat isa talaga and parang matagal na magkakilala after niyan pinapasok na tayo ng school kasi magpapasa ako ng requirements nagpasama ako sayo tapos sabi ko pa libre kita HAHAAHHA syempre sasama ka kasi libre e. biglang umulan nung araw na yun and sa hall middle ako dumaan at hindi ko ineexpect na lalagyan mo ako ng sumbrero sa ulo. kdrama? HAHAAHHAHA. so here it is. basahin mo next page.',
        bg: 'linear-gradient(#555174,#a87991 70%,#d7a8ae)'
    },
    {
        icon: '🎒',
        title: 'Growing up together',
        text: 'School days turned into college days. And now, here we are in our third year — carrying years of stories, little traditions, and moments that became ours.',
        bg: 'linear-gradient(#526b78,#b1a1a1 70%,#e8c5b7)'
    },
    {
        icon: '🌧️',
        title: 'When things felt different',
        text: 'November 28. A difficult chapter began. Conversations and feelings became harder to understand, and things between us were no longer as okay as before.',
        bg: 'linear-gradient(#333b55,#69718a 70%,#9b91a0)'
    },
    {
        icon: '🍂',
        title: 'A goodbye in the story',
        text: 'December 15. We reached a painful turning point. It was a chapter neither of us expected, and it became part of the story we would carry and learn from.',
        bg: 'linear-gradient(#343348,#785e70 70%,#b58b91)'
    },
    {
        icon: '🌅',
        title: 'Finding our way back',
        text: 'May 6. Somehow, our paths met again. We chose to give our story another chance — not by pretending the past did not happen, but by moving forward with what we learned.',
        bg: 'linear-gradient(#5a5879,#c18a9a 70%,#f0c8b5)'
    },
    {
        icon: '💗',
        title: 'The story continues',
        text: 'And now, the story is still going. We are not the same students we were back then. We have grown, and there are still new memories waiting for us to make.',
        bg: 'linear-gradient(#6d5578,#c58da5 70%,#f5d6d6)'
    }
];

function renderScene() {

    sceneIndex = Math.max(0, Math.min(scenes.length - 1, sceneIndex));

    localStorage.setItem('sceneIndex', String(sceneIndex));

    const s = scenes[sceneIndex];

    document.getElementById('sceneIcon').textContent = s.icon;
    document.getElementById('sceneTitle').textContent = s.title;
    document.getElementById('sceneText').textContent = s.text;

    document.getElementById('sceneNumber').textContent =
        `SCENE ${String(sceneIndex + 1).padStart(2, '0')} / 06`;

    document.getElementById('filmSky').style.background = s.bg;

    document.querySelectorAll('#storyDots span').forEach((dot, i) => {
        dot.classList.toggle('selected', i === sceneIndex);
    });

    document.getElementById('storyBack').disabled =
        sceneIndex === 0;

    document.getElementById('storyNext').textContent =
        sceneIndex === scenes.length - 1
            ? 'See the final surprise →'
            : 'Next scene →';
}

document.getElementById('storyBack').addEventListener('click', () => {

    if (sceneIndex > 0) {
        sceneIndex--;
        renderScene();
    }

});

document.getElementById('storyNext').addEventListener('click', () => {

    if (sceneIndex < scenes.length - 1) {
        sceneIndex++;
        renderScene();
    } else {
        showPage(6);
    }

});


// ========================================
// RESTART EVERYTHING
// ========================================

document.getElementById('restartBtn').addEventListener('click', () => {

    localStorage.removeItem('lastPage');
    localStorage.removeItem('reasonIndex');
    localStorage.removeItem('sceneIndex');
    localStorage.removeItem('cakeBlown');

    currentPage = 0;
    reasonIndex = 0;
    sceneIndex = 0;
    cakeBlown = false;

    renderReason();
    renderScene();
    restoreCake();

    showPage(0);

});


// ========================================
// INITIALIZE WEBSITE
// ========================================

// Restore saved content first
renderReason();
renderScene();
restoreCake();

// Restore saved page LAST
showPage(currentPage);
