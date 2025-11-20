const form = document.getElementById("form");
const titleEl = document.getElementById("title");
const textEl = document.getElementById("text");
const fileInput = document.getElementById("file");
const preview = document.getElementById("preview");
const feed = document.getElementById("feed");

// Publicar
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = titleEl.value.trim();
    const text = textEl.value.trim();
    const file = fileInput.files[0];

    if (!title && !text && !file) {
        alert("Agrega título, texto o imagen.");
        return;
    }

    // Crear card
    const card = document.createElement("div");
    card.className = "card";

    const left = document.createElement("div");
    left.className = "left";

    // Imagen
    if (file) {
        const url = URL.createObjectURL(file);
        const img = document.createElement("img");
        img.src = url;
        left.appendChild(img);
        img.onload = function () { URL.revokeObjectURL(url); };
    } else {
        left.innerHTML = "<span>Sin imagen</span>";
    }

    // Texto
    const body = document.createElement("div");
    body.className = "body";

    const h = document.createElement("div");
    h.className = "title";
    h.textContent = title || "Sin título";

    const p = document.createElement("div");
    p.className = "text";
    p.textContent = text || "";

    // Like
    const actions = document.createElement("div");
    actions.className = "actions";

    const likeBtn = document.createElement("button");
    likeBtn.className = "like-btn";

    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "❤";

    const count = document.createElement("span");
    count.className = "like-count";
    count.textContent = "0";

    likeBtn.appendChild(heart);
    likeBtn.appendChild(count);
    actions.appendChild(likeBtn);

    likeBtn.addEventListener("click", function () {
        likeBtn.classList.add("liked");
        count.textContent = "1";
        likeBtn.disabled = true; 
    });

    // card
    body.appendChild(h);
    body.appendChild(p);
    body.appendChild(actions);

    card.appendChild(left);
    card.appendChild(body);

    // Insertar la publicación
    feed.prepend(card);

    // Limpiar form
    form.reset();
    preview.innerHTML = "";
});
