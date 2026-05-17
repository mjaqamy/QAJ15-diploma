import { RegistrationForm } from "../../RegistrationForm";

describe("Тесты для формы регистрации", () => {
    let positiveCount = 0;
    let negativeCount = 0;
    let regform: RegistrationForm;

    beforeEach(() => {
        regform = new RegistrationForm();
    });
    describe("Позитивные кейсы", () => {
        afterEach(() => {
            positiveCount++;
        });
        afterAll(() => {
            console.log("Всего позитивных кейсов", positiveCount);
        });
        // ---------------- FIRST NAME ----------------
        test("FirstName: min длина без пробелов", () => {
            expect(regform.validateFirstName("Ju")).toBe(true);
        });
        test("FirstName: max длина без пробелов", () => {
            expect(regform.validateFirstName("Оченьдлинноеимя")).toBe(true);
        });
        test("FirstName: имя с пробелом и цифрой внутри", () => {
            expect(regform.validateFirstName("Имя 1")).toBe(true);
        });
        test("FirstName: внешние пробелы очищаются через trim", () => {
            expect(regform.validateFirstName("   人火  ")).toBe(true);
        });
        // ---------------- LAST NAME ----------------
        test("LastName: min длина (2 символа)", () => {
            const testLastName = "Ju";
            expect(testLastName).toHaveLength(2);
            expect(regform.validateLastName(testLastName)).toBeTruthy();
        });
        test("LastName: max длина (20 символов)", () => {
            expect(regform.validateLastName("Оченьдлиннаяфамилияя")).toBe(true);
        });
        test("LastName: двойная фамилия с пробелом", () => {
            expect(regform.validateLastName("Van Damme")).toBe(true);
        });
        test("LastName: фамилия с цифрой", () => {
            expect(regform.validateLastName("Адміністратар1")).toBe(true);
        });
        // ---------------- EMAIL ----------------
        test("Email: стандартный валидный адрес", () => {
            expect(regform.validateEmail("test@mail.com")).toBe(true);
        });
        test("Email: min длина (10 символов)", () => {
            expect(regform.validateEmail("T2@mail.ru")).toBe(true);
        });
        test("Email: спецсимволы в имени почты", () => {
            expect(regform.validateEmail("test.name+test-1@gmail.com")).toBe(true);
        });
        // ---------------- PASSWORD ----------------
        test("Password: валидный пароль (8 символов)", () => {
            expect(regform.validatePassword("Tes1@word")).toBe(true);
        });
        test("Password: валидный длинный пароль (15 символов)", () => {
            expect(regform.validatePassword("VeryLong123!@#p")).toBe(true);
        });

        test("Password: пароль со всеми спецсимволами из набора", () => {
            expect(regform.validatePassword("A1^!@_$&*()-++")).toBe(true);
        });
    });
    describe("Негативные кейсы", () => {
        afterEach(() => {
            negativeCount++;
        });

        afterAll(() => {
            console.log("Всего негативных кейсов:", negativeCount);
        });
        // ---------------- FIRST NAME ----------------
        test("FirstName: пустое имя вызывает ошибку", () => {
            expect(() => regform.validateFirstName("")).toThrow("Имя не может быть пустым");
        });
        test("FirstName: строка из пробелов вызывает ошибку", () => {
            expect(() => regform.validateFirstName("     ")).toThrow("Имя не может быть пустым");
        });
        test("FirstName: слишком короткое значение (1 символ)", () => {
            expect(regform.validateFirstName("A")).toBe(false);
        });
        test("FirstName: слишком длинное значение (16 символов)", () => {
            expect(regform.validateFirstName("TestFirsNameTest")).toBe(false);
        });
        // ---------------- LAST NAME ----------------
        test("LastName: пустая строка", () => {
            expect(regform.validateLastName("")).toBe(false);
        });

        test("LastName: строка только из пробелов", () => {
            expect(regform.validateLastName("        ")).toBe(false);
        });

        test("LastName: слишком короткая фамилия (1 символ)", () => {
            expect(regform.validateLastName("X")).toBe(false);
        });
        test("LastName: слишком длинная фамилия (21 символ)", () => {
            expect(regform.validateLastName("WashingtonSmithvalexx")).toBe(false);
        });
        // ---------------- EMAIL ----------------
        test("Email: отсутствие символа @", () => {
            expect(regform.validateEmail("userexample.com")).toBe(false);
        });

        test("Email: отсутствие точки в домене", () => {
            expect(regform.validateEmail("hhh.d@ru")).toBe(false);
        });

        test("Email: меньше 10 символов", () => {
            expect(regform.validateEmail("a@b.com")).toBe(false);
        });

        test("Email: больше 50 символов", () => {
            expect(regform.validateEmail("very.long.email.address.over.fifty.characters@mail.com")).toBe(false);
        });
        // ---------------- PASSWORD ----------------
        test("Password: пустой пароль", () => {
            expect(regform.validatePassword("")).toBe(false);
        });

        test("Password: валидный пароль со спецсимволом в начале строки", () => {
            expect(regform.validatePassword("!passwordA1")).toBe(true);
        });
        test("Password: слишком короткий (7 символов)", () => {
            expect(regform.validatePassword("P1@word")).toBe(false);
        });

        test("Password: отсутствует заглавная буква", () => {
            expect(regform.validatePassword("password123!")).toBe(false);
        });
    });
});
