import * as data from "../helpers/default_data.json"
import * as main_page from "../locators/main_page.json"
import * as result_page from "../locators/result_page.json"
import * as recovery_password_page from "../locators/recovery_password_page.json"

describe('Проверка авторизации', function () {

    beforeEach('Начало теста', function () {
        cy.visit('/');
        cy.get(main_page.fogot_pass_btn).should('have.css', 'color', 'rgb(0, 85, 152)');
    });
    afterEach('Конец теста', function () {
        cy.get(result_page.close).should('be.visible'); // находим крестик и проверям что он виден для пользователя
    });

    it('1 позитивный кейс авторизации', function () {
        cy.get(main_page.email).type(data.login); // нашел поле логин и ввел логин
        cy.get(main_page.password).type(data.password); // нашел поле пароль и ввел пароль
        cy.get(main_page.login_button).click(); // нажал на кнопку войти
        cy.wait(500)
        cy.get(result_page.title).contains('Авторизация прошла успешно'); // проверяю, что после авторизации есть текст
        cy.get(result_page.title).should('be.visible'); // проверяю, что после авторизации пользователь видит текст
    })

    it('2 проверка логики восстановления пароля', function () {
        cy.get(main_page.fogot_pass_btn).click(); // нажал на кнопку "Забыли пароль?"
        cy.get(recovery_password_page.email).type(data.login); // ввел эмейл в поле ввода
        cy.get(recovery_password_page.send_button).click(); // нажал на кнопку отправить код
        cy.get(result_page.title).contains('Успешно отправили пароль на e-mail'); // проверяю, что после нажатия кнопки отправить код появляется текст
        cy.get(result_page.title).should('be.visible'); // проверяю, что после  пользователь видит текст
    })

    it('3 проверка на негативный кейс авторизации', function () {
        cy.get(main_page.email).type(data.login); // нашел поле логин и ввел логин
        cy.get(main_page.password).type(data.no_password); // нашел поле пароль и ввел НЕВЕРНЫЙ пароль
        cy.get(main_page.login_button).click(); // нажал на кнопку войти
        cy.get(result_page.title).contains('Такого логина или пароля нет'); // проверяю, что после авторизации есть текст
        cy.get(result_page.title).should('be.visible'); // проверяю, что после авторизации пользователь видит текст
    })

    it('4 проверка на негативный кейс авторизации', function () {
        cy.get(main_page.email).type(data.no_login); // нашел поле логин и ввел НЕВЕРНЫЙ логин
        cy.get(main_page.password).type(data.password); // нашел поле пароль и ввел верный пароль
        cy.get(main_page.login_button).click(); // нажал на кнопку войти
        cy.get(result_page.title).contains('Такого логина или пароля нет'); // проверяю, что после авторизации есть текст
        cy.get(result_page.title).should('be.visible'); // проверяю, что после авторизации пользователь видит текст
    })

    it('5 проверка на негативный кейс валидации', function () {
        cy.get(main_page.email).type(data.no_sabaka_login); // нашел поле логин и ввел логин без @
        cy.get(main_page.password).type(data.password); // нашел поле пароль и ввел ВЕРНЫЙ пароль
        cy.get(main_page.login_button).click(); // нажал на кнопку войти
        cy.get(result_page.title).contains('Нужно исправить проблему валидации'); // проверяю, что после авторизации есть текст
        cy.get(result_page.title).should('be.visible'); // проверяю, что после авторизации пользователь видит текст
    })

    it('6 проверку на приведение к строчным буквам в логине', function () {
        cy.get(main_page.email).type(data.max_login); // нашел поле логин и ввел логин без @
        cy.get(main_page.password).type(data.password); // нашел поле пароль и ввел ВЕРНЫЙ пароль
        cy.get(main_page.login_button).click(); // нажал на кнопку войти
        cy.get(result_page.title).contains('Авторизация прошла успешно'); // проверяю, что авторизация прошла успешно
        cy.get(result_page.title).should('be.visible'); // проверяю, что после авторизации пользователь видит текст
    })

})


// npx cypress run --spec cypress/e2e/maxim_login.cy.js --browser chrome
