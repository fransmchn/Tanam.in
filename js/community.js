// Community page JavaScript

// Dummy community posts data
let communityPosts = [
    {
        id: 1,
        title: 'Tips Menanam Padi di Musim Kemarau',
        category: 'tips',
        author: 'Budi Santoso',
        content: 'Selama musim kemarau, penting untuk menjaga kelembaban tanah. Saya menggunakan sistem irigasi tetes untuk menghemat air dan memastikan tanaman tetap mendapat air yang cukup. Selain itu, menambahkan mulsa organik juga membantu menjaga kelembaban tanah.',
        date: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        likes: 15,
        comments: 5
    },
    {
        id: 2,
        title: 'Masalah Daun Tomat Menguning',
        category: 'problem',
        author: 'Siti Nurhaliza',
        content: 'Tanaman tomat saya mulai menunjukkan gejala daun menguning dari bawah. Saya sudah memastikan drainase cukup baik. Apakah ada yang mengalami masalah serupa? Bagaimana cara mengatasinya?',
        date: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
        likes: 8,
        comments: 12
    },
    {
        id: 3,
        title: 'Pengalaman Menggunakan Sensor IoT untuk Monitoring',
        category: 'experience',
        author: 'Ahmad Yani',
        content: 'Saya baru saja memasang sensor IoT di kebun cabai saya. Hasilnya sangat membantu! Saya bisa memantau kondisi tanah dan udara secara real-time. Produktivitas meningkat sekitar 25% karena saya bisa merespons perubahan kondisi dengan cepat.',
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        likes: 23,
        comments: 8
    },
    {
        id: 4,
        title: 'Kapan Waktu Terbaik untuk Memupuk Tanaman Cabai?',
        category: 'question',
        author: 'Dewi Sartika',
        content: 'Saya baru mulai menanam cabai. Kapan waktu yang tepat untuk memberikan pupuk? Apakah ada jenis pupuk khusus yang direkomendasikan untuk tanaman cabai?',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        likes: 12,
        comments: 18
    },
    {
        id: 5,
        title: 'Cara Mengatasi Hama Kutu Daun secara Organik',
        category: 'tips',
        author: 'Herman Kartono',
        content: 'Saya menggunakan campuran air sabun dan minyak nimba untuk mengatasi kutu daun. Cara kerjanya sangat efektif dan aman untuk lingkungan. Campurkan 2 sendok makan sabun cair dengan 1 liter air, tambahkan 1 sendok makan minyak nimba, lalu semprotkan pada tanaman yang terinfeksi.',
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        likes: 31,
        comments: 7
    },
    {
        id: 6,
        title: 'Hasil Panen Padi Meningkat 30% dengan Sistem Monitoring',
        category: 'experience',
        author: 'Rina Wati',
        content: 'Setelah menggunakan sistem monitoring Tanam.In, saya bisa mengoptimalkan penyiraman dan pemberian pupuk. Hasilnya, panen padi saya meningkat signifikan! Sangat recommended untuk petani modern.',
        date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
        likes: 45,
        comments: 15
    }
];

// Initialize community page
document.addEventListener('DOMContentLoaded', function() {
    const newPostBtn = document.getElementById('newPostBtn');
    const newPostModal = document.getElementById('newPostModal');
    const closeModal = document.getElementById('closeModal');
    const newPostForm = document.getElementById('newPostForm');
    const postsList = document.getElementById('postsList');
    const categoryFilter = document.getElementById('categoryFilter');

    // Display posts
    displayPosts(communityPosts);

    // Open new post modal
    if (newPostBtn) {
        newPostBtn.addEventListener('click', function() {
            if (newPostModal) {
                newPostModal.classList.add('active');
            }
        });
    }

    // Close modal
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            if (newPostModal) {
                newPostModal.classList.remove('active');
            }
        });
    }

    // Close modal when clicking outside
    if (newPostModal) {
        newPostModal.addEventListener('click', function(e) {
            if (e.target === newPostModal) {
                newPostModal.classList.remove('active');
            }
        });
    }

    // Handle new post form submission
    if (newPostForm) {
        newPostForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('postTitle').value;
            const category = document.getElementById('postCategory').value;
            const content = document.getElementById('postContent').value;

            // Create new post
            const newPost = {
                id: communityPosts.length + 1,
                title: title,
                category: category,
                author: 'Anda', // Current user
                content: content,
                date: new Date(),
                likes: 0,
                comments: 0
            };

            // Add to beginning of array
            communityPosts.unshift(newPost);

            // Refresh display
            displayPosts(communityPosts);

            // Close modal and reset form
            newPostModal.classList.remove('active');
            newPostForm.reset();

            // Show success message
            alert('Post berhasil dibuat!');
        });
    }

    // Handle category filter
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            const selectedCategory = this.value;
            if (selectedCategory === 'all') {
                displayPosts(communityPosts);
            } else {
                const filteredPosts = communityPosts.filter(post => post.category === selectedCategory);
                displayPosts(filteredPosts);
            }
        });
    }

    function displayPosts(posts) {
        if (postsList) {
            if (posts.length === 0) {
                postsList.innerHTML = '<p style="text-align: center; padding: 2rem;">Tidak ada post yang ditemukan.</p>';
                return;
            }

            postsList.innerHTML = posts.map(post => `
                <div class="post-card">
                    <div class="post-header">
                        <div>
                            <div class="post-author">
                                <i class="fas fa-user"></i>
                                <span>${post.author}</span>
                            </div>
                            <span class="post-category category-${post.category}">
                                ${getCategoryName(post.category)}
                            </span>
                        </div>
                        <span style="color: var(--text-light); font-size: 0.9rem;">
                            ${utils.getTimeAgo(post.date)}
                        </span>
                    </div>
                    <h3 class="post-title">${post.title}</h3>
                    <p class="post-content">${post.content}</p>
                    <div class="post-footer">
                        <div class="post-actions">
                            <button class="post-action">
                                <i class="fas fa-heart"></i>
                                <span>${post.likes}</span>
                            </button>
                            <button class="post-action">
                                <i class="fas fa-comment"></i>
                                <span>${post.comments}</span>
                            </button>
                            <button class="post-action">
                                <i class="fas fa-share"></i>
                                <span>Bagikan</span>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');

            // Add like functionality
            document.querySelectorAll('.post-action').forEach(button => {
                button.addEventListener('click', function() {
                    // Simple like functionality (could be enhanced with backend)
                    if (this.querySelector('.fa-heart')) {
                        const likesSpan = this.querySelector('span');
                        let likes = parseInt(likesSpan.textContent);
                        likes++;
                        likesSpan.textContent = likes;
                        this.style.color = 'var(--danger-color)';
                    }
                });
            });
        }
    }

    function getCategoryName(category) {
        const categories = {
            'tips': 'Tips & Trik',
            'problem': 'Masalah & Solusi',
            'experience': 'Pengalaman',
            'question': 'Pertanyaan'
        };
        return categories[category] || category;
    }
});

