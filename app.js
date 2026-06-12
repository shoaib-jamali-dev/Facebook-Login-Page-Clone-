const email = document.querySelector("#email")
const pass = document.querySelector("#pass")
const gender = document.querySelector("#gender")
const year = document.querySelector("#year")
const month = document.querySelector("#month")
const day = document.querySelector("#day")
const lastName = document.querySelector("#lastName")
const firstName = document.querySelector("#firstName")



let users = JSON.parse(localStorage.getItem("users")) || []


const submitHandler = () => {
    if(firstName.value.trim() != "" && lastName.value.trim()  != "" && email.value.trim() != "" && pass.value.length>8){
      let userDetails = {
          firstName : firstName.value,
        lastName : lastName.value,
        pass : pass.value,
        email : email.value,
        year : year.value,
        day : day.value,
        month : month.value,
        gender : gender.value
      }

        console.log(userDetails);
        users.push(userDetails)

        localStorage.setItem("users",JSON.stringify(users))
        console.log(users);
        
        

        firstName.value = ""
        lastName.value = ""
        pass.value = ""
        year.value = ""
        email.value = ""
        month.value = ""
        gender.value = ""
        day.value = ""

        setTimeout(()=>{
            window.location.href = "./login.html"
        },2000)

        
    } else {
        alert("no field should be empty and password length should be more than 8 characters")
    }
}



