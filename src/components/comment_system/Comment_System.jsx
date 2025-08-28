import React, { useEffect, useState } from 'react'

export default function Comment_System() {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);


    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [body, setBody] = useState("");

    const loadData = async () => {
        try{
            const response = await fetch('https://jsonplaceholder.typicode.com/comments?postId=1')
            const json = await response.json();
            console.log(json);

            const fakeTimes = ["2 giờ trước", "5 giờ trước", "1 ngày trước", "3 ngày trước"];
            const dataWithTime = json.map((item, index) => ({
            ...item,
            time: fakeTimes[index % fakeTimes.length],
            }));
            setComments(dataWithTime);
            setLoading(false);

            
            
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
        
    }

    useEffect(() => {
        loadData();
    },[]);

    const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !body) return;

    const newComment = {
        id: Date.now(),
        name,
        email,
        body,
        time: "Vừa xong",
        };
        setComments([newComment, ...comments]);
        setName("");
        setEmail("");
        setBody("");
    };

    if (loading) {
    return <p className="text-center mt-5 text-lg font-medium">Đang tải…</p>;
    }

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6 text-center">Hệ thống bình luận</h1>

            <form  className="mb-8 bg-gray-100 p-4 rounded-lg shadow">
                <h2 className="font-semibold mb-3">Thêm bình luận mới</h2>
                <input
                type="text"
                placeholder="Tên"
                className="w-full border p-2 rounded mb-3"
                value={name}
                onChange={(e) => setName(e.target.value)}
                />
                <input
                type="email"
                placeholder="Email"
                className="w-full border p-2 rounded mb-3"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />
                <textarea
                placeholder="Nội dung bình luận..."
                className="w-full border p-2 rounded mb-3"
                rows="3"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                />
                <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                Gửi
                </button>
            </form>

            <div className="space-y-4">
                {comments.map((item) => (
                <div
                    key={item.id}
                    className="flex gap-3 bg-white p-4 rounded-lg shadow"
                >
                    {/* Avatar */}
                    <img
                    src={`https://ui-avatars.com/api/?name=${item.name}&background=random`}
                    alt={item.name}
                    className="w-12 h-12 rounded-full"
                    />
                    <div>
                    <div className="flex justify-between items-center">
                        <h3 className="font-bold">{item.name}</h3>
                        <span className="text-sm text-gray-500">{item.time}</span>
                    </div>
                    <p className="text-sm text-gray-600">{item.email}</p>
                    <p className="mt-2 text-gray-800">{item.body}
                    </p>
                    </div>
                </div>
                ))}
            </div>
        </div>
    )
}
