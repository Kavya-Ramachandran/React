import { useState } from "react";
const initialboard=()=>Array(9).fill(null);


const Use=()=>{
        const [board,setboard]=useState(initialboard());
const [next,setnext]=useState(true);
const winning=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,4,8],
    [2,4,6],
    [2,5,8],
    [0,3,6],
    [1,4,7],
];
const calculateWinner=(currentboard)=>{
    for (let i=0;i<winning.length;i++){
        const[a,b,c]=winning[i]
        if(currentboard[a]&&
            currentboard[a]===currentboard[b]&&
            currentboard[a]===currentboard[c])
            {
                return currentboard[a]
            }
    }
    return null;
};
const handleClick=(index)=>{
    const winner=calculateWinner(board)
    if(winner||board[index])
        return 

    const newBoard=[...board]
    newBoard[index]=next?"X":"O";
    setboard(newBoard);
    setnext(!next);
};
const getMessage=()=>{
    const winner=calculateWinner(board);
    if(winner){
        return `player ${winner} wins!`;
    }
        if(!board.includes(null)){
            return `Sorry you draw a match!!`;
        }
        return `player ${next?"X":"o"} turns`;
        
    };

const resetGame=()=>{
    setboard(initialboard())
    setnext(true);
};
return{board,handleClick,calculateWinner,getMessage,resetGame};
};
export default Use;

