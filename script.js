const data = [
    { nama: "Abdul", target: 1000000, output: 960000 },
    { nama: "Budi", target: 1000000, output: 420000 },
    { nama: "Beni", target: 1000000, output: 1100000 },
    { nama: "Rian", target: 1000000, output: 950000 },
    { nama: "Romi", target: 1000000, output: 1000500 },
    { nama: "Farhan", target: 1000000, output: 550000 },
    { nama: "Krisna", target: 1000000, output: 953000 },
    { nama: "Fajar", target: 1000000, output: 1053000 },
    { nama: "Heri", target: 1000000, output: 876300 },
    { nama: "Nopri", target: 1000000, output: 300000 },
    { nama: "Dermawan", target: 1000000, output: 989000 }
];

// Hitung dan urutkan berdasarkan persentase
data.forEach(d => d.persen = (d.output / d.target * 100).toFixed(2));
data.sort((a, b) => b.persen - a.persen);

const tbody = document.querySelector("#employeeTable tbody");
data.forEach((d, i) => {
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${i + 1}</td>
        <td>${d.nama}</td>
        <td>${d.target.toLocaleString()}</td>
        <td>${d.output.toLocaleString()}</td>
        <td>${d.persen}%</td>
    `;
    tbody.appendChild(row);

    // Notifikasi jika <= 50%
    if (d.persen <= 50) {
        console.warn("Notifikasi: " + d.nama + " hanya mencapai " + d.persen + "%");
        alert("⚠️ Notifikasi: " + d.nama + " hanya mencapai " + d.persen + "%");
    }
});

// Grafik
const ctx = document.getElementById('chart').getContext('2d');
new Chart(ctx, {
    type: 'bar',
    data: {
        labels: data.map(d => d.nama),
        datasets: [{
            label: 'Persentase Pencapaian',
            data: data.map(d => d.persen),
            backgroundColor: data.map(d => d.persen <= 50 ? 'red' : 'green')
        }]
    },
    options: {
        scales: {
            y: {
                beginAtZero: true,
                max: 120
            }
        }
    }
});
