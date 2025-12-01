<script>
    function filterItems(category) {

        // Remove active class from all buttons
        document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
        event.target.classList.add("active");

        // Get all cards
        let cards = document.querySelectorAll('[data-category]');

        // Show all cards
        if (category === "all") {
            cards.forEach(card => card.classList.remove('d-none'));
            return;
        }

        // Filter logic
        cards.forEach(card => {
            if (card.getAttribute("data-category") === category) {
                card.classList.remove("d-none");   // show card
            } else {
                card.classList.add("d-none");      // hide card
            }
        });
    }
</script>
