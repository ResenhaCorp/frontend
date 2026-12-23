import { screen } from '@testing-library/react'
import { expect, it } from 'vitest'

it('mostra o hello world', async () => {
  document.body.innerHTML = '<div id="root"></div>'

  await import('../main')

  expect(await screen.findByRole('heading', { name: 'Hello, world!' })).toBeDefined()
})
