/*//Project Standarts

//Logging standars -> Morgan orqali
//Naming Standards:
    func, var, methods -> Camel goHome, getLogin
    class -> pascal -> MemberService
    folder-> kebab -> package-json
    css -> snake -> button_style
//ERROR handling


*/

/* APIs:

traditional API
Rest API
GraphQl API
...
*/























function calSumNums(input){
    let total = 0;
    for(const item of input){
        if(typeof item === "number" && Number.isFinite(item)){
            total += item;
        }
    }
    return total;
}

console.log(calSumNums([1, "2", true, NaN, "214332", 99]))
console.log(calSumNums([11, "2212", true, undefined, "214332", 99]))
console.log(calSumNums([111, "2", false, NaN, "214332", 99]))