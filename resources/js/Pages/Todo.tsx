            import ProductCard from '@/Components/ProductCard';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
            import { PageProps } from '@/types';
            import { Head, Link, usePage } from '@inertiajs/react';
            import axios from 'axios';
            import {Heart} from 'lucide-react'
            import { useState } from 'react';

            export default function Dashboard() {
            
                console.count("Parent render")
                const {todo} = usePage<PageProps>().props
                const [clicked,setClick] = useState(false)
                const deleteFn = (id:number) =>{
                axios.delete(`/todolist/${id}`)
                }
                return (

                    <AuthenticatedLayout
                        header={
                            <h2 className="text-xl font-semibold leading-tight text-gray-800">
                                Home Manok
                            </h2>
                        }
                    >
                        <Head title="Home" />

                        <div className="py-12">
                            <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                                <div className="overflow-scroll bg-white-400 shadow-sm sm:rounded-lg">
                                    <button className='ms-auto m-3 rounded bg-blue-500 text-white px-2 py-1 absoulte' onClick={()=>window.location.href="/todolist/add"}>ADD</button>
                                    <div className="p-6 text-gray-900">
                                        <button onClick={()=>setClick(prev => !prev)}>render</button>
                                        <ul className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                                            {todo.map(t =>(
                                                // <li
                                                //     key={t.id}
                                                //     className="rounded border p-3 flex justify-between"
                                                // >
                                                //     <div>{t.text}</div>
                                                //     <div className='flex gap-[30px]'>
                                                //         <Link href={route('todo.edit',t.id)}>Update</Link>
                                                //         <form onSubmit={()=>deleteFn(t.id)}>
                                                //         <button type='submit'>Delete</button>
                                                //         </form>
                                                //     </div>
                                                // </li>

                                                <ProductCard key={t.id} t={t}/>
                                            ))}
                                            
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </AuthenticatedLayout>
                );
            }
