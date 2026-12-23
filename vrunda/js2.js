
let cart = [
    {name:"Mobile", price:10000, qty:1},
    {name:"Mouse", price:400, qty:2},
    {name:"Keyboard", price:700, qty:1}
];

let items = cart.map(p => ({
    ...p,
    total:p.price*p.qty
}));

let bill = items.reduce((sum,p) => sum+p.total,0);

let costly = items.filter(p => p.price > 500);

items.forEach(p => {
    console.log(`${p.name} = ₹${p.total}`);
});

console.log("Final Bill = ₹" + bill);
console.log("Products above ₹500:", costly);
