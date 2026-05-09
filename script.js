// OFFER BAR CLOSE

const closeBtn = document.getElementById("closeBtn")
const offerBar = document.getElementById("offerBar")

if(closeBtn){

    closeBtn.addEventListener("click", function(){

        offerBar.style.display = "none"

    })

}


// HERO SLIDER

const slides = document.querySelector(".slides")

const slide = document.querySelectorAll(".slide")

const nextBtn = document.querySelector(".next-1")

const prevBtn = document.querySelector(".prev-1")

let index = 0

function showSlide(){

    if(slides){

        slides.style.transform = `translateX(-${index * 100}%)`

    }

}

if(nextBtn){

    nextBtn.addEventListener("click", function(){

        index++

        if(index >= slide.length){

            index = 0

        }

        showSlide()

    })

}

if(prevBtn){

    prevBtn.addEventListener("click", function(){

        index--

        if(index < 0){

            index = slide.length - 1

        }

        showSlide()

    })

}


// AUTO SLIDE

setInterval(function(){

    if(slides){

        index++

        if(index >= slide.length){

            index = 0

        }

        showSlide()

    }

},4000)


// MOST WANTED SCROLL

const productScroll = document.querySelector(".products-1")

const next = document.querySelector(".next")

const prev = document.querySelector(".prev")

if(next){

    next.addEventListener("click", function(){

        productScroll.scrollBy({

            left: 300,
            behavior: "smooth"

        })

    })

}

if(prev){

    prev.addEventListener("click", function(){

        productScroll.scrollBy({

            left: -300,
            behavior: "smooth"

        })

    })

}


// COLLECTION SEARCH + FILTER

const searchInput = document.getElementById("searchInput")

const products = document.querySelectorAll(".product")

const checkboxes = document.querySelectorAll(".filter")


function filterProducts(){

    if(!searchInput) return

    let searchValue = searchInput.value.toLowerCase()

    let selectedFilters = []

    checkboxes.forEach(function(cb){

        if(cb.checked){

            selectedFilters.push(cb.value.toLowerCase())

        }

    })


    products.forEach(function(product){

        let productName = product
        .querySelector("h2")
        .textContent
        .toLowerCase()

        let categories = product
        .dataset
        .category
        .toLowerCase()


        let matchesSearch = productName.includes(searchValue)

        let matchesFilter =

            selectedFilters.length === 0 ||

            selectedFilters.some(function(filter){

                return categories.includes(filter)

            })


        if(matchesSearch && matchesFilter){

            product.style.display = "block"

        }

        else{

            product.style.display = "none"

        }

    })

}


// SEARCH EVENT

if(searchInput){

    searchInput.addEventListener("keyup", filterProducts)

}


// FILTER EVENT

checkboxes.forEach(function(cb){

    cb.addEventListener("change", filterProducts)

})


// CONTACT FORM

const contactForm = document.querySelector("form")

if(contactForm){

    contactForm.addEventListener("submit", function(e){

        e.preventDefault()

        alert("Message Sent Successfully!")

        contactForm.reset()

    })

}


// NEWSLETTER SUBSCRIBE

const subscribeBtn = document.querySelector(".container button")

if(subscribeBtn){

    subscribeBtn.addEventListener("click", function(){

        alert("Subscribed Successfully!")

    })

}