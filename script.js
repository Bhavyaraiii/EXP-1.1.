document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const button = this.querySelector('button');
    const originalText = button.innerHTML;
    
    // Change button to success state
    button.innerHTML = '✅ Registered Successfully!';
    button.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    
    // Reset after 2 seconds
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        this.reset();
    }, 2000);
});