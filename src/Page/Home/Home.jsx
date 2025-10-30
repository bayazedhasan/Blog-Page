import React, { useEffect, useState } from 'react';
import Blogs from './HomeComponents/Blogs';
import Category from './HomeComponents/Category';
import CategoryBlog from './HomeComponents/CategoryBlog';

const Home = () => {
    const [blogs,setBlogs] = useState([]);
    useEffect(()=>{
        fetch("blogs.json")
        .then(res=> res.json())
        .then(data=> setBlogs(data))
    },[])
    const [categorys,setCategorys] = useState([]);
    useEffect(()=>{
        fetch("category.json")
        .then(res => res.json())
        .then(data => setCategorys(data))
    },[])
    const [selectCategory,setSelectCategory] = useState();
    const handleCategoryId = (id) =>{
        setSelectCategory(id);
        
    }
    return (
        <div className=' container mx-auto px-24 mt-12 '>  
           <div className='grid grid-cols-12 gap-6'>
             <div className='col-span-8'>
                <Blogs blogs={blogs}></Blogs>
            </div>
            <div className='col-span-4 border border-gray-200 rounded-md p-4'>
                <Category categorys={categorys} handleCategoryId={handleCategoryId}></Category>
                <CategoryBlog selectCategory={selectCategory} blogs={blogs}></CategoryBlog>
            </div>
           </div>
        </div>
    );
};

export default Home;