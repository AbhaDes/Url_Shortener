function encodeBase62(id){
    //1. Empty array to keep track of remainders, and chars for the dataset
    console.log('started program')
    const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    //2. Handle big int case 
    console.log('Big Int num initialized with id', id);
    let bigIntNum = id;
    let encodedUrl = "";
    //initialize an empty array for the remainder
    let remainders = [];
    //3. when id 
    if(bigIntNum == 0){
        encodedUrl = chars[0];
    }
    
    while(bigIntNum > 0){
        remainders.push(bigIntNum % 62);
        bigIntNum = Math.floor(bigIntNum / 62);
    }
    remainders.reverse();
    console.log(remainders);
    //4. Now we need to reverse the array, and for every number find the character equivalent, and add it to shortUrl 
    remainders.forEach((remainder) =>{
        
        encodedUrl += chars[remainder];
    })
    console.log(encodedUrl); 
    return encodedUrl;   
}
module.exports = {encodeBase62};