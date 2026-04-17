import React from 'react';
import './App.css';
import { useState,useEffect } from 'react';
import { getUsers,addUser,deleteUser } from './Services/api';
import Adduser from './Components/AddUser';
import SearchBar from './Components/Searchbar';
import UserList from './Components/UserList';
import Pagination from './Components/Pagination';



const USERS_PER_PAGE=5;
function App() {
  const [users,setUsers]=useState([]);
  const [filteredUcers,setFilteredUcers]=useState([]);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState(null);
  const [currentPage,setCurrentPage]=useState(1);

  useEffect(()=>{
    fetchUsers();
  },[]);

  const fetchUsers=async()=>{
    setLoading(true);
    try{
      const res=await getUsers();
      setUsers(res.data);
      setFilteredUcers(res.data);
    }catch(err){
      setError("Failed to fetch users");
    }
    setLoading(false);
  };
  
  const handleAddUser=async(user)=>{
    try{
      const res=await addUser(user);
      const newUsers=[res.data,...users];
      setUsers(newUsers);
      setFilteredUcers(newUsers);
    }catch{
      alert("Error adding user");
    }
  };

  const handleDeleteUser=async (id)=>{
    try{
      await deleteUser(id);
      const updated=users.filter((u)=>u.id !==id);
      setUsers(updated);
      setFilteredUcers(updated);
    }catch{
      alert("Error deleting user");
    }
  };

  const handleSearch=(query)=>{
    const filtered = users.filter((user)=>user.name.toLowerCase().includes(query.toLowerCase()));
    setFilteredUcers(filtered);
    setCurrentPage(1);
  };

  const indexOfLast=currentPage*USERS_PER_PAGE;
  const indexOfFirst=indexOfLast-USERS_PER_PAGE;
  const currentUsers=filteredUcers.slice(indexOfFirst,indexOfLast);



  return (
    <div style={{padding:"20px"}}>
      <h2 className='HDNG'>User Management App</h2>

      <Adduser onAdd={handleAddUser}/>
      <SearchBar onSearch={handleAddUser}/>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <UserList users={currentUsers} onDelete={handleDeleteUser}/>

      <Pagination 
      totalUsers={filteredUcers.length}
      usersPerPage={USERS_PER_PAGE}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}/>
      
    </div>
  );
}

export default App;
