// ==========================================
// W35 Activity 01: The Cat API Explorer
// ==========================================
// You're writing the five `fetch` calls below. The display helpers,
// loading UI, and DOM bindings are already wired up.

const CAT_API_BASE = 'https://api.thecatapi.com/v1';

// ---- DOM bindings ----
const randomCatBtn = document.getElementById('randomCatBtn');
const breedListBtn = document.getElementById('breedListBtn');
const randomBreedBtn = document.getElementById('randomBreedBtn');
const showJsonBtn = document.getElementById('showJsonBtn');
const searchBreedBtn = document.getElementById('searchBreedBtn');
const breedInput = document.getElementById('breedInput');
const resultDiv = document.getElementById('result');
const loadingDiv = document.getElementById('loading');
const fallbackDiv = document.getElementById('fallback');

randomCatBtn.addEventListener('click', getRandomCat);
breedListBtn.addEventListener('click', getAllBreeds);
randomBreedBtn.addEventListener('click', getRandomBreed);
showJsonBtn.addEventListener('click', showRawJson);
searchBreedBtn.addEventListener('click', searchBreed);
breedInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') searchBreed(); });

// ---- Loading / error UI helpers ----
function showLoading() {
    resultDiv.classList.add('hidden');
    fallbackDiv.classList.add('hidden');
    loadingDiv.classList.remove('hidden');
}

function hideLoading() {
    loadingDiv.classList.add('hidden');
    resultDiv.classList.remove('hidden');
}

function showError(message) {
    hideLoading();
    resultDiv.textContent = '';
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error';
    const title = document.createElement('h3');
    title.textContent = 'Something went wrong';
    const messageP = document.createElement('p');
    messageP.textContent = message;
    errorDiv.appendChild(title);
    errorDiv.appendChild(messageP);
    resultDiv.appendChild(errorDiv);
}

// ============================================================
// TODO 1: getRandomCat
// Fetch one random cat image from `${CAT_API_BASE}/images/search`,
// then call `displayCatImage(url, 'Random Cat')` with the image url.
// Verify: clicking "Random Cat" shows an image; the Network tab shows
// a 200 response from api.thecatapi.com.
// ============================================================
async function getRandomCat() {
    showLoading();
    try {
        // your fetch + parse + displayCatImage(...) here
        const response = await fetch(`${CAT_API_BASE}/images/search`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        displayCatImage(data[0].url, 'Random Cat');
    } catch (error) {
        console.error('Error fetching random cat:', error);
        showError('Could not fetch random cat. Check your connection.');
    }
}

// ============================================================
// TODO 2: getAllBreeds
// Fetch the full breed list from `${CAT_API_BASE}/breeds` and pass
// it to `displayBreedList(breeds)`.
// Verify: 60+ breed cards render; each card shows a name and origin.
// ============================================================
async function getAllBreeds() {
    showLoading();
    try {
        const response = await fetch(`${CAT_API_BASE}/breeds`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        displayBreedList(data);
    } catch (error) {
        console.error('Error fetching breeds:', error);
        showError('Could not fetch breed list.');
    }
}

// ============================================================
// TODO 3: searchBreed
// Read the trimmed lower-cased value from breedInput. If empty, show
// an error and bail. Otherwise: fetch /breeds, find the matching breed
// by name (substring match is fine), then fetch
// `${CAT_API_BASE}/images/search?breed_ids=${breed.id}` and call
// `displayCatImage(url, breed.name, breed)`.
// Verify: "siamese" returns a Siamese image with breed metadata;
// "notarealbreed" shows a friendly error and clears the input.
// ============================================================
async function searchBreed() {
    const breedName = breedInput.value.trim().toLowerCase();
    if (!breedName) {
        showError('Please enter a breed name to search for.');
        return;
    }
    showLoading();
    try {
        showError('TODO 3: implement searchBreed()');
        const response = await fetch(`${CAT_API_BASE}/breeds`);
        const data = await response.json();
        const breed = data.find(breed => breed.name.toLowerCase().includes(breedName));
        if (!breed) {
            throw new Error('Breed not found');
        }
        const imageResponse = await fetch(`${CAT_API_BASE}/images/search?breed_ids=${breed.id}`);
        const image = await imageResponse.json();
        displayCatImage(image[0].url, breed.name, breed);
    } catch (error) {
        console.error('Error searching breed:', error);
        showError(`Could not find breed "${breedName}". Try Siamese, Persian, or Maine Coon.`);
    }
}

// ============================================================
// TODO 4: getRandomBreed
// Fetch /breeds, pick one at random, then chain a second request to
// /images/search?breed_ids=... and render with displayCatImage(url, name, breed).
// Verify: clicking the button repeatedly shows different breeds, each
// with breed-specific imagery (not a generic random cat).
// ============================================================
async function getRandomBreed() {
    showLoading();
    try {
        showError('TODO 4: implement getRandomBreed()');
        const response = await fetch(`${CAT_API_BASE}/breeds`);
        const data = await response.json();
        const randomBreed = data[Math.floor(Math.random() * data.length)];
        const imageResponse = await fetch(`${CAT_API_BASE}/images/search?breed_ids=${randomBreed.id}`);
        const image = await imageResponse.json();
        displayCatImage(image[0].url, randomBreed.name, randomBreed);
    } catch (error) {
        console.error('Error fetching random breed:', error);
        showError('Could not fetch random breed.');
    }
}

// ============================================================
// TODO 5: showRawJson
// Fetch /images/search and pass the parsed JSON straight to
// displayJsonData(data) so students can see what the API returns.
// Verify: a formatted JSON block renders in the result panel.
// ============================================================
async function showRawJson() {
    showLoading();
    try {
        const response = await fetch(`${CAT_API_BASE}/images/search`);
        const data = await response.json();
        displayJsonData(data);
    } catch (error) {
        console.error('Error fetching JSON:', error);
        showError('Could not fetch JSON data.');
    }
}

// ==========================================
// DISPLAY HELPERS — already implemented for you
// ==========================================

function displayCatImage(imageUrl, breedName = 'Random Cat', breedInfo = null) {
    hideLoading();
    resultDiv.textContent = '';
    const card = document.createElement('div');
    card.className = 'dog-card';

    const title = document.createElement('h3');
    title.textContent = breedName;
    card.appendChild(title);

    const img = document.createElement('img');
    img.src = imageUrl;
    img.alt = breedName;
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';
    img.onload = function () { this.style.opacity = '1'; };
    card.appendChild(img);

    if (breedInfo) {
        const detailsDiv = document.createElement('div');
        detailsDiv.className = 'breed-details';
        for (const [label, key] of [['Temperament', 'temperament'], ['Origin', 'origin'], ['Life Span', 'life_span'], ['About', 'description']]) {
            if (!breedInfo[key]) continue;
            const p = document.createElement('p');
            const strong = document.createElement('strong');
            strong.textContent = `${label}: `;
            p.appendChild(strong);
            const value = key === 'life_span' ? `${breedInfo[key]} years` : breedInfo[key];
            p.appendChild(document.createTextNode(value));
            detailsDiv.appendChild(p);
        }
        card.appendChild(detailsDiv);
    }

    resultDiv.appendChild(card);
}

function displayBreedList(breeds) {
    hideLoading();
    resultDiv.textContent = '';
    const listDiv = document.createElement('div');
    listDiv.className = 'breed-list';

    const title = document.createElement('h3');
    title.textContent = `All Cat Breeds (${breeds.length})`;
    listDiv.appendChild(title);

    const breedsContainer = document.createElement('div');
    breedsContainer.style.marginTop = '1rem';

    breeds.forEach(breed => {
        const name = typeof breed === 'string' ? breed : breed.name;
        const origin = typeof breed === 'object' && breed.origin ? breed.origin : '';

        const breedItem = document.createElement('div');
        breedItem.className = 'breed-item';

        const nameStrong = document.createElement('strong');
        nameStrong.textContent = name;
        breedItem.appendChild(nameStrong);

        if (origin) {
            breedItem.appendChild(document.createElement('br'));
            const small = document.createElement('small');
            small.textContent = `Origin: ${origin}`;
            breedItem.appendChild(small);
        }

        breedsContainer.appendChild(breedItem);
    });

    listDiv.appendChild(breedsContainer);
    resultDiv.appendChild(listDiv);
}

function displayJsonData(jsonData) {
    hideLoading();
    resultDiv.textContent = '';
    const jsonDiv = document.createElement('div');
    jsonDiv.className = 'json-display';

    const title = document.createElement('h3');
    title.textContent = 'Raw JSON Response';
    jsonDiv.appendChild(title);

    const pre = document.createElement('pre');
    pre.textContent = JSON.stringify(jsonData, null, 2);
    jsonDiv.appendChild(pre);

    resultDiv.appendChild(jsonDiv);
}
