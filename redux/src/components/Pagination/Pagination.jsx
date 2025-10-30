import React, { useContext } from 'react';

import { NewsContext } from '../../context/NewContext';

const Pagination = ({ currentPage, totalPages }) => {
  const { goToPage } = useContext(NewsContext);

  if (totalPages <= 1) return null;

  const renderPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
        pages.push(1);
        if (currentPage > 3) pages.push('...');
        
        let start = Math.max(2, currentPage - 1);
        let end = Math.min(totalPages - 1, currentPage + 1);

        for (let i = start; i <= end; i++) pages.push(i);

        if (currentPage < totalPages - 2) pages.push('...');
        if (totalPages > 1 && !pages.includes(totalPages)) pages.push(totalPages);
    }
    return pages.filter((value, index, self) => self.indexOf(value) === index);
  };

  return (
    <nav className="my-4">
      <ul className="pagination justify-content-center flex-wrap">
      
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => goToPage(currentPage - 1)}>
            Previous
          </button>
        </li>

     
        {renderPageNumbers().map((page, index) =>
          page === '...' ? (
            <li key={index} className="page-item disabled">
              <span className="page-link">...</span>
            </li>
          ) : (
            <li key={page} className={`page-item ${page === currentPage ? 'active' : ''}`}>
              <button className="page-link" onClick={() => goToPage(page)}>
                {page}
              </button>
            </li>
          ),
        )}

     
        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => goToPage(currentPage + 1)}>
            Next
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;