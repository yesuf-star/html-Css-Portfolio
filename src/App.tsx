
import {
  lazy,
  Suspense,
  useEffect,
  useState,
} from 'react';

import type { ComponentType } from 'react';

import type { PageName } from './types';

import MainLayout from './components/layouts/MainLayout';
import Skeleton from './components/common/Skeleton';
import ErrorBoundary from './components/common/ErrorBoundary';

const Home = lazy(() => import('./pages/Home'));
const Skills = lazy(() => import('./pages/Skills'));
const Projects = lazy(() => import('./pages/Projects'));
const Experience = lazy(() => import('./pages/Experience'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));

const pages: Record<PageName, ComponentType> = {
  home: Home,
  skills: Skills,
  projects: Projects,
  experience: Experience,
  about: About,
  contact: Contact,
};

function getCurrentPage(): PageName {
  const page = window.location.hash.slice(1) as PageName;

  return page in pages ? page : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageName>(
    getCurrentPage,
  );

  useEffect(() => {
    function handleHashChange() {
      setActivePage(getCurrentPage());
    }

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  function handleNavigate(page: PageName) {
    setActivePage(page);

    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
  }

  const ActivePage = pages[activePage];

  return (
    <MainLayout
      activePage={activePage}
      onNavigate={handleNavigate}
    >
      <ErrorBoundary key={activePage}>
        <Suspense fallback={<Skeleton type="page" />}>
          <ActivePage />
        </Suspense>
      </ErrorBoundary>
    </MainLayout>
  );
}