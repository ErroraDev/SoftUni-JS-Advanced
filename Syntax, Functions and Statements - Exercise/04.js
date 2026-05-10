function solve(year, month, day) {
    let date = new Date(year, month - 1, day);
    
    date.setDate(date.getDate() - 1);
    
    let previousYear = date.getFullYear();
    let previousMonth = date.getMonth() + 1;
    let previousDay = date.getDate();
    
    previousMonth = previousMonth < 10 ? '0' + previousMonth : previousMonth;
    previousDay = previousDay < 10 ? '0' + previousDay : previousDay;
    
    return `${previousYear}-${previousMonth}-${previousDay}`;
}

console.log(solve(2015, 5, 10));
