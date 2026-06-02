    import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
    import { PageProps } from '@/types';
    import { Head, Link, usePage } from '@inertiajs/react';
    import axios from 'axios';
import { useState } from 'react';


    export default function Dashboard() {
        const {todo} = usePage<PageProps>().props
        const [txt,settxt] = useState<string>("")
        async function create (){
          await axios.post('/todolist',{text:txt})
        }
        return (
            <AuthenticatedLayout
                header={
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Create Todo
                    </h2>
                }
            >
                <Head title="Home" />

                <div className="py-12">
                    <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                        <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                            <div className="p-6 text-gray-900">
                              <form onSubmit={create}>
                                <input type="text" value={txt} placeholder='Enter Todo...' onChange={(e)=>{settxt(e.target.value)}}/>
                                <button type='submit'>Create</button>
                              </form>
                            </div>
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }
