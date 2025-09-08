
function string() {
    let str = document.getElementById("string").value;
    //len
    document.getElementById("box1").textContent = "Length: " + str.length;
    //upper
    document.getElementById("box2").textContent = "Upper case: " + str.toUpperCase();
    //lower
    document.getElementById("box3").textContent = "Lower case: " + str.toLowerCase();
    //to
    let str1 = document.getElementById("string").value
    const Twords = str1.trim().split(/\s+/).filter(Boolean);
    document.getElementById('box5').textContent = "Total word:" + Twords.length;
    //camel
    let strlen = document.getElementById("string").value;
    let words = strlen.trim().split(' ');

    for (let i = 0; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1).toLowerCase();
    }
    let join = words.join('');
    let camel = join.charAt(0).toLowerCase() + join.slice(1)

    document.getElementById("box8").textContent = "Camel case:" + camel
    //vowelandconsonants
    let vowel = 0;
    let consonants = 0;
    let vandc = document.getElementById("string").value;
    for (i = 0; i < vandc.length; i++) {
        if (vandc[i] == 'a' || vandc[i] == 'e' || vandc[i] == 'i' || vandc[i] == 'o' || vandc[i] == 'u' ||
            vandc[i] == 'A' || vandc[i] == 'E' || vandc[i] == 'I' || vandc[i] == 'O' || vandc[i] == 'U'
        ) {
            vowel++;
        }
        else {
            consonants++;
        }
    }
    document.getElementById("box6").textContent = "Vowel counts:" + vowel
    document.getElementById("box7").textContent = "Consonants:" + consonants

    //Middel char

    let mid = document.getElementById("string").value;
    let mid1 = mid.length;

    if (mid1 % 2 === 0) {

        let result = mid[mid1 / 2 - 1] + mid[mid1 / 2];
        document.getElementById("box4").textContent = "Middle: " + result;
    } else {

        let result = mid[Math.floor(mid1 / 2)];
        document.getElementById("box4").textContent = "Middle: " + result;
    }


}

function clearInput() {
    const clearInput = document.getElementById("string");
    clearInput.value = '';
    clearInput.focus();
}