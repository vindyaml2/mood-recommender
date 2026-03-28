
async function register() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    await fetch("http://127.0.0.1:8080/api/user/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    alert("✅ Registered! Now login");
}


function goToApp() {
    document.getElementById("welcomePage").style.display = "none";
    document.getElementById("appPage").style.display = "block";
}


function logout() {
    localStorage.removeItem("username");

    document.getElementById("appPage").style.display = "none";
    document.getElementById("loginPage").style.display = "block";
}


async function getMood(mood) {

    await fetch(`http://127.0.0.1:8080/api/mood/${mood}`);

    showSongs(mood);
}

function showSongs(mood) {
    let songs = [];

    if (mood === "happy") {
        songs = [
            {name:"Dynamite",link:"https://www.youtube.com/watch?v=gdZLi9oWNZg"},
            {name:"Butter",link:"https://www.youtube.com/watch?v=WMweEpGlu_U"},
            {name:"Boy With Luv",link:"https://www.youtube.com/watch?v=XsX3ATc3FbA"},
            {name:"Permission to Dance",link:"https://www.youtube.com/watch?v=CuklIb9d3fI"},
            {name:"DNA",link:"https://www.youtube.com/watch?v=MBdVXkSdhwU"},
            {name:"Go Go",link:"https://www.youtube.com/watch?v=Fl54gG0B8I0"},
            {name:"Idol",link:"https://www.youtube.com/watch?v=pBuZEGYXA6E"},
            {name:"Euphoria",link:"https://www.youtube.com/watch?v=kX0vO4vlJuU"},
            {name:"Anpanman",link:"https://www.youtube.com/watch?v=EFHeeRIDAsg"},
            {name:"Best of Me",link:"https://www.youtube.com/watch?v=6xB7gFJ2ZzM"}
        ];
    } else if (mood === "sad") {
        songs = [
            {name:"Spring Day",link:"https://www.youtube.com/watch?v=xEeFrLSkMm8"},
            {name:"Blue & Grey",link:"https://www.youtube.com/watch?v=amnspvOH-EE"},
            {name:"Fake Love",link:"https://www.youtube.com/watch?v=7C2z4GqqS5E"},
            {name:"Black Swan",link:"https://www.youtube.com/watch?v=0lapF4DQPKQ"},
            {name:"Butterfly",link:"https://www.youtube.com/watch?v=LaE4hoxQNq0"},
            {name:"I Need U",link:"https://www.youtube.com/watch?v=jjskoRh8GTE"},
            {name:"Awake",link:"https://www.youtube.com/watch?v=9UK3V5xhED0"},
            {name:"Serendipity",link:"https://www.youtube.com/watch?v=BEMaH9Sm3lQ"},
            {name:"Stay Gold",link:"https://www.youtube.com/watch?v=9IHwqdz8Xhw"},
            {name:"The Truth Untold",link:"https://www.youtube.com/watch?v=ITc-om9SVr4"}
        ];
    } else {
        songs = [
            {name:"Life Goes On",link:"https://www.youtube.com/watch?v=-5q5mZbe3V8"},
            {name:"Magic Shop",link:"https://www.youtube.com/watch?v=38k5zr1e0HI"},
            {name:"Epiphany",link:"https://www.youtube.com/watch?v=fIkZOLsnoqY"},
            {name:"Mikrokosmos",link:"https://www.youtube.com/watch?v=Fw7C6IsDYgI"},
            {name:"Answer Love Myself",link:"https://www.youtube.com/watch?v=9mwRYgMmSGE"},
            {name:"2! 3!",link:"https://www.youtube.com/watch?v=9jZkVhXg7dI"},
            {name:"Moon",link:"https://www.youtube.com/watch?v=F5H3g0UR7CI"},
            {name:"Inner Child",link:"https://www.youtube.com/watch?v=nt4f4pPCEFs"},
            {name:"Promise",link:"https://www.youtube.com/watch?v=PFeT8k2WTOQ"},
            {name:"We Are Bulletproof Eternal",link:"https://www.youtube.com/watch?v=7UWBYJjuIL0"}
        ];
    }

    document.getElementById("songList").innerHTML = songs.map(song => `
        <div class="song-card">
            🎵 ${song.name}<br>
            <a href="${song.link}" target="_blank">▶️ Play</a>
        </div>
    `).join("");
}