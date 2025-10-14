<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Company;
use App\Models\Application;
use App\Models\People;

class Advertisement extends Model
{
    use HasFactory;

    /**

     * @var string
     */
    protected $table = 'advertisements';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'company_id',
        'name',
        'description',
        'country',
        'city',
        'region',
        'remote_work',
        'job_type',
        'salary',
    ];

    /**
     * The attributes that should be cast to native types.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'salary' => 'integer',
        'remote_work' => 'string',
        'job_type' => 'string',
    ];

    /**
     * Get the company that owns the advertisement.
     */
    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function applications()
    {
        return $this->hasMany(Application::class);
    }

    public function candidates()
    {
        return $this->belongsToMany(People::class, 'applications', 'advertisement_id', 'people_id');
    }
}
