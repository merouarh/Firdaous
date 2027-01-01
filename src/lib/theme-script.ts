/** Runs before first paint, so the right theme is there from the start. */
export const themeScript = `(function(){var t;try{t=localStorage.getItem("cef-theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;
