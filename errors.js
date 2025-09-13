async function fetchData(){
    try{
        let ressponse = await fetch("https://jsonplaceholder.typicode.com/users");
        
        let data = await ressponse.jason();
        console.log('user date:', data);
        

        
    }


       
    catch (error){
        console.log("error happend", error.message);
        
    }
}

fetchData()