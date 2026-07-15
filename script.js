
document.addEventListener('DOMContentLoaded', () => {
    
    const greetBtn = document.getElementById('greet-btn');
    
   
    if (greetBtn) {
        greetBtn.addEventListener('click', () => {
            alert('Hello! Welcome to my personal introduction page. This alert confirms that JavaScript is linked and working perfectly!');
        });
    }
});
