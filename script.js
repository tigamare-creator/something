// ---------- DATA ----------

const movies = {
  action: [
    "John Wick","Avengers Endgame","Mad Max","Gladiator","The Dark Knight",
    "Mission Impossible","Fast Furious","Spider-Man","Black Panther","Die Hard",
    "Top Gun","Matrix","Terminator","Extraction","Skyfall",
    "Captain America","Logan","Thor","Iron Man","Dune",
    "Joker","Inception","Aquaman","Batman Begins","Transformers"
  ],
  comedy: [
    "The Hangover","Mr Bean","Superbad","Step Brothers","White Chicks",
    "Johnny English","Dumb and Dumber","Ted","21 Jump Street","We’re the Millers",
    "Jumanji","Free Guy","Central Intelligence","Pitch Perfect","Mean Girls",
    "The Mask","Home Alone","Zoolander","Night at the Museum","School of Rock",
    "Elf","Click","Bruce Almighty","Paul Blart","Big Daddy"
  ]
};

const food = {
  spicy: [
    "Doro Wat","Tibs","Shiro","Jollof Rice","Hot Pot",
    "Kimchi","Tandoori Chicken","Tacos","Buffalo Wings","Vindaloo",
    "Thai Curry","Jerk Chicken","Chili","Ramen","Suya",
    "Peri Peri","Kitfo","Spicy Noodles","Curry Rice","Mexican Chili",
    "Sichuan Chicken","Harissa Lamb","Ethiopian Firfir","Spicy Soup","Pepper Stew"
  ],
  fastfood: [
    "Burger","Pizza","Hot Dog","Fried Chicken","Fries",
    "Sandwich","KFC","McDonalds","Taco","Subway",
    "Nuggets","Cheeseburger","Wrap","Doner Kebab","Burrito",
    "Pasta","Milkshake","Fish Chips","Onion Rings","Chicken Burger",
    "Double Burger","BBQ Wings","Mac Cheese","Loaded Fries","Shawarma"
  ]
};

const books = {
  tech: [
    "Clean Code","JavaScript","Python Crash Course","You Don’t Know JS","Design Patterns",
    "Refactoring","Pragmatic Programmer","System Design","Deep Work","Code Complete",
    "Algorithms","Eloquent JS","AI Basics","React","Node JS",
    "Database","Grokking Algorithms","DevOps","Clean Architecture","Phoenix Project",
    "Linux","C Programming","Data Structures","Software Engineering","Cloud Computing"
  ],
  story: [
    "Harry Potter","The Alchemist","Lord of the Rings","The Hobbit","Percy Jackson",
    "Sherlock Holmes","Game of Thrones","1984","Great Gatsby","Pride Prejudice",
    "Book Thief","Divergent","Maze Runner","Twilight","Da Vinci Code",
    "Fault in Stars","Narnia","Dracula","Moby Dick","Alice Wonderland",
    "Secret Garden","Frankenstein","Kite Runner","Life of Pi","Chronicles"
  ]
};

// ---------- CATEGORY CHANGE ----------
document.getElementById("category").addEventListener("change", function () {
  let pref = document.getElementById("preference");
  pref.innerHTML = "";

  if (this.value === "movie") {
    pref.innerHTML = `<option value="action">Action</option><option value="comedy">Comedy</option>`;
  }

  if (this.value === "food") {
    pref.innerHTML = `<option value="spicy">Spicy</option><option value="fastfood">Fast Food</option>`;
  }

  if (this.value === "book") {
    pref.innerHTML = `<option value="tech">Tech</option><option value="story">Story</option>`;
  }
});

// ---------- FIXED IMAGE SYSTEM ----------
function getImage(item) {
  const images = {
    // 📚 BOOKS (FIXED)
    "Harry Potter": "https://covers.openlibrary.org/b/id/7984916-L.jpg",
    "The Alchemist": "https://covers.openlibrary.org/b/id/8231856-L.jpg",
    "Lord of the Rings": "https://covers.openlibrary.org/b/id/8231990-L.jpg",
    "The Hobbit": "https://covers.openlibrary.org/b/id/6979861-L.jpg",
    "1984": "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    "Great Gatsby": "https://covers.openlibrary.org/b/id/7222276-L.jpg",
    "Divergent": "https://covers.openlibrary.org/b/id/8108691-L.jpg",
    "Maze Runner": "https://covers.openlibrary.org/b/id/8314151-L.jpg",

    // 🎬 MOVIES
    "John Wick": "https://image.tmdb.org/t/p/w500/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg",
    "Avengers Endgame": "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",

    // 🍔 FOOD
    "Burger": "https://images.unsplash.com/photo-1550547660-d9450f859349",
    "Pizza": "https://images.unsplash.com/photo-1548365328-9f547fb09501"
  };

  return images[item] || "https://via.placeholder.com/400x300?text=No+Image";
}

// ---------- MAIN FUNCTION ----------
function getRecommendation() {
  let category = document.getElementById("category").value;
  let pref = document.getElementById("preference").value;
  let result = document.getElementById("result");

  let list = [];

  if (category === "movie") list = movies[pref] || [];
  if (category === "food") list = food[pref] || [];
  if (category === "book") list = books[pref] || [];

  result.innerHTML = "";

  list.forEach(item => {
    result.innerHTML += `
      <div class="card">
        <img src="${getImage(item)}" />
        <h3>${item}</h3>
      </div>
    `;
  });
}
