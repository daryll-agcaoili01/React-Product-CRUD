<?php

namespace App\Http\Controllers;

use App\Models\TodoModel;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TodoModelController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function prod()
    {
        return Inertia::render('Products');
    }
    public function index()
    {
        // $todo = TodoModel::latest()->get();
        // return $todo;
        // TodoModel::latest()->get();

        return Inertia::render('Todo',[
            'todo' => TodoModel::latest()->get()
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
         return Inertia::render('AddForm');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //

        $data = $request->validate([
            'text' => 'string'
        ]);

       return TodoModel::create($data);
    }

    /**
     * Display the specified resource.
     */
    public function add()
    {
        //
       
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(TodoModel $todo)
    {
        //
        // $user = TodoModel::get();

        return Inertia::render('EditForm',[
            'todo' => $todo
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, TodoModel $todoModel)
    {
        //
        $data = $request->validate([
            'text' => "string"
        ]);

        $todoModel->update($data);
        return redirect()->route('home.read');
        }
        
        /**
         * Remove the specified resource from storage.
        */
        public function delete(TodoModel $todoModel)
        {
            //
            $todoModel->delete();
            return redirect()->route('home.read'); 
    }

        public function viewproductapi(TodoModel $todo,int $id){
         $todoview = $todo->findOrFail($id);
         
         $item = $todoview->get();

         return response()->json($item);
        //  return Inertia::render('TodoView');
         }
         public function viewproduct(string $id){
            //  $todoview = TodoModel::findOrFail($id);
         return Inertia::render('TodoView',[
            'id' => $id
         ]);
        }
}
