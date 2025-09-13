describe('Покупка аватара тренера', function () {

    it('Верный логин и верный пароль', function () {
        cy.visit('https://pokemonbattle.ru/login'); // зашел на сайт
        cy.get('#k_email').type("USER_LOGIN"); // ввел логин 
        cy.get('#k_password').type("USER_PASSWORD"); // ввел пароль
        cy.get('.MuiButton-root').click(); // нажал кнопку войти
        cy.wait(2000);

        cy.get('.header_card_trainer').click(); // нажал кнопку войти в профиль тренера
        cy.get('[data-qa="shop"]').click(); // нажал кнопку купить тренера
        cy.wait(2000);

        cy.get('.available > button').first().click();   // кликаем Купить у первого доступного аватара

        cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').type('4620 8691 1363 2996'); // номер карты
        cy.get(':nth-child(1) > .style_1_base_input').type('1226'); // срок действия карты
        cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input').type('125'); // ввел CVV код
        cy.get('.payment_form_card_form_input_last > .style_1_base_input').type('name'); // ввел имя
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click(); // нажал кнопку оплатить
        cy.wait(2000);

        cy.get('.style_1_base_input').type('56456'); // ввел код из пуша/ смс
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click(); // нажал кнопку оплатить

        cy.get('.payment_status_top_title').contains('Покупка прошла успешно'); // проверяю, что после покупки есть текст
        cy.get('.payment_status_top_title').should('be.visible'); // проверяю, что после покупки пользователь видит текст
        cy.get('.success__image').should('be.visible'); // проверяю, что после покупки пользователь видит галочку 
    })

})
