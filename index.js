function formatName(firstName,lastName){
    return "firstName " + "lastName"
}

getGreeting(timeOfDay){
    return "Good " + "timeOfDay"
}

createGreeting(firstName,lastName,timeOfDay){
    let name = formatName(firstName,lastName)
    let greet = getGreeting(timeOfDay)
    return greet + ", " + name
}
console.log(createGreeting('Ava','Stone','morning'))
console.log(createGreeting('Noah','Kim','evening'))
console.log(createGreeting('Mina','Patel','afternoon'))