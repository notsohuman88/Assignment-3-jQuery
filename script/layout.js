// create title

const gameTitle = $("h1");
gameTitle.text("ナンプレ")
$("#header-title").append(gameTitle)
gameTitle.addClass("header__title")
console.log(`${gameTitle.length}`)

// add game subtitle

const gameDescription = $("p:first");
gameDescription.text("Nanpure (Number Place) is a Japanese logical based puzzle.")
$("#header-subtitle").prepend(gameTitle)
gameDescription.addClass("header__subtitle")
console.log(`${gameDescription.length}`)

// create canvas

// create footer

const pageFooter = $("p:last");
pageFooter.text("© Fatima 2027")
$("#footer-content").append()
pageFooter.addClass("footer__content")
console.log(`${pageFooter.length}`)