const cypress = require("cypress");

Cypress.Commands.add('addItemToCart', (productID) => {
    cy.visit('/produto/476848/travesseiro-gelatto-48x70cm-branco-altenburg');
    cy.get('[data-cy="button-cart"]').click();
});

Cypress.Commands.add('finalizeOrder', () => {
    cy.get('[data-cy="button-submit-text"]').click();
});

Cypress.Commands.add('login', () => {
    cy.get('[data-cy="input-email-login"]').type(userData.email);
    cy.get('[data-cy="input-password-login"]').type(userData.password);
    cy.get('[data-cy="button-submit-login"]').click();
});

Cypress.Commands.add('fillAddress', () => {
    cy.get('[data-cy="form-input-zipCode"]').type(userData.cep);
    cy.get('[data-cy="form-input-addressComplement"]').type(userData.address);
    cy.get('[data-cy="form-input-recipient"]').type(userData.name)
    cy.get('[data-cy="button-save-address"]').click();
});

Cypress.Commands.add('chooseDeliveryOptions', () => {
    cy.get('[data-cy="options-payment-radio-button"]').click();
    cy.get(':nth-child(2) > [data-cy="options-payment-radio-button"]').click();
});

Cypress.Commands.add('pixCheckout', () => {
    cy.get('[data-cy="Pix-options-payment-radio-button"]').click();
})