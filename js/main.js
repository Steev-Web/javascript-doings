const changeText = () => {
  if (document.querySelector("#myheader").innerHTML != "Programming Class") {
    document.querySelector("#myheader").innerHTML = "Programming Class";
    // document.querySelector("#name").value = "somethingElse";
    // document.querySelector("#email").value = "anotherEmail@gmail.com";

    document.querySelector("#myheader").style.background = "orange";
  } else {
    document.querySelector("#myheader").innerHTML = "JS For Beginners";
    document.querySelector("#name").value = "";
    document.querySelector("#email").value = "";

    document.querySelector("#myheader").style.background = "#ccc";
  }
};

//validate name Input

// const checkName = ()=>{
//   if(document.querySelector('#name').value.length < 6 ){
//   document.querySelector('.btn').style.background = 'red';
//   document.querySelector('.msg').innerHTML = innerText = 'Invalid Character';
// }else{
//    document.querySelector('.btn').style.background = 'blue';
//    document.querySelector('.msg').innerText = '';
// }
// }

// const checkEmail = ()=>{
//   if(document.querySelector('#email').value.length < 6 ){
//   document.querySelector('.btn').style.background = 'red';
//   document.querySelector('.msg').innerHTML = innerText = 'Invalid Character';
// }else{
//    document.querySelector('.btn').style.background = 'blue';
//    document.querySelector('.msg').innerText = '';
// }
// }

//--------------from here------------
document.querySelector('#myheader').addEventListener('click',(event)=>{
  changeText()
})

document.querySelector('.darkmode').addEventListener('click', (e)=>{
  document.querySelector('body').classList.add('bg-dark');
})

document.querySelector('.container').addEventListener('click', (e)=>{
  document.querySelector('body').classList.remove('bg-dark');
})

const name = document.querySelector('#name');
const email = document.querySelector('#email');

const validateInput = () => {
  if (
    document.querySelector("#name").value.length < 6 ||
    document.querySelector("#email").value.length < 6
  ) {
    document.querySelector(".btn").style.background = "red";
    document.querySelector(".msg").innerHTML = innerText = "Invalid Character";

    document.querySelector(".btn").setAttribute("disabled", "");
  } else {
    document.querySelector(".btn").style.background = "blue";
    document.querySelector(".msg").innerText = "";

    document.querySelector(".btn").removeAttribute("disabled");
  }
};

name.addEventListener('input', (e)=>{
  validateInput();
})

email.addEventListener('input', (e)=>{
  validateInput();
})

// const btn =  document.querySelector('.btn');
// btn.addEventListener('click', (e)=>{
//   e.preventDefault();
//   console.log('Button Clicked');

//   console.log(e);
// })

const myForm = document.querySelector("#my-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const msg = document.querySelector(".msg");
const btn = document.querySelector(".btn");
const user = document.querySelector("#user");

myForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (nameInput.value === "" || emailInput.value === "") {
    msg.innerHTML = "Fields cannot be empty";
    msg.classList.add("error");

    setInterval(()=>{
      msg.remove();
    },3000)



  } else {

    //create element
    const li = document.createElement('li');
    li.innerHTML = `${nameInput.value}: ${emailInput.value}`

    
    users.appendChild(li);

    nameInput.value = '';
    emailInput.value = '';

      //return
    msg.innerHTML = "form submitted";
    msg.classList.add("success");
    console.log("form submitted successfully");
  }
});



