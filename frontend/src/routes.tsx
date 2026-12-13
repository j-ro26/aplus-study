import type { RouteObject } from 'react-router'
import Layout from './components/Layout'
import AttemptPage from './pages/AttemptPage'
import AuthPage from './pages/AuthPage'
import DomainPage from './pages/DomainPage'
import DomainReviewPage from './pages/DomainReviewPage'
import HistoryPage from './pages/HistoryPage'
import HomePage from './pages/HomePage'
import LessonPage from './pages/LessonPage'
import MissedPage from './pages/MissedPage'
import NotFoundPage from './pages/NotFoundPage'
import PracticeExamPage from './pages/PracticeExamPage'
import PracticeStartPage from './pages/PracticeStartPage'
import QuizPage from './pages/QuizPage'

// Maps each URL to the page that should show for it.
// Words starting with ":" are placeholders — /core1/2-networking fills in :exam and :domain.
// When two paths could match, React Router prefers fixed words over placeholders, so
// /login and /history beat /:exam, /core1/practice beats /:exam/:domain, and
// /core1/2-networking/review beats /:exam/:domain/:lesson.
export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/login', element: <AuthPage mode="login" /> },
      { path: '/signup', element: <AuthPage mode="signup" /> },
      { path: '/history', element: <HistoryPage /> },
      { path: '/history/:attemptId', element: <AttemptPage /> },
      { path: '/missed', element: <MissedPage /> },
      { path: '/:exam/practice', element: <PracticeStartPage /> },
      { path: '/:exam/practice/:length', element: <PracticeExamPage /> },
      { path: '/:exam/:domain/review', element: <DomainReviewPage /> },
      { path: '/:exam/:domain', element: <DomainPage /> },
      { path: '/:exam/:domain/:lesson', element: <LessonPage /> },
      { path: '/:exam/:domain/:lesson/quiz', element: <QuizPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
