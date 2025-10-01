    document.addEventListener('DOMContentLoaded', function() {
    // Elementos principais
    const startCourseBtn = document.getElementById('startCourse');
    const startCourseFromModal = document.getElementById('startCourseFromModal');
    const backToHomeBtn = document.getElementById('backToHome');
    const heroSection = document.querySelector('.hero-section');
    const aboutSection = document.querySelector('.about-section');
    const modulesSection = document.querySelector('.modules-section');
    const contactSection = document.querySelector('.contact-section');
    const courseInterface = document.querySelector('.course-interface');
    const toggleSidebarBtn = document.querySelector('.toggle-sidebar');
    const sidebar = document.querySelector('.sidebar');
    const mobileToggleBtn = document.querySelector('.btn-toggle-sidebar');
    
    // Elementos de navegação
    const logoHome = document.getElementById('logoHome');
    const navHome = document.getElementById('navHome');
    const navAbout = document.getElementById('navAbout');
    const navModules = document.getElementById('navModules');
    const navContact = document.getElementById('navContact');
    
    // Elementos do footer
    const footerHome = document.getElementById('footer-home');
    const footerAbout = document.getElementById('footer-about');
    const footerModules = document.getElementById('footer-modules');
    const footerContact = document.getElementById('footer-contact');
    
    // Navegação entre módulos
    const moduleLinks = document.querySelectorAll('.module-link');
    const footerModuleLinks = document.querySelectorAll('.footer-module-link');
    const contentSections = document.querySelectorAll('.content-section');
    const moduleItems = document.querySelectorAll('.module-item');
    
    // Função para mostrar a página inicial
    function showHomePage() {
    heroSection.classList.remove('hidden');
    aboutSection.classList.add('hidden');
    modulesSection.classList.add('hidden');
    contactSection.classList.add('hidden');
    courseInterface.classList.remove('active');
    
    // Scroll para o topo
    window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Função para mostrar a seção sobre
    function showAboutSection() {
    heroSection.classList.add('hidden');
    aboutSection.classList.remove('hidden');
    modulesSection.classList.add('hidden');
    contactSection.classList.add('hidden');
    courseInterface.classList.remove('active');
    
    // Scroll para a seção sobre
    window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Função para mostrar a seção módulos
    function showModulesSection() {
    heroSection.classList.add('hidden');
    aboutSection.classList.add('hidden');
    modulesSection.classList.remove('hidden');
    contactSection.classList.add('hidden');
    courseInterface.classList.remove('active');
    
    // Scroll para a seção módulos
    window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Função para mostrar a seção contato
    function showContactSection() {
    heroSection.classList.add('hidden');
    aboutSection.classList.add('hidden');
    modulesSection.classList.add('hidden');
    contactSection.classList.remove('hidden');
    courseInterface.classList.remove('active');
    
    // Scroll para a seção contato
    window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Iniciar curso - transição direta
    startCourseBtn.addEventListener('click', function() {
    heroSection.classList.add('hidden');
    aboutSection.classList.add('hidden');
    modulesSection.classList.add('hidden');
    contactSection.classList.add('hidden');
    courseInterface.classList.add('active');
    // Garantir que o módulo 1 esteja ativo
    showModule(1);
    });
    
    // Iniciar curso a partir do modal
    startCourseFromModal.addEventListener('click', function() {
    $('#aboutModal').modal('hide');
    heroSection.classList.add('hidden');
    aboutSection.classList.add('hidden');
    modulesSection.classList.add('hidden');
    contactSection.classList.add('hidden');
    courseInterface.classList.add('active');
    // Garantir que o módulo 1 esteja ativo
    showModule(1);
    });
    
    // Voltar para a página inicial
    backToHomeBtn.addEventListener('click', function() {
    showHomePage();
    });
    
    // Navegação pelo logo
    logoHome.addEventListener('click', function(e) {
    e.preventDefault();
    showHomePage();
    });
    
    // Navegação pelo menu principal
    navHome.addEventListener('click', function(e) {
    e.preventDefault();
    showHomePage();
    });
    
    navAbout.addEventListener('click', function(e) {
    e.preventDefault();
    // O modal será aberto automaticamente pelo data-bs-toggle
    // Mas também mostramos a seção sobre
    showAboutSection();
    });
    
    navModules.addEventListener('click', function(e) {
    e.preventDefault();
    showModulesSection();
    });
    
    navContact.addEventListener('click', function(e) {
    e.preventDefault();
    showContactSection();
    });
    
    // Navegação pelo footer
    footerHome.addEventListener('click', function(e) {
    e.preventDefault();
    showHomePage();
    });
    
    footerAbout.addEventListener('click', function(e) {
    e.preventDefault();
    showAboutSection();
    $('#aboutModal').modal('show');
    });
    
    footerModules.addEventListener('click', function(e) {
    e.preventDefault();
    showModulesSection();
    });
    
    footerContact.addEventListener('click', function(e) {
    e.preventDefault();
    showContactSection();
    });
    
    // Alternar menu lateral (botão de seta)
    if (toggleSidebarBtn) {
    toggleSidebarBtn.addEventListener('click', function() {
    sidebar.classList.toggle('collapsed');
    });
    }
    
    // Alternar menu lateral em dispositivos móveis
    if (mobileToggleBtn) {
    mobileToggleBtn.addEventListener('click', function() {
    sidebar.classList.toggle('active');
    });
    }
    
    // Função para mostrar um módulo específico
    function showModule(moduleId) {
    // Remover classe active de todos os módulos
    moduleItems.forEach(item => {
    item.classList.remove('active');
    });
    
    // Adicionar classe active ao módulo clicado
    const activeModuleItem = document.querySelector(`.module-link[data-module="${moduleId}"]`).parentElement;
    activeModuleItem.classList.add('active');
    
    // Ocultar todas as seções de conteúdo
    contentSections.forEach(section => {
    section.classList.remove('active');
    });
    
    // Mostrar a seção de conteúdo correspondente
    document.getElementById(`module-${moduleId}`).classList.add('active');
    
    // Atualizar a barra de progresso
    updateProgress(moduleId);
    
    // Fechar menu lateral em dispositivos móveis após seleção
    if (window.innerWidth <= 768) {
    sidebar.classList.remove('active');
    }
    }
    
    // Navegação entre módulos
    moduleLinks.forEach(link => {
    link.addEventListener('click', function(e) {
    e.preventDefault();
    const moduleId = this.getAttribute('data-module');
    showModule(moduleId);
    });
    });
    
    // Navegação pelos links do footer
    footerModuleLinks.forEach(link => {
    link.addEventListener('click', function(e) {
    e.preventDefault();
    const moduleId = this.getAttribute('data-module');
    // Se estiver na interface do curso, mostra o módulo
    if (courseInterface.classList.contains('active')) {
    showModule(moduleId);
    } else {
    // Se não, inicia o curso e depois mostra o módulo
    heroSection.classList.add('hidden');
    aboutSection.classList.add('hidden');
    modulesSection.classList.add('hidden');
    contactSection.classList.add('hidden');
    courseInterface.classList.add('active');
    setTimeout(() => {
    showModule(moduleId);
    }, 100);
    }
    });
    });
    
    // Atualizar barra de progresso
    function updateProgress(moduleId) {
    const progress = document.querySelector('.progress');
    const progressText = document.querySelector('.progress-text');
    const progressPercentage = (moduleId / 5) * 100;
    
    progress.style.width = `${progressPercentage}%`;
    progressText.textContent = `Progresso do Curso: ${Math.round(progressPercentage)}%`;
    }
    
    // Simulação de quiz interativo
    const quizOptions = document.querySelectorAll('.quiz-option');
    quizOptions.forEach(option => {
    option.addEventListener('click', function() {
    // Remover seleção anterior
    quizOptions.forEach(opt => {
    opt.style.background = 'rgba(255, 255, 255, 0.2)';
    // Remover ícones de feedback anteriores
    const icons = opt.querySelectorAll('i');
    icons.forEach(icon => icon.remove());
    });
    
    // Selecionar nova opção
    this.style.background = 'rgba(255, 255, 255, 0.4)';
    
    // Simular feedback após 1 segundo
    setTimeout(() => {
    if (this.textContent.includes('a) Recurso Educacional Digital')) {
    this.innerHTML += ' <i class="fas fa-check text-success"></i>';
    } else {
    this.innerHTML += ' <i class="fas fa-times text-danger"></i>';
    }
    }, 1000);
    });
    });
    
    // Fechar menu lateral ao clicar fora dele em dispositivos móveis
    document.addEventListener('click', function(e) {
    if (window.innerWidth <= 768 && sidebar.classList.contains('active')) {
    if (!sidebar.contains(e.target) && e.target !== mobileToggleBtn) {
    sidebar.classList.remove('active');
    }
    }
    });
    
    // Inicializar o progresso
    updateProgress(1);
    
    // Mostrar a página inicial ao carregar
    showHomePage();
    });
   
    // Aparece os cards com efeito suave um a um
    window.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card-custom');
    cards.forEach((card, idx) => {
    setTimeout(() => {
    card.classList.add('visible');
    }, idx * 500);
    });
    });
   
    document.addEventListener('DOMContentLoaded', function () {
    var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'))
    var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
    return new bootstrap.Popover(popoverTriggerEl)
    })
    })
   