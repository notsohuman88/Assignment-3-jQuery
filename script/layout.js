// create title
// add game instructions

const gameTitle = $("h1");
gameTitle.text("NANPURE")
$("#header-title").prepend(gameTitle)
gameTitle.addClass("header__title")
console.log(`${gameTitle.length}`)

// create canvas