const email = document.querySelector("#email")
const pass = document.querySelector("#pass")
const gender = document.querySelector("#gender")
const year = document.querySelector("#year")
const month = document.querySelector("#month")
const day = document.querySelector("#day")
const lastName = document.querySelector("#lastName")
const firstName = document.querySelector("#firstName")

let userDetails = {

}

const submitHandler = () => {
    if(firstName.value.trim() && lastName.value.trim() && email.value.trim() && pass.value.length>8){
        userDetails.firstName = firstName.value
        userDetails.lastName = lastName.value
        userDetails.pass = pass.value
        userDetails.email = email.value
        userDetails.year = year.value
        userDetails.day = day.value
        userDetails.month = month.value
        userDetails.gender = gender.value

        console.log(userDetails);
        


        firstName.value = ""
        lastName.value = ""
        pass.value = ""
        year.value = ""
        email.value = ""
        month.value = ""
        gender.value = ""
        day.value = ""

        
    } else {
        alert("no field should be empty and password length should be more than 8 characters")
    }
}