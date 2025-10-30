import React from 'react';

const Blogs = ({ blogs }) => {
    const shortBlog = [...blogs].sort((a,b)=>b.views - a.views)
    return (
        <div className='flex flex-col gap-6'>
            {
                shortBlog.map(blog => (
                    <div>
                        <div className="card lg:card-side bg-base-100 shadow-md">
                            <figure>
                                <img className='w-55  rounded-l-lg'
                                    src={blog.image}
                                    alt="Album" />
                            </figure>
                            <div className="card-body bg-gray-200 rounded-r-md w-120">
                                <div className='flex gap-5 items-center'>
                                    <h2 className="card-title text-gray-700 text-md">{blog.slug}</h2>
                                    <p className='text-[11px] text-gray-600'>{blog.date}</p>
                                </div>
                                <p>{blog.author}</p>
                                <p className='text-sm text-gray-600'>{blog.short_description}</p>
                                <p className='text-xs text-gray-600'>{blog.tags}</p>
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className='text-xs text-gray-600'>Read Time {blog.read_time}</p>
                                        <p className='text-xs text-gray-600'>Total Views {blog.views}</p>
                                    </div>
                                    <div>
                                        
                                        {/* You can open the modal using document.getElementById('ID').showModal() method */}
                                        <button className="btn bg-[#FB5875] text-[#FFFFFF] text-xs" onClick={() => document.getElementById(`my_modal${blog.id}`).showModal()}>Read Blog</button>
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
                    </div>
                ))
            }

        </div>
    );
};

export default Blogs;