$(document).ready(function () {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  const table = $("#usersTable").DataTable({
    ajax: {
      url: "https://jsonplaceholder.typicode.com/users",
      dataSrc: ""
    },
    columns: [
      { data: "id", title: "ID" },
      { data: "name", title: "Name" },
      { data: "email", title: "Email" },
      { data: "phone", title: "Phone" },
      {
        data: null,
        title: "Actions",
        render: (data, type, row) => {
          const fav = favorites.includes(row.id) ? "⭐" : "☆";
          return `
            <button class="edit-btn" data-id="${row.id}">✏️ Edit</button>
            <button class="delete-btn" data-id="${row.id}">🗑 Delete</button>
            <button class="fav-btn" data-id="${row.id}">${fav}</button>
          `;
        }
      }
    ]
  });

  $("#usersTable").on("click", ".edit-btn", function () {
    const row = table.row($(this).parents("tr")).data();
    const newName = prompt("Edit Name:", row.name);
    if (newName) {
      row.name = newName;
      table.row($(this).parents("tr")).data(row).draw();
    }
  });

  $("#usersTable").on("click", ".delete-btn", function () {
    table.row($(this).parents("tr")).remove().draw();
  });

  $("#usersTable").on("click", ".fav-btn", function () {
    const id = $(this).data("id");
    if (favorites.includes(id)) {
      favorites = favorites.filter(f => f !== id);
    } else {
      favorites.push(id);
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
    table.ajax.reload(null, false);
  });

  $("#darkModeBtn").on("click", function () {
    $("body").toggleClass("dark");
  });
});
