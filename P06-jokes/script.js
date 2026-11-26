const setupEl = document.getElementById("setup");
const punchEl = document.getElementById("punchline");
const btn = document.getElementById("btn");

async function getJoke() {

    setupEl.textContent = "Loading...";
    punchEl.textContent = "";
    btn.disabled = true;

    try {
        const res = await fetch(
            "https://official-joke-api.appspot.com/random_joke"
        );

        if (!res.ok) {
            throw new Error("API request failed");
        }

        const data = await res.json();

        setupEl.textContent = data.setup;
        punchEl.textContent = data.punchline;

    } catch (err) {
        setupEl.textContent = "Could not load a joke. Please try again.";
        punchEl.textContent = "";

    } finally {
        btn.disabled = false;
    }
}

btn.addEventListener("click", getJoke);

getJoke();