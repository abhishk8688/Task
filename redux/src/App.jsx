import React, { useContext, useState } from 'react';
import { NewsContext } from './context/NewContext';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import CardGrid from './components/CardGrid/CardGrid';
import CardList from './components/CardList/CardList';
import Pagination from './components/Pagination/Pagination';
import FeedbackForm from './components/FeedbackForm/FeedbackForm';
import LoadingSpinner from './components/LoadingSpinner/LoadingSpinner';

import './App.css'; 

function App() {
  const { posts, status, viewMode, currentPage, totalPages } = useContext(NewsContext);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);

  const handleToggleFeedbackForm = () => {
    setShowFeedbackForm((prev) => !prev);
  };

  if (status === 'loading') {
    return <LoadingSpinner />;
  }

  if (status === 'failed') {
    return <div className="text-center text-danger mt-5">Error fetching news data.</div>;
  }

  return (
    <div className="d-flex flex-column min-vh-100 w-100">
      <Header />
      <div className="container-lg flex-grow-1 p-3 p-md-4 d-flex flex-column flex-lg-row">
        <Sidebar
          onToggleFeedbackForm={handleToggleFeedbackForm}
          showFeedbackForm={showFeedbackForm}
        />
        <main className="flex-grow-1 ps-lg-4 pt-4 pt-lg-0 d-flex flex-column align-items-center">
          

          {showFeedbackForm ? (
            <FeedbackForm onFormClose={handleToggleFeedbackForm} />
          ) : (
            <>
              {posts.length > 0 ? (
                <>
                  {viewMode === 'grid' ? (
                    <CardGrid posts={posts} />
                  ) : (
                    <CardList posts={posts} />
                  )}
                  <Pagination currentPage={currentPage} totalPages={totalPages} />
                </>
              ) : (
                <p className="mt-5 text-secondary">No news items to display on this page.</p>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;