<?php
    namespace App\Models;

    use Illuminate\Database\Eloquent\Factories\HasFactory;
    use Illuminate\Database\Eloquent\Model;


    
    class TodoModel extends Model
    {
        //
        
        use HasFactory;
    protected  $fillable = [
            'img',
            'product_name',
            'desc',
            'is_new',
            'is_featured'
        ];
                protected $casts = [
            'is_new'=>'boolean',
            'is_featured'=>'boolean',
            ];


    }
