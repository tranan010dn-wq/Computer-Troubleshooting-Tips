
document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    const categoryButtons = document.querySelectorAll(".category-btn");
    const articles = document.querySelectorAll(".article-card");
    const noResults = document.getElementById("noResults");
    const currentYear = document.getElementById("currentYear");

    let selectedCategory = "all";

    // Hiển thị năm hiện tại
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // Chuẩn hóa từ khóa, hỗ trợ tìm kiếm không dấu
    function normalizeText(text) {
        return text
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .trim();
    }

    // Lọc và tìm kiếm bài viết
    function filterArticles() {

        const keyword = normalizeText(searchInput.value);
        let visibleCount = 0;

        articles.forEach(function (article) {

            const category = article.dataset.category;
            const title = article.querySelector("h3").textContent;
            const description = article.querySelector("p").textContent;
            const extraKeywords = article.dataset.search || "";

            const searchData = normalizeText(
                title + " " + description + " " + extraKeywords
            );

            const matchesKeyword = searchData.includes(keyword);

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            if (matchesKeyword && matchesCategory) {
                article.style.display = "";
                visibleCount++;
            } else {
                article.style.display = "none";
            }

        });

        // Hiện thông báo khi không có bài viết phù hợp
        if (noResults) {
            noResults.style.display =
                visibleCount === 0 ? "block" : "none";
        }
    }

    // Nút tìm kiếm
    if (searchButton) {
        searchButton.addEventListener("click", filterArticles);
    }

    // Tìm kiếm ngay khi nhập
    if (searchInput) {

        searchInput.addEventListener("input", filterArticles);

        searchInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                filterArticles();
            }
        });
    }

    // Lọc danh mục
    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedCategory = button.dataset.category;

            categoryButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            filterArticles();

        });

    });

});
