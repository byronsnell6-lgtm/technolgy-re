const stories = {
  topStories: [
    "Mayor unveils new central London pedestrian safety initiative.",
    "Northern line timetable changes set for next month.",
    "River Thames cleanup targets record litter reduction this summer."
  ],
  businessStories: [
    "City fintech startups attract fresh investment in Q2.",
    "Oxford Street retailers report improved weekend footfall.",
    "Canary Wharf office conversions boost mixed-use development."
  ],
  cultureStories: [
    "Southbank festival announces expanded evening programme.",
    "New gallery opening highlights emerging London photographers.",
    "West End theatre season includes three major revivals."
  ],
  sportStories: [
    "London Marathon community training events open registration.",
    "Local football clubs launch youth coaching summer camps.",
    "Wimbledon warm-up tournaments draw strong fan turnout."
  ],
  weatherSummary:
    "Today: Mild with sunny intervals. High 18°C, low 11°C. Light south-westerly wind."
};

function renderList(id, items) {
  const list = document.getElementById(id);
  list.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function renderPage() {
  renderList("topStories", stories.topStories);
  renderList("businessStories", stories.businessStories);
  renderList("cultureStories", stories.cultureStories);
  renderList("sportStories", stories.sportStories);
  document.getElementById("weatherSummary").textContent = stories.weatherSummary;
}

function shuffleHeadlines() {
  const rotate = (arr) => {
    const first = arr.shift();
    arr.push(first);
  };

  rotate(stories.topStories);
  rotate(stories.businessStories);
  rotate(stories.cultureStories);
  rotate(stories.sportStories);

  renderPage();
}

document.getElementById("refreshBtn").addEventListener("click", shuffleHeadlines);
renderPage();
