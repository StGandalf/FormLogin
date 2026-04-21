const form = document.querySelector("form")
const button = document.querySelector("button")
document.getElementById('myForm').addEventListener('input', function () {
var formData = new FormData(document.getElementById('myForm'));
fetch('saveFormData.txt', {
method: 'POST',
body: formData
})
.then(response => response.json())
.then(data => console.log('Data saved', data))
.catch(error => console.log('Error saving data', error));
});