export class RegistrationForm {
    validateFirstName(name: string): boolean {
        const nameLengthMin = 2;
        const nameLengthMax = 15;

        const cleanName = name.trim(); // Удаляем случайные пробелы по краям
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
        const emailLengthMin = 6;
        const emailLengthMax = 50;
        const cleanEmail = email.trim();
        const hasExpectedLength = cleanEmail.length >= emailLengthMin && cleanEmail.length <= emailLengthMax;

        // Регулярное выражение проверяет формат: имя@домен.зона(минимум 2 буквы латиницы)
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        return emailRegex.test(email) && hasExpectedLength; //Метод .test() проверяет, соответствует ли строка заданному регулярному выражению.
    }
}
export const reg = new RegistrationForm();

// console.log(reg.validateFirstName("你好 123_456"));
// console.log(reg.validateLastName(" A 123"));
//console.log(reg.validateEmail("hhh.d@ru"));
