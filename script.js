let dests = []

function add_destination() {
    const newDest = document.querySelector("#dests");
    const newd = document.createElement("div");
    newd.classList.add("vector");

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "×";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", (event) => {
        newd.remove();
        dests = dests.filter(dest => 
            !(dest.current === event.target.parentElement.querySelector("div.current").textContent 
            && dest.place === event.target.parentElement.querySelector("div.place").textContent));
    });

    const current = document.createElement("input");
    current.type = "text";
    current.placeholder = "Current Location";
    current.classList.add("current");

    const place = document.createElement("input");
    place.type = "text";
    place.placeholder = "Destination";
    place.classList.add("place");

    current.addEventListener("input", (event) => {
        if (event.target.value.trim().length >= 15) {
            event.target.classList.add("error");
        } else if (event.target.value.trim().length > 10) {
            event.target.classList.remove("error");
            event.target.style.fontSize = "0.8vw";
        } else if (event.target.value.trim().length <= 10) {
            event.target.style.fontSize = "1vw";
            event.target.classList.remove("error");
            event.target.style.border = "none";
            event.target.style.color = "black";
        }
    });
    place.addEventListener("input", (event) => {
        if (event.target.value.trim().length >= 15) {
            event.target.classList.add("error");
            console.log("error: TLE");
        } else if (event.target.value.trim().length > 10) {
            event.target.classList.remove("error");
            event.target.style.fontSize = "0.8vw";
        } else if (event.target.value.trim().length <= 10) {
            event.target.classList.remove("error");
            event.target.style.fontSize = "1vw";
            event.target.style.border = "none";
            event.target.style.color = "black";
        }
    });

    const submit = document.createElement("button");
    submit.classList.add("submit-btn");
    submit.textContent = "Submit";
    submit.addEventListener("click", makediv);

    newd.appendChild(current);
    newd.appendChild(place);
    newd.appendChild(submit);
    newd.appendChild(deleteBtn);
    newDest.insertBefore(newd, newDest.children[newDest.children.length - 1]);
}

function makediv(event) {
    const container = event.target.parentElement;
    const current = container.querySelector("input.current");
    const place = container.querySelector("input.place");

    const cdiv = document.createElement("div");
    cdiv.classList.add("current");
    const pdiv = document.createElement("div");
    pdiv.classList.add("place");

    const stringprocess = (str) => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase().trim();

    cdiv.textContent = stringprocess(current.value);
    pdiv.textContent = stringprocess(place.value);

    current.remove();
    place.remove();

    container.prepend(pdiv);
    container.prepend(cdiv);
    const submit = container.querySelector("button.submit-btn");
    submit.style.display = "none";

    dests.push({ current: cdiv.textContent, place: pdiv.textContent });
}