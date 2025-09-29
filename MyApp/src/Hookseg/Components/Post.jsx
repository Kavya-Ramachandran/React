import React, { useState, useEffect, useMemo, useCallback, useRef, useContext, useId } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { useFetch } from "../Hooks/useFetch";



function Pagination({ page, setPage, totalPages }) {
  const handlePrev = useCallback(() =>
     setPage((p) => Math.max(p - 1, 1)
), [setPage]);
  const handleNext = useCallback(() => 
    setPage((p) => Math.min(p + 1, totalPages)
), [setPage, totalPages]);

  return (
    <div style={{ margin: "10px 0" }}>
      <button onClick={handlePrev} disabled={page === 1}>Prev</button>
      <span style={{ margin: "0 10px" }}>{page} / {totalPages}</span>
      <button onClick={handleNext} disabled={page === totalPages}>Next</button>
    </div>
  );
}

function Search({ searchTerm, setSearchTerm }) {
  const id = useId();
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus(); 
  }, []);

  const handleChange = useCallback((e) => setSearchTerm(e.target.value), [setSearchTerm]);

  return (
    <div style={{ margin: "10px 0" }}>
      <label htmlFor={id}>Search: </label>
      <input
        id={id}
        ref={inputRef}
        value={searchTerm}
        onChange={handleChange}
        placeholder="Search categories..."
      />
    </div>
  );
}

export default function CategoryTable() {
  const { theme } = useContext(ThemeContext);

  const { data: categories, loading } = useFetch("https://api.escuelajs.co/api/v1/categories");

  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const itemsPerPage = 5;

  const filteredData = useMemo(() => 
    categories.filter((cat) => cat.name.toLowerCase().includes(searchTerm.toLowerCase()))
  , [categories, searchTerm]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const currentData = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return filteredData.slice(start, start + itemsPerPage);
  }, [page, filteredData]);

  const handleRowClick = useCallback((id) => setSelectedId(id), []);

  if (loading) return <p>Loading...</p>;
  if (!categories.length) return <p>No categories found</p>;

  const tableStyle = {
    borderCollapse: "collapse",
    width: "100%",
    background: theme === "light" ? "#fff" : "#555",
    color: theme === "light" ? "#101010ff" : "#f9f9f9"
  };

  const thStyle = { border: "1px solid #ccc", padding: "8px", background: theme === "light" ? "#eee" : "#666" };
  const tdStyle = { border: "1px solid #ccc", padding: "8px" };
  const selectedStyle = { background: theme === "light" ? "#b3d9ff" : "#2a2a70" };

  return (
    <div>
      <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Image</th>
          </tr>
        </thead>
        <tbody>
          {currentData.map((cat) => (
            <tr
              key={cat.id}
              onClick={() => handleRowClick(cat.id)}
              style={cat.id === selectedId ? selectedStyle : {}}
            >
              <td style={tdStyle}>{cat.id}</td>
              <td style={tdStyle}>{cat.name}</td>
              <td style={tdStyle}>
                <img src={cat.image} alt={cat.name} width="50" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination page={page} setPage={setPage} totalPages={totalPages} />
    </div>
  );
}
