class DashboardPage {
  // buka Directory dan biarkan assert terpisah
  openDirectory() {
    cy.contains('a.oxd-main-menu-item', /^Directory$/).click({ force: true });
  }

  // assert header "Directory" muncul
  assertDirectoryLoaded() {
    cy.contains('h6', 'Directory', { timeout: 15000 }).should('be.visible');
  }

  // pilih Job Title; kalau tidak ada yang diminta, pilih opsi pertama yang bukan "-- Select --"
searchByJobTitle(job = '') {
  // 1) Buka dropdown "Job Title"
  cy.contains('label', 'Job Title')
    .parents('.oxd-input-group')
    .find('.oxd-select-text')
    .first()
    .scrollIntoView()
    .click({ force: true });

  // 2) Pilih opsi (kalau tidak ada yang diminta, ambil opsi pertama yang bukan "-- Select --")
  cy.get('.oxd-select-dropdown', { timeout: 10000 })
    .should('be.visible')
    .find('.oxd-select-option')
    .then(($opts) => {
      const list = [...$opts];
      const desired = job
        ? list.find(el => el.innerText.trim().toLowerCase() === job.toLowerCase())
        : null;

      if (desired) {
        cy.wrap(desired).click();
      } else {
        const firstReal = list.find(el => !/select/i.test(el.innerText));
        cy.wrap(firstReal || list[0]).click();
      }
    });

  // 3) Tutup dropdown kalau masih terbuka (kadang overlay menutup tombol Search)
  cy.get('body').type('{esc}');

  // 4) Klik tombol Search — cari yang terlihat dengan beberapa fallback
  cy.contains('button', /Search/i)
    .filter(':visible')
    .first()
    .click({ force: true })
    .then(null, () => {
      // Fallback 1: tombol submit yang terlihat
      return cy.get('button[type="submit"]').filter(':visible').first().click({ force: true });
    });

  // 5) Verifikasi hasil muncul
  cy.contains(/Records Found/i, { timeout: 15000 }).should('be.visible');
}
}

export default new DashboardPage();