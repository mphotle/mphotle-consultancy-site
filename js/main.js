// Mobile Navigation Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// Multi-Select Topic Pills & Service Card Deep-Links
      
const topicChips = document.querySelectorAll('.topic-chip');
const selectedTopicsField = document.getElementById('selected-topics-field');

function syncTopicChips() {
    const chosen = [];
    topicChips.forEach((chip) => {
        const pressed = chip.getAttribute('aria-pressed') === 'true';
        if (pressed) {
            chosen.push(chip.getAttribute('data-chip'));
            chip.className = 'topic-chip px-3.5 py-2 rounded-lg text-xs font-bold bg-[#1D4ED8] text-white border border-[#1D4ED8] transition-colors';
        } else {
            chip.className = 'topic-chip px-3.5 py-2 rounded-lg text-xs font-bold bg-white text-[#0F172A] border border-slate-300 hover:bg-[#0F172A] hover:text-white hover:border-[#0F172A] transition-colors';
        }
    });
    selectedTopicsField.value = chosen.join(', ');
}

topicChips.forEach((chip) => {
    chip.addEventListener('click', () => {
        const current = chip.getAttribute('aria-pressed') === 'true';
        chip.setAttribute('aria-pressed', String(!current));
        syncTopicChips();
    });
});

document.querySelectorAll('.topic-jump-btn').forEach((link) => {
    link.addEventListener('click', () => {
        const targetTopic = link.getAttribute('data-topic');
        if (!targetTopic) return;
            topicChips.forEach((chip) => {
                chip.setAttribute('aria-pressed', String(chip.getAttribute('data-chip') === targetTopic));
        });
        syncTopicChips();
    });
});

// Clipboard Copy Helper (execCommand for iframe compatibility)
const copyEmailBtn = document.getElementById('copy-email-btn');
const copyFeedback = document.getElementById('copy-feedback');

copyEmailBtn.addEventListener('click', () => {
    const tempInput = document.createElement('input');
    tempInput.value = 'hello@mphotle.com';
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
        document.execCommand('copy');
        copyFeedback.classList.remove('hidden');
        copyEmailBtn.textContent = 'Copied';
        setTimeout(() => {
        copyFeedback.classList.add('hidden');
        copyEmailBtn.textContent = 'Copy';
    }, 2200);
    } catch (err) {
        copyFeedback.textContent = 'Direct email: hello@mphotle.com';
        copyFeedback.classList.remove('hidden');
    }
    document.body.removeChild(tempInput);
});

// Inclusive Contact Form Validation & Confirmation Summary

const contactForm = document.getElementById('contact-form');
const formValidationMsg = document.getElementById('form-validation-msg');
const formConfirmation = document.getElementById('form-confirmation');
const confirmationGreeting = document.getElementById('confirmation-greeting');
const summaryFrom = document.getElementById('summary-from');
const summaryTopics = document.getElementById('summary-topics');
const summaryNote = document.getElementById('summary-note');
const resetFormBtn = document.getElementById('reset-form-btn');
const submitBtn = contactForm.querySelector('button[type="submit"]');
const defaultValidationText = formValidationMsg.textContent;

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('input-name').value.trim();
    const email = document.getElementById('input-email').value.trim();
    const org = document.getElementById('input-org').value.trim();
    const message = document.getElementById('input-message').value.trim();
    const topics = selectedTopicsField.value || 'General Inquiry';
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !isEmailValid || !message) {
        formValidationMsg.textContent = defaultValidationText;
        formValidationMsg.classList.remove('hidden');
        return;
    }

    formValidationMsg.classList.add('hidden');

    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    submitBtn.classList.add('opacity-70', 'cursor-not-allowed');

    try {
        const formData = new FormData(contactForm);
        formData.set('subject', `New mphotle.com inquiry from ${name}`);

        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || 'Submission rejected by server.');
        }

        confirmationGreeting.textContent = `Thank you, ${name}. Your inquiry has been sent to hello@mphotle.com, and I will follow up at ${email} within one business day.`;
        summaryFrom.textContent = org ? `${name} (${email}) — ${org}` : `${name} (${email})`;
        summaryTopics.textContent = topics;
        summaryNote.textContent = message;

        contactForm.classList.add('hidden');
        formConfirmation.classList.remove('hidden');
    } catch (error) {
        formValidationMsg.textContent = `Unable to send your message right now (${error.message}). Please try again or email `;

        const fallbackLink = document.createElement('a');
        fallbackLink.href = 'mailto:hello@mphotle.com';
        fallbackLink.className = 'underline font-bold';
        fallbackLink.textContent = 'hello@mphotle.com';

        formValidationMsg.append(fallbackLink, ' directly.');
        formValidationMsg.classList.remove('hidden');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
        submitBtn.classList.remove('opacity-70', 'cursor-not-allowed');
    }
});

resetFormBtn.addEventListener('click', () => {
    contactForm.reset();
    topicChips.forEach((chip, idx) => {
        chip.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
    });
    syncTopicChips();
    formValidationMsg.textContent = defaultValidationText;
    formValidationMsg.classList.add('hidden');
    formConfirmation.classList.add('hidden');
    contactForm.classList.remove('hidden');
});
