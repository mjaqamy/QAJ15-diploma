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
        test(" FirstName: внешние пробелы очищаются через trim", () => {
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
        test("", () => {});
        // ---------------- EMAIL ----------------
        test("Email: стандартный валидный адрес", () => {
            expect(regform.validateEmail("test@mail.com")).toBe(true);
        });
        test("Email: min длина (6 символов)", () => {
            // expect(regform.validateEmail('')).
        });
        test("", () => {});
        test("", () => {});
        test("", () => {});
        // ---------------- PASSWORD ----------------

        test("", () => {});
        test("", () => {});
        test("", () => {});
    });
    describe("Негативные кейсы", () => {
        afterEach(() => {
            negativeCount++;
        });

        afterAll(() => {
            console.log("Всего негативных кейсов:", negativeCount);
        });
        test("пустое имя", () => {
            expect(() => regform.validateFirstName("")).toThrow("Имя не может быть пустым");
        });
    });
});
