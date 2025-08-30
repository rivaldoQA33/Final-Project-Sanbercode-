Cypress.Commands.add('loginAs', (username, password) => {
  cy.visit('/web/index.php/auth/login')

  cy.get('input[name="username"]').clear().type(username)
  cy.get('input[name="password"]').clear().type(password, { log: false })

  cy.intercept('GET', '**/web/index.php/dashboard/**').as('toDashboard')
  cy.get('button[type="submit"]').click()
  cy.wait('@toDashboard', { timeout: 15000 })

  cy.contains('h6', 'Dashboard', { timeout: 15000 }).should('be.visible')
})