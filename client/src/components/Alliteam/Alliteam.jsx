import Milan from '../milan/Milan';   // Make sure Milan is an array
// import ShowProduct from '../product/ShowProduct';   // Ensure ShowProduct is an array
import Chinees from '../chinees/Chinees';   // Ensure Chinees is an array
import Bikaner from '../bikaner/Bikaner';   // Ensure Bikaner is an array

// If any of these are objects instead of arrays, you need to extract the array.
const allItems = [
  ...(Array.isArray(Milan) ? Milan : []),
//   ...(Array.isArray(ShowProduct) ? ShowProduct : []),
  ...(Array.isArray(Chinees) ? Chinees : []),
  ...(Array.isArray(Bikaner) ? Bikaner : [])
];

export default allItems;
