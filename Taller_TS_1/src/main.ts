import { series } from "./data.js";

const tableContainer: HTMLElement = document.getElementById("series-table")!;

let totalSeasons: number = 0;
series.forEach(serie => totalSeasons += serie.seasons);
let averageSeasons: number = totalSeasons / series.length;

let tableHtml: string = `
  <table class="table table-striped">
    <thead>
      <tr>
        <th>#</th>
        <th>Name</th>
        <th>Channel</th>
        <th>Seasons</th>
      </tr>
    </thead>
    <tbody>
`;

series.forEach(serie => {
  tableHtml += `
    <tr>
      <td>${serie.id}</td>
      <td>${serie.name}</td>
      <td>${serie.channel}</td>
      <td>${serie.seasons}</td>
    </tr>
  `;
});

tableHtml += `
    </tbody>
  </table>
  <p><strong>Seasons average: ${averageSeasons.toFixed(2)}</strong></p>
`;

tableContainer.innerHTML = tableHtml;
