import React from "react";

const CompareTable = ({ caption, columns, rows, on = "grey" }) => {
  return (
    <div
      className={`overflow-hidden rounded-3xl border border-black/5 ${on === "grey" ? "bg-white shadow-sm" : "bg-surface-container-low"}`}
    >
      <table className="w-full table-fixed text-left text-sm md:text-base">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-black/10">
            <td className="w-[28%] p-3 md:p-6"></td>
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="p-3 md:p-6 text-base md:text-xl font-black text-primary"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-black/5">
          {rows.map(([heading, ...cells]) => (
            <tr key={heading}>
              <th
                scope="row"
                className="p-3 md:p-6 align-top font-bold text-primary"
              >
                {heading}
              </th>
              {cells.map((cell, index) => (
                <td
                  key={columns[index]}
                  className="text-links p-3 md:p-6 align-top font-medium text-secondary"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CompareTable;
