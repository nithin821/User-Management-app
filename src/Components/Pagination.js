import React from "react";

function Pagination({totalUsers,usersPerPage,currentPage,setCurrentPage}){
    const totalPages=Math.ceil(totalUsers/usersPerPage);

    return(
        <div>
            <button disabled={currentPage===1} onClick={()=>setCurrentPage(currentPage-1)}>Prev</button>
            <span>Page{currentPage}of{totalPages}</span>
            <button disabled={currentPage===totalPages} onClick={()=>(setCurrentPage+1)}>Next</button>
        </div>
    );
}
export default Pagination;