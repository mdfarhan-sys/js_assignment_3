// counting words from string
str = prompt();
count = 1;
for (let i = 0; i < str.length; i++){
    if (str[i] == ' ') {
        count++
    }
}alert(`No of words are in the string : ${count}`)

// replace  words from sentence

sen = "one one was a race horse, two one was one too.";
sent = sen.replaceAll('one', 'Two');
alert(sent)

// checking substrings

let sub =str.includes("fox");
alert(`Does it exist ${sub}`)




