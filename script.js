document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Loader Logic
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1000);
    });

    // 2. Custom Cursor Logic
    const cursor = document.getElementById('cursor');
    const ring = document.getElementById('cursorRing');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        // Slight delay for the ring effect
        setTimeout(() => {
            ring.style.left = e.clientX + 'px';
            ring.style.top = e.clientY + 'px';
        }, 50);
    });

    // 3. Skill Bar Animation on Scroll
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-w');
                bar.style.setProperty('--w', width);
                bar.classList.add('animate');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.bar-fill').forEach(bar => {
        observer.observe(bar);
    });

    // 4. Form Submission (Preventing default for demo)
    const contactForm = document.querySelector('form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Message sent! (This is a demo)");
            contactForm.reset();
        });
    }
});