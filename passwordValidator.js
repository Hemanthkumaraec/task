// Password Validator Program
// Checks if password has at least 2 numbers, 2 special characters, and 8 characters length

function validatePassword(password) {
    // Check if password length is at least 8
    if (password.length < 8) {
        return 'Weak';
    }
    
    // Count numbers in the password
    let numberCount = 0;
    for (let i = 0; i < password.length; i++) {
        if (password[i] >= '0' && password[i] <= '9') {
            numberCount++;
        }
    }
    
    // Check if we have at least 2 numbers
    if (numberCount < 2) {
        return 'Weak';
    }
    
    // Define special characters
    const specialChars = ['!', '@', '#', '$', '%', '&', '*'];
    
    // Count special characters in the password
    let specialCount = 0;
    for (let i = 0; i < password.length; i++) {
        if (specialChars.includes(password[i])) {
            specialCount++;
        }
    }
    
    // Check if we have at least 2 special characters
    if (specialCount < 2) {
        return 'Weak';
    }
    
    // If all checks pass, password is strong
    return 'Strong';
}

// Get input from command line arguments or use sample input
const input = process.argv[2] || "Hello@$World19";
const result = validatePassword(input);
console.log(result);

