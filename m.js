





function addButton(){
    if(localStorage.getItem('username')){
        let  username=localStorage.getItem('username');
        alert(username)
        let form=document.createElement('form')
        form.setAttribute('action', 'n.html')
        let but3=document.createElement('button')
        but3.textContent='Перейти на роботов'
        but3.setAttribute('style','position: relative; border-radius:10px; background-color: blue; height: 200px; border: 1px solid white; width: 500px; height: 50px; left: 685px; top: 100px;')
        document.body.appendChild(form);
        form.appendChild(but3)
    }else{
        let form=document.createElement('form')
        form.setAttribute('action', 'reg.html')
        let but2=document.createElement('button')
        but2.textContent='Нажми чтобы зарегистрироваться'
        but2.setAttribute('style','position: relative; border-radius:10px; background-color: red; height: 200px; border: 1px solid white; width: 500px; height: 50px; left: 685px; top: 100px;')
        document.body.appendChild(form);
        form.appendChild(but2)
    }
}










let but1=document.getElementById('one')
but1.addEventListener('click', addButton)
