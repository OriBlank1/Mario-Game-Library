

const games = [
    {
        title: "Super Mario Bros.",
        year: 1985,
        category: "mainline",
        synopsis: "The iconic classic that defined side-scrolling platformers. Mario and Luigi travel through the Mushroom Kingdom to rescue Princess Toadstool from Bowser.",
        color: "#E52521",
        customCover: "https://upload.wikimedia.org/wikipedia/en/0/03/Super_Mario_Bros._box.png",
        gameplayPics: [
            "https://upload.wikimedia.org/wikipedia/en/0/03/Super_Mario_Bros._box.png",
            "https://retrogameman.com/wp-content/uploads/2017/10/gameplay-footage-screen-shot-2016-09-13-1-53-pm-3.jpg"
        ]
    },
    {
        title: "Super Mario Bros.: The Lost Levels",
        year: 1986,
        category: "mainline",
        synopsis: "Originally released as Super Mario Bros. 2 in Japan, this challenging sequel features increased difficulty, poison mushrooms, and distinct physics for Mario and Luigi.",
        color: "#43B047",
        customCover: "https://upload.wikimedia.org/wikipedia/en/b/b5/Mariobros2japanbox.jpg",
        gameplayPics: []
    },
    {
        title: "Super Mario Bros. 2",
        year: 1988,
        category: "mainline",
        synopsis: "A reimagined adventure taking place in the dream world of Subcon. Features four playable characters, each with unique abilities, and involves picking up and throwing enemies.",
        color: "#F5B6CE",
        customCover: "https://upload.wikimedia.org/wikipedia/en/7/78/Super_Mario_Bros._2_box_art.png",
        gameplayPics: []
    },
    {
        title: "Super Mario Bros. 3",
        year: 1988,
        category: "mainline",
        synopsis: "A monumental leap in game design, introducing the world map, mini-games, and beloved power-ups like the Super Leaf and Tanooki Suit.",
        color: "#FBD000",
        customCover: "https://upload.wikimedia.org/wikipedia/en/a/a5/Super_Mario_Bros._3_coverart.png",
        gameplayPics: []
    },
    {
        title: "Super Mario Land",
        year: 1989,
        category: "mainline",
        synopsis: "Mario's first major portable adventure on the Game Boy. He travels to Sarasaland to rescue Princess Daisy from the alien Tatanga.",
        color: "#E52521",
        customCover: "https://upload.wikimedia.org/wikipedia/en/2/22/Super-mario-land-gameboy-boxart.png",
        gameplayPics: []
    },
    {
        title: "Super Mario World",
        year: 1990,
        category: "mainline",
        synopsis: "The SNES debut introducing Dinosaur Land, the Sping Jump, and Mario's faithful companion, Yoshi.",
        color: "#049CD8",
        customCover: "https://upload.wikimedia.org/wikipedia/en/3/32/Super_Mario_World_Coverart.png",
        gameplayPics: []
    },
    {
        title: "Super Mario Land 2: 6 Golden Coins",
        year: 1992,
        category: "mainline",
        synopsis: "A vast improvement over its Game Boy predecessor. Mario must collect six golden coins to reclaim his castle from the greedy Wario.",
        color: "#FBD000",
        customCover: "https://upload.wikimedia.org/wikipedia/en/0/0d/Super_Mario_Land_2_box_art.jpg",
        gameplayPics: []
    },
    {
        title: "Super Mario 64",
        year: 1996,
        category: "mainline",
        synopsis: "A revolutionary launch title for the N64 that laid the foundation for 3D platformers. Mario explores Peach's Castle and its magical paintings.",
        color: "#E52521",
        customCover: "https://upload.wikimedia.org/wikipedia/en/e/e9/Super_Mario_64.png",
        gameplayPics: []
    },
    {
        title: "Super Mario Sunshine",
        year: 2002,
        category: "mainline",
        synopsis: "Mario takes a vacation to Isle Delfino but is framed for polluting the island. He uses the F.L.U.D.D. water pack to clean up the mess and clear his name.",
        color: "#049CD8",
        customCover: "https://upload.wikimedia.org/wikipedia/en/0/05/Super_Mario_Sunshine_Box_Art.png",
        gameplayPics: []
    },
    {
        title: "New Super Mario Bros.",
        year: 2006,
        category: "mainline",
        synopsis: "A return to the 2D side-scrolling roots on the Nintendo DS, revitalizing the classic format with 2.5D graphics and new power-ups like the Mega Mushroom.",
        color: "#43B047",
        customCover: "https://upload.wikimedia.org/wikipedia/en/d/db/NewSuperMarioBrothers.jpg",
        gameplayPics: []
    },
    {
        title: "Super Mario Galaxy",
        year: 2007,
        category: "mainline",
        synopsis: "A gravity-defying masterpiece where Mario travels through space alongside Rosalina to stop Bowser and save Princess Peach and the universe.",
        color: "#8352b0",
        customCover: "https://upload.wikimedia.org/wikipedia/en/7/76/SuperMarioGalaxy.jpg",
        gameplayPics: []
    },
    {
        title: "New Super Mario Bros. Wii",
        year: 2009,
        category: "mainline",
        synopsis: "Brought 4-player simultaneous co-op to the 2D Mario experience, causing chaotic and fun living room multiplayer.",
        color: "#F5B6CE",
        customCover: "https://upload.wikimedia.org/wikipedia/en/8/8f/NewSuperMarioBrosWiiBoxart.png",
        gameplayPics: []
    },
    {
        title: "Super Mario Galaxy 2",
        year: 2010,
        category: "mainline",
        synopsis: "A direct sequel that expands on the gravitational platforming of the original, adding Yoshi and a streamlined world map.",
        color: "#43B047",
        customCover: "https://upload.wikimedia.org/wikipedia/en/6/65/Super_Mario_Galaxy_2_Box_Art.jpg",
        gameplayPics: []
    },
    {
        title: "Super Mario 3D Land",
        year: 2011,
        category: "mainline",
        synopsis: "Blends the mechanics of 2D and 3D Mario games into bite-sized stereoscopic 3D levels on the Nintendo 3DS.",
        color: "#FBD000",
        customCover: "https://upload.wikimedia.org/wikipedia/en/4/42/Super-Mario-3D-Land-Logo.jpg",
        gameplayPics: []
    },
    {
        title: "New Super Mario Bros. 2",
        year: 2012,
        category: "mainline",
        synopsis: "A gold-obsessed entry on the 3DS where the main secondary objective is to collect one million golden coins.",
        color: "#FBD000",
        customCover: "https://upload.wikimedia.org/wikipedia/en/3/35/New_Super_Mario_Bros._2_box_artwork.png",
        gameplayPics: []
    },
    {
        title: "New Super Mario Bros. U",
        year: 2012,
        category: "mainline",
        synopsis: "The Wii U launch title featuring HD 2D graphics, the new flying Squirrel Suit, and expansive connected world map.",
        color: "#049CD8",
        customCover: "https://upload.wikimedia.org/wikipedia/en/0/03/New_Super_Mario_Bros._U_box_art.png",
        gameplayPics: []
    },
    {
        title: "Super Mario 3D World",
        year: 2013,
        category: "mainline",
        synopsis: "Brings 4-player multiplayer to a 3D environment. Introduced the iconic Super Bell giving characters cat abilities.",
        color: "#E52521",
        customCover: "https://upload.wikimedia.org/wikipedia/en/5/5e/Super_Mario_3D_World_box_art.jpg",
        gameplayPics: []
    },
    {
        title: "Super Mario Odyssey",
        year: 2017,
        category: "mainline",
        synopsis: "A massive sandbox 3D adventure where Mario goes off to rescue Princess Peach from a forced wedding with Bowser. Mario uses his sentient hat, Cappy, to capture enemies and objects for puzzle-solving and traversal across diverse 'Kingdoms'.",
        color: "#E52521",
        customCover: "https://upload.wikimedia.org/wikipedia/en/8/8d/Super_Mario_Odyssey.jpg",
        gameplayPics: []
    },
    {
        title: "Bowser's Fury",
        year: 2021,
        category: "mainline",
        synopsis: "An experimental, open-world 3D Mario experience packed alongside the 3D World Switch port. Mario partners with Bowser Jr. to subdue a gigantic, corrupted Bowser.",
        color: "#454545",
        customCover: "https://upload.wikimedia.org/wikipedia/en/8/89/Bowser%27s_Fury_cover.jpg",
        gameplayPics: []
    },
    {
        title: "Super Mario Bros. Wonder",
        year: 2023,
        category: "mainline",
        synopsis: "A wildly creative evolution of 2D Mario. Features Wonder Flowers that radically alter the level state, adding bizarre and unpredictable mechanics.",
        color: "#8352b0",
        customCover: "https://upload.wikimedia.org/wikipedia/en/a/a3/Mariowonder.png",
        gameplayPics: []
    },
    // SPORTS GAMES
    {
        title: "Golf",
        year: 1984,
        category: "sports",
        synopsis: "The very first golf game on the NES, featuring a mustached golfer who strongly resembles Mario. It introduced the swing meter used in almost all future golf games.",
        color: "#43B047",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Tennis",
        year: 1984,
        category: "sports",
        synopsis: "An early sports title for the NES featuring Mario as the referee. It laid the groundwork for future Mario Tennis titles.",
        color: "#F5B6CE",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "NES Open Tournament Golf",
        year: 1991,
        category: "sports",
        synopsis: "Mario and Luigi hit the links in this classic 8-bit golf game. It featured varying courses and an iconic star-spangled outfit for Mario.",
        color: "#049CD8",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Super Mario Kart",
        year: 1992,
        category: "sports",
        synopsis: "The game that started the legendary racing franchise. Using Mode 7 graphics, characters race around iconic Mushroom Kingdom tracks using items to gain an edge.",
        color: "#FBD000",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario's Tennis",
        year: 1995,
        category: "sports",
        synopsis: "A launch title for the Virtual Boy, bringing the Mario cast to the tennis court in red-and-black stereoscopic 3D.",
        color: "#E52521",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Kart 64",
        year: 1996,
        category: "sports",
        synopsis: "The series transitioned to 3D, introducing 4-player split-screen multiplayer, elevation changes on tracks, and the infamous Blue Shell.",
        color: "#E52521",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Golf",
        year: 1999,
        category: "sports",
        synopsis: "The first true 'Mario Golf' title, introducing 3D courses and an expanding roster of characters on the N64.",
        color: "#43B047",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Golf (GBC)",
        year: 1999,
        category: "sports",
        synopsis: "A handheld companion featuring a fully-fledged RPG story mode where a custom character rises through the ranks to challenge Mario.",
        color: "#FBD000",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Tennis",
        year: 2000,
        category: "sports",
        synopsis: "Brought arcade-style tennis to the N64, introducing Waluigi and defining the core mechanics for the Mario Tennis franchise.",
        color: "#8352b0",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Tennis (GBC)",
        year: 2000,
        category: "sports",
        synopsis: "Like its Golf counterpart, this Game Boy Color title featured a robust RPG mode focused on an academy where players train to face Mario.",
        color: "#049CD8",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Kart: Super Circuit",
        year: 2001,
        category: "sports",
        synopsis: "The first handheld Mario Kart game, returning to Mode 7 graphics and bringing back every track from the SNES original.",
        color: "#E52521",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Golf: Toadstool Tour",
        year: 2003,
        category: "sports",
        synopsis: "The GameCube entry into the Mario Golf series, adding deeper swing mechanics, environmental hazards, and beautifully vibrant courses.",
        color: "#43B047",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Kart: Double Dash!!",
        year: 2003,
        category: "sports",
        synopsis: "A unique twist on the formula where two characters ride on one kart, allowing for mid-race swapping and special character-specific items.",
        color: "#F5B6CE",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Golf: Advance Tour",
        year: 2004,
        category: "sports",
        synopsis: "The highly acclaimed RPG sequel for the GBA, blending character progression with solid golf gameplay and linking with Toadstool Tour.",
        color: "#049CD8",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Power Tennis",
        year: 2004,
        category: "sports",
        synopsis: "Introduced flashy Power Shots to the series on the GameCube, alongside dynamic courts with unique hazards and gimmicks.",
        color: "#FBD000",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Tennis: Power Tour",
        year: 2005,
        category: "sports",
        synopsis: "The final RPG-focused Mario sports game on the GBA, offering deep character customization and challenging academy tournaments.",
        color: "#8352b0",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Superstar Baseball",
        year: 2005,
        category: "sports",
        synopsis: "Mario and friends take to the diamond. Features arcade-style baseball with chemistry systems and character-specific star pitches.",
        color: "#E52521",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Kart DS",
        year: 2005,
        category: "sports",
        synopsis: "Introduced retro tracks as a standard feature, mission mode, and the franchise's first foray into online multiplayer.",
        color: "#43B047",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Super Mario Strikers",
        year: 2005,
        category: "sports",
        synopsis: "A gritty, fast-paced 5-on-5 soccer game with tackle mechanics, items, and devastating Super Strikes.",
        color: "#8352b0",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Hoops 3-on-3",
        year: 2006,
        category: "sports",
        synopsis: "A touch-screen controlled basketball game for the DS developed by Square Enix, featuring Final Fantasy guest characters.",
        color: "#F5B6CE",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Strikers Charged",
        year: 2007,
        category: "sports",
        synopsis: "The Wii sequel that introduced character classes for sidekicks, online play, and punishing mega strikes.",
        color: "#049CD8",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario & Sonic at the Olympic Games",
        year: 2007,
        category: "sports",
        synopsis: "A historic crossover bringing former rivals Mario and Sonic together to compete in Olympic events in Beijing.",
        color: "#FBD000",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Kart Wii",
        year: 2008,
        category: "sports",
        synopsis: "A massive hit that introduced motion controls with the Wii Wheel, bikes, and a raised 12-player race limit.",
        color: "#E52521",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Super Sluggers",
        year: 2008,
        category: "sports",
        synopsis: "The Wii sequel to Mario Superstar Baseball. Features motion-controlled batting and pitching, with a massive cast of unique Mushroom Kingdom characters.",
        color: "#E52521",
        customCover: "https://upload.wikimedia.org/wikipedia/en/2/23/Mariosupersluggers.jpg",
        gameplayPics: []
    },
    {
        title: "Mario & Sonic at the Olympic Winter Games",
        year: 2009,
        category: "sports",
        synopsis: "The duo heads to Vancouver for winter sports, featuring a great Dream Events mode with power-ups.",
        color: "#43B047",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Sports Mix",
        year: 2010,
        category: "sports",
        synopsis: "A multi-sport title for the Wii featuring Basketball, Volleyball, Dodgeball, and Hockey, once again developed by Square Enix.",
        color: "#049CD8",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Kart 7",
        year: 2011,
        category: "sports",
        synopsis: "Brought kart customization, underwater driving, and gliding to the series on the Nintendo 3DS.",
        color: "#F5B6CE",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario & Sonic at the London 2012 Olympic Games",
        year: 2011,
        category: "sports",
        synopsis: "Features new events like equestrian and a party mode set in the streets of London.",
        color: "#8352b0",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Tennis Open",
        year: 2012,
        category: "sports",
        synopsis: "A return to form on the 3DS, heavily utilizing the gyroscope, touch controls, and Mii character customization.",
        color: "#43B047",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario & Sonic at the Sochi 2014 Olympic Winter Games",
        year: 2013,
        category: "sports",
        synopsis: "The first Wii U entry, utilizing the Gamepad for unique asymmetrical events and remote play.",
        color: "#049CD8",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Golf: World Tour",
        year: 2014,
        category: "sports",
        synopsis: "The 3DS golf entry offering vast DLC courses, online tournaments, and Mii gear integration.",
        color: "#FBD000",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Kart 8",
        year: 2014,
        category: "sports",
        synopsis: "Introduced anti-gravity mechanics to the Wii U, allowing karts to drive on walls and ceilings in stunning HD.",
        color: "#E52521",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Tennis: Ultra Smash",
        year: 2015,
        category: "sports",
        synopsis: "The Wii U tennis title focused on the new Mega Mushroom item and Jump Shots.",
        color: "#F5B6CE",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario & Sonic at the Rio 2016 Olympic Games",
        year: 2016,
        category: "sports",
        synopsis: "Brought Rugby Sevens and BMX into the fold to celebrate the Rio games.",
        color: "#43B047",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Sports Superstars",
        year: 2017,
        category: "sports",
        synopsis: "A compilation for the 3DS combining Soccer, Baseball, Tennis, Golf, and Horse Racing into one package.",
        color: "#049CD8",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Kart 8 Deluxe",
        year: 2017,
        category: "sports",
        synopsis: "The ultimate racing experience on Nintendo Switch. Features gravity-defying tracks, a massive roster of characters, and the most robust Battle Mode in series history.",
        color: "#049CD8",
        customCover: "https://upload.wikimedia.org/wikipedia/en/b/b5/Mario_Kart_8_final_box_art_with_SFC_icon.jpg",
        gameplayPics: []
    },
    {
        title: "Mario Tennis Aces",
        year: 2018,
        category: "sports",
        synopsis: "A high-stakes tennis game with a deep story mode and intense technical gameplay. Master Zone Shots and Special Shots to dominate the court.",
        color: "#43B047",
        customCover: "https://upload.wikimedia.org/wikipedia/en/a/a5/Mario_Tennis_Aces_Box_Art.png",
        gameplayPics: []
    },
    {
        title: "Mario Kart Tour",
        year: 2019,
        category: "sports",
        synopsis: "The mobile transition of Mario Kart, featuring tracks inspired by real-world cities and gacha-style character unlocks.",
        color: "#FBD000",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario & Sonic at the Olympic Games Tokyo 2020",
        year: 2019,
        category: "sports",
        synopsis: "A celebration of the Tokyo games featuring a unique 2D mode paying homage to the 1964 Tokyo Olympics.",
        color: "#E52521",
        customCover: "",
        gameplayPics: []
    },
    {
        title: "Mario Golf: Super Rush",
        year: 2021,
        category: "sports",
        synopsis: "Speed Golf and Battle Golf bring a chaotic twist to the classic sports series. Race across the course to sink your ball first!",
        color: "#FBD000",
        customCover: "https://upload.wikimedia.org/wikipedia/en/1/1a/Mario_Golf_Super_Rush_box_art.jpg",
        gameplayPics: []
    },
    {
        title: "Mario Strikers: Battle League",
        year: 2022,
        category: "sports",
        synopsis: "A no-holds-barred 5-on-5 soccer sport that's heavy on offense. Take down your opponents with Hyper Strikes and tactical equipment.",
        color: "#E52521",
        customCover: "https://upload.wikimedia.org/wikipedia/en/d/de/Mario_Strikers_Battle_League_box_art.png",
        gameplayPics: []
    }
];

// Helper to generate a placeholder box art
function generateSVGDataURI(title, bgColor) {
    const lines = title.length > 15 ? title.split(/:| \s?(?=[A-Z])/) : [title];
    const textY = 160 - (lines.length * 15);

    let textSVG = '';
    lines.forEach((line, i) => {
        textSVG += `<text x="50%" y="${textY + (i * 35)}" dominant-baseline="middle" text-anchor="middle" fill="#FFFFFF" font-family="'Lilita One', sans-serif" font-size="28" font-weight="bold" filter="drop-shadow(2px 4px 6px rgba(0,0,0,0.5))">${line.trim()}</text>`;
    });

    const svg = `
    <svg width="250" height="350" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:${bgColor};stop-opacity:1" />
                <stop offset="100%" style="stop-color:#111;stop-opacity:1" />
            </linearGradient>
            <pattern id="brick" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <rect width="40" height="40" fill="none" />
                <path d="M0 20 h40 M20 0 v20 M0 20 v20 M40 20 v20" stroke="rgba(255,255,255,0.15)" stroke-width="2"/>
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grad1)" />
        <rect width="100%" height="100%" fill="url(#brick)" />
        
        <circle cx="125" cy="150" r="100" fill="rgba(0,0,0,0.2)" filter="blur(5px)" />
        <circle cx="125" cy="140" r="90" fill="rgba(255,255,255,0.1)" />
        
        ${textSVG}
        
        <!-- Nintendo Switch/Generic Red Banner on top -->
        <rect x="0" y="0" width="250" height="30" fill="#E52521" />
        <text x="50%" y="20" dominant-baseline="middle" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="12" font-weight="900" letter-spacing="2">MARIO COLLECTION</text>
    </svg>`;

    return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
}

// Generate Gameplay placeholder block
function generateGameplaySVG(title, i) {
    const hues = [0, 120, 240, 60];
    const bg = `hsl(${hues[i % hues.length]}, 60%, 20%)`;
    const svg = `
    <svg width="600" height="337" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="${bg}" />
        <rect x="10%" y="10%" width="80%" height="80%" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="5" stroke-dasharray="15 15"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#FFF" font-family="'Inter', sans-serif" font-size="24" opacity="0.8">Gameplay Scene ${i + 1}</text>
    </svg>`;
    return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
}

document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".container");
    const modal = document.getElementById("game-modal");
    const modalClose = document.getElementById("modal-close");

    // Modal elements
    const mCover = document.getElementById("modal-cover");
    const mTitle = document.getElementById("modal-title");
    const mYear = document.getElementById("modal-year");
    const mSynopsis = document.getElementById("modal-synopsis");
    const mGallery = document.getElementById("modal-gallery");

    // Categories definition
    const categories = [
        { id: "mainline", name: "Mainline Adventures", badge: "PLATFORMER" },
        { id: "sports", name: "Mario Sports Classics", badge: "SPORTS" }
    ];

    // Clear and re-render
    container.innerHTML = "";

    categories.forEach(cat => {
        const catGames = games.filter(g => g.category === cat.id);
        if (catGames.length === 0) return;

        // Create Section
        const section = document.createElement("section");
        section.className = "category-section";

        // Create Header
        const header = document.createElement("div");
        header.className = "category-header";
        header.innerHTML = `
            <span class="category-badge">${cat.badge}</span>
            <h2 class="category-title">${cat.name}</h2>
            <div class="category-line"></div>
        `;
        section.appendChild(header);

        // Create Grid
        const grid = document.createElement("div");
        grid.className = "game-grid";
        section.appendChild(grid);

        container.appendChild(section);

        // Render cards for this category
        catGames.forEach((game, index) => {
            const coverData = game.customCover || generateSVGDataURI(game.title, game.color);

            const card = document.createElement('div');
            card.className = 'game-card';

            card.innerHTML = `
                <div class="game-cover-wrapper">
                    <img src="${coverData}" class="game-cover" alt="${game.title} Box Art" onerror="this.src='${generateSVGDataURI(game.title, game.color)}'">
                </div>
                <h3 class="game-title">${game.title}</h3>
                <span class="game-year">${game.year}</span>
            `;

            // Click interaction
            card.addEventListener('click', () => {
                openModal(game, coverData);
            });

            grid.appendChild(card);

            // Staggered entry animation
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 40);
        });
    });

    function openModal(game, coverSrc) {
        mTitle.textContent = game.title;
        mYear.textContent = `Released: ${game.year}`;
        mSynopsis.textContent = game.synopsis;
        mCover.src = coverSrc;

        // Populate gallery
        mGallery.innerHTML = '';
        const pics = (game.gameplayPics && game.gameplayPics.length > 0) ? game.gameplayPics : [
            generateGameplaySVG(game.title, 0),
            generateGameplaySVG(game.title, 1),
            generateGameplaySVG(game.title, 2)
        ];

        pics.forEach(src => {
            const img = document.createElement('img');
            img.src = src;
            img.className = 'gallery-img';
            img.onerror = () => { img.src = generateGameplaySVG(game.title, pics.indexOf(src)); };
            mGallery.appendChild(img);
        });

        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
});


