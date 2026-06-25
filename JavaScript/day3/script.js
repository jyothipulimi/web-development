

const changeImage = async () => {
    let display = document.getElementById("display")

    try {
        const res = await fetch("https://dog.ceo/api/breeds/image/random")
        const data = await res.json()
        
        let imageLink = data.message
        display.src = imageLink

    } catch (err) {
        console.log(err);
    }
}
