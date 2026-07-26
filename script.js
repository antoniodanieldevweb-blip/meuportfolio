document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     1. Navegação ativa conforme a seção visível na tela
  --------------------------------------------------------- */
  const sections = document.querySelectorAll('.section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const setActiveLink = (id) => {
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === id);
    });
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    });
  }, {
    root: null,
    rootMargin: '-45% 0px -45% 0px', // dispara quando a seção cruza o centro da tela
    threshold: 0
  });

  sections.forEach(section => navObserver.observe(section));

  /* ---------------------------------------------------------
     2. Scroll suave ao clicar nos links do menu
  --------------------------------------------------------- */
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---------------------------------------------------------
     3. Botão "voltar ao topo" + estado do menu no hero
  --------------------------------------------------------- */
  const backToTop = document.getElementById('backToTop');
  const heroSection = document.getElementById('inicio');

  const toggleBackToTop = () => {
    const heroHeight = heroSection ? heroSection.offsetHeight : window.innerHeight;
    if (window.scrollY > heroHeight * 0.6) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------------------------------------------------
     4. Revelação de elementos ao rolar a página
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${(i % 4) * 60}ms`;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -8% 0px'
  });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------------------------------------------------
     5. Formulário de contato (validação simples + feedback)
  --------------------------------------------------------- */
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !subject || !message) {
        feedback.textContent = 'Preencha todos os campos antes de enviar.';
        feedback.classList.remove('success');
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        feedback.textContent = 'Digite um e-mail válido.';
        feedback.classList.remove('success');
        return;
      }

      // Aqui entraria a integração com um backend/serviço de e-mail real.
      feedback.textContent = `Obrigado, ${name.split(' ')[0]}! Sua mensagem foi registrada — responderei em breve.`;
      feedback.classList.add('success');
      form.reset();
    });
  }

});