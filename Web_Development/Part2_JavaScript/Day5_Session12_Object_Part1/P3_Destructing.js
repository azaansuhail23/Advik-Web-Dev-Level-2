let arr=[1,2,3,4,5,6,7,8,9];

const [a,b,c, ...rest]=arr;
//❌ const [a,..rest,b,c]=arr;

console.log(a);
console.log(b);
console.log(c);
console.log(rest);

Note: You can use rest only in the end