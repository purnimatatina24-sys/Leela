let arr=[100,200,455,195,549];
for(let i=0;i<=4;i++){
    if( arr[i]%2==0){
   console.log(arr[i]+" is Even");
    }else{
        console.log(arr[i]+" is Odd");
    }
}


let a=[100,400,600,800,1000];
let count=0;
for(let j=0;j<=a.length;j++){
if(a[j]!=null){
    count=count+1;
}}
console.log(count);

let a1=[200,300,80,50]
a1.push(6000);
console.log(a1);

let a2=[40,50,90]
a2.pop();
console.log(a2);

let a3=[90,100,110]
a3.unshift(80);
console.log(a3);

let a4=[50,60,70,80]
a4.shift();
console.log(a4);

let a5=[50,60,70]
let l=a5.indexOf(50);
console.log(l);

let a6=[500,600,700]
let p=a6.includes(500)
console.log(p)

let a7=[100,500,600]
let t=a7.join(900)
console.log(t);

let a8=[100,200,300]
let q=a8.reverse();
console.log(q);

let a9=[550,450,350]
a9.sort();
console.log(a9);

let lp=[20,30,40]
let pl=lp.slice(0,1);
console.log(pl);
