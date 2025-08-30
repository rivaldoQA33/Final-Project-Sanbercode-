import loginPage from '../../support/loginPage';           
import forgotPasswordPage from '../../support/forgotPasswordPage';

describe('Forgot Password with Intercept and POM', () => {
  it('should send reset link successfully', () => {
    cy.fixture('users').then(({ valid }) => {
      loginPage.visit();
      loginPage.clickForgotPassword();
      forgotPasswordPage.typeUsername(valid.username);
      forgotPasswordPage.submit();
      forgotPasswordPage.assertSuccess();
    });
  });
});