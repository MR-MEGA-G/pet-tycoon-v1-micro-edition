input.onButtonPressed(Button.A, function () {
    mode = 1
    selectedEgg += 1
    if (selectedEgg > 3) {
        selectedEgg = 1
    }
    if (selectedEgg == 1) {
        basic.showNumber(30)
    } else if (selectedEgg == 2) {
        basic.showNumber(75)
    } else {
        basic.showNumber(150)
    }
})
input.onButtonPressed(Button.AB, function () {
    if (mode == 1) {
        if (selectedEgg == 1 && money >= 30) {
            money += 0 - 30
            basicEggs += 1
        } else if (selectedEgg == 2 && money >= 75) {
            money += 0 - 75
            rareEggs += 1
        } else if (selectedEgg == 3 && money >= 150) {
            money += 0 - 150
            mythicEggs += 1
        } else {
            basic.showString("NO")
        }
    } else {
        basic.showNumber(money)
    }
})
input.onButtonPressed(Button.B, function () {
    mode = 2
    viewIndex += 1
    if (viewIndex > 13) {
        viewIndex = 1
    }
    if (viewIndex == 1) {
        basic.showNumber(dogs)
    } else if (viewIndex == 2) {
        basic.showNumber(cats)
    } else if (viewIndex == 3) {
        basic.showNumber(rabbits)
    } else if (viewIndex == 4) {
        basic.showNumber(foxes)
    } else if (viewIndex == 5) {
        basic.showNumber(pandas)
    } else if (viewIndex == 6) {
        basic.showNumber(lions)
    } else if (viewIndex == 7) {
        basic.showNumber(tigers)
    } else if (viewIndex == 8) {
        basic.showNumber(owls)
    } else if (viewIndex == 9) {
        basic.showNumber(dragons)
    } else if (viewIndex == 10) {
        basic.showNumber(phoenix)
    } else if (viewIndex == 11) {
        basic.showNumber(basicEggs)
    } else if (viewIndex == 12) {
        basic.showNumber(rareEggs)
    } else if (viewIndex == 13) {
        basic.showNumber(mythicEggs)
    }
})
input.onGesture(Gesture.Shake, function () {
    if (selectedEgg == 1 && basicEggs > 0) {
        rand = randint(1, 100)
        if (rand <= 33) {
            dogs += 1
        } else if (rand <= 66) {
            cats += 1
        } else {
            rabbits += 1
        }
        basicEggs += 0 - 1
    }
    if (selectedEgg == 2 && rareEggs > 0) {
        rand = randint(1, 100)
        if (rand <= 40) {
            foxes += 1
        } else if (rand <= 85) {
            pandas += 1
        } else {
            lions += 1
        }
        rareEggs += 0 - 1
    }
    if (selectedEgg == 3 && mythicEggs > 0) {
        rand = randint(1, 100)
        if (rand <= 30) {
            tigers += 1
        } else if (rand <= 55) {
            owls += 1
        } else if (rand <= 75) {
            pandas += 1
        } else if (rand <= 85) {
            lions += 1
        } else if (rand <= 95) {
            dragons += 1
        } else {
            phoenix += 1
        }
        mythicEggs += 0 - 1
    }
    basic.showIcon(IconNames.Diamond)
})
let rand = 0
let phoenix = 0
let dragons = 0
let owls = 0
let tigers = 0
let lions = 0
let pandas = 0
let foxes = 0
let rabbits = 0
let cats = 0
let dogs = 0
let viewIndex = 0
let mythicEggs = 0
let rareEggs = 0
let basicEggs = 0
let mode = 0
let selectedEgg = 0
let money = 0
money = 100
selectedEgg = 1
basic.showIcon(IconNames.Happy)
basic.forever(function () {
    basic.pause(5000)
    money += dogs * 1
    money += cats * 1
    money += rabbits * 2
    money += foxes * 3
    money += pandas * 4
    money += lions * 6
    money += tigers * 8
    money += owls * 10
    money += dragons * 15
    money += phoenix * 25
})
