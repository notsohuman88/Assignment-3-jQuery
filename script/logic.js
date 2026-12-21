// create title
// add game instructions
// create a canvas
// add 9 boxes inside of canvas
// each canvas need to amount up to 9 (length 8)

const gameTitle = $("h1");
gameTitle.text("NANPURE")
$("#header-title").prepend(gameTitle)
gameTitle.addClass("header__title")
console.log(`${gameTitle.length}`)