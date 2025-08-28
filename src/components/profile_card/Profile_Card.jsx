import React, { useEffect, useState } from 'react'

export default function Profile_Card() {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const loadData = async () => {
        try{
            const response = await fetch('https://jsonplaceholder.typicode.com/users/1')
            const json = await response.json();
            setUser(json)
            setLoading(false)
            console.log(json);
            
        } catch (error) {
            console.log(error);
            setLoading(false)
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
            <div className="flex justify-center items-center h-screen">
                <div className="bg-white shadow-lg rounded-2xl p-6 w-[50%] ">
                    <h1 className="text-2xl font-bold mb-5 text-center">Thông tin Profile</h1>
                    <p className=' p-2'><span className="text-xl font-medium ">Tên:</span> {user.name} </p>
                    <p className=' p-2'><span className="text-xl font-medium">Username:</span>{user.username} </p>
                    <p className=' p-2'><span className="text-xl font-medium">Email:</span>{user.email}  </p>
                    <p className=' p-2'><span className="text-xl font-medium">Phone:</span> {user.phone} </p>
                    <p className=' p-2'><span className="text-xl font-medium">Website:</span> {user.website} </p>
                    <p className=' p-2'>
                    <span className="text-xl font-medium">Address:</span> {user.address.city},{user.address.street} 
                    </p>
                </div>
            </div>
        </div>
    )
}
