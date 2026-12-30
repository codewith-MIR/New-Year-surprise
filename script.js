// Welcome screen: create a gentle, twinkling star field.
const starField = document.querySelector(".star-field");
if (starField) {
  for (let i = 0; i < 65; i++) {
    const star = document.createElement("i");
    star.className = "generated-star";
    star.style.cssText = `position:absolute;left:${Math.random()*100}%;top:${Math.random()*100}%;width:${Math.random() > .8 ? 3 : 2}px;height:${Math.random() > .8 ? 3 : 2}px;border-radius:50%;background:#fff8ee;opacity:${.25 + Math.random()*.6};animation:starBlink ${2 + Math.random()*4}s ${Math.random()*4}s ease-in-out infinite alternate`;
    starField.appendChild(star);
  }
  const style = document.createElement("style");
  style.textContent = "@keyframes starBlink{from{opacity:.15;transform:scale(.7)}to{opacity:.9;transform:scale(1.5)}}";
  document.head.appendChild(style);
}
