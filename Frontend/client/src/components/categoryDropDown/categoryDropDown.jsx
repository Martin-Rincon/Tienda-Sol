import {useState} from 'react';
import './categoryDropDown.css';

const CategoryDropDown=({categorias,onSelect})=>{
    const [abierto,setAbierto]= useState(false);

    const handleSelect=(categoria)=>{
        onSelect(categoria);
        setAbierto(false);
    };

    return(
        <div className="category-dropDown">
            <button className="category-button" onClick={() => setAbierto(!abierto)}>
                Categorias
            </button>
            {abierto && (
                <ul className="category-list">
                    {categorias.map((categoria)=>(
                        <li
                            key ={categoria}
                            onClick={()=> handleSelect(categoria)}
                            className="category-item"
                        >
                            {categoria}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
};

export default CategoryDropDown;