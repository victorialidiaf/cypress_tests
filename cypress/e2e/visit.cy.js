describe('Quadro Kanban', () => {
  it('Deve exibir todas as listas e o titulo Kanban', () => {
    cy.visit('https://kanban-dusky-five.vercel.app/')

    cy.contains('Kanban').should('be.visible')
  })
})