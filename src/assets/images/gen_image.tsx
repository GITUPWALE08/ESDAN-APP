// // this generates a list of images in this folder

// function importAll(r) {
//   let images = {};
//   r.keys().forEach((item) => {
//     const name = item.replace('./', '').replace(/\.\w+$/, '');
//     images[name] = r(item);
//   });
//   return images;
// }

// const images = importAll(require.context('./', false, /\.(png|jpe?g|svg)$/));

// export default images;


// images.tsx (or images.ts)

const image = import.meta.glob<{ default: string }>("./*.{png,jpg,jpeg,svg}", {
  eager: true,
});

const images: Record<string, string> = {};

Object.entries(image).forEach(([path, module]) => {
  const name = path
    .replace("./", "")
    .replace(/\.\w+$/, ""); // remove extension
  images[name] = module.default;
});

export default images;
