import React from 'react';
import ReactDOM from 'react-dom/client';
import Router from './Router';
import './index.css';

import {
  AccountContextProvider,
  PostsContextProvider,
  CommentsContextProvider,
} from './ContextAPI';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement,
);

root.render(
  <AccountContextProvider>
    <PostsContextProvider>
      <CommentsContextProvider>
        <Router />
      </CommentsContextProvider>
    </PostsContextProvider>
  </AccountContextProvider>,
);
