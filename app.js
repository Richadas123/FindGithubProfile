
const url = "https://api.github.com/users";

const searchInput = document.getElementById("searchInput");
const search_btn = document.getElementById("search_btn");

const profile_container = document.getElementById("profile_container");
const loading = document.getElementById("loading");

const generateProfile = (profile) => {
    return (
        `
        <div class="card">
            <div class="top_section">
                <div class="left">
                    <div class="avataar">
                        <img class="image" src="${profile.avatar_url}" />
                    </div>

                    <div class="self">
                        <h1>${profile.name}</h1>
                        <h1>${profile.login}</h1>
                    </div>
                </div>

                <a href="${profile.html_url}">
                    <button id="profile_btn" class="btn">Check Profile</button>
                </a>
            </div>

            <div class="about">
                <h2>About</h2>
                <p>${profile.bio}</p>
            </div>

            <div class="status">
                <div class="status_item">
                    <h3>Followers</h3>
                    <p>${profile.followers}</p>
                </div>

                <div class="status_item">
                    <h3>Followings</h3>
                    <p>${profile.following}</p>
                </div>

                <div class="status_item">
                    <h3>Repos</h3>
                    <p>${profile.public_repos}</p>
                </div>

            </div>
        </div>
        `
    )
};


const fetchProfile = async () => {

    const userName = searchInput.value;
    loading.innerText = "loading...";
    loading.style.color = 'gray';

    try {
        const res = await fetch(`${url}/${userName}`);
        const data = await res.json();
        
        if (data.bio) {
            loading.innerText = "";
            profile_container.innerHTML = generateProfile(data);
        } else {
            loading.innerHTML = data.message;
            loading.style.color = 'red';
            profile_container.innerText = "";
        }

    } catch (error) {
        console.log({ error });
        loading.innerText = "";
    }
}

search_btn.addEventListener("click", fetchProfile);




