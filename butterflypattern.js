let row = 5;

for (i = 1; i <= 2 * row - 1; i++) {
    let star = "";
    for(j = 1; j <= 2 * row - 1; j++) {
        if (i==row||i>=j && i<row || i<=j && i>row || (2 * row - 1)-i >=j-1 && i>row || (2 * row - 1)-i <j  && i < row) {
            star += "*"
        }else{
            star += " "
        }
    }
    console.log(star)
}
