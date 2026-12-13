import { fireEvent, render, screen, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, test } from 'vitest'
import { saveToken } from '../lib/learner'
import { routes } from '../routes'
import { addFakeUser } from '../test/fakeApi'

const PASSWORD = 'correct horse battery staple'

function open(url: string) {
  const router = createMemoryRouter(routes, { initialEntries: [url] })
  render(<RouterProvider router={router} />)
  return router
}

function fillIn(email: string, password: string) {
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: email } })
  fireEvent.change(screen.getByLabelText(/^Password/), { target: { value: password } })
}

function header() {
  return within(screen.getByRole('banner'))
}

test('guests see "Log in" and "Sign up" in the header', () => {
  open('/')

  expect(header().getByRole('link', { name: 'Log in' })).toHaveAttribute('href', '/login')
  expect(header().getByRole('link', { name: 'Sign up' })).toHaveAttribute('href', '/signup')
})

test('signing up logs you in and goes to the home page', async () => {
  const router = open('/signup')
  fillIn('sam@example.com', PASSWORD)
  fireEvent.click(screen.getByRole('button', { name: 'Sign up' }))

  expect(await header().findByText('sam@example.com')).toBeInTheDocument()
  expect(header().getByRole('button', { name: 'Log out' })).toBeInTheDocument()
  expect(router.state.location.pathname).toBe('/')
})

test('signing up with a used email shows the server message', async () => {
  addFakeUser('sam@example.com', PASSWORD)
  open('/signup')
  fillIn('sam@example.com', PASSWORD)
  fireEvent.click(screen.getByRole('button', { name: 'Sign up' }))

  expect(await screen.findByRole('alert')).toHaveTextContent(/already exists/)
})

test('logging in with the right password works', async () => {
  addFakeUser('sam@example.com', PASSWORD)
  open('/login')
  fillIn('sam@example.com', PASSWORD)
  fireEvent.click(screen.getByRole('button', { name: 'Log in' }))

  expect(await header().findByText('sam@example.com')).toBeInTheDocument()
})

test('a wrong password shows an error and stays on the page', async () => {
  addFakeUser('sam@example.com', PASSWORD)
  const router = open('/login')
  fillIn('sam@example.com', 'not the password')
  fireEvent.click(screen.getByRole('button', { name: 'Log in' }))

  expect(await screen.findByRole('alert')).toHaveTextContent('Incorrect email or password.')
  expect(router.state.location.pathname).toBe('/login')
})

test('a saved sign-in is remembered on the next visit', async () => {
  addFakeUser('sam@example.com', PASSWORD)
  saveToken('fake-token:sam@example.com')
  open('/')

  expect(await header().findByText('sam@example.com')).toBeInTheDocument()
})

test('an expired sign-in is forgotten and you continue as a guest', async () => {
  saveToken('fake-token:deleted@example.com') // the server doesn't know this account
  open('/')

  expect(await header().findByRole('link', { name: 'Log in' })).toBeInTheDocument()
})

test('logging out goes back to being a guest', async () => {
  addFakeUser('sam@example.com', PASSWORD)
  saveToken('fake-token:sam@example.com')
  open('/history')

  fireEvent.click(await header().findByRole('button', { name: 'Log out' }))

  expect(header().getByRole('link', { name: 'Log in' })).toBeInTheDocument()
})

test('the sign-up form says how long the password must be', () => {
  open('/signup')

  expect(screen.getByText(/At least 12 characters/)).toBeInTheDocument()
  expect(screen.getByLabelText(/^Password/)).toHaveAttribute('minLength', '12')
})
