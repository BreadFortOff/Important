// let date=new Date();
// let hour=date.getHours();
// document.write(hour);

// if(hour>20){
    
// }



// function addTow(){
//     // let body=document.getElementById('body1')
//     let body2=document.getElementById('body2')
//     let div=document.getElementById('div1')
//     let towar=document.createElement('div');
//     towar.setAttribute('style', 'background-color:red; width:100px; height:100px;')
//     body2.appendChild(towar);
// }

function getName(){
    let elem=document.getElementById("username");
    let elem2=document.getElementById('v');
    localStorage.setItem('code', elem.value)
}
