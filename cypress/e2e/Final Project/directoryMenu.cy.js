import loginPage from '../../support/loginPage';             
import dashboardPage from '../../support/dashboardPage';

describe('Dashboard - Directory Menu with Intercept and POM', () => {
  before(() => {
    cy.fixture('users').then(({ valid }) => {
      // simpan sesi login agar test di dalam suite ini stabil
      cy.session(['admin', valid.username], () => {
        cy.loginAs(valid.username, valid.password);
      });
    });
  });

  it('should open Directory and filter by job title', () => {
    cy.visit('/web/index.php/dashboard/index');
    loginPage.assertOnDashboard();

    dashboardPage.openDirectory();
    dashboardPage.assertDirectoryLoaded();
    dashboardPage.searchByJobTitle('HR Manager'); // ganti sesuai opsi yang ada
  });
});