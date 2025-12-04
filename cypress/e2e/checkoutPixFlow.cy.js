describe('Fluxo de fechamento de pedido com pagamento Pix', () => {

  it('Deve gerar um pedido com pagamento Pix', () => {
    cy.addItemToCart();
    cy.finalizeOrder();
    cy.login();
    cy.fillAddress();
    cy.chooseDeliveryOptions();
    cy.pixCheckout();
  });
  
});

it.only('teste', () => {
  cy.visit('https://www.ferreiracosta.com/')
})