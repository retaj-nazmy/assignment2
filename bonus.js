function findKthPositive(arr, k) {
    
    let num = 1;
    let i = 0;

    while (k > 0) {

        if (i < arr.length && arr[i] === num) {
            i++;
        } else {
            k--;
        }

        if (k === 0) {
            return num;
        }

        num++;
    }
}

let arr1 = [2,3,4,7,11];
let k1 = 5;

let arr2 = [1,2,3,4];
let k2 = 2;

console.log(findKthPositive(arr1,k1));

console.log(findKthPositive(arr2,k2));
