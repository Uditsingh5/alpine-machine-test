a = [1, 2, 2, 3, 4, 4];
b = [];
for (let i = 0; i < a.length; i++) {
    if (a.length == 0) {
        b.push(a[i]);
    } else {
        if (a[i - 1] != a[i]) {
            b.push(a[i]);
        }
    }
}
console.log(a)
console.log(b)