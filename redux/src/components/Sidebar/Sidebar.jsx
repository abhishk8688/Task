import React, { useContext } from 'react';
import { NewsContext } from '../../context/NewContext';
import styles from './Sidebar.module.css'; 


const Sidebar = ({ onToggleFeedbackForm, showFeedbackForm }) => {
  const { viewMode, toggleViewMode } = useContext(NewsContext);

  return (
    <aside className={`bg-white shadow-sm p-4 rounded ${styles.sidebar}`}>
      
     
      <div className="d-flex align-items-center mb-4 pb-3 border-bottom border-light">
        <img src="https://images.pexels.com/photos/27255651/pexels-photo-27255651.jpeg" alt="User" className="rounded-circle me-3" style={{width:"50px",height:"50px"}} />
        <div>
          <p className="fw-bold m-0 text-dark">Hi Reader,</p>
          <p className="text-muted m-0">Here's your News!</p>
        </div>
      </div>

   
      <div className="mb-4 text-start">
        <h3 className="h6 mb-3 text-dark">View Toggle</h3>
        <div className="btn-group w-100" role="group">
            <button 
                type="button" 
                className={`btn ${viewMode === 'grid' ? styles.toggleActive : styles.toggleInactive}`}
                onClick={viewMode !== 'grid' ? toggleViewMode : null} 
            >
                <span className="me-2"><img src="https://images.pexels.com/photos/7111170/pexels-photo-7111170.jpeg" alt="" style={{height:"40px",widows:"40px"}} /></span> 
            </button>
            <button 
                type="button" 
                className={`btn ${viewMode === 'list' ? styles.toggleActive : styles.toggleInactive}`}
                onClick={viewMode !== 'list' ? toggleViewMode : null} 
            >
                <span className="me-2"><img src="https://images.pexels.com/photos/7111170/pexels-photo-7111170.jpeg" alt="" style={{height:"40px",widows:"40px"}} /></span> 
            </button>
        </div>
      </div>

  
      <div className="mb-2 text-start">
        <h3 className="h6 mb-3 text-dark">Have a Feedback?</h3>
        <button
        //   className={`btn btn-block w-100  text-black ${showFeedbackForm ? 'btn-danger' : styles.feedbackButton}`}
          onClick={onToggleFeedbackForm}
        >
          {showFeedbackForm ? 'We are Listening' : "We're Listening!"}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;