// sorting using merge sort - better time complexity than other sorting algorithm i.e insertion,selection or bubble sort
// Time Complexity of merge sort is 0(nlogn)
let arr = [8,1,4,8,2,3,9,2,7]


function sort(arr){
    if(arr.length <= 1){
        return arr
    }
    let mid=Math.floor(arr.length/2)
    let left=sort(arr.slice(0,mid))
    let right=sort(arr.slice(mid))
    return mergeSort(left,right)
}
console.log(sort(arr))

// this function is used to sort two sorted array
function mergeSort(left, right) {
    let i = 0
    let j = 0
    let res = []
    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            res.push(left[i])
            i++
        }
        else {
            res.push(right[j])
            j++
        }

    }
    return [...res, ...left.slice(i), ...right.slice(j)]

}
