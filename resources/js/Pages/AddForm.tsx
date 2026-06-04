    import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
    import { PageProps } from '@/types';
    import { Head, Link, usePage } from '@inertiajs/react';
    import { useMutation } from '@tanstack/react-query';
    import axios from 'axios';
    import { useState } from 'react';
    interface createType{
    img:File | null,
    title:string,
    desc:string
}
interface createPtype{
    data:createType
}

    export default function Dashboard() {
        const {todo} = usePage<PageProps>().props
        const [data,setData] = useState<createType>({
            img:null,
            title:'',
            desc:""
        })
         const mutation = useMutation({
            mutationFn: async(formData:FormData)=>{
               const {data} = await axios.post('http://127.0.0.1:8000/todolist',formData)
               return data
            }
         })
        async function create (){
        const formdata = new FormData()
        if(data.img){
            formdata.append('img',data.img) 
        }
        formdata.append('title',data.title)
        formdata.append('desc',data.desc)
        //   await axios.post('/todolist',{text:txt})
        mutation.mutate(formdata)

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
                              <form onSubmit={create} className='grid p-[24px] m-auto w-[54px]'>
                                <input type="file" name="img" id="img" onChange={(e)=> {
                                    const file = e.target.files?.[0]
                                    setData({...data, img:file || null})
                                    }}/>
                                <img  src={data.img ? URL.createObjectURL(data.img) : ''} className='w-40 h-40'/>
                                <input type="text" value={data.title} placeholder='Enter Product...' onChange={(e)=>setData({...data,title:e.target.value})}/>
                                <input type="text" value={data.desc} placeholder='Enter Decription...' onChange={(e)=>setData({...data,desc:e.target.value})}/>
                                <select name="cat" id="">
                                    <option value="fashion">Fashion</option>
                                </select>
                                <button type='submit' disabled={mutation.isPending}>{mutation.isPending?"Submitting":"Submit"}</button>
                              </form>
                            </div>
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }
