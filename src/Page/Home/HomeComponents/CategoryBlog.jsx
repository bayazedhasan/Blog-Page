import React from 'react';

const CategoryBlog = ({ blogs, selectCategory }) => {
    const filterBlogs = selectCategory ? blogs.filter(blog => blog.category_id == selectCategory) : blogs;
    return (
        <div className='pt-5'>
            {
                filterBlogs.map(blog => (
                    <div className='border mb-4 rounded-lg bg-gray-200 border-gray-200 p-2'>
                        <div className='flex gap-2 items-center'>
                            <div>
                                <img className='w-18 rounded-lg' src={blog.image} alt="" />
                            </div>
                            <div className=''>
                                <p className='text-sm '>{blog.title}</p>
                                <p className='text-[10px] text-gray-500'>{blog.author}</p>
                                <div>

                                    {/* You can open the modal using document.getElementById('ID').showModal() method */}
                                    <button className="w-24 py-0.5 text-center text-xs rounded-lg mt-1 bg-[#6A85F4] hover:bg-gray-300 text-[#FFFFFF] cursor-pointer" onClick={() => document.getElementById(`my_modal${blog.id}`).showModal()}>Read Blog</button>
                                    <dialog id={`my_modal${blog.id}`} className="modal ">
                                        <div className="modal-box max-w-5xl">
                                            <form method="dialog">
                                                {/* if there is a button in form, it will close the modal */}
                                                <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                                            </form>
                                            <div>
                                                <div className="card lg:card-side shadow-md">
                                                    <figure>
                                                        <img className='w-55  rounded-l-lg'
                                                            src={blog.image}
                                                            alt="Album" />
                                                    </figure>
                                                    <div className="card-body  rounded-r-md w-120">
                                                        <div className='flex gap-5 items-center'>
                                                            <h2 className="card-title text-gray-700 text-md">{blog.slug}</h2>
                                                            <p className='text-[11px] text-gray-600'>{blog.date}</p>
                                                        </div>
                                                        <p>{blog.author}</p>
                                                        <p className='text-sm text-gray-600'>{blog.long_description}</p>
                                                        <p className='text-xs text-gray-600'>{blog.tags}</p>
                                                        <div className="flex justify-between items-center">
                                                            <div>
                                                                <p className='text-xs text-gray-600'>Read Time {blog.read_time}</p>
                                                                <p className='text-xs text-gray-600'>Total Views {blog.views}</p>
                                                            </div>

                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </dialog>

                                </div>


                            </div>
                        </div>
                    </div>
                ))
            }
        </div>
    );
};

export default CategoryBlog;