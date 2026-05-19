// =======================================================
// 🌙 THE POETIC ALMANAC — MASTER SCRIPT
// Structured • Elegant • Syllabus Compliant
// =======================================================


// =======================================================
// 🔐 LOGIN MODULE (ENCAPSULATED)
// =======================================================
(function () {

    function initLogin() {

        var loginSection = document.getElementById("loginSection");
        var mainContent = document.getElementById("mainContent");

        if (!loginSection || !mainContent) return;

        if (localStorage.getItem("loggedIn") === "true") {
            showMain();
        } else {
            showLogin();
        }
    }

    function showLogin() {
        document.getElementById("loginSection").style.display = "flex";
        document.getElementById("mainContent").style.display = "none";
    }

    function showMain() {
        document.getElementById("loginSection").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
    }

    window.login = function () {
        var user = document.getElementById("username").value;
        var pass = document.getElementById("password").value;

        if (user === "admin" && pass === "1234") {
            localStorage.setItem("loggedIn", "true");
            location.reload();
        } else {
            alert("Invalid Credentials");
        }
    };

    document.addEventListener("DOMContentLoaded", initLogin);

})();


// =======================================================
// 📚 DATA MODULE (ARRAY + OBJECT MANAGEMENT)
// =======================================================
var PoetryDB = (function () {

    var defaultData = [
        {
            title: "Moonlit Love",
            category: "love",
            date: "2026-02-01",
            content: "You were the moon I never deserved."
        },
        {
            title: "Cosmic Silence",
            category: "cosmos",
            date: "2026-01-15",
            content: "Stars whispered what silence could not."
        },
        {
            title: "Endless Waiting",
            category: "longing",
            date: "2026-03-10",
            content: "I waited where time forgot me."
        }
    ];

    var poems = JSON.parse(localStorage.getItem("poems")) || defaultData;

    function getAll() {
        return poems;
    }

    function add(poem) {
        poems.push(poem);
        save();
    }

    function save() {
        localStorage.setItem("poems", JSON.stringify(poems));
    }

    function sortByDate() {
        return poems.slice().sort(function (a, b) {
            return new Date(a.date) - new Date(b.date);
        });
    }

    return {
        getAll: getAll,
        add: add,
        sortByDate: sortByDate
    };

})();


// =======================================================
// 🎨 UI RENDERING MODULE
// =======================================================
var UI = (function () {

    function createCard(poem) {

        var card = document.createElement("div");
        card.className = "poem-card";

        card.innerHTML =
            "<h3>" + poem.title + "</h3>" +
            "<p>" + poem.content + "</p>" +
            "<small>" + poem.category + " | " + poem.date + "</small>";

        return card;
    }

    function render(list, containerId) {

        var container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = "";

        for (var i = 0; i < list.length; i++) {
            container.appendChild(createCard(list[i]));
        }
    }

    return {
        render: render
    };

})();


// =======================================================
// 🔍 SEARCH + FILTER MODULE (HIGHER ORDER FUNCTIONS)
// =======================================================
var SearchModule = (function () {

    function init() {

        var searchInput = document.getElementById("searchInput");
        var filterCategory = document.getElementById("filterCategory");

        if (!searchInput || !filterCategory) return;

        function applyFilters() {

            var data = PoetryDB.getAll();

            var keyword = searchInput.value.toLowerCase();
            var category = filterCategory.value;

            var filtered = data.filter(function (p) {
                return p.title.toLowerCase().indexOf(keyword) !== -1;
            });

            if (category !== "all") {
                filtered = filtered.filter(function (p) {
                    return p.category === category;
                });
            }

            UI.render(filtered, "poemContainer");
        }

        searchInput.addEventListener("input", applyFilters);
        filterCategory.addEventListener("change", applyFilters);

        UI.render(PoetryDB.getAll(), "poemContainer");
    }

    return {
        init: init
    };

})();


// =======================================================
// 📅 ALMANAC MODULE (SORTING)
// =======================================================
function initTimeline() {
    if (!document.getElementById("timelineContainer")) return;

    var sorted = PoetryDB.sortByDate();
    UI.render(sorted, "timelineContainer");
}


// =======================================================
// ✍️ FORM MODULE (EVENT HANDLING)
// =======================================================
var FormModule = (function () {

    function init() {

        var form = document.getElementById("poemForm");
        if (!form) return;

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            var poem = {
                title: document.getElementById("title").value,
                category: document.getElementById("category").value,
                content: document.getElementById("content").value,
                date: new Date().toISOString().split("T")[0]
            };

            PoetryDB.add(poem);

            alert("Poem Added Successfully!");
            form.reset();
        });
    }

    return {
        init: init
    };

})();


// =======================================================
// 🌌 API MODULE (XHR)
// =======================================================
function loadQuote() {

    var xhr = new XMLHttpRequest();

    xhr.open("GET", "https://api.quotable.io/random", true);

    xhr.onload = function () {

        if (xhr.status === 200) {

            var data = JSON.parse(xhr.responseText);

            var quoteBox = document.querySelector(".quote-section h2");

            if (quoteBox) {
                quoteBox.innerText = "\"" + data.content + "\"";
            }
        }
    };

    xhr.send();
}


// =======================================================
// 🧠 EXTRA (MAP, LOOP, JSON DEMO)
// =======================================================
(function () {

    var data = PoetryDB.getAll();

    var titles = data.map(function (p) {
        return p.title;
    });

    console.log("Titles:", titles);

    for (var i = 0; i < data.length; i++) {
        console.log("Loop:", data[i].title);
    }

    var json = JSON.stringify(data);
    var parsed = JSON.parse(json);

})();


// =======================================================
// 🚀 INITIALIZER
// =======================================================
document.addEventListener("DOMContentLoaded", function () {

    // HOME
    if (document.getElementById("featuredPoems")) {
        var featured = PoetryDB.getAll().slice(0, 2);
        UI.render(featured, "featuredPoems");
    }

    // MODULES
    SearchModule.init();
    FormModule.init();
    initTimeline();

    // API
    loadQuote();
});