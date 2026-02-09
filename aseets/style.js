
const xhr = new XMLHttpRequest();
xhr.open("GET", "https://forkify-api.jonas.io/api/v2/recipes?search=pizza");
xhr.send();

xhr.onreadystatechange = function () {
    if (xhr.readyState == 4 && xhr.status === 200) {
        const response = JSON.parse(xhr.responseText);
        const count = response.results;
        const data = response.data.recipes;
        const fainalResult = data.map((recipes ,index ) => {
            return `
        <tr>
        <td>${index}</td>
        <td>${recipes.title}</td>

        <td>
        <img src="${recipes.image_url}" width="150px">
        </td>

        <td>${recipes.publisher}</td>
        <td>${recipes.id}</td>
        </tr>
        `
        }).join(' ');
        document.querySelector('.table .pizza-data').innerHTML = fainalResult;
        console.log(fainalResult);
    }
}