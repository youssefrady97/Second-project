const form = document.getElementById('bookmarkForm');
const nameInput = document.getElementById('siteName');
const urlInput = document.getElementById('siteUrl');
const popup = document.getElementById('errorPopup');
const bookmarkList = document.getElementById('bookmarkList');

function isValidUrl(url) {
 const pattern = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i;
  return pattern.test(url);
}

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  let url = urlInput.value.trim();


  if (!/^https?:\/\//i.test(url)) {
    url = 'https://' + url;
  }

  let isValid = true;


  if (name.length < 3) {
    nameInput.classList.add('is-invalid');
    isValid = false;
  } else {
    nameInput.classList.remove('is-invalid');
  }

  if (!isValidUrl(url)) {
    urlInput.classList.add('is-invalid');
    isValid = false;
  } else {
    urlInput.classList.remove('is-invalid');
  }

  if (!isValid) {
    popup.style.display = 'block';
    return;
  }


  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${name}</td>
    <td><a href="${url}" target="_blank" class="btn btn-sm btn-success">Visit</a></td>
    <td><button class="btn btn-sm btn-danger deleteBtn"><i class="fas fa-trash"></i> Delete</button></td>
  `;
  bookmarkList.appendChild(row);


  nameInput.value = '';
  urlInput.value = '';
  nameInput.classList.remove('is-invalid');
  urlInput.classList.remove('is-invalid');
});

function closePopup() {
  popup.style.display = 'none';
}

bookmarkList.addEventListener('click', function (e) {
  if (e.target.closest('.deleteBtn')) {
    e.target.closest('tr').remove();
  }
});
