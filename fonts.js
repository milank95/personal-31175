/* care. 1.1.5: local font faces are declared in assets/fonts/fonts.css. */
window.careFonts={status:'local',start:async()=>{try{await document.fonts.ready}catch{}return 'local'}};
