// Vite's ?raw imports: the file's text as a string (used to ship bedrock.py and prelude.py to the Python worker).
declare module '*?raw' {
  const text: string;
  export default text;
}
