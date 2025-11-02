function rev() {
    let str = document.getElementById("txt").value;
    let strrev = '';

    for (let i = str.length - 1; i >= 0; i--) {
        strrev = strrev + str.charAt(i);
    }

    document.getElementById("result").innerHTML = "The reversed string is :  " +
        strrev;

}


