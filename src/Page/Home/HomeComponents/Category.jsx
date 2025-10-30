import React from 'react';

const Category = ({categorys,handleCategoryId}) => {
    return (
        <div className='flex flex-wrap items-center gap-2'>
            {
                categorys.map(category => (
                    <div onClick={()=>handleCategoryId(category.id)} className='btn bg-[#FB5875] hover:bg-gray-300 text-[#FFFFFF] cursor-pointer'>
                        <h1 className='text-sm'>{category.name}</h1>
                    </div>
                ))
            }
            
        </div>
    );
};

export default Category;