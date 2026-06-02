import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { PageProps } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import axios from 'axios';
import { useState } from 'react';


// interface todoTypes{
//     id:number,
//     text:string
// }
// interface todoProps{
//     todo:todoTypes[]
// }


export default function Dashboard() {
    const {todo} = usePage<any>().props
    const [form, setform] = useState({
        text:todo.text
    })
    // const [form,setForm] = useState(`${user}`)
    async function update(e:React.FormEvent){
     e.preventDefault()
     await axios.put(`/todolist/${todo.id}`,form)

     setform({text:form.text})

     window.location.href = "/todolist"
    }
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Home
                </h2>
            }
        >
            <Head title="Home/Edit" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                          <form onSubmit={update}>
                           <input type="text" value={todo.id}/>
                           <input type="text" value={form.text} onChange={(e)=> setform({...form,text:e.target.value})}/>
                           <button type='submit'>Update</button>
                          </form>

                           
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
