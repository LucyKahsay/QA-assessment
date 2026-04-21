function greet (name){
    return name || "Guest";
}

test("returns Guest when name is empty",() =>{
    //Arrange
    const name = "";
    //Act
    const result = greet(name);
    //Assert
    expect(result).toBe("Guest");
}
);

function toggle(value){
    return !value
}

test ("toggle boolean value", () =>{
    //Arrange
    const input= true;
    //Act
    const result =toggle(value);
    //Assert
    expect(result).toBe(False);
}
);
function addItem(arr, item){
    arr.push(item);
    return arr;
}

test ("adds items to array", ()=>{
    //Arrange
    const arr =[1,2,3,4];
    //Act
    const result =push(arr, 5);
    //Assert
    expect(result).toEqual([1,2,3,4,5]);
});

function removeItem(arr, item){
}
test("removes item from array" , ()=> {
    //Arrange 
    const arr =[1,2,3,4];
    //Act
    const result =filter(arr,5);
    //Assert
    expect(result).toEqual([1,2,3,4]);
});

function isValidPassword(password){
    return password.length >=6;
}
test("returns true for valid password length" , () =>{
    //Arrange
    const password= "hadera67£"
    //Act
    const result =isValidPassword(password);
    //Assert
    expect(result).toBe(True);
});

//create your own test case

function isValidPassword(password){
    return password.length>=6;
}

test( "retruns true for valid password length" , () => {
    //Arrange
    const password= "hadera67£"
    //Act
    const result =isValidPassword(password);
    //Assert
    expect(result).toBe(True);
});

test( "returns false for short password length" ,() =>{
    //Arrange
    const password= "ghgh";
    //Act
    const result= isValidPassword(password);
    //Assert
    expect(result).toBe(False);

});

test("returns true for passwords having more than 6 characters" ,() =>{
    //Arrange
    const password=" iamsosososo";
    //Act
    const result= isValidPassword(password);
    //Assert
    expect(result).toBe(True);

});

test("returns true for a password made out of 6 spaces" ,() =>{
    //Arrange"
    const password="      ";
    //Act
    const result=isValidPassword(password);
    //Assert
    expect(result).toBe(True);
});

test("returns false for empty password" , () =>{
    //Arrange
    const password="";
    //Act
    const result=isValidPassword(password);
    //Assert
    expect(result).toBe(False);
});

function containsWord(sentence, word){
    return sentence.include(word);
}

test("returns true for a word  that is inside a sentence" ,() =>{
    //Arrange
    const sentence="i am so grateful";
    const word="so";
    //Act
    const result=containsWord(sentence,word);
    //Assert
    expect(result).toBe(True);
});

test ("returns false for a word that is not inside the sentence" ,() =>{
    //Arrange
    const sentence=" i am so grateful";
    const word="not";
    //Act
    const result=containsWord(sentence,word);
    //Assert
    expect(result).toBe(False);

});

test("returns true for a word that is at the last of the sentence" ,() =>{
    //Arrange
    const sentence="i am so grateful";
    const word="grateful";
    //Act
    const result=containsWord(sentence,word);
    //Assert
    expect(result).toBe(True);  
});

test("returns false for a word that is in the sentence but in capital letter." ,()=>{
    //Arrange
    const sentence="i am so grateful";
    const word="SO";
    //Act
    const result=containsWord(sentence,word);
    //Assert
    expect(result).toBe(False);
});

test("returns true for a word that exists twice in the sentence" , () =>{
    //Arrange 
    const sentence="i am so so grateful";
    const word="so";
    //Act
    const result=containsWord(sentence,word);
    //Assert
    expect(result).toBe(True);
});

function addItem(arr, item){
    arr.push(item);
    return arr;
}

test("adds an item to an array" ,() =>{
    //Arrange
    const arr=[1,2,3];
    const item=4;
    //Act
    const result=addItem(arr, item)
    //Assert
    expect(result).toEqual([1,2,3,4])  
});

test("adds a duplicate item to an array", ()=>{
    //Arrange
    const arr=[1,2,3];
    const item=1;
    //Act
    const result=addItem(arr,item);
    //Assert
    expect(result).toEqual([1,2,3,1]);
});

test("adds an item to an empty array" , () =>{
    //Arrange
    const arr=[];
    const item=1;
    //Act
    const result=addItem(arr, item);
    //Assert
    expect(result).toEqual([1]);
});

test("increases in the length of the array after adding an item to the array" , () =>{
    //Arrange
    const arr=[1,2,3];
    const item=5;
    const len=3;
    //Act
    const result=addItem(arr, item);
    //Assert
    expect(arr.len).toBe(len+1);
});

test("adds an elemt of different data type from the existing array" ,() =>{
    //Arrange
    const arr=[1,2,3];
    const item="lucy";
    //Act
    const result=addItem(arr,item);
    //Assert
    expect(result).toBe([1,2,3,"lucy"]);
});









