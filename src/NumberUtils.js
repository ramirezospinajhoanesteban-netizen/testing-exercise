// Función factorial
function factorial(n) {
    if (typeof n !== 'number' || !Number.isInteger(n)) {
        throw new TypeError('Se esperaba un entero.');
    }

    if (n < 0) {
        throw new RangeError('El número no puede ser negativo.');
    }

    if (n === 0) {
        return 1;
    }

    let resultado = 1;

    for (let i = 1; i <= n; i++) {
        resultado *= i;
    }

    return resultado;
}

// Función para verificar si un número es primo
function isPrime(n) {
    if (n < 2) {
        return false;
    }

    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

// Función clamp
function clamp(value, min, max) {
    if (min > max) {
        throw new RangeError('min no puede ser mayor que max.');
    }

    if (value < min) {
        return min;
    }

    if (value > max) {
        return max;
    }

    return value;
}

module.exports = {
    factorial,
    isPrime,
    clamp
};