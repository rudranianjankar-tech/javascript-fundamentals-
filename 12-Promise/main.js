const promiseOne = new Promise(function(resolve, reject){
    //do an async task
    //db calls,cryptography,network
    setTimeout(function(){
        console.log('Async task is complete');
        resolve()
    },3000)
}) 

promiseOne.then(function(){
    console.log("promise consumed");
})

new Promise(function(resolve, reject){
     setTimeout(function(){
        console.log('Async task 2');
        resolve()
    },1000)
}).then(function(){
    console.log("Async 2 revolved");
})

const promise3 = new Promise(function(resolve, reject){
     setTimeout(function(){
       
        resolve({
            username:"ashi",
            email:"www.com"
        })
    },1000)
})
promise3.then(function(user){
    console.log(user);

})

const promise4 = new Promise (function(resolve,reject){
    setTimeout(function(){
        let error = true
        if(!error){
            resolve({  username:"ashi",
            email:"www.com"})
        }else{
            reject('ERROR')
        }
    },1000)
})
 promise4
 .then((user)=>{
    console.log(user);
    return user.username
})
.then((username)=>{
    console.log(username);
})
.catch(function(error){
    console.log(error);
}).finally(()=> console.log("everything good"))


const promise5 = new Promise (function(resolve, reject){
      setTimeout(function(){
        let error = true
        if(!error){
            resolve({  username:"java",
            email:"www.com"})
        }else{
            reject('ERROR:JS went wrong')
        }
    },1000) 
})

async function consume(){
    try{
        const response = await promise5
    comsole.log(response);}
    catch(error){
        console.log(error);
    }
}
consume()


async function getalluser(){
    try{const response = await fetch('https://jsonplaceholder.typicode.com/users')
    const data=await response.json()
    console.log(data);}
    catch(error){
        console.log("E: ",error);
    }
}
//getalluser()

fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=>{
    return response.json()
})
.then((data)=>{
    console.log(data);
})
.catch((error)=> console.log(error))