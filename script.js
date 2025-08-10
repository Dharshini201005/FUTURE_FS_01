document.getElementById('contact-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  // Placeholder for form submission
  alert(`Form submitted!\nName: ${name}\nEmail: ${email}\nMessage: ${message}`);
  
  // Reset form
  this.reset();
});