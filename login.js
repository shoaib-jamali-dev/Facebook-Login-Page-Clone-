const login = document.querySelector("#login")
let email = document.querySelector("#emailInfo")
let pass = document.querySelector("#passInfo")


const data = JSON.parse(localStorage.getItem("users"))
console.log(data);


const loginHandler = () => {
    if(email.value.trim()!="" && pass.value.trim()!=""){
        data.find((user)=>{
        if(email.value == user.email.toLowerCase()){
            if(pass.value==user.pass.toLowerCase()){
                console.log("login done");
                localStorage.setItem("currentUser",JSON.stringify(user))
                window.location.href = "./facebook-dashboard/index.html"
            }
              else {
        alert("incorrect email or password, please try again")
    }
        }
          else {
        alert("incorrect email or password, please try again")
    }
    }
  
)
    } 
}

login.addEventListener("click", loginHandler)