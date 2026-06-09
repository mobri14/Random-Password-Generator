```function generatePassword(length = 12) {
    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

    let password = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(
            Math.random() * chars.length
        );

        password += chars[randomIndex];
    }

    return password;
}

const password = generatePassword(16);

console.log("Generated Password:");
console.log(password);```
