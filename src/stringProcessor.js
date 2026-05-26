// Función para ocultar el usuario del email
function maskEmail(email) {

    if (!email.includes('@')) {
        throw new Error('Email inválido.');
    }

    const [user, domain] = email.split('@');

    // Si el usuario tiene 1 carácter
    if (user.length === 1) {
        return email;
    }

    const masked =
        user.charAt(0) +
        '*'.repeat(user.length - 2) +
        user.charAt(user.length - 1);

    return `${masked}@${domain}`;
}

// Función para invertir palabras
function reverseWords(sentence) {

    if (sentence.trim() === '') {
        return '';
    }

    return sentence
        .trim()
        .split(/\s+/)
        .reverse()
        .join(' ');
}

// Función para extraer hashtags
function extractHashtags(text) {

    const matches = text.match(/#[a-zA-Z0-9]+/g);

    return matches || [];
}

module.exports = {
    maskEmail,
    reverseWords,
    extractHashtags
};