/**
 * Claro u oscuro. La primera visita sigue lo que tenga el aparato; despues manda
 * lo que la persona eligio con el boton.
 */

export const THEME_KEY = "vigente-theme";
export const PAPER = { light: "#f7f6f2", dark: "#161513" } as const;

/** Corre antes de pintar, para que la pagina no parpadee en el otro modo. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
