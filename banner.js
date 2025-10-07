 document.addEventListener('DOMContentLoaded', () => {
      const cookieBanner = document.getElementById('cookie-banner');
      const acceptButton = document.getElementById('accept-cookies');
      const declineButton = document.getElementById('decline-cookies');

      // Check if the user has already made a choice
      const cookieConsent = localStorage.getItem('cookieConsent');

      if (!cookieConsent) {
          // Show the cookie banner if no choice has been made
          cookieBanner.style.display = 'block';
      }

      // Handle the Accept button click
      acceptButton.addEventListener('click', () => {
          localStorage.setItem('cookieConsent', 'accepted');
          cookieBanner.style.display = 'none'; // Hide the banner
      });

      // Handle the Decline button click
      declineButton.addEventListener('click', () => {
          localStorage.setItem('cookieConsent', 'declined');
          cookieBanner.style.display = 'none'; // Hide the banner
      });
  });