describe('Adição de uma nova atividade', () => {
  it('Deve encontrar o botão e possibilitar a adição de novas atividades no quadro', () => {
      cy.visit('https://kanban-dusky-five.vercel.app/')

      cy.get('div.sc-iBkjds.iLVyJp').should('be.visible')

          cy.get('div.custom-input').first().click()
          cy.get('input.sc-gsnTZi.irWJb').first().type('Nova atividade')
          cy.get('button.btn').first().click()

      cy.contains('Nova atividade').should('exist')
  })
})