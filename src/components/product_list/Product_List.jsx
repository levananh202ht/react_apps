import React, { useEffect, useState } from 'react'

export default function Product_List() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPost, setSelectedPost] = useState(null);

    const loadData = async () => {
            try{
                const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=12')
                const json = await response.json();
                setPosts(json)
                setLoading(false)
                console.log(json);
                
            } catch (error) {
                setLoading(false);
                console.log(error);
            }
            
        }
    
        useEffect(() => {
            loadData();
        },[]);

        if (loading) {
            return <p className="text-center mt-5 text-lg font-medium">Đang tải…</p>;
        }
    return (
        <div>
            <div className="p-6">
                <h1 className="text-3xl font-bold text-center mb-6">Danh sách bài viết</h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {posts.map((post) => (
                    <div
                        key={post.id}
                        className="bg-white shadow-md rounded-lg p-4 flex flex-col justify-between"
                    >
                        <p className="text-sm text-gray-500">ID: {post.id}</p>
                        <h2 className="font-bold text-lg mb-2">Title: 
                            <span className='ml-3 font-semibold'>
                                {post.title.charAt(0).toUpperCase() + post.title.slice(1)}
                            </span>
                        </h2>
                        <p className=" font-bold text-lg mb-2">Body:
                            <span className='ml-3 font-normal'>
                                {post.body.length > 100
                            ? post.body.slice(0, 100) + "..."
                            : post.body}
                            </span>
                        </p>
                        <button
                        className="bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700"
                        onClick={() => setSelectedPost(post)}
                        >
                        Xem chi tiết
                        </button>
                    </div>
                    ))}
                </div>
                {selectedPost && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                        <div className='flex flex-col bg-white p-6 rounded-lg w-[40%] relative shadow-lg'>
                            <div className="bg-white p-6 ">
                                <h2 className="font-bold text-lg mb-2">Title: 
                                    <span className='ml-3 font-semibold'>
                                        {selectedPost.title.charAt(0).toUpperCase() + selectedPost.title.slice(1)}
                                    </span>
                                </h2>
                                <p className=" font-bold text-lg mb-2">Body:
                                    <span className='ml-3 font-normal'>
                                        {selectedPost.body}
                                    </span>
                                </p>
                            </div>
                            <button
                                className="flex justify-center p-2 text-center items-center bg-red-500 text-white"
                                onClick={() => setSelectedPost(null)}
                                >
                                Đóng
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
