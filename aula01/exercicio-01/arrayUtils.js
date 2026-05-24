//1- Neste exercício, você irá implementar três funções utilitárias em JavaScript moderno (ES6+), com foco em manipulação de arrays de objetos — uma habilidade comum no desenvolvimento com React Native.
//Escreva um arquivo index.js que utilize essas funções. Use console.log para demonstrar o funcionamento de cada função com ao menos dois exemplos distintos por função. Comente também o código, para entender como ele funciona!


// unique([1,2,2]) → [1,2]
export const unique = arr => [...new Set(arr)];

// groupBy([{tipo:'A'},{tipo:'B'}],'tipo') → {A:[…], B:[…]}
export const groupBy = (arr, key) =>
  arr.reduce((acc, obj) => {
    (acc[obj[key]] = acc[obj[key]] || []).push(obj);
    return acc;
  }, {});

// sumBy([{valor:10},{valor:5}], 'valor') → 15
export const sumBy = (arr, key) =>
  arr.reduce((total, obj) => total + (obj[key] ?? 0), 0);
