import React, { useState } from 'react'

export default function Todo_List_App() {
    const [input, setInput] = useState('');
    const [list, setList] = useState([]);
    console.log(list);
    

    const handleInput = (e) => {
        setInput(e.target.value)
    }

    // thêm
    const handleSubmit = (e) => {
        e.preventDefault();
        if(input.trim()) {
            setList([...list,{ id: Date.now(), text: input,completed: false }]);
            setInput('');
        }
    }
    // xoá
    const handleDelete = (id) => {
    setList(list.filter((item) => item.id !== id));
    };

    const handleToggle = (id) => {
        setList(
        list.map((item) =>
            item.id === id ? { ...item, completed: !item.completed } : item
        )
        );
    };

    const total = list.length;
    const completed = list.filter((item) => item.completed).length;
    const remaining = total - completed;

    return (
        <div className='flex flex-col justify-center items-center w-full h-full'>
            <h1 className='text-7xl font-medium mb-4'>Todo List</h1>
            <div className='bg-slate-100 mt-5 w-1/2  h-full'>
                <form className='flex justify-between p-4 ' onSubmit={handleSubmit}>
                    <input className='p-3 bg-slate-50 w-full border border-transparent border-black outline-none ' 
                        value={input}
                        onChange={handleInput}
                        placeholder='Nhập ...'
                    />
                    <button className='bg-green-600 p-3 ml-5 ' type="submit">Thêm</button>
                </form>
                {
                    list.length === 0 ? (
                        <p className=' p-4 '>
                            Chưa có task nào. Hãy thêm task đầu tiên!
                        </p>
                    ) : (
                        <ul className='mt-4 p-4 space-y-2'>
                            {
                                list.map((item) => {
                                    return (
                                        <li key={item.id} className="flex p-2 justify-between border rounded bg-white shadow-sm">
                                            <div className='flex justify-center items-center'>
                                                <input
                                                    type="checkbox"
                                                    checked={item.completed}
                                                    onChange={() => handleToggle(item.id)}
                                                    className="mr-4 w-5 h-5"
                                                />
                                                <div className={`${
                                                        item.completed ? 'line-through text-gray-500' : ''
                                                        }`}
                                                    >
                                                    {item.text}
                                                </div>
                                            </div>
                                            <button className='p-3 bg-red-500' onClick={() => handleDelete(item.id)}>
                                                Xóa
                                            </button>
                                        </li>
                                    )
                                    
                                })
                            }
                        </ul>
                    )
                }
                {list.length > 0 && (
                    <div className="flex p-4 text-sm text-gray-700">
                        <p className='mr-4 text-xl'>Tổng: {total}</p>
                        <p className='mr-4 text-xl'>Hoàn thành: {completed}</p>
                        <p className='mr-4 text-xl'>Còn lại: {remaining}</p>
                    </div>
                    )}
            </div>
        </div>
    )
}
