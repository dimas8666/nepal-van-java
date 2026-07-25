/**
 * WhatsApp Message Handler
 * Website Profil Desa Wisata "Nepal van Java"
 * 
 * Handles sending contact form messages and ticket bookings directly to 
 * the village administrator's WhatsApp number.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Configuration
    const whatsappNumber = '6282323567878'; // Lilik Setiyawan - Admin WhatsApp
    const defaultBookingMsg = 'Halo Admin Nepal Van Java, saya ingin bertanya tentang informasi tiket masuk dan reservasi wisata...';

    // 1. Handle Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload

            // Extract form values
            const nameInput = document.getElementById('form-name');
            const subjectInput = document.getElementById('form-subject');
            const messageInput = document.getElementById('form-message');

            const name = nameInput ? nameInput.value.trim() : '';
            const subject = subjectInput ? subjectInput.value.trim() : 'Informasi Wisata';
            const message = messageInput ? messageInput.value.trim() : '';

            // Validation
            if (!name || !message) {
                alert('Silakan isi nama dan pesan Anda terlebih dahulu.');
                return;
            }

            // Construct formatted WhatsApp message
            const waMessage = 
                `*Pesan Pengunjung Nepal van Java*\n` +
                `------------------------------------\n` +
                `*Nama:* ${name}\n` +
                `*Subjek:* ${subject}\n` +
                `*Pesan:* ${message}`;

            // Encode message and open WhatsApp
            const encodedMessage = encodeURIComponent(waMessage);
            const waUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
            
            window.open(waUrl, '_blank');
        });
    }

    // 2. Handle 'Pesan Tiket Sekarang' or Booking Button Clicks
    // Looks for elements with the class 'btn-wa-booking'
    const bookingButtons = document.querySelectorAll('.btn-wa-booking');
    bookingButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Allow buttons to override the message using a data attribute: data-message="..."
            const customMessage = button.getAttribute('data-message') || defaultBookingMsg;
            const encodedMessage = encodeURIComponent(customMessage);
            const waUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
            
            window.open(waUrl, '_blank');
        });
    });
});