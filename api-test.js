const api = `https://randomuser.me/api/`

async function getRandomUserData() {
    try {
        const data = await fetch(api);
        return await data.json()
    } catch (error) {
        console.log(error)
    }
}

getRandomUserData().then(data => {
    console.log(data);   
});