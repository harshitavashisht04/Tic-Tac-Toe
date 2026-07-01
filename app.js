boxes=document.querySelectorAll(".box");

resetButton=document.querySelector("#reset");

newgameButton=document.querySelector("#new-btn");

msgContainer=document.querySelector(".msg-container");

msg=document.querySelector("#msg");

turnO=true;

const winpatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
    if (turnO){
        box.innerText="O";
        turnO=false;
    }else{
        box.innerText="X";
        turnO=true;
    }
    box.disabled=true;

    checkWinner();
    })
})

const showWinner=()=>{
    msg.innerText="Congratulations! "+pos1val+" is the winner";
    msgContainer.classList.remove("hide");
    disabledboxes();
}

const disabledboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

const checkWinner=()=>{
    for (let pattern of winpatterns){
        pos1val=boxes[pattern[0]].innerText;
        pos2val=boxes[pattern[1]].innerText;
        pos3val=boxes[pattern[2]].innerText;

        if (pos1val!="" && pos2val!="" && pos3val!=""){
            if (pos1val==pos2val && pos2val==pos3val){
                console.log("winner", pos1val);
                showWinner(pos1val);
            }
        }
    }
}

const enabledboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const resetGame=()=>{
    turn0=true;
    enabledboxes();
    msgContainer.classList.add("hide");
}

newgameButton.addEventListener("click",resetGame);
resetButton.addEventListener("click",resetGame);

    