function decision(marks) {

    if (marks >= 70) {
        return "Competent";
    } else {
        return "Not yet competent";
    }

}

console.log(decision(85));
console.log(decision(60));