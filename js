// ==UserScript==
// @name Payback Activate FAST
// @match payback.de/*
// @run-at document-idle
// ==/UserScript==

(function () {
'use strict';

console.log("Payback FAST Activator gestartet");

function sleep(ms) {
return new Promise(r => setTimeout(r, ms));
}

function getAllRoots(root = document) {
const roots = [root];

const walker = document.createTreeWalker(
root,
NodeFilter.SHOW_ELEMENT,
null,
false
);

while (walker.nextNode()) {
const el = walker.currentNode;
if (el.shadowRoot) {
roots.push(...getAllRoots(el.shadowRoot));
}
}

return roots;
}

function findButtons() {
const roots = getAllRoots();
const elements = [];

roots.forEach(r => {
r.querySelectorAll("span.MuiTypography-button").forEach(el => {
if (
el.innerText.includes("Jetzt aktivieren") &&
!el.dataset.clicked
) {
elements.push(el);
}
});
});

return elements;
}

function realClick(element) {
element.dispatchEvent(new MouseEvent("click", {
bubbles: true,
cancelable: true,
view: window
}));
}

async function activateLoop() {

// 3 Durchläufe für Lazy Loading
for (let round = 0; round < 3; round++) {

const buttons = findButtons();
console.log(`Runde ${round+1}:`, buttons.length);

for (const btn of buttons) {
btn.dataset.clicked = "true";
realClick(btn);
await sleep(300); // stark reduziert
}

window.scrollBy(0, window.innerHeight * 2);
await sleep(800);
}

console.log("Fertig.");
}

setTimeout(activateLoop, 2500);

})();// ==UserScript==
// @name NewScript-73nvwc88
// @description This is your new file, start writing code
// @match *://*/*
// ==/UserScript==
