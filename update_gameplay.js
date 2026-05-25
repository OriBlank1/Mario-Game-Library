const fs = require('fs');
const https = require('https');

const appJsPath = './app.js';

async function fetchFromBing(query) {
    return new Promise((resolve, reject) => {
        const url = `https://www.bing.com/images/async?q=${encodeURIComponent(query)}`;
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        };
        https.get(url, options, (res) => {
            let data = '';
            res.on('data', chunk => { data += chunk; });
            res.on('end', () => {
                const regex = /murl&quot;:&quot;(.*?)&quot;/g;
                let matches;
                const urls = [];
                while ((matches = regex.exec(data)) !== null) {
                    if (urls.length < 3) {
                         let clean = matches[1].replace(/&amp;/g, '&');
                         urls.push(clean);
                    } else {
                        break;
                    }
                }
                resolve(urls);
            });
        }).on('error', err => reject(err));
    });
}

async function run() {
    let appContent = fs.readFileSync(appJsPath, 'utf8');

    // We will parse the block manually to be safe on string edits
    const gameBlocks = [];
    const blockRegex = /(\{\s*title:\s*"([^"]+)",[^{]*?\})/gs;
    
    let match;
    let replacements = [];

    while ((match = blockRegex.exec(appContent)) !== null) {
        const fullBlock = match[1];
        const title = match[2];

        if (fullBlock.includes('gameplayPics:')) {
            console.log(`Skipping ${title}, already has gameplay pics.`);
            continue;
        }

        console.log(`Fetching for ${title}...`);
        const query = `${title} nintendo gameplay screenshot`;
        try {
            const urls = await fetchFromBing(query);
            if(urls.length >= 3) {
                // Find where the block ends (before the last '}')
                const blockEnd = fullBlock.lastIndexOf('}');
                const beforeBrace = fullBlock.substring(0, blockEnd).trimEnd();
                
                const newProps = `,\n        gameplayPics: [\n            "${urls[0]}",\n            "${urls[1]}",\n            "${urls[2]}"\n        ]\n    }`;
                const newBlock = beforeBrace + newProps;
                
                replacements.push({
                    original: fullBlock,
                    updated: newBlock
                });
            } else {
                console.log(`Failed to find 3 URLs for ${title}`);
            }
        } catch(e) {
            console.error(`Error for ${title}:`, e.message);
        }
        
        await new Promise(r => setTimeout(r, 1000));
    }

    let madeChanges = false;
    for (const rep of replacements) {
        appContent = appContent.replace(rep.original, rep.updated);
        madeChanges = true;
    }

    if (madeChanges) {
        fs.writeFileSync(appJsPath, appContent, 'utf8');
        console.log('Successfully updated app.js!');
    } else {
        console.log('No updates were made.');
    }
}

run();
