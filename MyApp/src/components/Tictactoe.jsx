import React, { useState } from 'react'
import './tictactoe.css'
import Use from './Use'



const Tictactoe = () => {
    const{board,calculateWinner,resetGame,getMessage,getState,handleClick}=Use()
  return (
    <div className='game'>
      <div className='status'>
        {getMessage()}
        <button onClick={resetGame}> Reset </button>
      </div>
      <div className='board'>
         {board.map((b,index)=>{ 
            return(
             <button className='cell' key={index} onClick={()=>handleClick(index)}
             disabled={b!==null}>{b}</button>
        )})} 
      </div>
    </div>
  )
}

export default Tictactoe
