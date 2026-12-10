let N = 99567890;
let M = N;

let count = 0;
while(M) {
  // let dig = Math.floor(M % 10);
  // console.log(`${dig} \n`);
    count++;
    M = Math.floor(M / 10);
}

console.log(count);