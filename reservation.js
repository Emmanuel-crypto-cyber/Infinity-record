// reservation.js
document.addEventListener('DOMContentLoaded', function () {
    const packCards = document.querySelectorAll('.pack-card');
    const formTitle = document.getElementById('formTitle');
    const whatsappBtn = document.getElementById('whatsappBtn');
    const reservationForm = document.getElementById('reservationForm');

    let selectedPack = 'Pack Single';

    function selectPack(card) {
        packCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedPack = card.dataset.pack || 'Pack Single';
        formTitle.textContent = `Réservation - ${selectedPack}`;
    }

    packCards.forEach((card, idx) => {
        // default select first
        if (idx === 0) card.classList.add('selected');
        card.addEventListener('click', () => selectPack(card));
    });

    function validateForm() {
        const nom = document.getElementById('nom').value.trim();
        const postnom = document.getElementById('postnom').value.trim();
        const prenom = document.getElementById('prenom').value.trim();
        const email = document.getElementById('email').value.trim();

        if (!nom || !prenom || !email) {
            alert('Veuillez remplir les champs Nom, Prénom et Email.');
            return null;
        }

        // simple email regex
        const emailRe = /^\S+@\S+\.\S+$/;
        if (!emailRe.test(email)) {
            alert('Veuillez entrer une adresse email valide.');
            return null;
        }

        return { nom, postnom, prenom, email };
    }

    whatsappBtn.addEventListener('click', function () {
        const values = validateForm();
        if (!values) return;

        const phone = '243822050646';
        const lines = [];
        lines.push(`Nom: ${values.nom}`);
        lines.push(`Post-nom: ${values.postnom || '- '}`);
        lines.push(`Prénom: ${values.prenom}`);
        lines.push(`Pack choisi: ${selectedPack}`);
        lines.push(`Email: ${values.email}`);

        const text = encodeURIComponent(lines.join('\n'));
        const url = `https://wa.me/${phone}?text=${text}`;

        window.open(url, '_blank');
    });

    // Accessibility: allow Enter to submit via Whatsapp
    reservationForm.addEventListener('submit', function (e) {
        e.preventDefault();
        whatsappBtn.click();
    });

});
