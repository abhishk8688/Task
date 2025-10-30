import React from "react";
import Card from "../card/Card";

const CardList=({posts})=>{
    return (
        <div className="d-flex flex-column gap-3 w-100" style={{maxWidth:'700px'}}>
{posts.map((post)=>(
    <Card post={post} isListView={true} key={post.cardId} />
))}
        </div>
    )
};

export default CardList