let cartCount = 0;

const cartCountElement =
    document.getElementById("cartCount");

const buyButtons =
    document.querySelectorAll(".buyBtn");

const exploreButton =
    document.getElementById("exploreBtn");

const searchInput =
    document.getElementById("search");


// Buy Now

buyButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const bookName =
            button.getAttribute("data-book");

        localStorage.setItem(
            "selectedBook",
            bookName
        );

        window.location.href = "buy.html";

    });

});


// Explore Books

exploreButton.addEventListener(
    "click",
    function() {

        document
            .getElementById("books")
            .scrollIntoView({
                behavior: "smooth"
            });

    }
);


// Search Books

searchInput.addEventListener(
    "input",
    function() {

        const searchText =
            searchInput.value.toLowerCase();

        const books =
            document.querySelectorAll(".book");


        books.forEach(function(book) {

            const bookName =
                book
                    .querySelector("h3")
                    .textContent
                    .toLowerCase();


            if (bookName.includes(searchText)) {

                book.style.display = "block";

            } else {

                book.style.display = "none";

            }

        });

    }
);