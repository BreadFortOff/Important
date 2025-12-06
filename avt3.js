let date=new Date();
let hour=date.getHours();
document.write(hour);

let body=document.getElementById('body');

let a=document.getElementById('one');

let b=document.getElementById('m');   

let c=document.getElementById('i');

let d=document.getElementById('l');


if(hour>20){
    body.className='night';
    a.className='p';
    b.className='m';
    c.className='i';
}else{
    body.className='morning';
    a.className='first';
    b.className='two';
    c.className='second';
}

function Rek(div, classdiv){
    let elements=document.getElementsByTagName(div);
    elements[classdiv].className=classdiv;
}

Rek('div', 'reklama')
document.write(day)

