import axios from "axios";
import { useEffect, useState } from "react";
import Category from "./Category";

const CategoryList = ()=>{
    const [categories,setCategories] = useState([]);
    const getCategories = ()=>{
        axios.get('https://api.escuelajs.co/api/v1/categories')
        .then(response=> setCategories(response.data))
        .catch(error=>console.error('Error fetching data',error));
    };

    useEffect(()=>{
        getCategories();
    },[])
    return (
        <div className="container">
            <h1 className="text-center">Category List</h1>
            <div className="row g-2">
                {
                    categories.map(category=><Category key={category.id} data={category}/>)
                }
            </div>
        </div>
    )
}

export default CategoryList;