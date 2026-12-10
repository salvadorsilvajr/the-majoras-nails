import React from "react";

const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;"); // Protects single-quoted attributes

const PrintList = (data = []) => {
  if (data) {
    const rows = data
      .map(
        (row) => `
      <tr>
        <td style="border: 1px solid #000; padding: 8px;">${escapeHtml(row.PieceName)}</td>
        <td style="border: 1px solid #000; padding: 8px;">${escapeHtml(row.details)}</td>
      </tr>
    `,
      )
      .join("");

    const printWindow = window.open("", "_blank", "width=800,height=600");
    if (!printWindow) return;

    printWindow.document.documentElement.innerHTML = `
    <head>
      <title>Appointments</title>
      <style>
        body { font-family: sans-serif; padding: 16px; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #000; padding: 8px; text-align: left; }
      </style>
    </head>
    <body>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </body>
  `;
    printWindow.document.close();

    printWindow.focus();
    printWindow.onafterprint = () => printWindow.close();
    printWindow.print();
  } else {
    <p>Loading....</p>;
  }
};

export default PrintList;
