import React, { useState } from "react";
import Button from '@mui/material/Button';

function Adduser({onAdd}){
    const [form,setForm]=useState({
        name:"",
        email:"",
        city:"",
});

    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value});

    };

    const handleSubmit=(e)=>{
        e.preventDefault();
        if (!form.name || !form.email || !form.city) return;

        onAdd({
            name:form.name,
            email:form.email,
            adress:{city:form.city}
        });

        setForm({
            name:"",
            email:"",
            city:""
        });
    };
    return(
        <form onSubmit={handleSubmit} className="FORM">
            <input className="INPUT" name="name" placeholder="Name" value={form.name} onChange={handleChange}/>
            <input className="INPUT" name="email" placeholder="Email" value={form.email} onChange={handleChange}/>
            <input className="INPUT" name="city" placeholder="City"value={form.city} onChange={handleChange}/>
            <Button   type="submit">Add User</Button>

        </form>
    );
}
export default Adduser