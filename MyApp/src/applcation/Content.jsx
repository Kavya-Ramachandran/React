import React from 'react'
import { useState } from 'react'
import './content.css'
const Content = () => {

    function mathfunction(){
        const name=['notepad','checklist','To do list']
        const int=Math.floor(Math.random()*3);
        return name[int]
    }
  return (
    <main>
    <p>Lets make {mathfunction()}</p>
    </main>                                                                                                             
  )
}

export default Content
