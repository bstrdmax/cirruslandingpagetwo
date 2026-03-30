/**
 * CIRRUS AUTOMATIONS - ENTERPRISE LEAD MAGNET LOGIC
 * Architecture: Data-First View Logic & API Encapsulation.
 * Since the assessment is gated, the primary JS roles here are UI inspiration (number counting)
 * and seamless lead capture to provision the WooCommerce/Memberpress account.
 */

const state = {
  darkMode: false,
  formSubmitting: false
};

// 1. INITIALIZATION & BINDING
function init() {
  // Theme check
  const savedTheme = localStorage.getItem('cirrus_theme');
  if (savedTheme === 'dark') toggleTheme(true);

  // Bindings
  document.getElementById('theme-toggle').addEventListener('click', () => toggleTheme());
  document.getElementById('lead-gen-form').addEventListener('submit', handleLeadCapture);

  // Initialize UI Animations (Intersection Observer for Data Stats)
  setupDataAnimations();
}

// 2. UI / UX INSPIRATION: NUMBER COUNTING ANIMATION
// Triggers the hero statistics to count up when the page loads or scrolls into view.
// This validates the data visually and creates a high-end SaaS feel.
function setupDataAnimations() {
  const stats = document.querySelectorAll('.data-stat');
  
  const animateNumbers = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const targetElement = entry.target;
        const targetNumber = parseInt(targetElement.getAttribute('data-target'), 10);
        let currentNumber = 0;
        
        // Calculate dynamic increment based on target size for smooth 1-second animation
        const increment = targetNumber / 30; 
        
        const counter = setInterval(() => {
          currentNumber += increment;
          if (currentNumber >= targetNumber) {
            targetElement.innerText = targetNumber;
            clearInterval(counter);
          } else {
            targetElement.innerText = Math.ceil(currentNumber);
          }
        }, 30);
        
        observer.unobserve(targetElement); // Only animate once
      }
    });
  };

  const observer = new IntersectionObserver(animateNumbers, { threshold: 0.5 });
  stats.forEach(stat => observer.observe(stat));
}

// 3. THEME MANAGEMENT
function toggleTheme(forceDark = false) {
  const wrapper = document.getElementById('cirrus-landing-wrapper');
  state.darkMode = forceDark ? true : !state.darkMode;
  
  if (state.darkMode) {
    wrapper.classList.add('dark-mode');
    localStorage.setItem('cirrus_theme', 'dark');
  } else {
    wrapper.classList.remove('dark-mode');
    localStorage.setItem('cirrus_theme', 'light');
  }
}

// 4. API ROUTING: LEAD CAPTURE TO FREEMIUM UNLOCK
async function handleLeadCapture(e) {
  e.preventDefault();
  
  if (state.formSubmitting) return; // Prevent double clicks
  state.formSubmitting = true;

  const btn = document.getElementById('submit-btn');
  const msgDiv = document.getElementById('form-message');
  
  const name = document.getElementById('lead-name').value;
  const email = document.getElementById('lead-email').value;

  // UI Processing State
  btn.innerText = 'Provisioning Access...';
  btn.style.opacity = '0.7';

  const payload = {
    source: "Cirrus_Lead_Magnet",
    intent: "Freemium_Signup",
    contact: { name, email },
    timestamp: new Date().toISOString()
  };

  try {
    // ---------------------------------------------------------
    // WEBHOOK INJECTION POINT (Make.com or CRM Catch Hook)
    // ---------------------------------------------------------
    /*
    const response = await fetch('YOUR_WEBHOOK_URL_HERE', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error('Data routing failed');
    */

    // Simulated API Latency (Remove in production)
    await new Promise(r => setTimeout(r, 1200));
    
    msgDiv.innerHTML = '<span style="color: #10b981;">Account created! Redirecting to the Audit Dashboard...</span>';
    
    // Redirect User to WooCommerce or MemberPress Freemium Level
    setTimeout(() => { 
      // Replace with your actual WooCommerce cart/checkout link for the free tier
      window.location.href = '/checkout/?add-to-cart=YOUR_FREE_PRODUCT_ID'; 
    }, 1500);

  } catch (err) {
    console.error(err);
    msgDiv.innerHTML = '<span style="color: #ef4444;">Connection error. Please try again.</span>';
    btn.innerText = 'Create Free Account & Access Tools';
    btn.style.opacity = '1';
    state.formSubmitting = false;
  }
}

// Boot
document.addEventListener('DOMContentLoaded', init);