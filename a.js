let date=new Date();
let hour=date.getHours();
document.write(hour);

if(hour>15){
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


// let num=1;
// if(num==1){
//     let div=document.getElementById('day');
//     div.setAttribute('style','display:none');
//     let a=document.createElement('div');
//     a.innerHTML='<img src="zxc.webp" style="width: 1900px; height: 950px; position:relative; ">'
//     let b=document.createElement('h1');
//     b.innerHTML='<h1 style="position: relative; color: white; top: -500px; left:750px; width:300px;">САЙТ ЗАКРЫТЬ</h1>'
//     document.body.appendChild(a);
//     document.body.appendChild(b);
//     document.body.setAttribute('style','background-color:black');
// }