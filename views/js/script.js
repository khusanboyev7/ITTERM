function login() {
  const loginForm = document.getElementById("loginForm");
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      const response = await fetch("http://localhost:3333/api/author/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Login successfully");
        localStorage.setItem("accessToken", data.accessToken);
      } else {
        console.log("Login failed with status", response.status);
      }
    } catch (error) {
      console.log("Login error:", error);
    }
  });
}

async function getTopics() {
  try {
    const accessToken = localStorage.getItem("accessToken");

    const response = await fetch("http://localhost:3333/api/topic", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      console.log("Failed to fetch topics");
      return;
    }

    const { data } = await response.json();
    console.log("Topics:", data);
  } catch (error) {
    console.log("Error fetching topics:", error);
  }
}

async function getAuthors() {
  let accessToken = localStorage.getItem("accessToken");

  if (!accessToken) {
    window.location.replace("/login");
    return;
  }

  const accessTokenExpTime = getTokenExpTime(accessToken);
  console.log("accessTokenExpTime:", accessTokenExpTime);

  if (accessTokenExpTime) {
    const currentTime = new Date();
    if (currentTime >= accessTokenExpTime) {
      console.log("Access token muddati tugagan");
      accessToken = await refreshToken();
      if (!accessToken) return; 
    } else {
      console.log("Access token hali faol");
    }
  } else {
    console.log("Access token yaroqsiz");
    accessToken = await refreshToken();
    if (!accessToken) return;
  }

  try {
    const response = await fetch("http://localhost:3333/api/author", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      console.log("Request failed with status", response.status);
      return;
    }

    const authorData = await response.json();
    if (authorData && authorData.authors) {
      displayAuthors(authorData.authors);
    }
  } catch (error) {
    console.log("Error fetching authors:", error);
  }
}

function displayAuthors(authorsData) {
  const authorsList = document.getElementById("list-authors");
  authorsList.innerHTML = ""; 
  authorsData.forEach((author) => {
    const listItem = document.createElement("li");
    listItem.textContent = `${author.first_name} ${author.last_name} - ${author.email}`;
    authorsList.appendChild(listItem);
  });
}

function getTokenExpTime(token) {
  try {
    const decodedToken = JSON.parse(atob(token.split(".")[1]));
    if (decodedToken.exp) {
      return new Date(decodedToken.exp * 1000);
    }
  } catch (error) {
    console.log("Token decode error:", error);
  }
  return null;
}

async function refreshToken() {
  const loginUrl = "/login";
  const accessToken = localStorage.getItem("accessToken");

  try {
    const response = await fetch("http://localhost:3333/api/author/refresh", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const data = await response.json();

    if (data.error) {
      console.log("Refresh token xatosi:", data.error);
      return window.location.replace(loginUrl);
    }

    console.log("Token yangilandi");
    localStorage.setItem("accessToken", data.accessToken);
    return data.accessToken;
  } catch (error) {
    console.log("Refresh token xatosi:", error);
    return window.location.replace(loginUrl);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    login(); 
  }
});
