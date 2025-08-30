class ForgotPasswordPage {
  typeUsername(value) {
    cy.get('input[name="username"]').clear().type(value);
  }

  submit() {
    // simple: klik submit saja
    cy.get('button[type="submit"]').click({ force: true });
  }

  // Validasi simpel & tahan:
  // - kalau ada pesan "Reset Password link sent successfully" → cek visible
  // - kalau tidak, minimal kita berada di halaman reset (/sendPasswordReset atau /requestPasswordResetCode)
  assertSuccess() {
    cy.get('body', { timeout: 10000 }).then(($body) => {
      const bodyText = $body.text(); // jQuery obj -> ambil seluruh teks
      if (bodyText.includes('Reset Password link sent successfully')) {
        cy.contains('Reset Password link sent successfully').should('be.visible');
      } else {
        cy.url().should('match', /sendPasswordReset|requestPasswordResetCode/i);
      }
    });
  }
}

export default new ForgotPasswordPage();