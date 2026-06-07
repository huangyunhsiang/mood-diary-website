// Load markdown content into sections
document.addEventListener('DOMContentLoaded', function() {
    // Get today's date in YYYY-MM-DD format
    const today = new Date();
    const yyyy = today.getFullYear();
    let mm = today.getMonth() + 1; // Months start at 0!
    let dd = today.getDate();
    if (mm < 10) mm = '0' + mm;
    if (dd < 10) dd = '0' + dd;
    const todayString = `${yyyy}-${mm}-${dd}`;

    // Load mood diary
    fetch(`content/mood-diary/${todayString}.md`)
        .then(response => response.text())
        .then(text => {
            document.getElementById('mood-diary-content').innerHTML = marked.parse(text);
        })
        .catch(err => {
            document.getElementById('mood-diary-content').innerHTML = `<p>載入失敗：${err.message}</p>`;
        });

    // Load dream journal
    fetch(`content/dream-journal/${todayString}.md`)
        .then(response => response.text())
        .then(text => {
            document.getElementById('dream-journal-content').innerHTML = marked.parse(text);
        })
        .catch(err => {
            document.getElementById('dream-journal-content').innerHTML = `<p>載入失敗：${err.message}</p>`;
        });

    // Load games
    const gamesDir = 'content/games/';
    fetch(`${gamesDir}list.json`)
        .then(response => response.json())
        .then(gameNames => {
            const gamesContainer = document.getElementById('games-content');
            let gamesHTML = '<h3>遊戲列表</h3><ul>';
            
            gameNames.forEach(gameName => {
                const file = `${gameName}.md`;
                fetch(gamesDir + file)
                    .then(response => response.text())
                    .then(text => {
                        // Extract first line as title or use filename
                        const lines = text.split('\\n');
                        const title = lines[0].replace(/^#+\\s*/, '') || file.replace('.md', '');
                        gamesHTML += `<li><strong>${title}</strong>: ${lines.slice(1).join(' ').substring(0, 100)}...</li>`;
                        // Update the list as we get each file (simplistic)
                        gamesContainer.innerHTML = gamesHTML + '</ul>';
                    })
                    .catch(err => {
                        gamesHTML += `<li>Failed to load ${file}</li>`;
                        gamesContainer.innerHTML = gamesHTML + '</ul>';
                    });
            });
            
            // If no games, show message
            if (gameNames.length === 0) {
                gamesContainer.innerHTML = '<h3>遊戲列表</h3><p>目前沒有遊戲</p>';
            }
        })
        .catch(err => {
            document.getElementById('games-content').innerHTML = `<p>載入遊戲列表失敗：${err.message}</p>`;
        });
});