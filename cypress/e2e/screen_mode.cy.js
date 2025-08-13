describe('Modo Claro/Escuro', () => {
  it('Deve exibir o botão para a troca de modo e alternar entre eles', () => {
    cy.visit('https://kanban-dusky-five.vercel.app/')

      cy.get('.react-switch-bg').should('be.visible')

      cy.get('.react-switch-bg').click()

      cy.get('div.sc-papXJ.cPXtvU').should('be.visible').and('have.css','background-color','rgb(225, 232, 237)')
      cy.get('nav.sc-kDDrLX.dssiqd').should('be.visible').and('have.css','background-color','rgb(225, 232, 237)')

      cy.get('.react-switch-bg').click()

      cy.get('div.sc-papXJ.hXOUCM').should('be.visible').and('have.css','background-color','rgb(22, 24, 28)')
      cy.get('nav.sc-kDDrLX.bObmUA').should('be.visible').and('have.css','background-color','rgb(22, 24, 28)')

  })
})