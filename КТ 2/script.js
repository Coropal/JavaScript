let word = 'Арнольд'
let result = ''

for (let i = 0; i < word.length; i++) { 
    char = word[i]                
    let lowerchar = char.toLowerCase(); 
    if (lowerchar !== 'а' && lowerchar !== 'о') {   
        result += char; 
    }
}
console.log(result);