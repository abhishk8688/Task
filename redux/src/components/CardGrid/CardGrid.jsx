import React from 'react';
import Card from '../card/Card';

const CardGrid = ({ posts }) => {
  return (
    <div className="container-fluid p-0 w-100" style={{ maxWidth: '950px' }}>
     
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {posts.map((post) => (
          <div className="col d-flex" key={post.cardId}>
            <Card post={post} isListView={false} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardGrid;