import { AllPostsPage } from './pages/AllPostsPage';
import { ViewPostPage } from './pages/ViewPostPage';
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import * as routes from './lib/routes';
import { Layout } from './components/Layout';
import './App.css'
import './styles/global.scss'
import { NewPostPage } from './pages/NewPostPage';

export const App = () => {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route
              path={routes.getAllPostsRoute()}
              element={<AllPostsPage />}
            />
            <Route path={routes.getNewPostRoute()} element={<NewPostPage />} />
            <Route
              path={routes.getViewPostRoute(routes.viewPostRouteParams)}
              element={<ViewPostPage />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}
