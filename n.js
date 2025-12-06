


function RobotOne(){
    let form=document.createElement('form')
    form.setAttribute('action', 'robot.html')
    let but2=document.createElement('button')
    but2.textContent='Мой 1 робот'
    but2.setAttribute('style','position: relative; border-radius:10px; background-color: green; height: 200px; border: 1px solid white; width: 500px; height: 50px; left: 685px; top: 100px;')
    let form2=document.createElement('form')
    form2.setAttribute('action', 'o.html')
    let but3=document.createElement('button')
    but3.textContent='Мой 2 робот'
    but3.setAttribute('style','position: relative; border-radius:10px; background-color: green; height: 200px; border: 1px solid white; width: 500px; height: 50px; left: 685px; top: 110px;')
    document.body.appendChild(form);
    document.body.appendChild(form2);
    form.appendChild(but2)
    form2.appendChild(but3)
}












let but1=document.getElementById('one')
but1.addEventListener('click', RobotOne)