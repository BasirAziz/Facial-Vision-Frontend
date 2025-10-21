import React, { createContext, useState, useEffect, useMemo } from 'react';

// Create a context for the theme
export const ThemeContext = createContext();

// Create a provider component
export const ThemeProvider = ({ children }) => {
    // State to hold the current theme. Default to 'light' or get from localStorage.
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    // Effect to apply the theme class to the body and save to localStorage
    useEffect(() => {
        document.body.className = ''; // Clear existing theme classes
        document.body.classList.add(theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    // Function to toggle the theme
    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    // Use useMemo to prevent re-rendering of consumers when the provider re-renders
    const value = useMemo(() => ({ theme, toggleTheme }), [theme]);

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeProvider;