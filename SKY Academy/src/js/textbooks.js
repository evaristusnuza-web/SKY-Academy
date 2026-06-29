const marketGrid = document.getElementById("marketGrid");
const filterTabs = document.querySelectorAll(".tab");

const listings = [
  {
    title: "New General Mathematics",
    author: "M. Amoah",
    condition: "Like New",
    price: "8,500 XAF",
    action: "sell",
    owner: "Evelyn Ngassa",
  },
  {
    title: "Comprehensive Physics",
    author: "G. Nfor",
    condition: "Good",
    price: "Swap for Chemistry",
    action: "swap",
    owner: "Tambe Linyuy",
  },
  {
    title: "GCE Economics Made Easy",
    author: "D. Njong",
    condition: "Fair",
    price: "6,000 XAF",
    action: "buy",
    owner: "Skyline Academy Store",
  },
];

const renderListings = (items) => {
  marketGrid.innerHTML = items
    .map(
      (item) => `
      <div class="market-card">
        <h3>${item.title}</h3>
        <p>${item.author} • ${item.condition}</p>
        <p><strong>${item.price}</strong></p>
        <div class="market-meta">
          <span>Action: ${item.action.toUpperCase()}</span>
          <span>Owner: ${item.owner}</span>
        </div>
        <button class="outline">Send request</button>
      </div>
    `
    )
    .join("");
};

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    filterTabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    const filter = tab.dataset.filter;
    const filtered = filter === "all" ? listings : listings.filter((item) => item.action === filter);
    renderListings(filtered);
  });
});

renderListings(listings);
