let btn=document.querySelectorAll(".box");
let reset=document.querySelector("#reset");
let c=document.querySelectorAll(".container");
let newGame=document.querySelector("#newGame");
let Win=document.querySelector("#msg");
let msgCont=document.querySelector(".msg-conatiner");
let turnO=true
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]
const reSetGame=()=>{
turnO=true;
enableBox();
msgCont.classList.add("hide");
newGame.classList.add("hide");

}
newGame.addEventListener("click",reSetGame);
reset.addEventListener("click",reSetGame);
btn.forEach((b) => {
    b.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turnO){
        b.innerText="O";
    turnO=false}
    else{
        b.innerText="X";
        turnO=true;
    }
    b.style.backgroundColor="#c8c2c2";
    b.disabled=true;
    checkWinner();
    

    
})   
});
const checkWinner=()=>{
    for(let patterns of winPatterns){
        
    let pos1=btn[patterns[0]].innerText;
    let pos2=btn[patterns[1]].innerText;
    let pos3=btn[patterns[2]].innerText  
if(pos1!="" && pos2!="" && pos3!=""){
    if(pos1===pos2&& pos2===pos3){
        console.log("Winner",pos1);

        showWinner(pos1);

    }
} }

    };
    const disableBox=()=>{
        for(let b of btn){
            b.disabled=true;
        }
    }
const  showWinner=(winner)=>{
    Win.innerText=`Congratalations, Winner is ${winner}`;
msgCont.classList.remove("hide");
newGame.classList.remove("hide");
disableBox();

};
const enableBox=()=>{
        for(let b of btn){
            b.disabled=false;
            b.innerText="";
            b.style.backgroundColor="whitesmoke";
        }
    }
