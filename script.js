mail = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;

    // Simple form validation
    if (name === '' || email === '' || phone === '' || message === '') {
        document.getElementById('error-message').style.display = 'block';
        document.getElementById('success-message').style.display = 'none';
    } else {
        // Fodocument.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting

    // Get form input values
    const name = document.getElementById('name').value;
    const erm submission logic (Here we just simulate success)
        document.getElementById('success-message').style.display = 'block';
        document.getElementById('error-message').style.display = 'none';

        // Optionally, reset the form
        document.getElementById('contact-form').reset();
    }
});
