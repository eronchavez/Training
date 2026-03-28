<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    //
    public $timestamps = false;
    
    
    protected $fillable = [
        "name",
        "french_name",
        "gtin",
        "description",
        "french_description",
        "brand",
        "country",
        "category_id",
        "country",
        "gross_weight",
        "net_weight",
        "weight_unit",
        "company_id",
        "image",
        "is_hidden"
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

}
