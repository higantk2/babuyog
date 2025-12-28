
const photos = [
    {
        src: "picture/oz1.jpg",
        desc: "first date??!?!?!?!? ewww pakitang tao pa ang yobab"
    },
    {
        src: "picture/oz2.jpg",
        desc: "diri nag sugod ang DCS iykyk HEHEZ"
    },
    {
        src: "picture/oz3.jpg",
        desc: "tuing panahong gilaag ko nmo bsag wala ko naligo yooooockkkkkkk like 3-4 place naadtuan nato like sa ABREEZAAA XD ETC;"
    },
    {
        src: "picture/oz4.jpg",
        desc: "im so thankful and so memorable ang kani na pic kayy wala lang hapit na mugraduate?"
    },
    {
        src: "picture/oz5.jpg",
        desc: "another DCS kay nag crave XD"
    },
    {
        src: "picture/oz6.jpg",
        desc: "ONE OF THE BEST OF THE BEST AND MOST MEMORABLE PLACE TO GO camp cawaayaaaannn da besttt"
    },
    {
        src: "picture/oz7.jpg",
        desc: "also one of the best kay first meet up? HAHAHAHHAH"
    }
];


function openGift() {
    const lid = document.querySelector('.lid');
    const giftContainer = document.querySelector('.gift-container');
    const galleryContainer = document.getElementById('galleryContainer');
    
   
    lid.classList.add('open-lid');

 
    launchConfetti();

    
    setTimeout(() => {
        giftContainer.classList.add('fade-out');
        giftContainer.style.display = 'none';
        
        galleryContainer.classList.remove('hidden');
        loadGallery();
    }, 1000);
}


function loadGallery() {
    const grid = document.getElementById('photoGrid');
    
    photos.forEach((photo, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.style.setProperty('--order', index);

        card.innerHTML = `
            <img src="${photo.src}" alt="Memory ${index + 1}">
            <p>${photo.desc}</p>
        `;

        grid.appendChild(card);
    });
}


function launchConfetti() {
    const canvas = document.getElementById('confetti');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = [];
   
    const colors = ['#d32f2f', '#388e3c', '#ffca28', '#ffffff']; 

    for (let i = 0; i < 150; i++) { 
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 8 + 4,
            speed: Math.random() * 4 + 2
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach((p) => {
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
            p.y += p.speed;
            if (p.y > canvas.height) p.y = -20;
        });
        requestAnimationFrame(draw);
    }
    draw();
}