  // Membuat floating hearts
        const heartsContainer = document.getElementById('hearts');
        const heartEmojis = ['💗', '💖', '💕', '🐰', '✨', '🥺', '🌸'];
        
        function createHeart() {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
            heart.style.animationDuration = (Math.random() * 4 + 5) + 's';
            heart.style.animationDelay = Math.random() * 2 + 's';
            
            heartsContainer.appendChild(heart);
            
            // Hapus heart setelah selesai animasi
            setTimeout(() => {
                heart.remove();
            }, 7000);
        }
        
        // Buat hearts setiap 500ms
        setInterval(createHeart, 500);
        
        // Efek tombol
        const forgiveBtn = document.getElementById('forgiveBtn');
        const laterBtn = document.getElementById('laterBtn');
        
        forgiveBtn.addEventListener('click', function() {
            this.innerHTML = '<span>🎉</span> Makasih Sayanggg! Aku Janji Nggak Akan Mengecewakan Lagi!';
            this.style.background = 'linear-gradient(to right, #a8ff78, #78ffd6)';
            this.style.color = '#5a7d5a';
            this.disabled = true;
            
            // Ubah tombol later
            laterBtn.innerHTML = '<span>💕</span> Kamu yang Terbaik!';
            laterBtn.style.background = '#ff9acb';
            laterBtn.style.color = 'white';
            laterBtn.disabled = true;
            
            // Tambah efek konfetti virtual
            for(let i = 0; i < 30; i++) {
                setTimeout(() => createHeart(), i * 100);
            }
            
            // Pesan spesial
            const specialMsg = document.createElement('div');
            specialMsg.innerHTML = '<p style="text-align:center; margin-top:30px; font-size:1.5rem; color:#ff6b9d; animation:pulse 2s infinite;">💖 Aku sayang banget sama kamu! 💖</p>';
            document.querySelector('footer').appendChild(specialMsg);
        });
        
        laterBtn.addEventListener('click', function() {
            this.innerHTML = '<span>😔</span> Oke, Aku Tunggu dan Akan Berusaha Lebih Baik';
            this.style.background = '#ffd1dc';
            
            // Pesan untuk later
            const waitMsg = document.createElement('div');
            waitMsg.innerHTML = '<p style="text-align:center; margin-top:20px; font-size:1.2rem; color:#ff8ab5;">Aku akan tunggu sampai kamu benar-benar siap maafin aku 🐰💕</p>';
            this.parentNode.appendChild(waitMsg);
            
            this.disabled = true;
            forgiveBtn.disabled = true;
        });
        
        // Efek hover pada promise cards
        const promiseCards = document.querySelectorAll('.promise-card');
        promiseCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-8px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });