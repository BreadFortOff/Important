let but1=document.getElementById('but1')
let but2=document.getElementById('but2')
let but3=document.getElementById('but3')
let but4=document.getElementById('but4')
let but5=document.getElementById('but5')
let but6=document.getElementById('but6')
let div1=document.getElementById('div1')
let div2=document.getElementById('div2')
let div3=document.getElementById('div3')
let div4=document.getElementById('div4')
let div5=document.getElementById('div5')
let div6=document.getElementById('div6')
let div7=document.getElementById('div7')
let div8=document.getElementById('div8')
let div9=document.getElementById('div9')
let div10=document.getElementById('div10')
let div11=document.getElementById('div11')
let div12=document.getElementById('div12')
let h4=document.createElement('h4')
let bl=document.createElement('div')
let h2=document.createElement('h4')


function TurnOn(){
    div1.classList.toggle('head')
    div2.classList.toggle('eyeo')
    div3.classList.toggle('eyet')
    div4.classList.toggle('mouse')
    div5.classList.toggle('body')
    div6.classList.toggle('larm')
    div7.classList.toggle('rarm')
    div8.classList.toggle('lleg')
    div9.classList.toggle('rleg')
    if(div1.classList.contains('head')){
        bl.classList.add('block')
        bl.classList.remove('zx')
        h4.className=h4
        let username=localStorage.getItem('username');
        h4.textContent='Привет '+username+'!, я твой робот. Меня зовут Вольт. Давай я объясню моё управление. 2 кнопка меняет цвет моей головы, 3 кнопка меняет цвет моих рук, 4 кнопка меняет цвет моих ног, 5 кнопка меняет цвет моей головы, а последняя включает и выключает меня. Вот вся моя инструкция, развлекайся.'
        document.body.appendChild(bl)
        bl.appendChild(h2)
        bl.appendChild(h4)
    }else if(div1.classList.contains('two')){
        div5.classList.remove('body2')
        div8.classList.remove('lleg2')
        div9.classList.remove('rleg2')
        div6.classList.remove('larm2')
        div7.classList.remove('rarm2')
        div1.classList.remove('head2')
        div4.classList.remove('mouse2')
        h4.textContent=''
        bl.className='zx'
    }

}

function Torso(){
    if(div1.classList.contains('head')){
        div5.classList.toggle('body2')
    }else if(div1.classList.contains('two')){

    }

}

function Legs(){
    if(div1.classList.contains('head')){
        div8.classList.toggle('lleg2')
        div9.classList.toggle('rleg2')
    }else if(div1.classList.contains('two')){
        
    }

}

function Arms(){
    if(div1.classList.contains('head')){
        div6.classList.toggle('larm2')
        div7.classList.toggle('rarm2')
    }else if(div1.classList.contains('two')){

    }
}

function Head(){
    if(div1.classList.contains('head')){
        div1.classList.toggle('head2')
        div4.classList.toggle('mouse2')
    }else if(div1.classList.contains('two')){

    }
}

function TextR(){
   if(div1.classList.contains('head')){
    h4.textContent='Хочешь ещё об о мне узнать? Хорошо, мне 6 лет, меня изобрели в крутой фабрике по пройзводству роботов, я также имею множество функций о которых я рассказал. Вот и всё что я могу о себе сказать'
   }else{
    
   }
}






but6.addEventListener('click', TurnOn)
but5.addEventListener('click', Torso)
but4.addEventListener('click', Legs)
but3.addEventListener('click', Arms)
but2.addEventListener('click', Head)
but1.addEventListener('click', TextR)