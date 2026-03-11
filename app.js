// for loops - takrorlash operatorlari

// while - davomida
let num = 10; // 9, 8, 7
// true, true, true, true
while (num > 0) {
    console.log(num); // 10, 9, 8, 7, 6, 5, 4, 3, 2, 1 
    // infinity loop
    num = num - 1
}

// do while
do {
    console.log(num)
    num = num - 1;
} while (num > 0)

// for - array elementlari va index muhim bolganda ishlatiladi
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let index = 0; index < array.length; index++) {
    console.log(arr[i]); // array elementlari
    console.log(i); // array elementlarining indexlari
}

// for of - index muhim bolganda ishlatiladi
for (key of arr) {
    console.log(key, 'for of');
}

// iteratsiya (iteration) - array muhim bolmaganda ishlatiladi
// iterable - for loop bilan ishlatsa boladigan malumot

// for each - index muhim bolganda ishlatiladi
arr.forEach((el) => {
    console.log(arr, 'for each');
})