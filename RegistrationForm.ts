export class RegistrationForm {
    validateFirstName(name: string): boolean {
        const nameLengthMin = 2;
        const nameLengthMax = 15;

        const cleanName = name.trim(); // Удаляем случайные пробелы по краям
        if (cleanName.length === 0) {
            throw new Error("Имя не может быть пустым");
        }
        const hasExpectedLength = cleanName.length >= nameLengthMin && cleanName.length <= nameLengthMax;
        const hasAtLeastOneLetter = /\p{L}/u.test(cleanName); //в строке должна быть хотя бы ОДНА БУКВА любого языка мира;
        return hasExpectedLength && hasAtLeastOneLetter;
    }

    validateLastName(name: string): boolean {
        const nameLengthMin = 2;
        const nameLengthMax = 20;

        const cleanName = name.trim(); // Удаляем случайные пробелы по краям
        const hasExpectedLength = cleanName.length >= nameLengthMin && cleanName.length <= nameLengthMax;
        const hasAtLeastOneLetter = /\p{L}/u.test(cleanName); //в строке должна быть хотя бы ОДНА БУКВА любого языка мира;
        return hasExpectedLength && hasAtLeastOneLetter;
    }
    validateEmail(email: string): boolean {
        const emailLengthMin = 10;
        const emailLengthMax = 50;
        const cleanEmail = email.trim();
        const hasExpectedLength = cleanEmail.length >= emailLengthMin && cleanEmail.length <= emailLengthMax;

        // Регулярное выражение проверяет формат: имя@домен.зона(минимум 2 буквы латиницы)
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        return emailRegex.test(email) && hasExpectedLength; //Метод .test() проверяет, соответствует ли строка заданному регулярному выражению.
    }
    validatePassword(password: string): boolean {
        const passwordLengthMin = 8;
        const passwordLengthMax = 15;
        const cleanPassword = password.trim();
        const hasExpectedLength =
            cleanPassword.length >= passwordLengthMin && cleanPassword.length <= passwordLengthMax;

        const hasUpperCase = /[A-Z]/.test(cleanPassword); //Проверка на наличие хотя бы одной заглавной буквы
        const hasDigits = /[0-9]/.test(cleanPassword); //Проверка на наличие хотя бы одной цифры
        const hasOnlyLatin = /[a-z]/i.test(cleanPassword); //Флаг i = ignore case (игнорировать регистр); без i → учитывается регистр; с i → не учитывается
        const hasSpecialChars = /[\^!@_$&*()\-+]/.test(cleanPassword); // Проверка на наличие хотя бы одного спецсимвола из набора
        return hasExpectedLength && hasUpperCase && hasDigits && hasOnlyLatin && hasSpecialChars;
    }
}
export const reg = new RegistrationForm();
