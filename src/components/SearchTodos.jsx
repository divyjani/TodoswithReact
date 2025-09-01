import React, { useState,useEffect } from 'react'

const SearchTodos = () => {
     const [todos, setTodos] = useState([]);

    useEffect(()=>{
       let todos= localStorage.getItem("todos");
       setTodos(todos ? JSON.parse(todos) : []);
    })

  const [searchTerm, setSearchTerm] = useState('');

  const data = [
    'Alice',
    'Bob',
    'Charlie',
    'David',
    'Eve',
    'Frank'
  ];

  // Filter data based on searchTerm
  const filteredData = data.filter(item =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4">
      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border p-2 rounded w-full mb-4"
      />

      <ul>
        {filteredData.map((item, index) => (
          <li key={index} className="p-1 border-b">{item}</li>
        ))}
      </ul>
    </div>
  );
};




export default SearchTodos
