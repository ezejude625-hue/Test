// PROMISES PRACTICES

// DOM ELEMENTS
const display = document.getElementById("display");
const refreshBtn = document.getElementById("refresh-btn");

// CONSTANTS
const API_URL = "https://jsonplaceholder.typicode.com/posts";

const CACHE_KEY = "posts_cache";
const STALE_TIME = 5 * 60 * 1000; // 5 minutes in milliseconds

// HTML TEMPLATES

const loaderTemplate = () => `
  <div class="loader">
    <h2 class="loader-title"></h2>
    <p class="loader-text"></p>
    <p class="loader-text"></p>
    <p class="loader-text"></p>
    <p class="loader-text"></p>
    <p class="loader-text"></p>
    <p class="loader-text"></p>
    <p class="loader-text"></p>
    <p class="loader-text"></p>
  </div>
`;

const dataTemplate = (post) => `
  <div class="card">
    <h2>${post.title}</h2>
    <p>${post.body}</p>
  </div>
`;

const errorTemplate = (message) => `
  <p class="error">
    ${message} 
    <button class="link" onclick="getData(true)">Retry</button>
  </p>
`;

// REUSABLE
const loader = (count = 10) => {
  display.innerHTML = Array.from({ length: count })
    .map(loaderTemplate)
    .join("");
};

const displayData = (data) => {
  if (!Array.isArray(data) || data.length === 0) {
    display.innerHTML = errorTemplate("No posts available.");
    return;
  }

  display.innerHTML = data.map(dataTemplate).join("");
};

// CACHE FUNCTION

// Save data with the current timestamp
const setCache = (key, data) => {
  const cacheEntry = {
    data,
    timestamp: Date.now()
  };
  localStorage.setItem(key, JSON.stringify(cacheEntry));
};

// Retrieve data ONLY if it hasn't expired
const getCache = (key, staleTime = STALE_TIME) => {
  const cached = localStorage.getItem(key);
  if (!cached) return null;

  try {
    const { data, timestamp } = JSON.parse(cached);
    const isExpired = Date.now() - timestamp > staleTime;

    if (isExpired) {
      localStorage.removeItem(key);
      return null;
    }

    return data;
  } catch {
    localStorage.removeItem(key); // Clear corrupted cache data
    return null;
  }
};

// EVENT LISTENER FOR HARD RELOAD
refreshBtn.addEventListener("click", () => {
  localStorage.removeItem(CACHE_KEY); // Wipe existing cache
  getData(true); // Force a fresh fetch
});

// A helper function for delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ASYNC AWAIT (WEBPAGE)
const getData = async (forceRefresh = false) => {
  // 1. Check cache first (unless forcing a fresh fetch)
  if (!forceRefresh) {
    const cachedPosts = getCache(CACHE_KEY);
    if (cachedPosts) {
      console.log("Loaded from cache!");
      displayData(cachedPosts);
      return cachedPosts; // Exit early—no skeleton or network request needed!
    }
  }

  // 2. If no valid cache, show skeleton and fetch as usual
  // Disable button while loading so it can't be clicked twice
  refreshBtn.disabled = true;
  refreshBtn.textContent = "Reloading...";
  loader(12);

  try {
    // 1. Wait for BOTH the fetch AND the 3-second delay to finish, even if fetch fails
    const [fetchResult] = await Promise.allSettled([
      fetch(API_URL, {
        signal: AbortSignal.timeout(10000)
      }),
      delay(3000)
    ]);

    // 2. Now that 3 seconds have passed, check if fetch failed (network error or timeout)
    if (fetchResult.status === "rejected") {
      throw fetchResult.reason;
    }

    const response = fetchResult.value;

    if (!response.ok) {
      throw new Error(`Http Error: ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();

    // save the fresh data to cache before displaying
    setCache(CACHE_KEY, data);

    displayData(data);

    return data;
  } catch (error) {
    let message = "Something went wrong loading posts.";

    if (error.name === "TimeoutError") {
      message = "Request timed out.";
    } else if (!navigator.onLine || error.message === "Failed to fetch") {
      message = "Network error. Please check your internet connection.";
    }

    display.innerHTML = errorTemplate(message);
    console.error(`${error.name}: ${error.message}`);
  } finally {
    // Always re-enable the button whether the fetch succeeded or failed
    refreshBtn.disabled = false;
    refreshBtn.textContent = "Hard Reload";
  }
};

getData();

// PROMISES (CONSOLE)
const promiseAsync = () => {
  return fetch(API_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error(
          `Http Error: ${response.status}: ${response.statusText}`
        );
      }

      return response.json();
    })
    .then((data) => {
      console.table(data);
    })
    .catch((error) => {
      console.error(`${error.name}: ${error.message}`);
    });
};

promiseAsync();
