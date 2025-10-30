import React, { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import { fetchPosts } from '../api/api';

const ITEMS_PER_PAGE = 6;
export const NewsContext = createContext();

export const NewsProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState('loading'); 
  const [viewMode, setViewMode] = useState('grid'); 
  const [currentPage, setCurrentPage] = useState(1);
  const [removedCardIds, setRemovedCardIds] = useState([]);
  
  const simulateLoading = () => new Promise(resolve => setTimeout(resolve, 5000));

  useEffect(() => {
    const loadData = async () => {
      try {
        await simulateLoading();
        const rawData = await fetchPosts(); 
        
        
        const processedData = rawData.map((post, index) => ({
            ...post,
          
            title: post.title.replace(/\\n/g, ' '),
            body: post.body.replace(/\\n/g, ' '),
         
            date: 'Mon, 21 Dec 2020 14:57 GMT', 
            cardId: `${post.id}-${index}`,
        }));
        

        setPosts(processedData);
        setStatus('succeeded');
      } catch (error) {
        setStatus('failed');
      }
    };
    loadData();
  }, []);

  const filteredPosts = useMemo(() => {
    return posts.filter(post => !removedCardIds.includes(post.cardId));
  }, [posts, removedCardIds]);

  const totalPages = Math.ceil(filteredPosts.length / ITEMS_PER_PAGE);

  const currentPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredPosts, currentPage]);
  
  const removeCard = useCallback((cardId) => {
    setRemovedCardIds(prevIds => [...prevIds, cardId]);
    
    setCurrentPage(prevPage => {
        const newFilteredPosts = filteredPosts.filter(p => p.cardId !== cardId);
        const newTotalPages = Math.ceil(newFilteredPosts.length / ITEMS_PER_PAGE);
        
        if (newTotalPages < totalPages && prevPage > newTotalPages) {
            return newTotalPages;
        }
        return prevPage;
    });
  }, [filteredPosts, totalPages]);

  const goToPage = useCallback((pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  }, [totalPages]);

  const toggleViewMode = useCallback(() => {
    setViewMode(prevMode => (prevMode === 'grid' ? 'list' : 'grid'));
  }, []);

  const contextValue = {
    status,
    posts: currentPosts,
    viewMode,
    currentPage,
    totalPages,
    toggleViewMode,
    removeCard,
    goToPage,
  };

  return (
    <NewsContext.Provider value={contextValue}>
      {children}
    </NewsContext.Provider>
  );
};