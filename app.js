function signUp(){
    var email = document.getElementById("email").value
    var password = document.getElementById("password").value
    if(email == "" || password== ""){
        alert("Emal or password cannot be empty")
    }
    else{
        const auth = firebase.auth();
        auth.createUserWithEmailAndPassword(email,password)
        .then ((userData)=>{
            console.log(userData.user.uid)
        })
        .catch((e)=>{
            console.log("error",e)
        })
    }
}





// try{
//     console.log("Test 1")
//     console.log("Test 2",smit)
//     console.log("Test 3")
// }
// catch(e){
//     console.log("error: ",e)
// }
// finally{
//     console.log("ok")
// }