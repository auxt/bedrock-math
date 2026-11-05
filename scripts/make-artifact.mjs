// Turns the single-file Vite build into a page fragment for publishing:
// no doctype/html/head/body (the host adds those), title + fonts + styles first,
// then the root element and the app script.
import { readFileSync, writeFileSync } from 'node:fs';

const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
// Look for <style> only outside scripts: the app's own code contains HTML templates with <style> in them.
const styles = [...html.replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n');
const scripts = [...html.matchAll(/<script type="module"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
if (!scripts.length) throw new Error('No inline module script found in dist/index.html');

const out = `<title>Bedrock Math</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Atkinson+Hyperlegible:wght@400;700&display=swap">
<style id="bedrock-style">
${styles}
</style>
<div id="root"></div>
<script type="module" id="bedrock-app">
${scripts.join('\n')}
</script>
`;
writeFileSync(new URL('../dist/bedrock-math.html', import.meta.url), out);
console.log(`dist/bedrock-math.html written (${(out.length / 1024).toFixed(0)} KB)`);

// A complete standalone document: open it straight from disk, no internet needed after the fonts.
// This is the copy that can talk to Ollama on the same computer or to the Claude API with your own key.
const offline = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Bedrock Math</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Atkinson+Hyperlegible:wght@400;700&display=swap">
<style id="bedrock-style">
${styles}
</style>
</head>
<body>
<div id="root"></div>
<script type="module" id="bedrock-app">
${scripts.join('\n')}
</script>
</body>
</html>
`;
writeFileSync(new URL('../dist/bedrock-math-offline.html', import.meta.url), offline);
console.log(`dist/bedrock-math-offline.html written (${(offline.length / 1024).toFixed(0)} KB)`);
