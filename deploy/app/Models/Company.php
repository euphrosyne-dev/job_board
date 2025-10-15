<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Notifications\Notifiable;
use App\Models\Advertisement;
use Illuminate\Database\Eloquent\Model;
use App\Models\People;

class Company extends Model
{
    use HasFactory, Notifiable;

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'companies';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'email',
        'activities',
        'description',
        'location',
        'employees_number',
        'rating',
        'website_url',
        'owner_people_id',
        'invite_code',
    ];

    /**
     * The attributes that should be hidden for arrays.
     *
     * @var array<int, string>
     */
    protected $hidden = [];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'activities' => 'array',
        'employees_number' => 'integer',
        'rating' => 'float',
    ];

    // no password/auth for companies anymore

    public function advertisements()
    {
        return $this->hasMany(Advertisement::class);
    }

    public function owner()
    {
        return $this->belongsTo(People::class, 'owner_people_id');
    }

    public function members()
    {
        return $this->belongsToMany(People::class, 'company_people', 'company_id', 'people_id');
    }
}
