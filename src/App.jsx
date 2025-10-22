import React, { useState } from "react";

const employeesData = [
  { name: "Alice", department: "Engineering", salary: 90000 },
  { name: "Bob", department: "Marketing", salary: 60000 },
  { name: "Charlie", department: "Engineering", salary: 95000 },
  { name: "David", department: "Sales", salary: 55000 },
  { name: "Eva", department: "HR", salary: 70000 },
];

const SortableTable = () => {
  const [data, setData] = useState(employeesData);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const onSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    const sortedData = [...data].sort((a, b) => {
      if (a[key] < b[key]) {
        return direction === "asc" ? -1 : 1;
      }
      if (a[key] > b[key]) {
        return direction === "asc" ? 1 : -1;
      }
      return 0;
    });

    setData(sortedData);
    setSortConfig({ key, direction });
  };

  const getArrow = (key) => {
    if (sortConfig.key !== key) return "";
    return sortConfig.direction === "asc" ? " ▲" : " ▼";
  };

  return (
    <>
      <style>{`
        table {
          border-collapse: collapse;
          width: 100%;
          max-width: 600px;
          margin: 20px auto;
          font-family: Arial, sans-serif;
        }
        th, td {
          border: 1px solid #ccc;
          padding: 8px 12px;
          text-align: left;
          cursor: pointer;
          user-select: none;
        }
        th:hover {
          background-color: #f0f0f0;
        }
        tr:nth-child(even) {
          background-color: #f9f9f9;
        }
        tr:hover {
          background-color: #d3e3fd;
        }
      `}</style>

      <table>
        <thead>
          <tr>
            <th onClick={() => onSort("name")}>Name{getArrow("name")}</th>
            <th onClick={() => onSort("department")}>Department{getArrow("department")}</th>
            <th onClick={() => onSort("salary")}>Salary{getArrow("salary")}</th>
          </tr>
        </thead>
        <tbody>
          {data.map(({ name, department, salary }, index) => (
            <tr key={index}>
              <td>{name}</td>
              <td>{department}</td>
              <td>${salary.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default SortableTable;