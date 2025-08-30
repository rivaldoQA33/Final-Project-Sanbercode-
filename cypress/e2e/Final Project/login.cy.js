import loginPage from '../../support/loginPage';   

describe('Login Test with Intercept and POM', () => {
  it('should login successfully', () => {
    cy.fixture('users').then(({ valid }) => {
      // cache session supaya spec lain tidak perlu login ulang
      cy.session(['admin', valid.username], () => {
        cy.loginAs(valid.username, valid.password);
      });

      // buka dashboard untuk verifikasi (session sudah ada)
      cy.visit('/web/index.php/dashboard/index');
      loginPage.assertOnDashboard();
    });
  });
});