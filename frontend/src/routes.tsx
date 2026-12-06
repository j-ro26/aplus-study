import type { RouteObject } from 'react-router'
import Layout from './components/Layout'
import DomainPage from './pages/DomainPage'
import HomePage from './pages/HomePage'
import LessonPage from './pages/LessonPage'
import NotFoundPage from './pages/NotFoundPage'
import QuizPage from './pages/QuizPage'

// Maps each URL to the page that should show for it.
// Words starting with ":" are placeholders — /core1/2-networking fills in :exam and :domain.
export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/:exam/:domain', element: <DomainPage /> },
      { path: '/:exam/:domain/:lesson', element: <LessonPage /> },
      { path: '/:exam/:domain/:lesson/quiz', element: <QuizPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
