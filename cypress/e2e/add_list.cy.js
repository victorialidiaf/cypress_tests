describe('template spec', () => {
  it('passes', () => {
      cy.visit('https://kanban-dusky-five.vercel.app/')

      cy.contains('p','Adicionar outra lista').parent('div').click()
      cy.get('input.sc-gsnTZi.irWJb').first().type('Nova Lista')
      cy.contains('button','Adicionar Lista').click()

  })
})