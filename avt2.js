function checkUsername(){
    let p = document.getElementById('feedback');
    if(username.value.length < 5){
        p.textContent='Ваше имя состоит меньше 5 символов попробуйте снова';
        p.className='warning';
    }else{
        p.textContent='';
    }
}

let username=document.getElementById('username');

username.onblur = checkUsername

function checkPhone(){
    let p = document.getElementById('feedback3');
    if(username3.value.length < 7){
        p.textContent='Ваш номер телефона состоит меньше 7 символов попробуйте снова';
        p.className='warning';
    }else{
        p.textContent='';
    }
}

let username3=document.getElementById('username3');

username3.onblur = checkPhone

function checkPassword(){
    let p = document.getElementById('feedback4');
    if(password.value.length < 7){
        p.textContent='Ваш пароль состоит меньше 8 символов попробуйте снова';
        p.className='warning';
    }else{
        p.textContent='';
   }
}

let password=document.getElementById('password');
 
password.onblur = checkPassword
