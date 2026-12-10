const N = 10;

// function fibo(i) {
//     if (i <= 1) {
//         return i;
//     }
//     return fibo(i - 1) + fibo(i - 2);
// }

// console.log(fibo(5));
// 0 1 1 2 3 5

let prev = 0;
let prevPrev = 1;
console.log(prev);

for (let i = 2; i <= N; i++) {
    let t = prev + prevPrev;
    prevPrev = prev;
    prev = t;
    console.log(prev);
}