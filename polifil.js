/**
 *  A polyfill is a piece of code used to provide modern functionality to older browsers that lack native support for those features.
*/
// if (!Array.prototype.includesId) {
//   Array.prototype.includesId = function (id) {
//     for (let i = 0; i < this.length; i++) {
//       if (this[i].id === id) {
//         return true;
//       }
//     }
//     return false;
//   };
// }

// const data = [
//   { id: 1, name: 'John' },
//   { id: 2, name: 'Jane' },
// ];
// console.log(data.includesId(1)); // true
// console.log(data.includesId(3)); // false

// Dynamic Object Check
if (!Array.prototype.includesKeyValue) {
  Array.prototype.includesKey = function (key, value) {
    for (let i = 0; i < this.length; i++) {
      if (this[i][key] === value) {
        return true;
      }
    }
    return false;
  };
}

const data = [
  { id: 1, name: 'John' },
  { id: 2, name: 'Jane' },
];
console.log(data.includesKeyValue('id', 1)); // true
console.log(data.includesKeyValue('id', 3)); // false

console.log(data.includesKeyValue('name', 'John')); // true
console.log(data.includesKeyValue('name', 'Nisha')); // false
