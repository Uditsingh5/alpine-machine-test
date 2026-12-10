let s = "madam";
const n = s.length;
let res = true;
for (let i = 0; i < n / 2; i++) {
    if (s[i] != s[n - i - 1]) {
        res = false;
    }
}

console.log(res);
