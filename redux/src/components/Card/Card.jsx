import React,{useContext} from "react";
import { NewsContext } from "../../context/NewContext";

import styles from './Card..module.css'; 

const Card=({post,isListView=false})=>{
const {removeCard}=useContext(NewsContext);

const handleRemoveCard=()=>{
    removeCard(post.cardId);
};
return(
<div className={`card shadow-sm position-relative ${isListView? StyleSheet.listView:StyleSheet.gridView}`}>
<button className={StyleSheet.removeButton    } style={{width:"30px",marginLeft:"270px"}}
onClick={handleRemoveCard}>
&times;
</button>

<div className={`d-flex ${isListView?'w-100 align-items-center' : 'flex-column'}`}>
{post.image && (
    <img src={post.image} alt={post.title}
    className={`${styles.image} ${isListView? 'rounded-circle':'card-img-top'}`}
    onError={(e)=>e.target.style.display='none'} />
)}


<div className="card-body p-3">
<h5 className={`card-title ${styles.title}`}>
    {post.title}

</h5>
<p className={`card-text ${styles.body}`}>
{post.body?.substring(0,isListView?150:100)}
</p>
<p className={`card-text ${styles.date}`}>
<small className="text-muted">
{post.date}
</small>
</p>
</div>

</div>
</div>

)
};

export default Card;