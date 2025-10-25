import { series } from "./data.js";
var tableContainer = document.getElementById("series-table");
var totalSeasons = 0;
series.forEach(function (serie) { return totalSeasons += serie.seasons; });
var averageSeasons = totalSeasons / series.length;
var tableHtml = "\n  <table class=\"table table-striped\">\n    <thead>\n      <tr>\n        <th>#</th>\n        <th>Name</th>\n        <th>Channel</th>\n        <th>Seasons</th>\n      </tr>\n    </thead>\n    <tbody>\n";
series.forEach(function (serie) {
    tableHtml += "\n    <tr>\n      <td>".concat(serie.id, "</td>\n      <td>").concat(serie.name, "</td>\n      <td>").concat(serie.channel, "</td>\n      <td>").concat(serie.seasons, "</td>\n    </tr>\n  ");
});
tableHtml += "\n    </tbody>\n  </table>\n  <p><strong>Seasons average: ".concat(averageSeasons.toFixed(2), "</strong></p>\n");
tableContainer.innerHTML = tableHtml;
//# sourceMappingURL=main.js.map