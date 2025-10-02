const icons = {
  facebook: `<svg xmlns="http://www.w3.org/2000/svg" 
    width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
    <path d="M22 12.07C22 6.48 17.52 2 12 2S2 6.48 2 12.07C2 17.1 5.66 21.22 
    10.44 22v-7.02H7.9v-2.91h2.54v-2.22c0-2.5 
    1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 
    0-1.63.77-1.63 1.56v1.9h2.78l-.44 
    2.91h-2.34V22C18.34 21.22 22 17.1 22 12.07z"/>
  </svg>`,

  twitter: `<svg xmlns="http://www.w3.org/2000/svg" 
    width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
    <path d="M22.46 6c-.77.35-1.6.59-2.46.7a4.26 
    4.26 0 0 0 1.88-2.34 8.4 8.4 0 0 
    1-2.7 1.04 4.22 4.22 0 0 0-7.3 
    3.85A12 12 0 0 1 3.15 4.67a4.23 4.23 
    0 0 0 1.3 5.64 4.18 4.18 0 0 
    1-1.9-.53v.05c0 2.06 1.46 3.78 
    3.4 4.18a4.3 4.3 0 0 1-1.9.07 4.23 
    4.23 0 0 0 3.94 2.92A8.48 8.48 0 0 
    1 2 19.54a12 12 0 0 0 6.29 1.84c7.55 
    0 11.68-6.26 11.68-11.68l-.01-.53A8.27 
    8.27 0 0 0 22.46 6z"/>
  </svg>`,

  instagram: `<svg xmlns="http://www.w3.org/2000/svg" 
    width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
    <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 
    2.2 5 5 5h10c2.8 0 5-2.2 
    5-5V7c0-2.8-2.2-5-5-5H7zm10 
    2c1.7 0 3 1.3 3 3v10c0 
    1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 
    1.3-3 3-3h10zm-5 3a5 5 0 1 0 0 
    10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 
    0 6 3 3 0 0 1 0-6zm4.8-.9a1.1 1.1 0 1 0 
    0 2.2 1.1 1.1 0 0 0 0-2.2z"/>
  </svg>`,

  linkedin: `<svg xmlns="http://www.w3.org/2000/svg" 
    width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.45 20.45h-3.55v-5.4c0-1.29-.03-2.95-1.8-2.95-1.8 
    0-2.08 1.4-2.08 2.85v5.5H9.47V9h3.4v1.56h.05c.47-.9 
    1.6-1.84 3.3-1.84 3.53 0 4.18 2.32 4.18 
    5.34v6.39zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 
    2.07 2.07 0 0 1 0 4.14zm1.78 13.02H3.56V9h3.56v11.45zM22.23 
    0H1.77C.8 0 0 .8 0 1.77v20.45C0 
    23.2.8 24 1.77 24h20.45c.97 0 
    1.78-.8 1.78-1.78V1.77C24 .8 
    23.2 0 22.23 0z"/>
  </svg>`,
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-icon]").forEach((el) => {
    const iconName = el.getAttribute("data-icon");
    if (icons[iconName]) {
      el.innerHTML = icons[iconName];
    }
  });
});
