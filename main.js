// ── Contact form → email (Web3Forms; works from any page, no server needed) ──
  (function() {
    // Get a free access key at https://web3forms.com (enter info@techwithruzen.com) and paste it here:
    var ACCESS_KEY = 'cc45c987-c09e-45d6-ba58-9a08708c8976';

    var form = document.getElementById('contactForm');
    var btn = document.getElementById('cfBtn');
    var status = document.getElementById('cfStatus');
    function show(msg, ok) {
      status.style.display = 'block';
      status.style.color = ok ? '#047857' : '#B91C1C';
      status.textContent = msg;
    }
    if (form) form.addEventListener('submit', function(e) {
      e.preventDefault();
      var f = form.elements;
      if (!f.name.value.trim() || !f.email.value.trim() || !f.message.value.trim()) {
        show('Please fill in your name, email and message.', false); return;
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())) {
        show('Please enter a valid email address.', false); return;
      }
      if (!ACCESS_KEY) {
        show('Mail service key is not set yet. Please add the Web3Forms access key in the page code.', false); return;
      }
      btn.disabled = true; btn.textContent = 'Sending...';
      status.style.display = 'none';
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: 'New message from Tech With Ruzen website',
          from_name: f.name.value.trim(),
          name: f.name.value.trim(),
          email: f.email.value.trim(),
          message: f.message.value.trim(),
          botcheck: f.botcheck.checked
        })
      })
      .then(function(r) { return r.json(); })
      .then(function(d) {
        if (d.success) {
          show('Thank you! Your message has been sent. We will get back to you soon.', true);
          form.reset();
        } else {
          console.warn('Web3Forms response:', d);
          show('Sorry, the message could not be sent. ' + (d.message || 'Please try again.'), false);
        }
      })
      .catch(function(err) {
        console.warn('Web3Forms error:', err);
        show('Sorry, the message could not be sent. Please check your connection and try again.', false);
      })
      .finally(function() { btn.disabled = false; btn.textContent = 'Send'; });
    });
  })();
  // ── Tutorials search ──────────────────────────────────────────
  function filterTutorials() {
    var q = document.getElementById('tutSearch').value.trim().toLowerCase();
    var shown = 0;
    document.querySelectorAll('.tut-card').forEach(function(card) {
      var match = card.textContent.toLowerCase().indexOf(q) !== -1;
      card.classList.toggle('hidden', !match);
      if (match) shown++;
    });
    document.getElementById('tutEmpty').style.display = shown ? 'none' : 'block';
  }
  var ts = document.getElementById('tutSearch'); if (ts) ts.addEventListener('input', filterTutorials);
  // ── Portfolio filter ──────────────────────────────────────────
  function filterPortfolio(cat, btn) {
    document.querySelectorAll('.ptab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.port-card').forEach(card => {
      if (cat === 'all' || card.dataset.cat === cat) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  }

  // ── Mobile hamburger menu ───────────────────────────────────────
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');

  function closeMobileMenu() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.querySelectorAll('.has-dropdown').forEach(function(el) {
      el.classList.remove('open');
    });
  }

  function toggleMobileMenu() {
    var isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  hamburger.addEventListener('click', toggleMobileMenu);
  hamburger.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleMobileMenu();
    }
  });

  // Close mobile menu when a plain nav link (not a dropdown toggle) is clicked
  navLinks.querySelectorAll('a').forEach(function(link) {
    if (!link.closest('.has-dropdown') || link.closest('.dropdown')) {
      link.addEventListener('click', closeMobileMenu);
    }
  });

  // Close mobile menu on outside click
  document.addEventListener('click', function(e) {
    if (navLinks.classList.contains('open') &&
        !e.target.closest('#navLinks') &&
        !e.target.closest('#hamburger')) {
      closeMobileMenu();
    }
  });

  // Close mobile menu on Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeMobileMenu();
  });

  // Reset menu state if the viewport grows back to desktop size
  window.addEventListener('resize', function() {
    if (window.innerWidth > 900) closeMobileMenu();
  });

  // ── Dropdown: click to open/close ─────────────────────────────
  document.querySelectorAll('.has-dropdown > a').forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      var parent = this.closest('.has-dropdown');
      var isOpen = parent.classList.contains('open');
      // Close all dropdowns first
      document.querySelectorAll('.has-dropdown').forEach(function(el) {
        el.classList.remove('open');
      });
      // Toggle clicked one
      if (!isOpen) {
        parent.classList.add('open');
      }
    });
  });

  // Close dropdown when clicking anywhere outside nav
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.has-dropdown')) {
      document.querySelectorAll('.has-dropdown').forEach(function(el) {
        el.classList.remove('open');
      });
    }
  });

  // Close dropdown when a submenu item is clicked
  document.querySelectorAll('.dropdown a').forEach(function(link) {
    link.addEventListener('click', function() {
      document.querySelectorAll('.has-dropdown').forEach(function(el) {
        el.classList.remove('open');
      });
      closeMobileMenu();
    });
  });
