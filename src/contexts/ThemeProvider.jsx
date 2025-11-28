// import { useState,useContext, useEffect } from "react";
// // import { ThemeContext } from "./ThemeContext";

// export const ThemeProvider = ({ children }) => {
//     const [theme, setTheme] = useState(
//         localStorage.getItem("app-theme") || "light"
//     );

//    useEffect(() => {
//         const savedTheme = localStorage.getItem("app-theme");
//         if (savedTheme) {
//             setTheme(savedTheme);
//         }
//     }, []);

//     useEffect(() => {
//         localStorage.setItem("app-theme", theme);
//     }, [theme]);
//     const toggleTheme = () => {
//         setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
//     }

//     const value ={theme,toggleTheme};
//     return (
//         <ThemeContext.Provider value={value}>
//             <div style={{
//                 backgroundColor:theme==="light" ? "#fff":"#222",
//                 color:theme==="light" ? "#000":"#fff",
//                 minHeight:"100vh",
//                 transition:"0.3s"
//             }}>
//                 {children}
//             </div>
//         </ThemeContext.Provider>
//     );
// }
