const yesBtn = document.querySelector('.btn1');
const noBtn = document.getElementById('noBtn');
const wrapper = document.querySelector('.buttons-wrapper');

let yesScale = 1;

// Move No Button
function moveNoButton() {
    const maxX = wrapper.offsetWidth - noBtn.offsetWidth - 50;
    const maxY = wrapper.offsetHeight - noBtn.offsetHeight - 50;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.transition = 'left 0.35s ease, top 0.35s ease';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

// Enlarge Yes Button
function enlargeYesButton() {
    yesScale = Math.min(yesScale + 0.22, 4.2);
    yesBtn.style.transform = `scale(${yesScale})`;
}

// Yes Button Click - Full Poetry + Naam
yesBtn.addEventListener('click', () => {
    noBtn.style.transition = 'all 0.6s ease';
    noBtn.style.opacity = '0';
    noBtn.style.transform = 'scale(0.1)';

    wrapper.style.transition = 'opacity 0.8s ease';
    wrapper.style.opacity = '0';

    setTimeout(() => {
        document.body.innerHTML = `
            <div style="text-align: center; margin-top: 80px; padding: 30px 20px; font-family: Arial, sans-serif; color: white; max-width: 90%; margin-left: auto; margin-right: auto;">
                <h1 style="font-size: clamp(2.6rem, 9vw, 4.2rem); color: #4CAF50; margin-bottom: 20px;">🎉 Thank You! Alhamdulillah 🎉</h1>
                <h2 style="color: #fff; font-size: clamp(1.9rem, 7vw, 3rem);">Shehzeen Wajahat ❤️</h2>
                <p style="font-size: clamp(1.3rem, 5vw, 1.7rem); margin: 25px 0;">Madam Sahiba ji, I am so sorry❤️</p>
                <p style="font-size: clamp(1.2rem, 4.5vw, 1.6rem);">I really love you</p>
                
                <div style="margin: 40px 0; font-size: clamp(1.2rem, 4.8vw, 1.65rem); line-height: 1.9;">
                    <p>تیری زلفوں کی چاہت ہے مجھے کتنی</p>
                    <p>تیری نظروں میں حیا ہے جتنی</p>
                    <p>زندگی سے موت تک ساتھ چاہیے تیرا</p>
                    <p>فاض کے دل کی آرزو ہے بس اتنی</p>
                </div>
                
                <p style="font-size: clamp(1.1rem, 4vw, 1.5rem); margin: 35px 0; color: #ddd;">
                    Writer: Owais Ahmed Sheikh (FAAZ AHMED)
                </p>
                
                <button onclick="location.reload()" 
                        style="margin-top: 30px; padding: 16px 45px; font-size: clamp(1.1rem, 4.5vw, 1.35rem); 
                               background: #4CAF50; color: white; border: none; 
                               border-radius: 50px; cursor: pointer;">
                    Play Again
                </button>
            </div>
        `;
    }, 800);
});

// No Button Events
noBtn.addEventListener('mouseenter', () => {
    moveNoButton();
    enlargeYesButton();
});

noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
    enlargeYesButton();
});

noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
    enlargeYesButton();
}, { passive: false });

wrapper.addEventListener('mouseleave', () => {
    yesScale = 1;
    yesBtn.style.transform = 'scale(1)';
});