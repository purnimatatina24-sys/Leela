let price=[200,300,150,400];
let total=0;
for(let i=0;i<=3;i++){
    total=price[i]+total;
}
let disc=0;
if(total>1000){
    disc=total*0.1;
}
let final=total-disc;
    console.log("Total:",total);
    console.log("Discount:",disc);
    console.log("Final Amount:",final);

