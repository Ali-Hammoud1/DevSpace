import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, it, expect } from 'vitest'
import HomePage from './HomePage'
import ExplorePage from './ExplorePage'
import TagPage from './TagPage'
import ArticlePage from './ArticlePage'
import AuthorPage from './AuthorPage'
import LoginPage from './LoginPage'
import RegisterPage from './RegisterPage'
import ForgotPasswordPage from './ForgotPasswordPage'
import ResetPasswordPage from './ResetPasswordPage'
import WritePage from './WritePage'
import EditArticlePage from './EditArticlePage'
import DashboardPage from './DashboardPage'
import SettingsPage from './SettingsPage'
import NotFoundPage from './NotFoundPage'

const pages = {
  Home: HomePage,
  Explore: ExplorePage,
  Tag: TagPage,
  Article: ArticlePage,
  Author: AuthorPage,
  Login: LoginPage,
  Register: RegisterPage,
  'Forgot password': ForgotPasswordPage,
  'Reset password': ResetPasswordPage,
  Write: WritePage,
  Edit: EditArticlePage,
  Dashboard: DashboardPage,
  Settings: SettingsPage,
  'Not found': NotFoundPage,
}

describe('MVP 1 pages', () => {
  afterEach(cleanup)

  it.each(Object.entries(pages))(
    '%s renders one h1 and a main landmark',
    (_name, Page) => {
      render(<Page />)

      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
      expect(screen.getByRole('main')).toBeInTheDocument()
    },
  )

  it('Register has a check-your-email state', () => {
    render(<RegisterPage step="check-email" />)

    expect(
      screen.getByRole('heading', { level: 1, name: /check your email/i }),
    ).toBeInTheDocument()
  })

  it('contains no MVP 2 community features', () => {
    for (const Page of Object.values(pages)) {
      const { container, unmount } = render(<Page />)
      expect(container.textContent).not.toMatch(
        /\b(like|comment|bookmark|follow|followers|popular)\b/i,
      )
      unmount()
    }
  })
})
