let div=document.getElementById('car');
let img=document.getElementById('car2');
let id;
let i=0;
let j=0;
function ClickButton(){
    div.setAttribute('style', 'transform:translate('+ i + 'px, '+ j +'px);');
    img.setAttribute('style', 'transform:rotate(360deg); width: 400px; height: 250px;');
    i+=20;
}

function start(){
    id=setInterval(ClickButton, 50);
}

function ClickButton2(){
    div.setAttribute('style', 'transform:translate('+ i + 'px, '+ j +'px);');
    img.setAttribute('style', 'transform:rotate(180deg); width: 400px; height: 250px;');
    i-=20;
}

function start2(){
    id=setInterval(ClickButton2, 50);
}

function ClickButton3(){
    div.setAttribute('style', 'transform:translate('+ i + 'px, '+ j +'px);'); 
    img.setAttribute('style', 'transform:rotate(270deg); width: 400px; height: 250px;');
    j-=20;
}

function start3(){
    id=setInterval(ClickButton3, 50);
}

function ClickButton4(){
    div.setAttribute('style', 'transform:translate('+ i + 'px, '+ j +'px);');
    img.setAttribute('style', 'transform:rotate(90deg); width: 400px; height: 250px;');
    j+=20;
}

function start4(){
    id=setInterval(ClickButton4, 50);
}

function stop(){
    clearInterval(id);
}