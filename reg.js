function checkBut(){
    let input1=document.getElementById('name');
    if(input1.value.length < 4){
        alert('ОШИБКА')
    }else{
        localStorage.setItem('username', input1.value)
        let name=localStorage.getItem('username')
        let form=document.createElement('form')
         form.setAttribute('action', 'm.html')
        let but4=document.createElement('button')
        but4.textContent='Нажми чтобы зарегистрироваться'
        but4.setAttribute('style','position: relative; background-color: yellow;border-radius:10px; border:1px solid white; height:50px; width: 500px; left: 670px; top: 80px;')
        document.body.appendChild(form);
        form.appendChild(but4)
}
}


let but3=document.getElementById('but3')
but3.addEventListener('click', checkBut)