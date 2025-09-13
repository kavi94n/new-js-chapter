const tikabook = new Promise((resolve,reject)=>{
    let bookingSuccess = true
    if(bookingSuccess)
        resolve()

    else
        reject()
})
tikabook.then(succcess)
.catch(failure)

function succcess(){
    console.log("thank you");
    
}

function failure(){
    console.log("its ok");
    
}