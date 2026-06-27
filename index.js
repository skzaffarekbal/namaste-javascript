// Promise with async/await
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('Promise resolved after 5 seconds');
  }, 5000);
});

// Single Promise Behavior
async function promiseHandler() {
  console.log('Promise Handler Start');
  const val1 = await promise;
  // This all wait until promise resolved.
  console.log('Promise Handler Mid');
  console.log(val1);
  console.log('Promise Handler End');
}
promiseHandler();