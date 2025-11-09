// Resources page JavaScript

// Dummy resources data
const resourcesData = [
    {
        id: 1,
        title: 'Panduan Lengkap Budidaya Padi',
        category: 'guide',
        description: 'Panduan komprehensif tentang cara menanam padi dari persiapan lahan hingga panen. Termasuk teknik penyemaian, pengolahan tanah, dan manajemen air.',
        author: 'Tim Tanam.In',
        date: '2024-01-15'
    },
    {
        id: 2,
        title: 'Rekomendasi Pupuk untuk Tanaman Tomat',
        category: 'fertilizer',
        description: 'Jenis pupuk yang tepat untuk tanaman tomat pada berbagai fase pertumbuhan. Termasuk dosis dan waktu aplikasi yang optimal.',
        author: 'Dr. Agus Santoso',
        date: '2024-01-20'
    },
    {
        id: 3,
        title: '10 Tips Meningkatkan Produktivitas Tanaman Cabai',
        category: 'tips',
        description: 'Kumpulan tips praktis untuk meningkatkan hasil panen cabai, termasuk pengendalian hama, pemupukan, dan perawatan tanaman.',
        author: 'Petani Berpengalaman',
        date: '2024-01-25'
    },
    {
        id: 4,
        title: 'Mengenal Sistem Irigasi Tetes untuk Pertanian Modern',
        category: 'article',
        description: 'Artikel tentang keuntungan sistem irigasi tetes dalam meningkatkan efisiensi penggunaan air dan produktivitas tanaman.',
        author: 'Tim Tanam.In',
        date: '2024-02-01'
    },
    {
        id: 5,
        title: 'Panduan Identifikasi Penyakit Tanaman Padi',
        category: 'guide',
        description: 'Panduan visual untuk mengidentifikasi berbagai penyakit yang umum menyerang tanaman padi beserta cara penanganannya.',
        author: 'Dr. Siti Nurhaliza',
        date: '2024-02-05'
    },
    {
        id: 6,
        title: 'Pupuk Organik vs Pupuk Kimia: Mana yang Lebih Baik?',
        category: 'article',
        description: 'Perbandingan mendalam antara pupuk organik dan pupuk kimia, termasuk keuntungan dan kerugian masing-masing.',
        author: 'Prof. Ahmad Yani',
        date: '2024-02-10'
    },
    {
        id: 7,
        title: 'Tips Mengatasi Hama Tanpa Pestisida Kimia',
        category: 'tips',
        description: 'Cara-cara alami untuk mengendalikan hama tanaman tanpa menggunakan pestisida kimia yang berbahaya bagi lingkungan.',
        author: 'Tim Tanam.In',
        date: '2024-02-15'
    },
    {
        id: 8,
        title: 'Rekomendasi Varietas Padi Unggul untuk Indonesia',
        category: 'guide',
        description: 'Daftar varietas padi unggul yang cocok untuk berbagai kondisi lahan di Indonesia beserta karakteristik masing-masing.',
        author: 'Balai Penelitian Padi',
        date: '2024-02-20'
    },
    {
        id: 9,
        title: 'Cara Membuat Kompos dari Limbah Organik',
        category: 'tips',
        description: 'Panduan step-by-step membuat kompos berkualitas tinggi dari limbah organik rumah tangga dan pertanian.',
        author: 'Tim Tanam.In',
        date: '2024-02-25'
    },
    {
        id: 10,
        title: 'Pemupukan Berimbang untuk Hasil Optimal',
        category: 'fertilizer',
        description: 'Konsep pemupukan berimbang untuk memenuhi kebutuhan nutrisi tanaman secara optimal tanpa pemborosan.',
        author: 'Dr. Budi Santoso',
        date: '2024-03-01'
    },
    {
        id: 11,
        title: 'Teknologi Pertanian 4.0: Masa Depan Pertanian Indonesia',
        category: 'article',
        description: 'Artikel tentang penerapan teknologi modern dalam pertanian dan dampaknya terhadap produktivitas dan efisiensi.',
        author: 'Tim Tanam.In',
        date: '2024-03-05'
    },
    {
        id: 12,
        title: 'Panduan Monitoring Tanaman dengan Sensor IoT',
        category: 'guide',
        description: 'Cara menggunakan sensor IoT untuk memantau kondisi tanaman secara real-time dan mengambil keputusan yang tepat.',
        author: 'Tim Tanam.In',
        date: '2024-03-10'
    }
];

// Initialize resources page
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const filterTabs = document.querySelectorAll('.filter-tab');
    const resourcesGrid = document.getElementById('resourcesGrid');

    let currentCategory = 'all';
    let currentSearch = '';

    // Display all resources initially
    displayResources(resourcesData);

    // Handle search input
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            currentSearch = this.value.toLowerCase();
            filterResources();
        });
    }

    // Handle filter tabs
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            filterTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            // Update current category
            currentCategory = this.getAttribute('data-category');
            filterResources();
        });
    });

    function filterResources() {
        let filtered = resourcesData;

        // Filter by category
        if (currentCategory !== 'all') {
            filtered = filtered.filter(resource => resource.category === currentCategory);
        }

        // Filter by search term
        if (currentSearch) {
            filtered = filtered.filter(resource => 
                resource.title.toLowerCase().includes(currentSearch) ||
                resource.description.toLowerCase().includes(currentSearch)
            );
        }

        displayResources(filtered);
    }

    function displayResources(resources) {
        if (resourcesGrid) {
            if (resources.length === 0) {
                resourcesGrid.innerHTML = '<p style="text-align: center; padding: 2rem; grid-column: 1 / -1;">Tidak ada sumber daya yang ditemukan.</p>';
                return;
            }

            resourcesGrid.innerHTML = resources.map(resource => `
                <div class="resource-card">
                    <span class="resource-category category-${resource.category}">
                        ${getCategoryName(resource.category)}
                    </span>
                    <h3>${resource.title}</h3>
                    <p>${resource.description}</p>
                    <div style="margin-top: 1rem; color: var(--text-light); font-size: 0.9rem;">
                        <p><strong>Penulis:</strong> ${resource.author}</p>
                        <p><strong>Tanggal:</strong> ${utils.formatDate(resource.date)}</p>
                    </div>
                    <a href="#" class="resource-link">
                        Baca Selengkapnya <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            `).join('');

            // Add click handlers to resource links
            resourcesGrid.querySelectorAll('.resource-link').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    alert('Fitur membaca artikel lengkap akan tersedia segera. Fitur ini memerlukan backend untuk menyimpan konten artikel.');
                });
            });
        }
    }

    function getCategoryName(category) {
        const categories = {
            'guide': 'Panduan',
            'fertilizer': 'Pupuk',
            'tips': 'Tips',
            'article': 'Artikel'
        };
        return categories[category] || category;
    }
});

