document.addEventListener("DOMContentLoaded", () => {
  const movieList = document.querySelector("#movie-list ul");
  const addForm = document.querySelector("#add-movie");

  // Function: Add new movie
  addForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const input = addForm.querySelector("input");
    const movieName = input.value.trim();

    if (movieName !== "") {
      const li = document.createElement("li");

      // Create spans for movie name, edit, delete
      const nameSpan = document.createElement("span");
      nameSpan.className = "name";
      nameSpan.textContent = movieName;

      const editSpan = document.createElement("span");
      editSpan.className = "edit";
      editSpan.textContent = "Edit";

      const deleteSpan = document.createElement("span");
      deleteSpan.className = "delete";
      deleteSpan.textContent = "Delete";

      li.appendChild(nameSpan);
      li.appendChild(editSpan);
      li.appendChild(deleteSpan);

      movieList.appendChild(li);
      input.value = "";
    }
  });

  // Function: Handle delete & edit (Event Delegation)
  movieList.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete")) {
      // Delete movie
      const li = e.target.parentElement;
      movieList.removeChild(li);
    }

    if (e.target.classList.contains("edit")) {
      // Edit movie
      const li = e.target.parentElement;
      const nameSpan = li.querySelector(".name");

      const newName = prompt("Edit movie name:", nameSpan.textContent);
      if (newName && newName.trim() !== "") {
        nameSpan.textContent = newName.trim();
      }
    }
  });
});