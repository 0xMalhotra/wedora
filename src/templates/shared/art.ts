// Wedora's own artwork. scripts/download-art.mjs copies it into /public and
// switches LOCAL to true, after which nothing depends on Framer's servers.
const LOCAL = false;

const cdn = (file: string, size?: number) =>
  LOCAL ? `/templates/art/${file}` : `https://framerusercontent.com/images/${file}${size ? `?scale-down-to=${size}` : ""}`;

export const art = {
  lantern: cdn("yCaWZaZXtNe09h07l715Gi6q4yg.png", 512),
  tornStrip: cdn("lfeslVIULtI4VxwXdaj9NVX4Eqs.png", 1024),
  // Lumina
  blueSky: cdn("GMN1APBGJvuZlIw8OttCwexMi9M.png", 1024),
  palacePool: cdn("DaepSJdP5M0jtKvFYMIpxsB6Wb0.png"),
  water: cdn("aKf4DwJgDdCPtUamq6dsxqANjH8.png"),
  lakePalace: cdn("a3lot2zqHFeDfZsuetGErF1nrTs.png", 1024),
  redDamask: cdn("s77JOJmUNVmHSyYri2rvsvxsqEU.png", 1024),
  car: cdn("XAwYHcLpJMwc1vS70MZGTCTuVes.png", 1024),
  train: cdn("yL1DKPkUAIGQoRBnOqs3EPOk.png", 1024),
  plane: cdn("jlt5H1wdd85OQKG0szVzNhRzgFI.png", 1024),
  goldFrame: cdn("AyUbOpJ9Tf5NHswT2xxnd43Ntns.png"),
  flowerFrame: cdn("yHnLNi5rITbXriqt49l5zDSzInU.png", 1024),
  nightPalace: cdn("HIQqIog0lxxjWA416dUwM9kAdg.png"),
  // Heritage
  sunset: cdn("cZQzlgMrpQflOcnqY7dsB77ndU.png", 1024),
  coupleOnWall: cdn("1sKMUV9FRJtwqoOtLmQeyNOA.png"),
  creamDamask: cdn("D14as6t7rvpm3yCpH67SyyqyU.jpg", 1024),
  brideHand: cdn("PKjDw3rrWTvQCTNSTI57Ylc7Ogw.png"),
  groomHand: cdn("xEKZTX0sbYv9CMrTuweyGHGeo.png"),
  arch: cdn("OCaNsExFVA7IJgJ3FsFKQVYH10.png"),
  temple: cdn("JQDRaksh8UEiCl2IMGnGlfN058.png", 1024),
  haldi: cdn("CqeSq7z8DbecneziUGH1nucldJQ.png"),
  mehendi: cdn("IHADtTLDahWxorbLuQeDiLme8.png"),
  sangeet: cdn("doFAn1GWysgcTZ5agsaFDHbUQ.png"),
  wedding: cdn("HOL82yPb6bh8nnbpjWw15GrcMw.png"),
  plaque: cdn("17CfpxJ80SptZva4TJay9l9Cw4.png", 1024),
};
