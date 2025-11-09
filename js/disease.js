// Disease detection page JavaScript

// Dummy disease database
const diseaseDatabase = [
    {
        id: 1,
        name: 'Hawar Daun Bakteri',
        plant: 'Padi',
        symptoms: [
            'Bercak memanjang berwarna hijau keabu-abuan pada daun',
            'Daun menguning dan mengering',
            'Penyebaran cepat saat kelembaban tinggi'
        ],
        treatment: [
            'Gunakan varietas tahan penyakit',
            'Lakukan rotasi tanaman',
            'Aplikasikan bakterisida yang sesuai',
            'Jaga kebersihan lahan dari sisa tanaman sakit'
        ],
        prevention: 'Gunakan benih sehat dan jaga drainase yang baik'
    },
    {
        id: 2,
        name: 'Busuk Buah',
        plant: 'Tomat',
        symptoms: [
            'Bercak coklat atau hitam pada buah',
            'Buah menjadi lunak dan berair',
            'Muncul jamur putih pada area busuk'
        ],
        treatment: [
            'Segera pangkas dan buang bagian yang terinfeksi',
            'Aplikasikan fungisida sistemik',
            'Tingkatkan sirkulasi udara',
            'Kurangi kelembaban dengan mengurangi penyiraman'
        ],
        prevention: 'Jaga jarak tanam yang cukup dan hindari penyiraman pada daun'
    },
    {
        id: 3,
        name: 'Antraknosa',
        plant: 'Cabai',
        symptoms: [
            'Bercak coklat atau hitam pada daun dan buah',
            'Daun mengering dan rontok',
            'Buah menjadi busuk dan tidak dapat dipanen'
        ],
        treatment: [
            'Gunakan fungisida berbahan aktif mankozeb atau propineb',
            'Pangkas bagian tanaman yang terinfeksi',
            'Tingkatkan drainase lahan',
            'Lakukan penyemprotan setiap 7-10 hari'
        ],
        prevention: 'Gunakan benih sehat, rotasi tanaman, dan jaga kebersihan lahan'
    },
    {
        id: 4,
        name: 'Layu Fusarium',
        plant: 'Umum',
        symptoms: [
            'Daun menguning dari bawah ke atas',
            'Tanaman layu di siang hari dan segar di pagi hari',
            'Akar menjadi coklat dan busuk'
        ],
        treatment: [
            'Cabut dan bakar tanaman yang terinfeksi',
            'Aplikasikan fungisida sistemik',
            'Tingkatkan pH tanah jika terlalu asam',
            'Gunakan varietas tahan penyakit'
        ],
        prevention: 'Gunakan benih sehat, rotasi tanaman 3-4 tahun, dan jaga drainase'
    },
    {
        id: 5,
        name: 'Kutu Daun',
        plant: 'Umum',
        symptoms: [
            'Daun menguning dan keriting',
            'Adanya kutu kecil di bagian bawah daun',
            'Pertumbuhan tanaman terhambat'
        ],
        treatment: [
            'Semprot dengan insektisida sistemik',
            'Gunakan predator alami seperti kepik',
            'Cuci tanaman dengan air bertekanan',
            'Aplikasikan minyak nimba sebagai alternatif organik'
        ],
        prevention: 'Lakukan monitoring rutin dan gunakan tanaman perangkap'
    },
    {
        id: 6,
        name: 'Bercak Daun Cercospora',
        plant: 'Umum',
        symptoms: [
            'Bercak kecil bulat pada daun',
            'Bercak membesar dan berwarna coklat',
            'Daun menguning dan rontok prematur'
        ],
        treatment: [
            'Aplikasikan fungisida berbahan aktif mankozeb',
            'Pangkas dan buang daun yang terinfeksi',
            'Tingkatkan sirkulasi udara',
            'Kurangi kelembaban dengan pengaturan jarak tanam'
        ],
        prevention: 'Gunakan benih sehat, rotasi tanaman, dan hindari penyiraman pada daun'
    }
];

// Initialize disease detection page
document.addEventListener('DOMContentLoaded', function() {
    const uploadArea = document.getElementById('uploadArea');
    const imageInput = document.getElementById('imageInput');
    const imagePreview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    const removeImage = document.getElementById('removeImage');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const resultSection = document.getElementById('resultSection');
    const resultCard = document.getElementById('resultCard');
    const diseaseGrid = document.getElementById('diseaseGrid');

    // Display disease database
    displayDiseaseDatabase();

    // Upload area click handler
    if (uploadArea) {
        uploadArea.addEventListener('click', function() {
            imageInput.click();
        });
    }

    // Image input change handler
    if (imageInput) {
        imageInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    previewImg.src = e.target.result;
                    uploadArea.style.display = 'none';
                    imagePreview.style.display = 'block';
                    analyzeBtn.style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Remove image handler
    if (removeImage) {
        removeImage.addEventListener('click', function() {
            imageInput.value = '';
            uploadArea.style.display = 'block';
            imagePreview.style.display = 'none';
            analyzeBtn.style.display = 'none';
            resultSection.style.display = 'none';
        });
    }

    // Analyze button handler
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', function() {
            analyzeDisease();
        });
    }

    function analyzeDisease() {
        // Simulate AI analysis
        analyzeBtn.disabled = true;
        analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menganalisis...';

        setTimeout(function() {
            // Simulate random disease detection
            const randomDisease = diseaseDatabase[Math.floor(Math.random() * diseaseDatabase.length)];
            const confidence = (85 + Math.random() * 10).toFixed(1); // 85-95%

            displayResult(randomDisease, confidence);
            analyzeBtn.disabled = false;
            analyzeBtn.innerHTML = '<i class="fas fa-search"></i> Analisis Penyakit';
        }, 2000);
    }

    function displayResult(disease, confidence) {
        resultSection.style.display = 'block';
        resultCard.innerHTML = `
            <div class="disease-name">${disease.name}</div>
            <div class="confidence-score">Tingkat Kepercayaan: ${confidence}%</div>
            <p><strong>Tanaman:</strong> ${disease.plant}</p>
            <h4>Gejala:</h4>
            <ul class="disease-symptoms">
                ${disease.symptoms.map(symptom => `<li>${symptom}</li>`).join('')}
            </ul>
            <h4>Penanganan:</h4>
            <ul class="treatment-list">
                ${disease.treatment.map(treatment => `<li>${treatment}</li>`).join('')}
            </ul>
            <p><strong>Pencegahan:</strong> ${disease.prevention}</p>
        `;

        // Scroll to result
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function displayDiseaseDatabase() {
        if (diseaseGrid) {
            diseaseGrid.innerHTML = diseaseDatabase.map(disease => `
                <div class="disease-card">
                    <h3>${disease.name}</h3>
                    <p><strong>Tanaman:</strong> ${disease.plant}</p>
                    <h4>Gejala Umum:</h4>
                    <ul class="disease-symptoms">
                        ${disease.symptoms.slice(0, 2).map(symptom => `<li>${symptom}</li>`).join('')}
                    </ul>
                    <p><strong>Pencegahan:</strong> ${disease.prevention}</p>
                </div>
            `).join('');
        }
    }
});

