<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Advertisement;
use App\Models\People;

class Application extends Model
{
    use HasFactory;

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'applications';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'advertisement_id',
        'people_id',
        'cv_path',
        'applicant_first_name',
        'applicant_last_name',
        'applicant_email',
        'applicant_phone',
        'applicant_country',
        'applicant_city',
        'applicant_region',
        'applicant_zip_code',
        'applicant_gender',
        'applicant_birthday',
    ];

    /**
     * Get the advertisement related to this application.
     */
    public function advertisement()
    {
        return $this->belongsTo(Advertisement::class);
    }

    /**
     * Get the person (candidate) who submitted this application.
     */
    public function people()
    {
        return $this->belongsTo(People::class);
    }
}
