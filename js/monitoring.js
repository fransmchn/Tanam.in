// Monitoring page JavaScript

// Dummy sensor data
const sensorData = {
    farm1: {
        name: 'Kebun Padi - Sukabumi',
        sensors: [
            {
                id: 1,
                name: 'Kelembaban Tanah',
                value: 65,
                unit: '%',
                status: 'normal',
                optimal: { min: 50, max: 70 }
            },
            {
                id: 2,
                name: 'Suhu Udara',
                value: 28,
                unit: '°C',
                status: 'normal',
                optimal: { min: 25, max: 35 }
            },
            {
                id: 3,
                name: 'Kelembaban Udara',
                value: 75,
                unit: '%',
                status: 'normal',
                optimal: { min: 60, max: 80 }
            },
            {
                id: 4,
                name: 'pH Tanah',
                value: 6.5,
                unit: '',
                status: 'normal',
                optimal: { min: 6.0, max: 7.0 }
            }
        ],
        chartData: {
            soilMoisture: [60, 62, 65, 63, 65, 64, 65],
            temperature: [27, 28, 29, 28, 28, 27, 28],
            humidity: [70, 72, 75, 73, 75, 74, 75]
        }
    },
    farm2: {
        name: 'Kebun Tomat - Bandung',
        sensors: [
            {
                id: 1,
                name: 'Kelembaban Tanah',
                value: 55,
                unit: '%',
                status: 'warning',
                optimal: { min: 60, max: 80 }
            },
            {
                id: 2,
                name: 'Suhu Udara',
                value: 26,
                unit: '°C',
                status: 'normal',
                optimal: { min: 20, max: 30 }
            },
            {
                id: 3,
                name: 'Kelembaban Udara',
                value: 68,
                unit: '%',
                status: 'normal',
                optimal: { min: 65, max: 85 }
            },
            {
                id: 4,
                name: 'pH Tanah',
                value: 6.8,
                unit: '',
                status: 'normal',
                optimal: { min: 6.0, max: 7.0 }
            }
        ],
        chartData: {
            soilMoisture: [58, 57, 55, 56, 55, 54, 55],
            temperature: [25, 26, 27, 26, 26, 25, 26],
            humidity: [65, 67, 68, 66, 68, 67, 68]
        }
    },
    farm3: {
        name: 'Kebun Cabai - Garut',
        sensors: [
            {
                id: 1,
                name: 'Kelembaban Tanah',
                value: 45,
                unit: '%',
                status: 'danger',
                optimal: { min: 50, max: 70 }
            },
            {
                id: 2,
                name: 'Suhu Udara',
                value: 32,
                unit: '°C',
                status: 'warning',
                optimal: { min: 25, max: 30 }
            },
            {
                id: 3,
                name: 'Kelembaban Udara',
                value: 55,
                unit: '%',
                status: 'warning',
                optimal: { min: 60, max: 80 }
            },
            {
                id: 4,
                name: 'pH Tanah',
                value: 5.8,
                unit: '',
                status: 'warning',
                optimal: { min: 6.0, max: 7.0 }
            }
        ],
        chartData: {
            soilMoisture: [50, 48, 46, 45, 44, 45, 45],
            temperature: [30, 31, 32, 31, 32, 31, 32],
            humidity: [58, 56, 55, 54, 55, 54, 55]
        }
    }
};

let charts = {
    soilMoisture: null,
    temperature: null,
    humidity: null
};

// Initialize monitoring page
document.addEventListener('DOMContentLoaded', function() {
    const farmSelect = document.getElementById('farmSelect');
    const sensorGrid = document.getElementById('sensorGrid');
    const recommendationsList = document.getElementById('recommendationsList');

    // Load initial farm data
    loadFarmData('farm1');

    // Handle farm selection change
    if (farmSelect) {
        farmSelect.addEventListener('change', function() {
            loadFarmData(this.value);
        });
    }

    function loadFarmData(farmId) {
        const farm = sensorData[farmId];
        if (!farm) return;

        // Update sensor cards
        if (sensorGrid) {
            sensorGrid.innerHTML = farm.sensors.map(sensor => `
                <div class="sensor-card">
                    <div class="sensor-header">
                        <span class="sensor-name">${sensor.name}</span>
                        <span class="sensor-status status-${sensor.status}">
                            ${sensor.status === 'normal' ? 'Normal' : sensor.status === 'warning' ? 'Perhatian' : 'Bahaya'}
                        </span>
                    </div>
                    <div class="sensor-value">${sensor.value}${sensor.unit}</div>
                    <div class="sensor-unit">Optimal: ${sensor.optimal.min}${sensor.unit} - ${sensor.optimal.max}${sensor.unit}</div>
                </div>
            `).join('');
        }

        // Update charts
        updateCharts(farm.chartData);

        // Generate recommendations
        generateRecommendations(farm.sensors, farmId);
    }

    function updateCharts(data) {
        const labels = ['6 hari lalu', '5 hari lalu', '4 hari lalu', '3 hari lalu', '2 hari lalu', 'Kemarin', 'Hari ini'];

        // Destroy existing charts
        Object.values(charts).forEach(chart => {
            if (chart) chart.destroy();
        });

        // Soil Moisture Chart
        const soilCtx = document.getElementById('soilMoistureChart');
        if (soilCtx) {
            charts.soilMoisture = new Chart(soilCtx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Kelembaban Tanah (%)',
                        data: data.soilMoisture,
                        borderColor: '#2d5016',
                        backgroundColor: 'rgba(45, 80, 22, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    scales: {
                        y: {
                            beginAtZero: false,
                            min: 0,
                            max: 100
                        }
                    }
                }
            });
        }

        // Temperature Chart
        const tempCtx = document.getElementById('temperatureChart');
        if (tempCtx) {
            charts.temperature = new Chart(tempCtx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Suhu Udara (°C)',
                        data: data.temperature,
                        borderColor: '#dc3545',
                        backgroundColor: 'rgba(220, 53, 69, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    scales: {
                        y: {
                            beginAtZero: false
                        }
                    }
                }
            });
        }

        // Humidity Chart
        const humCtx = document.getElementById('humidityChart');
        if (humCtx) {
            charts.humidity = new Chart(humCtx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Kelembaban Udara (%)',
                        data: data.humidity,
                        borderColor: '#17a2b8',
                        backgroundColor: 'rgba(23, 162, 184, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    scales: {
                        y: {
                            beginAtZero: false,
                            min: 0,
                            max: 100
                        }
                    }
                }
            });
        }
    }

    function generateRecommendations(sensors, farmId) {
        const recommendations = [];

        sensors.forEach(sensor => {
            if (sensor.status === 'danger') {
                if (sensor.name === 'Kelembaban Tanah') {
                    recommendations.push({
                        type: 'danger',
                        message: `Perhatian! ${sensor.name} terlalu rendah (${sensor.value}${sensor.unit}). Segera lakukan penyiraman untuk menjaga tanaman tetap sehat.`
                    });
                } else if (sensor.name === 'Suhu Udara') {
                    recommendations.push({
                        type: 'danger',
                        message: `Perhatian! ${sensor.name} terlalu tinggi (${sensor.value}${sensor.unit}). Pertimbangkan untuk meningkatkan naungan atau sistem pendingin.`
                    });
                }
            } else if (sensor.status === 'warning') {
                if (sensor.name === 'Kelembaban Tanah') {
                    if (sensor.value < sensor.optimal.min) {
                        recommendations.push({
                            type: 'warning',
                            message: `${sensor.name} mulai menurun (${sensor.value}${sensor.unit}). Pertimbangkan untuk melakukan penyiraman dalam waktu dekat.`
                        });
                    } else {
                        recommendations.push({
                            type: 'warning',
                            message: `${sensor.name} melebihi batas optimal. Kurangi frekuensi penyiraman.`
                        });
                    }
                } else if (sensor.name === 'pH Tanah') {
                    recommendations.push({
                        type: 'warning',
                        message: `pH tanah (${sensor.value}) sedikit di luar rentang optimal. Pertimbangkan untuk menambahkan kapur atau sulfur sesuai kebutuhan.`
                    });
                }
            }
        });

        // Add general recommendations
        if (recommendations.length === 0) {
            recommendations.push({
                type: 'info',
                message: 'Semua kondisi sensor dalam batas normal. Terus pantau kondisi tanaman secara berkala.'
            });
        }

        // Farm-specific recommendations
        if (farmId === 'farm1') {
            recommendations.push({
                type: 'info',
                message: 'Untuk tanaman padi, pastikan kelembaban tanah tetap konsisten. Padi membutuhkan air yang cukup untuk pertumbuhan optimal.'
            });
        } else if (farmId === 'farm2') {
            recommendations.push({
                type: 'info',
                message: 'Tanaman tomat membutuhkan penyiraman yang konsisten. Hindari penyiraman berlebihan yang dapat menyebabkan busuk akar.'
            });
        } else if (farmId === 'farm3') {
            recommendations.push({
                type: 'info',
                message: 'Tanaman cabai membutuhkan sinar matahari penuh dan drainase yang baik. Pastikan tanah tidak terlalu basah.'
            });
        }

        // Display recommendations
        if (recommendationsList) {
            recommendationsList.innerHTML = recommendations.map(rec => `
                <div class="recommendation-item ${rec.type}">
                    <p>${rec.message}</p>
                </div>
            `).join('');
        }
    }

    // Simulate real-time updates every 30 seconds
    setInterval(function() {
        const currentFarm = farmSelect ? farmSelect.value : 'farm1';
        const farm = sensorData[currentFarm];
        
        // Simulate small variations in sensor values
        farm.sensors.forEach(sensor => {
            const variation = (Math.random() - 0.5) * 2; // -1 to 1
            sensor.value = Math.max(0, Math.min(100, sensor.value + variation));
            
            // Update status based on value
            if (sensor.value < sensor.optimal.min || sensor.value > sensor.optimal.max) {
                if (sensor.value < sensor.optimal.min * 0.8 || sensor.value > sensor.optimal.max * 1.2) {
                    sensor.status = 'danger';
                } else {
                    sensor.status = 'warning';
                }
            } else {
                sensor.status = 'normal';
            }
        });

        loadFarmData(currentFarm);
    }, 30000);
});

