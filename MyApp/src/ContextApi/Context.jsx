import React, { createContext, useContext, useState } from 'react'

const themecontext = createContext()

const Context = () => {
    const [theme, settheme] = useState('light');

    const toggletheme = () => {
        settheme(prev => (prev == 'light' ? 'dark' : 'light'))
    }


    return (
        <themecontext.Provider value={{ theme, toggletheme }}>
            <Navbar />
        </themecontext.Provider>
    )
}
function Navbar() {
    const { theme, toggletheme } = useContext(themecontext);
    return (
        <nav className={`navbar ${theme}`}>
            <p>Current theme: {theme}</p>
            <button onClick={toggletheme}>Toggle Theme</button>
        </nav>
    )
}

export default Context
