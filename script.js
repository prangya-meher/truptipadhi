document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            navbar.style.padding = '0';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
    });

    // --- 2. Mobile Hamburger Menu ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-item');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // --- 3. Show More Projects Logic ---
    const showMoreBtn = document.getElementById('show-more-btn');
    const hiddenProjects = document.querySelectorAll('.hidden-project');
    let projectsVisible = false;

    if (showMoreBtn) {
        showMoreBtn.addEventListener('click', () => {
            if (!projectsVisible) {
                // Show projects
                hiddenProjects.forEach(project => {
                    project.style.display = 'block';
                    // Optional: add a small fade-in animation
                    gsap.fromTo(project, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 });
                });
                showMoreBtn.textContent = 'Show Less Projects';
                projectsVisible = true;
            } else {
                // Hide projects
                hiddenProjects.forEach(project => {
                    project.style.display = 'none';
                });
                showMoreBtn.textContent = 'Show More Projects';
                projectsVisible = false;
                
                // Scroll back to projects section
                document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // --- 4. GSAP Animations ---
    
    // Register ScrollTrigger if needed
    gsap.registerPlugin(ScrollTrigger);

    // Initial Hero Animation
    const tl = gsap.timeline();
    
    // Animate the greeting and the name
    tl.fromTo('.greeting', 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    )
    .fromTo('.hero-title',
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.6, ease: 'power2.out' },
        "-=0.3"
    );

    // SPECIFIC ANIMATION FOR "MAYEE"
    // We add a glowing effect and a slight bounce
    gsap.fromTo('#mayee-text',
        { scale: 0.8, opacity: 0, color: '#0f172a' },
        { 
            scale: 1, 
            opacity: 1, 
            color: '#2563eb', // target color
            duration: 1, 
            ease: 'back.out(1.7)',
            delay: 0.6 
        }
    );
    
    // Animate floating for the Mayee text smoothly over time
    gsap.to('#mayee-text', {
        y: -5,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.6
    });

    // Animate subtitle, desc, buttons
    tl.fromTo('.hero-subtitle',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5 },
        "-=0.8"
    )
    .fromTo('.hero-desc',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5 },
        "-=0.4"
    )
    .fromTo('.home-buttons',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5 },
        "-=0.4"
    )
    .fromTo('.social-links a',
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.4, stagger: 0.1, ease: 'back.out(1.5)' },
        "-=0.2"
    );

    // Animate the hero image
    gsap.fromTo('.home-image',
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out', delay: 0.2 }
    );

    // Scroll Animations for sections
    const sections = ['.about-section', '.services-section', '.projects-section', '.contact-section'];
    
    sections.forEach(section => {
        gsap.fromTo(section + ' .section-header',
            { opacity: 0, y: 30 },
            { 
                opacity: 1, 
                y: 0, 
                duration: 0.6, 
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                }
            }
        );
    });

    // Animate Service Cards
    gsap.fromTo('.service-card',
        { opacity: 0, y: 30 },
        {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.15,
            scrollTrigger: {
                trigger: '.services-container',
                start: 'top 80%',
            }
        }
    );

    // Contact Form submission (Prevent default for demo)
    // const contactForm = document.getElementById('contact-form');
    // if (contactForm) {
    //     contactForm.addEventListener('submit', (e) => {
    //         e.preventDefault();
    //         const submitBtn = contactForm.querySelector('.submit-btn');
    //         const originalText = submitBtn.innerHTML;
            
    //         submitBtn.innerHTML = 'Message Sent! <i class="fas fa-check"></i>';
    //         submitBtn.style.backgroundColor = '#10b981'; // Success Green
    //         submitBtn.style.borderColor = '#10b981';
            
    //         contactForm.reset();
            
    //         setTimeout(() => {
    //             submitBtn.innerHTML = originalText;
    //             submitBtn.style.backgroundColor = '';
    //             submitBtn.style.borderColor = '';
    //         }, 3000);
    //     });
    // }


    const contactForm = document.getElementById("contact-form");

if (contactForm) {

  contactForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const submitBtn = contactForm.querySelector(".submit-btn");
    const originalText = submitBtn.innerHTML;

    // Loading state
    submitBtn.innerHTML = "Sending... <i class='fas fa-spinner fa-spin'></i>";
    submitBtn.disabled = true;

    const formData = new FormData(contactForm);

    try {

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const result = await response.json();

      if (result.success) {

        submitBtn.innerHTML = "Message Sent! <i class='fas fa-check'></i>";
        submitBtn.style.backgroundColor = "#10b981";
        submitBtn.style.borderColor = "#10b981";

        contactForm.reset();

      } else {

        submitBtn.innerHTML = "Error! Try Again";
        submitBtn.style.backgroundColor = "#ef4444";

      }

    } catch (error) {

      submitBtn.innerHTML = "Failed! Try Again";
      submitBtn.style.backgroundColor = "#ef4444";

    }

    setTimeout(() => {

      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      submitBtn.style.backgroundColor = "";
      submitBtn.style.borderColor = "";

    }, 3000);

  });

}

const form = document.getElementById("contact-form");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

form.addEventListener("submit", async function(e) {

    e.preventDefault();

    const formData = new FormData(form);

    const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
    });

    const result = await response.json();

    if(result.success){
        popup.classList.add("active");
        form.reset();
    }
});

closePopup.addEventListener("click", () => {
    popup.classList.remove("active");
});

    const blackBoxAnimation= () =>{
  let tl2=gsap.timeline();
  tl2.from(".black_box img",{
    // y:-100,
    opacity:0,
    delay:0.5,
    duration:1.5
  })
  tl2.from(".black_box h1",{
    y:50,
    opacity:0,
    delay:0.2,
    duration:0.8,
    stagger:0.5
  })

  tl2.to(".black_box h1",{
    y:-100,
    opacity:0,
    duration:0.8,
    stagger:0.2
  })
  tl2.to(".black_box",{
    opacity:0,
    duration:1.5
  })
  tl2.to(".black_box",{
    display:"none"
  })

}

blackBoxAnimation()
});



