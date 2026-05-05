// ++ and  --
 // 1. post increment
    let a = 1;
    let b = a++; 
    console.log(a); // 2
    console.log(b); // 1

    let x = -99;
    let y = x++;
    console.log(x); // -98
    console.log(y); // -99

    let total = 10;
    console.log(total++); // 10
    console.log(total); // 11

// 2. pre increment
    let p = 1;
    let q = ++p;
    console.log(p); // 2
    console.log(q); // 2

    let m = -999;
    let n = ++m;
    console.log(m); // -998
    console.log(n); // -998

    let u = 0;
    let v = ++u;
    console.log(u); // 1
    console.log(v); // 1

// 3. post decrement
    let c = 2;
    let d = c--;
    console.log(c); // 1
    console.log(d); // 2

// 4. pre decrement
    let r = 2;
    let s = --r;
    console.log(r); // 1
    console.log(s); // 1

    let i = 11;
    let j = i++ + ++i;
    console.log(i); 
    console.log(j);


    let k = 11, l = 22;		
    let z = k + l + k++ + l++ + ++k + ++l; //11+22+11+22+13+24
    console.log("k=" + k); // 13
    console.log("l=" + l); // 24
    console.log("z=" + z); // 103

    let o=0;
    let e = o++ - --o + ++o - o--; //0 - 0 + 1 - 1
    console.log(o); // 0
    console.log(e); // 0
    





