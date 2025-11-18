# Front-end Style Guide

## Layout

The designs were created to the following widths:

- Mobile: 375px
- Desktop: 1440px

> 💡 These are just the design sizes. Ensure content is responsive and meets WCAG requirements by testing the full range of screen sizes from 320px to large screens.

## Colors

### Primary

- Soft orange: hsl(35, 77%, 62%)
- Soft red: hsl(5, 85%, 63%)

### Neutral

Off-white: hsl(36, 100%, 99%)
Grayish blue: hsl(233, 8%, 79%)
Dark grayish blue: hsl(236, 13%, 42%)
Very dark blue: hsl(240, 100%, 5%)

## Typography

### Body Copy

- Font size (paragraph): 15px

### Font

- Family: [Inter](https://fonts.google.com/specimen/Inter)
- Weights: 400, 700, 800

> 💎 [Upgrade to Pro](https://www.frontendmentor.io/pro?ref=style-guide) for design file access to see all design details and get hands-on experience using a professional workflow with tools like Figma.

@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;700;800&display=swap");

/* RESET / BASE */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Inter", sans-serif;
}

body {
  max-width: 1200px;
  margin: auto;
  padding: 2rem 1.25rem;
}

img {
  max-width: 100%;
  width: 100%;
}

ul {
  list-style-type: none;
}

p {
  line-height: 1.7;
  color: hsl(236, 13%, 42%);
}

/* ==========================
        NAVBAR
========================== */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
}

.navbar ul {
  display: flex;
  gap: 2rem;
}

.navbar ul li {
  cursor: pointer;
  color: hsl(236, 13%, 42%);
  transition: 0.3s;
  font-size: 1.1rem;
}

.navbar ul li:hover {
  color: hsl(5, 85%, 63%);
}

/* ==========================
     MAIN ARTICLE GRID
========================== */
.main-article {
  display: grid;
  grid-template-columns: 2fr 1fr;
  grid-template-areas:
    "img new"
    "web new"
    "btn new";
  gap: 2rem;
}

/* Top image */
.main-article > img {
  grid-area: img;
  border-radius: 10px;
}

/* Título + texto */
.web {
  grid-area: web;
}

.web h1 {
  font-size: 3rem;
  font-weight: 800;
  color: hsl(240, 100%, 5%);
  margin-bottom: 1rem;
}

.web p {
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

/* Botão */
.main-article button {
  grid-area: btn;
  background-color: hsl(5, 85%, 63%);
  color: #fff;
  padding: 1rem 2rem;
  font-size: 1rem;
  font-weight: 700;
  border: none;
  text-transform: uppercase;
  letter-spacing: 0.1rem;
  border-radius: 5px;
  cursor: pointer;
  transition: 0.3s;
  max-width: 200px;
}

.main-article button:hover {
  background-color: hsl(240, 100%, 5%);
}

/* ==========================
        SIDEBAR "NEW"
========================== */
.New {
  grid-area: new;
  background-color: hsl(240, 100%, 5%);
  padding: 2rem;
  border-radius: 10px;
}

.New h2 {
  color: hsl(35, 77%, 62%);
  font-size: 2rem;
  margin-bottom: 1.5rem;
}

.New article {
  padding: 1.5rem 0;
  border-bottom: 1px solid hsl(236, 13%, 42%);
}

.New article:last-child {
  border-bottom: none;
}

.New h3 {
  color: white;
  margin-bottom: 0.7rem;
  cursor: pointer;
  transition: 0.2s;
}

.New h3:hover {
  color: hsl(35, 77%, 62%);
}

.New p {
  color: hsl(233, 8%, 79%);
  font-size: 0.95rem;
}

/* ==========================
      TOP CARDS
========================== */
.tops {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-top: 4rem;
}

.tops article {
  display: flex;
  gap: 1.5rem;
}

.tops article img {
  width: 120px;
  border-radius: 5px;
}

.tops span {
  font-size: 2rem;
  font-weight: bold;
  color: hsl(236, 13%, 42%);
  opacity: 0.6;
}

.tops h3 {
  font-size: 1.1rem;
  margin: 0.5rem 0;
  cursor: pointer;
  color: hsl(240, 100%, 5%);
  transition: 0.2s;
}

.tops h3:hover {
  color: hsl(5, 85%, 63%);
}

.tops p {
  font-size: 0.95rem;
}

/* ==========================
        RESPONSIVO
========================== */
@media (max-width: 900px) {
  .main-article {
    grid-template-columns: 1fr;
    grid-template-areas:
      "img"
      "web"
      "btn"
      "new";
  }

  .navbar ul {
    gap: 1rem;
  }

  .tops {
    grid-template-columns: 1fr;
  }
}


#menu {
    position: fixed;
    top: 0;
    right: 0;
    width: 100%;
    height: 100vh;
    background: white;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    padding: 4rem 2rem;
    font-size: 1.5rem;

    /* comece fora da tela */
    transform: translateX(100%);
    opacity: 0;
    pointer-events: none;
    
    /* animação suave */
    transition: .4s ease-in-out;
}

/* QUANDO ATIVO */
#menu.active {
    transform: translateX(0);
    opacity: 1;
    pointer-events: auto;
}


/* MENU MOBILE EM TELA CHEIA */
#menu {
    position: fixed;
    top: 0;
    right: 0;
    height: 100vh;
    width: 70%; /* ocupa parte da tela como no Figma */
    background: white;

    display: flex;
    flex-direction: column;
    gap: 2rem;

    padding: 5rem 2rem;

    transform: translateX(100%);
    opacity: 0;
    pointer-events: none;

    transition: .35s ease-in-out;
}

/* quando ativa */
#menu.active {
    transform: translateX(0);
    opacity: 1;
    pointer-events: auto;
}

/* ESTILO DOS LINKS */
#menu li {
    font-size: 1.5rem;
    color: hsl(240, 100%, 5%);
    font-weight: 600;
}


