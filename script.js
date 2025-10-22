// GitHub OAuth Configuration
const clientId = 'YOUR_GITHUB_CLIENT_ID';
const redirectUri = 'YOUR_REDIRECT_URI'; // e.g., http://localhost:3000

document.addEventListener("DOMContentLoaded", () => {
      const hiddenElements = document.querySelectorAll(".hidden");
      const githubLoginBtn = document.getElementById('github-login');

      // Intersection Observer for animations
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      }, {
        threshold: 0.1
      });

      hiddenElements.forEach(element => observer.observe(element));

      // GitHub Authentication
      githubLoginBtn.addEventListener('click', () => {
        const authUrl = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=user`;
        window.location.href = authUrl;
      });

      // Check for authentication callback
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get('code');
      
      if (code) {
        // You'll need a backend server to handle the OAuth token exchange
        // This is just a placeholder for the frontend part
        console.log('Authorization code received:', code);
        // Here you would typically make a request to your backend server
        // to exchange the code for an access token
      }
    });