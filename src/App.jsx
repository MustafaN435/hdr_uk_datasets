import React, { useEffect, useState } from "react";

function App() {
  const [datasets, setDatasets] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:5001/datasets")
      .then(res => res.json())
      .then(data => setDatasets(data))
      .catch(err => console.error(err));
  }, []);

  const filteredData = datasets.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>HDR UK Datasets</h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search datasets..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginBottom: "20px"
        }}
      />

      {/* Table */}
      <table border="1" cellPadding="10" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Access Category</th>
            <th>Access Link</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((dataset, index) => (
            <tr key={index}>
              <td>{dataset.title}</td>
              <td>
                {dataset.description.length > 150
                  ? dataset.description.substring(0, 150) + "..."
                  : dataset.description}
              </td>
              <td>{dataset.accessServiceCategory}</td>
              <td>
                <a
                  href={dataset.accessRights}
                  target="_blank"
                  rel="noreferrer"
                >
                  View
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;