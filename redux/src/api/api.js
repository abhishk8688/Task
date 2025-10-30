export const fetchPosts=async ()=>{
    try{
        const response= await fetch('https://jsonplaceholder.typicode.com/posts');

        if(!response.ok){
            throw new Error (`Http error status : ${response.status}`);
        }
        const data= await response.json();
        return data;
    }
    catch (error){
console.log("Error fetching posts : ",error);
throw error;
    }
}