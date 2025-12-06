// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
    'use strict'
  
    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    const forms = document.querySelectorAll('.needs-validation')
  
    // Loop over them and prevent submission
    Array.from(forms).forEach(form => {
      form.addEventListener('submit', event => {
        if (!form.checkValidity()) {
          event.preventDefault()
          event.stopPropagation()
        }
  
        form.classList.add('was-validated')
      }, false)
    })
  })()

let n='Dali';

function getName(){
  let elem1=document.getElementById('username');
  let elem2=document.getElementById('feedback');
  elem2.innerHTML=elem1.value;
}


let date=new Date();
let hour=date.getHours();
document.write(hour);

if(hour>23){
    let div=document.getElementById('day');
    div.setAttribute('style','display:none');
    let a=document.createElement('div');
    a.innerHTML='<img src="zxc.webp" style="width: 1900px; height: 950px; position:relative; ">'
    let b=document.createElement('h1');
    b.innerHTML='<h1 style="position: relative; color: white; top: -500px; left:750px; width:300px;">САЙТ ЗАКРЫТЬ</h1>'
    document.body.appendChild(a);
    document.body.appendChild(b);
    document.body.setAttribute('style','background-color:black');
}

let username=localStorage.getItem('nickname');
let text=document.getElementById('but123');
text.textContent=username;