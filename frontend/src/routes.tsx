import type { RouteObject } from 'react-router'
import Layout from './components/Layout'
import AttemptPage from './pages/AttemptPage'
import DomainPage from './pages/DomainPage'
import DomainReviewPage from './pages/DomainReviewPage'
import HistoryPage from './pages/HistoryPage'
import HomePage from './pages/HomePage'
import LessonPage from './pages/LessonPage'
import NotFoundPage from './pages/NotFoundPage'
import QuizPage from './pages/QuizPage'

// Maps each URL to the page that should show for it.
// Words starting with ":" are placeholders — /core1/2-networking fills in :exam and :domain.
// When two paths could match, React Router prefers fixed words over placeholders, so
// /history beats /:exam and /core1/2-networking/review beats /:exam/:domain/:lesson.
export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/history', element: <HistoryPage /> },
      { path: '/history/:attemptId', element: <AttemptPage /> },
      { path: '/:exam/:domain/review', element: <DomainReviewPage /> },
      { path: '/:exam/:domain', element: <DomainPage /> },
      { path: '/:exam/:domain/:lesson', element: <LessonPage /> },
      { path: '/:exam/:domain/:lesson/quiz', element: <QuizPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
