// Form Submit - WhatsApp integration
const contactForm = document.getElementById('contactForm');
contactForm.onsubmit = function(e) {
    e.preventDefault();

    const name = this.querySelector('input[name="name"]').value;
    const phone = this.querySelector('input[name="phone"]').value;
    const email = this.querySelector('input[name="email"]').value;
    const message = this.querySelector('textarea[name="message"]').value;
    const service = this.querySelector('select[name="service"]').value || 'Not Selected';

    const formattedText = `Hello Raza Expert Cooling,\n\nI have a new enquiry from your website:\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Email:* ${email}\n*Service:* ${service}\n*Message:* ${message}`;

    const whatsappUrl = `https://wa.me/919833142112?text=${encodeURIComponent(formattedText)}`;
    
    window.open(whatsappUrl, '_blank');
};


// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        
        // Toggle FontAwesome icons between bars and times (close)
        const icon = menuToggle.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        }
    });

    // Close mobile menu when any nav link is clicked
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        });
    });
}


// Service Card click to select service and scroll to form
const serviceSelect = document.querySelector('select[name="service"]');
if (serviceSelect) {
    document.querySelectorAll('.service-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function() {
            const h4 = this.querySelector('h4');
            if (h4) {
                const serviceName = h4.textContent.trim();
                
                // Check if option already exists
                let optionExists = false;
                for (let i = 0; i < serviceSelect.options.length; i++) {
                    if (serviceSelect.options[i].text === serviceName) {
                        serviceSelect.selectedIndex = i;
                        optionExists = true;
                        break;
                    }
                }
                
                // If it doesn't exist, create it dynamically
                if (!optionExists) {
                    const newOption = new Option(serviceName, serviceName);
                    serviceSelect.add(newOption);
                    serviceSelect.value = serviceName;
                }
                
                // Scroll to contact form section smoothly
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}


// Floating WhatsApp Button click handler to include user's name
const whatsappFloat = document.querySelector('.whatsapp-float');
if (whatsappFloat) {
    whatsappFloat.addEventListener('click', function(e) {
        e.preventDefault();
        
        const nameInput = document.querySelector('input[name="name"]');
        let name = nameInput ? nameInput.value.trim() : '';
        
        if (!name) {
            name = prompt("Please enter your name to start a WhatsApp enquiry:");
            if (name) {
                name = name.trim();
                if (nameInput) nameInput.value = name; // prefill form with input name
            }
        }
        
        let text = '';
        if (name) {
            text = `Hello Raza Expert Cooling, my name is *${name}*. I have an enquiry from your website.`;
            
            // Append service and details if they are filled in the form
            const serviceSelect = document.querySelector('select[name="service"]');
            const service = serviceSelect ? serviceSelect.value : '';
            if (service) {
                text += `\n\n*Interested Service:* ${service}`;
            }
            
            const msgInput = document.querySelector('textarea[name="message"]');
            const message = msgInput ? msgInput.value.trim() : '';
            if (message) {
                text += `\n*Details:* ${message}`;
            }
        } else {
            text = `Hello Raza Expert Cooling, I have an enquiry from your website.`;
        }
        
        const whatsappUrl = `https://wa.me/919833142112?text=${encodeURIComponent(text)}`;
        window.open(whatsappUrl, '_blank');
    });
}




