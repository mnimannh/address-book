let contacts = [];
let nextId = 1;

function addContact() {
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const street = document.getElementById("street").value.trim();
    const state = document.getElementById("state").value.trim();
    const postcode = document.getElementById("postcode").value.trim();
    const description = document.getElementById("description").value.trim();

    if (
        !name ||
        !phone ||
        !email ||
        !street ||
        !state ||
        !postcode
    ) {
        alert("Please fill in all required fields.");
        return;
    }

    const contact = {
        id: nextId++,
        name,
        phone,
        email,
        address: {
            street,
            state,
            postcode
        },
        description
    };

    contacts.push(contact);

    clearForm();
    displayContacts(contacts);
}

function displayContacts(contactList) {
    const tableBody = document.getElementById("contactTableBody");

    tableBody.innerHTML = "";

    if (contactList.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    No contacts found
                </td>
            </tr>
        `;
    } else {
        contactList.forEach(contact => {
            tableBody.innerHTML += `
                <tr>
                    <td>${contact.id}</td>
                    <td>${contact.name}</td>
                    <td>${contact.phone}</td>
                    <td>${contact.email}</td>
                    <td>
                        ${contact.address.street},
                        ${contact.address.state},
                        ${contact.address.postcode}
                    </td>
                    <td>${contact.description}</td>
                    <td>
                        <button
                            class="delete-btn"
                            onclick="deleteContact(${contact.id})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        });
    }

    document.getElementById("contactCount").textContent =
        `${contacts.length} Contact${contacts.length !== 1 ? "s" : ""}`;
}

function searchContact() {
    const keyword = document
        .getElementById("search")
        .value
        .toLowerCase();

    const filtered = contacts.filter(contact =>
        contact.name.toLowerCase().includes(keyword)
    );

    displayContacts(filtered);
}

function deleteContact(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this contact?"
    );

    if (!confirmDelete) return;

    contacts = contacts.filter(contact => contact.id !== id);

    displayContacts(contacts);
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("email").value = "";
    document.getElementById("street").value = "";
    document.getElementById("state").value = "";
    document.getElementById("postcode").value = "";
    document.getElementById("description").value = "";
}

displayContacts([]);