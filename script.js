const repositoryList = document.querySelector("#repository-list");

function formatStars(stars) {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(stars);
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

async function renderRepositories() {
  try {
    const response = await fetch("events.json");

    if (!response.ok) {
      throw new Error(`Could not load repositories (${response.status})`);
    }

    const repositories = await response.json();

    repositoryList.innerHTML = repositories
      .map(
        (repository) => `
          <li class="repository-item">
            <div class="repository-heading">
              <a class="repository-name" href="${repository.url}" target="_blank" rel="noreferrer">
                ${repository.name}
              </a>
              <span class="star-count" aria-label="${repository.stars} stars">★ ${formatStars(repository.stars)}</span>
            </div>
            <p class="repository-description">${repository.description}</p>
            <div class="repository-meta">
              <span>${repository.language}</span>
              <span>Starred ${formatDate(repository.starredAt)}</span>
            </div>
          </li>
        `,
      )
      .join("");
  } catch (error) {
    repositoryList.innerHTML = `<li class="status-message">${error.message}</li>`;
  }
}

renderRepositories();
