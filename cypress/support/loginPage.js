class LoginPage {
  visit() {
    cy.visit('/web/index.php/auth/login');
    cy.url().should('include', '/auth/login');
    cy.get('input[name="username"]').should('be.visible');
  }

  typeUsername(v) { cy.get('input[name="username"]').clear().type(v); }
  typePassword(v) { cy.get('input[name="password"]').clear().type(v, { log:false }); }

  clickLogin() {
    // tunggu navigasi ke dashboard (paling stabil)
    cy.intercept('GET', '**/web/index.php/dashboard/**').as('toDashboard');
    cy.get('button[type="submit"]').click();
    cy.wait('@toDashboard', { timeout: 15000 });
  }

  assertOnDashboard() {
    cy.url({ timeout: 15000 }).should('include', '/dashboard');
    cy.contains('h6','Dashboard').should('be.visible');
  }

  clickForgotPassword() {
  cy.contains(/Forgot your password\?/i).click({ force: true });
  cy.url().should('include', '/requestPasswordResetCode');
}
}
export default new LoginPage();