describe('Exclusão de lista de atividade', () => {
  it('Deve verificar a disposição do botão e realizar a exclusão da lista', () => {
      cy.visit('https://kanban-dusky-five.vercel.app/')

      cy.get('div.trash').first().should('be.visible')

      cy.get('div.trash').first().click()
  })
})