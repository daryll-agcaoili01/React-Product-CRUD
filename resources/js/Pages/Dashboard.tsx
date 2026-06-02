import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { PageProps } from '@/types';
import { Head, usePage } from '@inertiajs/react';

interface PostType{
    id:number,
    title:string,
    content:string,
    user_id:number,
    user_img:string
}
interface PostAssoc extends PageProps{
    data:PostType[]
}
export default function Dashboard() {
    const {data} = usePage<PostAssoc>().props
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    
                    {data?.map(p =>(
                        <>
                        <div>{p.title}</div>
                        {/* <div>{p.id}</div> */}
                        {/* <div>{p.content}</div> */}
                        {/* <div>{p.user_id}</div> */}
                        {/* <div>{p.user_img}</div> */}
                        </>
                    ))}
                    {/* {!data && <h1>Not read</h1>} */}
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            You're logged in!
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
