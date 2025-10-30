import React from 'react'

const LoadingSpinner=()=>{
    return(
        <div className='d-flex flex-column justify-content-center align-items-center min-vh-100 w-100'>
<div className='spinner-border text-primary' role='status' style={{width:'3rem',height:'3rem'}}>
<span className='visually-hidden'>Loading.....</span>
</div>
<p className='mt-3 text-secondary'>Loading......</p>
        </div>
    )
}

export default LoadingSpinner;