fetch("http://localhost:5000/projects")
.then(res => res.json())
.then(data => {

    const box = document.getElementById("project-list");

    data.forEach(project => {

        const div = document.createElement("div");

        div.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <p>${project.tech}</p>
            <hr>
        `;

        box.appendChild(div);

    });

});