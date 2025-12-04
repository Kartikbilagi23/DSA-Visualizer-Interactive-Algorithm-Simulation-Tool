export default function getbubble(array) {
    const animations=[]
    const arr=[...array]
    let n=arr.length
    for(let i=0;i<n-1;i++){
        for(let j=0;j<n-i-1;j++){
            animations.push(["compare",j,j+1]);
            if(arr[j]>arr[j+1]){
                animations.push(["swap",j,arr[j+1],j+1,arr[j]]);
                let temp=arr[j];
                arr[j]=arr[j+1];
                arr[j+1]=temp;
            }
            animations.push(["uncompare",j,j+1]);
        }
    }
    return animations;
}