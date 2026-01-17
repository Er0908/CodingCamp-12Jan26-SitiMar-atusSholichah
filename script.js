document.addEventListener("DOMContentLoaded", function() {
    
    let name = prompt("Halo! Siapa nama kamu?", "");
    if (!name) name = "Guest";
    
    document.getElementById("welcomeTitle").innerText = Hi ${name}, I'm Siti. Welcome!;

    
    const form = document.getElementById("messageForm");
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        
        alert("Terima kasih sudah menghubungi saya!");
    });
});

    
    askName();

    
    const form = document.getElementById("messageForm");
    
});
    
    function updateTime() {
        const now = new Date();
        currentTimeSpan.innerText = now.toString();
    }
    updateTime();

    
    form.addEventListener("submit", function(event) {
        event.preventDefault(); 

        
        const name = document.getElementById("name").value;
        const dob = document.getElementById("dob").value;
        const gender = document.querySelector('input[name="gender"]:checked').value;
        const message = document.getElementById("message").value;

        
        if (name === "" || dob === "" || message === "") {
            alert("Semua field harus diisi!");
            return;
        }

        
        displayData.innerHTML = `
            <p><strong>Nama:</strong> ${name}</p>
            <p><strong>Tanggal Lahir:</strong> ${dob}</p>
            <p><strong>Jenis Kelamin:</strong> ${gender}</p>
            <p><strong>Pesan:</strong> ${message}</p>
        `;

        alert("Pesan berhasil dikirim!");
    });
});